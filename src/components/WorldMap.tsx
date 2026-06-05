import { useEffect, useRef, useMemo } from 'react'
import DottedMap from 'dotted-map'

interface MapPoint {
  lat: number
  lng: number
  label: string
}

interface Connection {
  start: MapPoint
  end: MapPoint
}

const connections: Connection[] = [
  { start: { lat: 28.6, lng: 77.2, label: 'New Delhi' }, end: { lat: 40.7, lng: -74.0, label: 'New York' } },
  { start: { lat: 51.5, lng: -0.1, label: 'London' }, end: { lat: 28.6, lng: 77.2, label: 'New Delhi' } },
  { start: { lat: 35.7, lng: 139.7, label: 'Tokyo' }, end: { lat: 28.6, lng: 77.2, label: 'New Delhi' } },
  { start: { lat: 52.5, lng: 13.4, label: 'Berlin' }, end: { lat: 51.5, lng: -0.1, label: 'London' } },
  { start: { lat: -23.5, lng: -46.6, label: 'São Paulo' }, end: { lat: 40.4, lng: -3.7, label: 'Madrid' } },
  { start: { lat: 45.4, lng: -75.7, label: 'Ottawa' }, end: { lat: 40.7, lng: -74.0, label: 'New York' } },
  { start: { lat: 39.9, lng: 116.4, label: 'Beijing' }, end: { lat: 35.7, lng: 139.7, label: 'Tokyo' } },
  { start: { lat: -33.9, lng: 151.2, label: 'Sydney' }, end: { lat: 39.9, lng: 116.4, label: 'Beijing' } },
]

function latLngToXY(lat: number, lng: number, width: number, height: number) {
  const x = ((lng + 180) / 360) * width
  const latRad = (lat * Math.PI) / 180
  const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2))
  const y = height / 2 - (mercN / Math.PI) * (height / 2)
  return { x, y }
}

function createCurvedPath(x1: number, y1: number, x2: number, y2: number) {
  const midX = (x1 + x2) / 2
  const midY = (y1 + y2) / 2
  const dx = x2 - x1
  const dy = y2 - y1
  const dist = Math.sqrt(dx * dx + dy * dy)
  const curvature = dist * 0.2
  const cx = midX - (dy / dist) * curvature
  const cy = midY + (dx / dist) * curvature
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`
}

export default function WorldMap() {
  const svgRef = useRef<SVGSVGElement>(null)
  const width = 900
  const height = 500

  const mapSvg = useMemo(() => {
    const map = new DottedMap({ height: 60, grid: 'diagonal' })
    return map.getSVG({
      radius: 0.22,
      color: '#333333',
      shape: 'circle',
      backgroundColor: 'transparent',
    })
  }, [])

  const allPoints = useMemo(() => {
    const points = new Map<string, MapPoint>()
    connections.forEach((c) => {
      points.set(c.start.label, c.start)
      points.set(c.end.label, c.end)
    })
    return Array.from(points.values())
  }, [])

  useEffect(() => {
    const paths = svgRef.current?.querySelectorAll('.trade-route')
    paths?.forEach((path, i) => {
      const el = path as SVGPathElement
      const length = el.getTotalLength()
      el.style.strokeDasharray = `${length}`
      el.style.strokeDashoffset = `${length}`
      el.style.animation = `drawLine 2s ease forwards ${i * 0.15}s`
    })
  }, [])

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-stroke bg-surface/30 p-4">
      <style>{`
        @keyframes drawLine {
          to { stroke-dashoffset: 0; }
        }
        @keyframes pointPulse {
          0%, 100% { r: 3; opacity: 1; }
          50% { r: 5; opacity: 0.6; }
        }
      `}</style>

      <div className="relative">
        {/* Dotted map background */}
        <div
          className="w-full opacity-40"
          dangerouslySetInnerHTML={{ __html: mapSvg }}
        />

        {/* SVG overlay for routes and points */}
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          className="absolute inset-0 w-full h-full"
          style={{ top: 0, left: 0 }}
        >
          {/* Trade route curves */}
          {connections.map((conn, i) => {
            const start = latLngToXY(conn.start.lat, conn.start.lng, width, height)
            const end = latLngToXY(conn.end.lat, conn.end.lng, width, height)
            const path = createCurvedPath(start.x, start.y, end.x, end.y)
            return (
              <path
                key={i}
                className="trade-route"
                d={path}
                fill="none"
                stroke="#C0973A"
                strokeWidth="1"
                opacity="0.5"
              />
            )
          })}

          {/* City points */}
          {allPoints.map((point) => {
            const pos = latLngToXY(point.lat, point.lng, width, height)
            return (
              <g key={point.label}>
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="3"
                  fill="#C0973A"
                  style={{ animation: 'pointPulse 3s ease-in-out infinite' }}
                />
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="6"
                  fill="none"
                  stroke="#C0973A"
                  strokeWidth="0.5"
                  opacity="0.3"
                />
                <text
                  x={pos.x}
                  y={pos.y - 10}
                  textAnchor="middle"
                  fill="hsl(0 0% 50%)"
                  fontSize="8"
                  fontFamily="var(--font-body)"
                >
                  {point.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}
