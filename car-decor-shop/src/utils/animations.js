// Animation utility functions
export const animateOnScroll = () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in')
      }
    })
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  })

  return observer
}

export const createFadeInUpAnimation = (delay = 0) => ({
  opacity: 0,
  transform: 'translateY(30px)',
  transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${delay}s`
})

export const createStaggerAnimation = (items, baseDelay = 0, increment = 0.1) => {
  return items.map((_, index) => ({
    animationDelay: `${baseDelay + (index * increment)}s`
  }))
}

// Parallax effect
export const setupParallax = (element, speed = 0.5) => {
  const handleScroll = () => {
    const scrolled = window.pageYOffset
    const rate = scrolled * speed
    element.style.transform = `translateY(${rate}px)`
  }

  window.addEventListener('scroll', handleScroll)
  return () => window.removeEventListener('scroll', handleScroll)
}

// Typewriter effect
export const typewriterEffect = (element, text, speed = 50) => {
  let i = 0
  element.innerHTML = ''
  
  const timer = setInterval(() => {
    if (i < text.length) {
      element.innerHTML += text.charAt(i)
      i++
    } else {
      clearInterval(timer)
    }
  }, speed)
}

// Counter animation
export const animateCounter = (element, target, duration = 2000) => {
  let start = 0
  const increment = target / (duration / 16) // 60fps
  
  const timer = setInterval(() => {
    start += increment
    if (start >= target) {
      element.textContent = target.toLocaleString()
      clearInterval(timer)
    } else {
      element.textContent = Math.floor(start).toLocaleString()
    }
  }, 16)
}