(() => {
  const strip = document.querySelector('.world-strip')
  const copy = strip.firstElementChild.cloneNode(true)
  copy.setAttribute('aria-hidden', 'true')
  strip.append(copy)
  strip.classList.add('is-looping')

  const observer = new IntersectionObserver(([entry]) => {
    strip.classList.toggle('is-visible', entry.isIntersecting)
  })
  observer.observe(strip)
})()
