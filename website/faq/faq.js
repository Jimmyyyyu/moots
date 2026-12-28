(() => {
  const input = document.getElementById('faq-search');
  const clear = document.getElementById('faq-clear');
  const status = document.getElementById('faq-status');
  const empty = document.getElementById('faq-empty');
  const reset = document.getElementById('faq-reset');
  const hint = empty.querySelector('p');
  const defaultHint = hint.textContent;
  const defaultAction = reset.textContent;
  const results = document.getElementById('faq-results');
  const select = document.getElementById('faq-select');
  const topicIcon = document.querySelector('.topic-select img');
  const filters = document.querySelector('.topic-filter');
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const search = input.closest('[role="search"]');
  const shortcut = search.querySelector('kbd');
  const normalize = text => text.toLowerCase().normalize('NFKC')
    .replace(/['’‐‑–-]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

  // The rendered answers include the current store availability.
  const groups = [...results.querySelectorAll('[data-topic]')].map(section => ({
    section,
    id: section.dataset.topic,
    entries: [...section.querySelectorAll('details')].map(row => ({
      row,
      text: normalize([section.querySelector('h2').textContent, row.textContent, row.dataset.keywords].join(' ')),
      previouslyOpen: false
    }))
  }));
  let active = 'all';
  let searching = false;
  let otherMatches = false;

  const topics = buttons.map(button => {
    const label = button.textContent.trim();
    const option = new Option(label, button.dataset.filter);
    const count = document.createElement('span');
    count.setAttribute('aria-hidden', 'true');
    button.append(count);
    select.add(option);
    button.addEventListener('click', () => changeTopic(option.value));
    return {button, label, option, count};
  });

  function render() {
    const query = normalize(input.value);
    const words = query ? query.split(' ') : [];
    // Match natural questions like “How do I download moots?” as well as keywords.
    const keywords = words.filter(word => !/^(how|do|does|can|i|my|a|the|to|is|where|what|in|on|of|and|are|you)$/.test(word));
    const terms = keywords.length ? keywords : words;
    const counts = {all: 0};
    for (const {section, id, entries} of groups) {
      counts[id] = 0;
      for (const entry of entries) {
        const matches = terms.every(term => entry.text.includes(term));
        if (query && !searching) entry.previouslyOpen = entry.row.open;
        if (query) entry.row.open = matches;
        else if (searching) entry.row.open = entry.previouslyOpen;
        entry.row.hidden = !matches;
        if (matches) counts[id]++;
      }
      section.hidden = !counts[id] || (active !== 'all' && active !== id);
      counts.all += counts[id];
    }
    searching = Boolean(query);
    for (const {button, label, option, count} of topics) {
      const total = counts[option.value];
      count.textContent = total;
      option.text = label + ' (' + total + ')';
      button.setAttribute('aria-pressed', String(option.value === active));
    }
    select.value = active;
    const icon = buttons[select.selectedIndex].querySelector('img');
    if (topicIcon.src !== icon.src) topicIcon.src = icon.src;
    clear.hidden = !input.value;
    shortcut.hidden = !clear.hidden;
    const total = counts[active];
    empty.hidden = total !== 0;
    otherMatches = !total && counts.all > 0;
    if (!total) {
      hint.textContent = otherMatches
        ? (counts.all === 1 ? '1 match in another topic.' : counts.all + ' matches in other topics.')
        : defaultHint;
      reset.textContent = otherMatches ? 'See results across all topics' : defaultAction;
    }
    status.textContent = searching ? total + (total === 1 ? ' result' : ' results') : '';
  }

  function changeTopic(id) {
    active = id;
    render();
    if (results.getBoundingClientRect().top < document.querySelector('.subnav').offsetHeight) {
      results.scrollIntoView({block: 'start'});
    }
  }

  function clearSearch() {
    input.value = '';
    render();
    input.focus();
  }

  input.addEventListener('input', render);
  select.addEventListener('change', () => changeTopic(select.value));
  clear.addEventListener('click', clearSearch);
  reset.addEventListener('click', () => {
    active = 'all';
    if (!otherMatches) input.value = '';
    render();
    input.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === '/' && !event.target.matches('input, select, textarea, [contenteditable]')) {
      event.preventDefault();
      input.focus();
    } else if (event.key === 'Escape' && event.target === input && input.value) {
      event.preventDefault();
      clearSearch();
    }
  });

  render();
  search.hidden = false;
  filters.hidden = false;
})();
