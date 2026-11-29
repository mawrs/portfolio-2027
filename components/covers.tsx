type FrameProps = { frame: number };

function Studies({ frame }: FrameProps) {
  if (frame === 1) {
    const tiles = [
      { x: 140, y: 180, fill: "#1b1b1b" },
      { x: 400, y: 180, fill: "#6c9be1" },
      { x: 660, y: 180, fill: "#f4e7c8" },
      { x: 140, y: 560, fill: "#d5e2ea" },
      { x: 400, y: 560, fill: "#b55245" },
      { x: 660, y: 560, fill: "#243044" },
    ];
    return (
      <>
        <rect width="1080" height="1080" fill="#f3f4f4" />
        {tiles.map((tile) => (
          <rect
            key={`${tile.x}-${tile.y}`}
            x={tile.x}
            y={tile.y}
            width="280"
            height="340"
            rx="28"
            fill={tile.fill}
          />
        ))}
      </>
    );
  }

  const cards = [
    { x: 150, rotate: -22, fill: "#243044" },
    { x: 270, rotate: -14, fill: "#8e3d36" },
    { x: 390, rotate: -7, fill: "#d7e4ec" },
    { x: 500, rotate: 0, fill: "#161616" },
    { x: 610, rotate: 7, fill: "#f4e7c8" },
    { x: 720, rotate: 14, fill: "#6c9be1" },
    { x: 830, rotate: 21, fill: "#f7f7f5" },
  ];

  return (
    <>
      <rect width="1080" height="1080" fill="#f3f4f4" />
      {cards.map((card) => (
        <g key={card.x} transform={`translate(${card.x} 390)`}>
          <g transform={`rotate(${card.rotate} 0 150)`}>
            <rect
              x="-78"
              y="0"
              width="156"
              height="280"
              rx="16"
              fill={card.fill}
              stroke="#111110"
              strokeOpacity="0.08"
            />
          </g>
        </g>
      ))}
    </>
  );
}

function Field({ frame }: FrameProps) {
  const nodes =
    frame === 1
      ? [
          [280, 360],
          [540, 300],
          [800, 460],
          [420, 680],
          [700, 760],
        ]
      : [
          [240, 300],
          [520, 240],
          [800, 360],
          [340, 620],
          [640, 700],
          [860, 820],
        ];
  const lines =
    frame === 1
      ? [
          [0, 1],
          [1, 2],
          [1, 3],
          [3, 4],
          [2, 4],
        ]
      : [
          [0, 1],
          [1, 2],
          [0, 3],
          [3, 4],
          [1, 4],
          [4, 5],
          [2, 5],
        ];

  return (
    <>
      <rect width="1080" height="1080" fill="#f6f5f2" />
      {lines.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="#c5cdcd"
          strokeWidth="2"
        />
      ))}
      {nodes.map(([x, y], index) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={index === 1 ? 16 : 11}
          fill={index === 1 ? "#6c9be1" : "#f6f5f2"}
          stroke="#3c4142"
          strokeWidth="2.5"
        />
      ))}
    </>
  );
}

function Still({ frame }: FrameProps) {
  const y = frame === 1 ? 560 : 500;
  return (
    <>
      <rect width="1080" height="1080" fill="#f4f5f4" />
      <circle
        cx="540"
        cy={y}
        r="230"
        fill="none"
        stroke="#d7dedf"
        strokeWidth="3"
      />
      <circle
        cx="540"
        cy={y}
        r="230"
        fill="none"
        stroke="#6c9be1"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={frame === 1 ? "900 1450" : "520 1450"}
        transform={`rotate(-90 540 ${y})`}
      />
      <text
        x="540"
        y={y + 18}
        textAnchor="middle"
        fill="#3c4142"
        fontSize="72"
        fontWeight="500"
      >
        {frame === 1 ? "04:12" : "25:00"}
      </text>
    </>
  );
}

function Room({ frame }: FrameProps) {
  if (frame === 1) {
    return (
      <>
        <rect width="1080" height="1080" fill="#f7f6f4" />
        <text
          x="120"
          y="180"
          fill="#3c4142"
          fontSize="42"
          fontWeight="500"
        >
          Index
        </text>
        {[0, 1, 2, 3, 4].map((row) => (
          <g key={row}>
            <line
              x1="120"
              y1={250 + row * 140}
              x2="960"
              y2={250 + row * 140}
              stroke="#e1e6e6"
            />
            <text
              x="120"
              y={310 + row * 140}
              fill="#3c4142"
              fontSize="28"
            >
              {["Atlas", "North room", "Field notes", "Reprint", "Journal"][row]}
            </text>
            <text
              x="960"
              y={310 + row * 140}
              textAnchor="end"
              fill="#9aa4a5"
              fontSize="24"
            >
              {2024 - row}
            </text>
          </g>
        ))}
      </>
    );
  }

  return (
    <>
      <rect width="1080" height="1080" fill="#ecefee" />
      <rect x="150" y="150" width="780" height="780" rx="28" fill="#f7f7f5" />
      <text x="200" y="250" fill="#3c4142" fontSize="48" fontWeight="500">
        Room
      </text>
      <rect x="200" y="300" width="220" height="14" rx="7" fill="#d5dbdb" />
      <rect x="200" y="360" width="300" height="250" rx="16" fill="#d7e2ea" />
      <rect x="520" y="360" width="300" height="160" rx="16" fill="#f4e7c8" />
      <rect x="520" y="540" width="300" height="70" rx="16" fill="#e7ecec" />
      <rect x="200" y="640" width="620" height="16" rx="8" fill="#e1e6e6" />
      <rect x="200" y="676" width="480" height="16" rx="8" fill="#e1e6e6" />
    </>
  );
}

function Signal({ frame }: FrameProps) {
  const scale = frame === 1 ? 1.35 : 1;
  return (
    <>
      <rect width="1080" height="1080" fill="#f6f3ec" />
      <g transform={`translate(540 500) scale(${scale})`}>
        <rect x="-150" y="-150" width="210" height="210" rx="28" fill="none" stroke="#3c4142" strokeWidth="10" />
        <rect x="-60" y="-60" width="210" height="210" rx="28" fill="#3c4142" />
      </g>
      {frame === 0 && (
        <text
          x="540"
          y="860"
          textAnchor="middle"
          fill="#828b8c"
          fontSize="28"
          letterSpacing="8"
        >
          SIGNAL
        </text>
      )}
    </>
  );
}

function Lark({ frame }: FrameProps) {
  return (
    <>
      <rect width="1080" height="1080" fill={frame === 1 ? "#e7f0ea" : "#d9e6f6"} />
      <rect x="0" y="760" width="1080" height="320" fill="#fcedca" />
      <rect
        x={frame === 1 ? 330 : 360}
        y="180"
        width="360"
        height="720"
        rx="48"
        fill="#f7f7f5"
      />
      <circle cx="540" cy="300" r="36" fill="#6c9be1" />
      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          <circle cx="430" cy={400 + row * 100} r="16" fill="#d5e2ea" />
          <rect
            x="466"
            y={388 + row * 100}
            width={row === 2 ? 140 : 180}
            height="12"
            rx="6"
            fill="#d0d7d7"
          />
          <rect
            x="466"
            y={410 + row * 100}
            width="90"
            height="8"
            rx="4"
            fill="#e4e9e9"
          />
        </g>
      ))}
    </>
  );
}

const covers = {
  studies: Studies,
  field: Field,
  still: Still,
  room: Room,
  signal: Signal,
  lark: Lark,
};

export function Cover({
  id,
  frame = 0,
  title,
}: {
  id: string;
  frame?: number;
  title: string;
}) {
  const Graphic = covers[id as keyof typeof covers] ?? Studies;
  return (
    <svg
      viewBox="0 0 1080 1080"
      role="img"
      aria-label={title}
      className="h-auto w-full"
    >
      <Graphic frame={frame} />
    </svg>
  );
}

export function Portrait() {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Martin Tejeda" className="aspect-square w-full">
      <rect width="200" height="200" fill="#e6ebea" />
      <text
        x="100"
        y="124"
        textAnchor="middle"
        fill="#3c4142"
        fontSize="88"
        fontWeight="500"
      >
        M
      </text>
    </svg>
  );
}
