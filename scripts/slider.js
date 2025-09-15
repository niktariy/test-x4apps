document.addEventListener('DOMContentLoaded', () => {
  const sliderTrack = document.querySelector('.slider-track')
  const paginationButtons = document.querySelectorAll('.js-slide-button')

  const prevButton = document.querySelector("[data-action='prev']")
  const nextButton = document.querySelector("[data-action='next']")
  const slidesCount = sliderTrack.children.length

  let currentIndex = 0

  function moveToSlide(index) {
    const offset = index * -100
    sliderTrack.style.transform = `translateX(${offset}%)`

    currentIndex !== 0
      ? prevButton.removeAttribute('disabled')
      : prevButton.setAttribute('disabled', '')

    currentIndex !== slidesCount - 1
      ? nextButton.removeAttribute('disabled')
      : nextButton.setAttribute('disabled', '')
  }

  function updateActiveIndicator() {
    paginationButtons.forEach((btn) => {
      btn.removeAttribute('data-active')
      if (btn.getAttribute('data-slide-index') == currentIndex) {
        btn.setAttribute('data-active', '')
      }
    })
  }

  prevButton.addEventListener('click', () => {
    currentIndex--
    if (currentIndex < 0) currentIndex = slidesCount - 1
    moveToSlide(currentIndex)
    updateActiveIndicator()
  })

  nextButton.addEventListener('click', () => {
    currentIndex++
    if (currentIndex === slidesCount) currentIndex = 0
    moveToSlide(currentIndex)
    updateActiveIndicator()
  })

  paginationButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation()
      const $this = e.target
      const slideIndex = $this.getAttribute('data-slide-index')
      currentIndex = slideIndex
      moveToSlide(slideIndex)
      updateActiveIndicator()
    })
  })

  // Стартовая позиция
  moveToSlide(currentIndex)
  updateActiveIndicator()
})
