"use client"

import { FC, useEffect, useRef, useState } from "react"
import { motion, useSpring, AnimatePresence } from "motion/react"

interface Position {
  x: number
  y: number
}

interface Particle {
  id: number
  x: number
  y: number
  angle: number
  velocity: number
}

export interface SmoothCursorProps {
  cursor?: React.ReactNode
  springConfig?: {
    damping: number
    stiffness: number
    mass: number
    restDelta: number
  }
}

const DefaultCursorSVG: FC = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={50}
      height={54}
      viewBox="0 0 50 54"
      fill="none"
      style={{ scale: 0.5 }}
    >
      <g filter="url(#filter0_d_91_7928)">
        <path
          d="M42.6817 41.1495L27.5103 6.79925C26.7269 5.02557 24.2082 5.02558 23.3927 6.79925L7.59814 41.1495C6.75833 42.9759 8.52712 44.8902 10.4125 44.1954L24.3757 39.0496C24.8829 38.8627 25.4385 38.8627 25.9422 39.0496L39.8121 44.1954C41.6849 44.8902 43.4884 42.9759 42.6817 41.1495Z"
          fill="black"
        />
        <path
          d="M43.7146 40.6933L28.5431 6.34306C27.3556 3.65428 23.5772 3.69516 22.3668 6.32755L6.57226 40.6778C5.3134 43.4156 7.97238 46.298 10.803 45.2549L24.7662 40.109C25.0221 40.0147 25.2999 40.0156 25.5494 40.1082L39.4193 45.254C42.2261 46.2953 44.9254 43.4347 43.7146 40.6933Z"
          stroke="white"
          strokeWidth={2.25825}
        />
      </g>
      <defs>
        <filter
          id="filter0_d_91_7928"
          x={0.602397}
          y={0.952444}
          width={49.0584}
          height={52.428}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity={0} result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy={2.25825} />
          <feGaussianBlur stdDeviation={2.25825} />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_91_7928"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_91_7928"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  )
}

export function SmoothCursor({
  cursor = <DefaultCursorSVG />,
  springConfig = {
    damping: 45,
    stiffness: 400,
    mass: 1,
    restDelta: 0.001,
  },
}: SmoothCursorProps) {
  const [isMoving, setIsMoving] = useState(false)
  const [isGlitching, setIsGlitching] = useState(false)
  const [particles, setParticles] = useState<Particle[]>([])
  const [trail, setTrail] = useState<Position[]>([])
  const lastMousePos = useRef<Position>({ x: 0, y: 0 })
  const velocity = useRef<Position>({ x: 0, y: 0 })
  const lastUpdateTime = useRef(Date.now())
  const previousAngle = useRef(0)
  const accumulatedRotation = useRef(0)
  const glitchTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const cursorX = useSpring(0, springConfig)
  const cursorY = useSpring(0, springConfig)
  const rotation = useSpring(0, {
    ...springConfig,
    damping: 60,
    stiffness: 300,
  })
  const scale = useSpring(1, {
    ...springConfig,
    stiffness: 500,
    damping: 35,
  })
  const glitchX = useSpring(0, { damping: 5, stiffness: 100 })
  const glitchY = useSpring(0, { damping: 5, stiffness: 100 })

  // Trail effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTrail((prev) => {
        const newTrail = [
          { x: cursorX.get(), y: cursorY.get() },
          ...prev.slice(0, 4),
        ]

        return newTrail
      })
    }, 30)

    return () => clearInterval(interval)
  }, [cursorX, cursorY])

  // Boom animation on click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const newParticles: Particle[] = []
      for (let i = 0; i < 12; i++) {
        newParticles.push({
          id: Date.now() + i,
          x: e.clientX,
          y: e.clientY,
          angle: (i * 360) / 12,
          velocity: 2 + Math.random() * 2,
        })
      }
      setParticles(newParticles)

      setTimeout(() => setParticles([]), 600)
    }

    window.addEventListener("click", handleClick)

    return () => window.removeEventListener("click", handleClick)
  }, [])

  useEffect(() => {
    const updateVelocity = (currentPos: Position) => {
      const currentTime = Date.now()
      const deltaTime = currentTime - lastUpdateTime.current

      if (deltaTime > 0) {
        velocity.current = {
          x: (currentPos.x - lastMousePos.current.x) / deltaTime,
          y: (currentPos.y - lastMousePos.current.y) / deltaTime,
        }
      }

      lastUpdateTime.current = currentTime
      lastMousePos.current = currentPos
    }

    const checkForInteractiveElement = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.onclick !== null ||
        target.closest("a, button, [role='button']") !== null ||
        window.getComputedStyle(target).cursor === "pointer"

      if (isInteractive && !isGlitching) {
        setIsGlitching(true)

        // Glitch effect
        const glitchInterval = setInterval(() => {
          glitchX.set((Math.random() - 0.5) * 10)
          glitchY.set((Math.random() - 0.5) * 10)
        }, 50)

        if (glitchTimeoutRef.current !== null) {
          clearTimeout(glitchTimeoutRef.current)
        }

        glitchTimeoutRef.current = setTimeout(() => {
          clearInterval(glitchInterval)
          glitchX.set(0)
          glitchY.set(0)
        }, 200) as NodeJS.Timeout
      } else if (!isInteractive && isGlitching) {
        setIsGlitching(false)
        glitchX.set(0)
        glitchY.set(0)
      }
    }

    const smoothMouseMove = (e: MouseEvent) => {
      const currentPos = { x: e.clientX, y: e.clientY }
      updateVelocity(currentPos)
      checkForInteractiveElement(e)

      const speed = Math.sqrt(
        Math.pow(velocity.current.x, 2) + Math.pow(velocity.current.y, 2)
      )

      cursorX.set(currentPos.x)
      cursorY.set(currentPos.y)

      if (speed > 0.1) {
        const currentAngle =
          Math.atan2(velocity.current.y, velocity.current.x) * (180 / Math.PI) +
          90

        let angleDiff = currentAngle - previousAngle.current
        if (angleDiff > 180) angleDiff -= 360
        if (angleDiff < -180) angleDiff += 360
        accumulatedRotation.current += angleDiff
        rotation.set(accumulatedRotation.current)
        previousAngle.current = currentAngle

        scale.set(0.95)
        setIsMoving(true)

        const timeout = setTimeout(() => {
          scale.set(1)
          setIsMoving(false)
        }, 150)

        return () => clearTimeout(timeout)
      }
    }

    let rafId: number
    const throttledMouseMove = (e: MouseEvent) => {
      if (rafId) return

      rafId = requestAnimationFrame(() => {
        smoothMouseMove(e)
        rafId = 0
      })
    }

    document.body.style.cursor = "none"
    window.addEventListener("mousemove", throttledMouseMove)

    return () => {
      window.removeEventListener("mousemove", throttledMouseMove)
      document.body.style.cursor = "auto"
      if (rafId) cancelAnimationFrame(rafId)
      if (glitchTimeoutRef.current !== null) clearTimeout(glitchTimeoutRef.current)
    }
  }, [cursorX, cursorY, rotation, scale, isGlitching, glitchX, glitchY])

  return (
    <>
      {/* Trail effect */}
      {trail.map((pos, index) => (
        <motion.div
          key={index}
          style={{
            position: "fixed",
            left: pos.x,
            top: pos.y,
            translateX: "-50%",
            translateY: "-50%",
            zIndex: 9998,
            pointerEvents: "none",
            opacity: 0.3 - index * 0.05,
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 0.6 - index * 0.1 }}
        >
          <div className="w-2 h-2 rounded-full bg-[var(--portfolio-accent)]" />
        </motion.div>
      ))}

      {/* Main cursor with glitch effect */}
      <motion.div
        style={{
          position: "fixed",
          left: cursorX,
          top: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          rotate: rotation,
          scale: scale,
          x: glitchX,
          y: glitchY,
          zIndex: 9999,
          pointerEvents: "none",
          willChange: "transform",
        }}
        initial={{ scale: 0 }}
        animate={{
          scale: 1,
          filter: isGlitching
            ? [
              "hue-rotate(0deg)",
              "hue-rotate(90deg)",
              "hue-rotate(0deg)",
              "hue-rotate(-90deg)",
              "hue-rotate(0deg)",
            ]
            : "hue-rotate(0deg)",
        }}
        transition={{
          scale: {
            type: "spring",
            stiffness: 400,
            damping: 30,
          },
          filter: {
            duration: 0.3,
            repeat: isGlitching ? Infinity : 0,
          },
        }}
      >
        {cursor}
      </motion.div>

      {/* Boom particles on click */}
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            style={{
              position: "fixed",
              left: particle.x,
              top: particle.y,
              zIndex: 9998,
              pointerEvents: "none",
            }}
            initial={{
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
            }}
            animate={{
              x: Math.cos((particle.angle * Math.PI) / 180) * 100 * particle.velocity,
              y: Math.sin((particle.angle * Math.PI) / 180) * 100 * particle.velocity,
              scale: 0,
              opacity: 0,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
          >
            <div className="w-3 h-3 rounded-full bg-[var(--portfolio-accent)] shadow-lg shadow-[var(--portfolio-accent)]/50" />
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  )
}
