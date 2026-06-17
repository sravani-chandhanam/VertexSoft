import { useEffect, useState } from 'react'

export const useScroll = (callback, threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          callback?.()
        }
      },
      { threshold }
    )

    return () => observer.disconnect()
  }, [callback, threshold])

  return isVisible
}

export const useMousePosition = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return position
}

export const useCountUp = (endValue, duration = 2000) => {
  const [value, setValue] = useState(0)

  useEffect(() => {
    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      setValue(Math.floor(endValue * progress))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && value === 0) {
        requestAnimationFrame(animate)
      }
    })

    return () => observer.disconnect()
  }, [endValue, duration])

  return value
}
