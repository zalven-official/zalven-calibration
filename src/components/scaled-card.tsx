import { useLayoutEffect, useRef, useState, type ReactNode } from "react"

type ScaledCardProps = {
  width: number
  height: number
  maxScale?: number
  children: ReactNode
}

/** Shrinks a fixed-size card to fit its container, keeping layout size in sync. */
export function ScaledCard({ width, height, maxScale = 1, children }: ScaledCardProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(maxScale)

  useLayoutEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => setScale(Math.min(maxScale, el.clientWidth / width))
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [width, maxScale])

  return (
    <div ref={containerRef} className="flex w-full min-w-0 justify-center py-2">
      <div style={{ width: width * scale, height: height * scale }}>
        <div
          style={{
            width,
            height,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            boxShadow: "0 10px 30px -10px rgba(14,27,56,0.4)",
            borderRadius: 10,
            overflow: "hidden",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
