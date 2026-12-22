import { DIMENSIONS, DIMENSION_ORDER } from '../data/dimensions';
import { DimensionId } from '../types/aptitude';

interface RadarChartProps {
  scores: Record<DimensionId, number>;
  selectedDimension: DimensionId;
  onSelectDimension: (dim: DimensionId) => void;
}

export function RadarChart({
  scores,
  selectedDimension,
  onSelectDimension,
}: RadarChartProps) {
  const size = 340;
  const cx = size / 2;
  const cy = size / 2;
  const maxRadius = 112;
  const levels = [25, 50, 75, 100];
  const count = DIMENSION_ORDER.length;

  const getPoint = (index: number, value: number, radiusOverride?: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const r = radiusOverride ?? (value / 100) * maxRadius;
    return {
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
    };
  };

  const dataPolygon = DIMENSION_ORDER.map((dim, i) => {
    const pt = getPoint(i, scores[dim]);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');

  return (
    <div className="flex flex-col items-center justify-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-[340px] h-auto select-none"
        role="img"
        aria-label="Six-domain aptitude radar profile chart"
      >
        {/* Concentric grid polygons */}
        {levels.map((level) => {
          const pts = DIMENSION_ORDER.map((_, i) => {
            const pt = getPoint(i, level);
            return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
          }).join(' ');
          return (
            <polygon
              key={level}
              points={pts}
              fill="none"
              stroke={level === 100 ? '#CBD2DC' : '#E2E6EC'}
              strokeWidth={level === 100 ? 1.2 : 1}
              strokeDasharray={level === 50 ? '3 3' : undefined}
            />
          );
        })}

        {/* Radial axes */}
        {DIMENSION_ORDER.map((dim, i) => {
          const edge = getPoint(i, 100);
          return (
            <line
              key={`axis-${dim}`}
              x1={cx}
              y1={cy}
              x2={edge.x}
              y2={edge.y}
              stroke="#E2E6EC"
              strokeWidth={1}
            />
          );
        })}

        {/* Ring numeric labels */}
        <text
          x={cx + 5}
          y={cy - maxRadius * 0.5 + 4}
          fill="#64748B"
          fontSize="9"
          fontFamily="IBM Plex Mono, monospace"
        >
          50
        </text>
        <text
          x={cx + 5}
          y={cy - maxRadius + 10}
          fill="#64748B"
          fontSize="9"
          fontFamily="IBM Plex Mono, monospace"
        >
          100
        </text>

        {/* Score polygon fill */}
        <polygon
          points={dataPolygon}
          fill="rgba(30, 64, 175, 0.14)"
          stroke="#1E40AF"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        {/* Interactive vertices */}
        {DIMENSION_ORDER.map((dim, i) => {
          const pt = getPoint(i, scores[dim]);
          const isSelected = selectedDimension === dim;
          return (
            <g
              key={`node-${dim}`}
              className="cursor-pointer"
              onClick={() => onSelectDimension(dim)}
              role="button"
              tabIndex={0}
              aria-label={`${DIMENSIONS[dim].name}: ${scores[dim]} percent`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectDimension(dim);
                }
              }}
            >
              <circle cx={pt.x} cy={pt.y} r={14} fill="transparent" />
              {isSelected && (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={8}
                  fill="rgba(30, 64, 175, 0.18)"
                />
              )}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isSelected ? 5 : 4}
                fill={isSelected ? '#1E40AF' : '#FFFFFF'}
                stroke="#1E40AF"
                strokeWidth={2}
              />
            </g>
          );
        })}

        {/* Axis labels */}
        {DIMENSION_ORDER.map((dim, i) => {
          const labelPt = getPoint(i, 100, maxRadius + 30);
          const isSelected = selectedDimension === dim;
          const anchor =
            i === 0 || i === 3 ? 'middle' : i < 3 ? 'start' : 'end';
          const yOffset = i === 0 ? -4 : i === 3 ? 12 : 4;
          const xOffset = i === 0 || i === 3 ? 0 : i < 3 ? -6 : 6;
          return (
            <g
              key={`label-${dim}`}
              className="cursor-pointer"
              onClick={() => onSelectDimension(dim)}
            >
              <text
                x={labelPt.x + xOffset}
                y={labelPt.y + yOffset}
                textAnchor={anchor}
                fill={isSelected ? '#1E40AF' : '#334155'}
                fontSize="12"
                fontWeight={isSelected ? '600' : '500'}
                fontFamily="DM Sans, sans-serif"
              >
                {DIMENSIONS[dim].shortName}
              </text>
              <text
                x={labelPt.x + xOffset}
                y={labelPt.y + yOffset + 14}
                textAnchor={anchor}
                fill={isSelected ? '#1E40AF' : '#64748B'}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {scores[dim]}%
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-xs text-[#64748B]">
        Click any axis or label to inspect strengths and growth tips.
      </p>
    </div>
  );
}
