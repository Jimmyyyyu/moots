document.querySelectorAll('.about-values li').forEach(card => {
  const front = card.querySelector('.value-front')
  const detail = card.querySelector('.value-back')
  const title = front.querySelector('h3').textContent

  // The control stays still while the two faces turn underneath it.
  const toggle = document.createElement('button')
  toggle.type = 'button'
  toggle.className = 'value-toggle'
  toggle.setAttribute('aria-label', title)
  toggle.setAttribute('aria-controls', detail.id)
  front.setAttribute('aria-hidden', 'true')
  detail.dataset.title = title

  function showDetail(open) {
    toggle.setAttribute('aria-expanded', String(open))
    detail.setAttribute('aria-hidden', String(!open))
  }
  showDetail(false)
  // Let a full flip settle flat until the pointer enters again.
  toggle.addEventListener('click', () => {
    toggle.classList.add('settled')
    showDetail(toggle.getAttribute('aria-expanded') !== 'true')
  })
  toggle.addEventListener('pointerenter', () => toggle.classList.remove('settled'))
  card.prepend(toggle)
})
