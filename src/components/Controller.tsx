export default function Controller({ label }: { label: string }) {
  return (
    <svg aria-hidden className="controller" viewBox="0 0 300 240">
      <defs>
        <linearGradient id="top">
          <stop stopColor="#bcd8dc" />
          <stop offset="1" stopColor="#769da6" />
        </linearGradient>
        <linearGradient id="face" x2="0.3" y2="1">
          <stop stopColor="#416471" />
          <stop offset="1" stopColor="#193b48" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#90cdc3" opacity=".6">
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} transform={"translate(" + i * 14 + " " + i * 7 + ")"}>
            <path d="M92 154L-8 204v28M115 144l125-62 28-45h40" />
            <circle cx="268" cy="37" r="3" fill="white" />
          </g>
        ))}
      </g>
      <path d="M26 158l134 69 117-60-131-64" fill="#418d86" opacity=".17" />
      <g transform="translate(40 79) skewY(27)">
        <rect width="128" height="75" rx="3" fill="url(#face)" />
        <rect
          x="4"
          y="4"
          width="120"
          height="67"
          rx="2"
          fill="none"
          stroke="#71939c"
        />
        <text x="12" y="21" fill="white" fontWeight="bold" fontSize="11">
          {label}
        </text>
        {[0, 1, 2, 3].map((i) => (
          <circle
            key={i}
            cx={72 + i * 12}
            cy="15"
            r="2.5"
            fill={i === 3 ? "#ffc766" : "#48ecd2"}
          />
        ))}
        {[12, 42, 72].map((x) => (
          <g key={x} transform={"translate(" + x + " 33)"}>
            <rect width="24" height="24" fill="#acc0c6" />
            <path d="M3 4H21V17H16V21H8V17H3Z" fill="#102b37" />
            {[6, 9, 12, 15, 18].map((k) => (
              <path key={k} d={"M" + k + " 5v4"} stroke="#d3b479" />
            ))}
          </g>
        ))}
        <rect
          x="103"
          y="31"
          width="13"
          height="27"
          fill="#0d2731"
          stroke="#a9c5cc"
        />
        <path d="M108 35v19" stroke="#50a6ce" strokeWidth="3" />
      </g>
      <g transform="translate(168 144) skewY(-27)">
        <rect width="91" height="75" fill="#173340" />
        {Array.from({ length: 13 }, (_, i) => (
          <rect
            key={i}
            x={6 + i * 6.4}
            y="14"
            width="3"
            height="48"
            rx="1"
            fill="#071f2b"
            stroke="#436672"
          />
        ))}
      </g>
      <path d="M40 79l91-46 128 65-91 46Z" fill="url(#top)" />
      {Array.from({ length: 15 }, (_, i) => (
        <g
          key={i}
          transform={
            "translate(" + (42 + 8.45 * i) + " " + (79 + 4.3 * i) + ")"
          }
        >
          <path d="M0 0v-8l90-46 4 2v8L4 2Z" fill="#355864" />
          <path d="M0-8l90-46 4 2L4-6Z" fill="#b9d1d6" />
          <path d="M0-8l4 2v8L0 0Z" fill="#799ca7" />
        </g>
      ))}
    </svg>
  );
}
