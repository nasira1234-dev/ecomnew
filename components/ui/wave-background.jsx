'use client'
import * as React from 'react'
import { useEffect, useRef } from 'react'
import { createNoise2D } from 'simplex-noise'

export function Waves({
  className = '',
  strokeColor = '#8358FF',
  backgroundColor = 'transparent',
  pointerSize = 0.5,
}) {
  const containerRef = useRef(null)
  const svgRef = useRef(null)
  const mouseRef = useRef({ x: -10, y: 0, lx: 0, ly: 0, sx: 0, sy: 0, v: 0, vs: 0, a: 0, set: false })
  const pathsRef = useRef([])
  const linesRef = useRef([])
  const noiseRef = useRef(null)
  const rafRef = useRef(null)
  const boundingRef = useRef(null)
  const activeRef = useRef(true)   // pause when offscreen

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !svgRef.current) return;

    noiseRef.current = createNoise2D();
    setSize();
    setLines();

    // pause animation when hero scrolls out of view
    const observer = new IntersectionObserver(
      ([entry]) => { activeRef.current = entry.isIntersecting },
      { threshold: 0 }
    );
    observer.observe(container);

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove);
    container.addEventListener('touchmove', onTouchMove, { passive: false });
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      container?.removeEventListener('touchmove', onTouchMove);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setSize = () => {
    if (!containerRef.current || !svgRef.current) return
    boundingRef.current = containerRef.current.getBoundingClientRect()
    const { width, height } = boundingRef.current
    svgRef.current.style.width = `${width}px`
    svgRef.current.style.height = `${height}px`
  }

  const setLines = () => {
    if (!svgRef.current || !boundingRef.current) return
    const { width, height } = boundingRef.current

    linesRef.current = []
    pathsRef.current.forEach((p) => p.remove())
    pathsRef.current = []

    // larger gap = fewer lines = better scroll performance
    const xGap = 16
    const yGap = 16
    const totalLines = Math.ceil((width + 200) / xGap)
    const totalPoints = Math.ceil((height + 30) / yGap)
    const xStart = (width - xGap * totalLines) / 2
    const yStart = (height - yGap * totalPoints) / 2

    for (let i = 0; i < totalLines; i++) {
      const points = []
      for (let j = 0; j < totalPoints; j++) {
        points.push({
          x: xStart + xGap * i,
          y: yStart + yGap * j,
          wave: { x: 0, y: 0 },
          cursor: { x: 0, y: 0, vx: 0, vy: 0 },
        })
      }

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      path.setAttribute('fill', 'none')
      path.setAttribute('stroke', strokeColor)
      path.setAttribute('stroke-width', '1')
      path.setAttribute('stroke-opacity', '0.22')
      svgRef.current.appendChild(path)
      pathsRef.current.push(path)
      linesRef.current.push(points)
    }
  }

  const onResize = () => { setSize(); setLines() }
  const onMouseMove = (e) => updateMousePosition(e.pageX, e.pageY)
  const onTouchMove = (e) => {
    e.preventDefault()
    const touch = e.touches[0]
    updateMousePosition(touch.clientX, touch.clientY)
  }

  const updateMousePosition = (x, y) => {
    if (!boundingRef.current) return
    const mouse = mouseRef.current
    mouse.x = x - boundingRef.current.left
    mouse.y = y - boundingRef.current.top + window.scrollY
    if (!mouse.set) {
      mouse.sx = mouse.x
      mouse.sy = mouse.y
      mouse.lx = mouse.x
      mouse.ly = mouse.y
      mouse.set = true
    }
  }

  const movePoints = (time) => {
    const noise = noiseRef.current
    if (!noise) return
    const mouse = mouseRef.current

    linesRef.current.forEach((points) => {
      points.forEach((p) => {
        const move = noise((p.x + time * 0.006) * 0.0025, (p.y + time * 0.002) * 0.0015) * 8
        p.wave.x = Math.cos(move) * 10
        p.wave.y = Math.sin(move) * 5

        const dx = p.x - mouse.sx
        const dy = p.y - mouse.sy
        const d = Math.hypot(dx, dy)
        const l = Math.max(175, mouse.vs)

        if (d < l) {
          const s = 1 - d / l
          const f = Math.cos(d * 0.001) * s
          p.cursor.vx += Math.cos(mouse.a) * f * l * mouse.vs * 0.0003
          p.cursor.vy += Math.sin(mouse.a) * f * l * mouse.vs * 0.0003
        }

        p.cursor.vx += (0 - p.cursor.x) * 0.012
        p.cursor.vy += (0 - p.cursor.y) * 0.012
        p.cursor.vx *= 0.94
        p.cursor.vy *= 0.94
        p.cursor.x += p.cursor.vx
        p.cursor.y += p.cursor.vy
        p.cursor.x = Math.min(40, Math.max(-40, p.cursor.x))
        p.cursor.y = Math.min(40, Math.max(-40, p.cursor.y))
      })
    })
  }

  const moved = (point, withCursorForce = true) => ({
    x: point.x + point.wave.x + (withCursorForce ? point.cursor.x : 0),
    y: point.y + point.wave.y + (withCursorForce ? point.cursor.y : 0),
  })

  const drawLines = () => {
    linesRef.current.forEach((points, lIndex) => {
      if (points.length < 2 || !pathsRef.current[lIndex]) return
      const first = moved(points[0], false)
      let d = `M ${first.x} ${first.y}`
      for (let i = 1; i < points.length; i++) {
        const cur = moved(points[i])
        d += ` L ${cur.x} ${cur.y}`
      }
      pathsRef.current[lIndex].setAttribute('d', d)
    })
  }

  const tick = (time) => {
    // skip heavy work when hero is scrolled out of view
    if (!activeRef.current) {
      rafRef.current = requestAnimationFrame(tick)
      return
    }

    const mouse = mouseRef.current
    mouse.sx += (mouse.x - mouse.sx) * 0.1
    mouse.sy += (mouse.y - mouse.sy) * 0.1

    const dx = mouse.x - mouse.lx
    const dy = mouse.y - mouse.ly
    mouse.v = Math.hypot(dx, dy)
    mouse.vs += (mouse.v - mouse.vs) * 0.1
    mouse.vs = Math.min(100, mouse.vs)
    mouse.lx = mouse.x
    mouse.ly = mouse.y
    mouse.a = Math.atan2(dy, dx)

    if (containerRef.current) {
      containerRef.current.style.setProperty('--x', `${mouse.sx}px`)
      containerRef.current.style.setProperty('--y', `${mouse.sy}px`)
    }

    movePoints(time)
    drawLines()
    rafRef.current = requestAnimationFrame(tick)
  }

  return (
    <div
      ref={containerRef}
      className={`waves-component ${className}`}
      style={{
        backgroundColor,
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        '--x': '-0.5rem',
        '--y': '50%',
        // GPU compositing layer — prevents scroll-triggered repaints
        willChange: 'transform',
        transform: 'translateZ(0)',
      }}
    >
      <svg
        ref={svgRef}
        style={{ display: 'block', width: '100%', height: '100%', transform: 'translateZ(0)' }}
        xmlns="http://www.w3.org/2000/svg"
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${pointerSize}rem`,
          height: `${pointerSize}rem`,
          background: strokeColor,
          borderRadius: '50%',
          transform: 'translate3d(calc(var(--x) - 50%), calc(var(--y) - 50%), 0)',
          willChange: 'transform',
          opacity: 0.5,
        }}
      />
    </div>
  )
}
