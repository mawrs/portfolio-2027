import Image from "next/image";

type FrameProps = { frame: number };

function Studies({ frame }: FrameProps) {
  if (frame === 3) {
    return (
      <>
        <rect width="1080" height="1080" fill="#f3f4f4" />
        <rect x="150" y="220" width="340" height="640" rx="28" fill="#161616" />
        <rect x="590" y="220" width="340" height="640" rx="28" fill="#f7f7f5" />
        <rect x="650" y="300" width="180" height="18" rx="9" fill="#d5dbdb" />
        <rect x="650" y="350" width="220" height="18" rx="9" fill="#e1e6e6" />
        <rect x="650" y="430" width="220" height="120" rx="16" fill="#d7e4ec" />
      </>
    );
  }

  if (frame === 2) {
    const rows = ["#243044", "#8e3d36", "#d7e4ec", "#f4e7c8"];
    return (
      <>
        <rect width="1080" height="1080" fill="#f3f4f4" />
        {rows.map((fill, row) => (
          <rect
            key={fill}
            x="160"
            y={180 + row * 180}
            width="760"
            height="140"
            rx="24"
            fill={fill}
          />
        ))}
      </>
    );
  }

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
  if (frame === 3) {
    return (
      <>
        <rect width="1080" height="1080" fill="#f6f5f2" />
        <rect x="180" y="340" width="280" height="400" rx="24" fill="#6c9be1" />
        <rect x="620" y="500" width="280" height="240" rx="24" fill="#f4e7c8" />
      </>
    );
  }

  if (frame === 2) {
    return (
      <>
        <rect width="1080" height="1080" fill="#f6f5f2" />
        <line x1="160" y1="420" x2="920" y2="420" stroke="#6c9be1" strokeWidth="4" />
        <line x1="160" y1="660" x2="920" y2="520" stroke="#c5cdcd" strokeWidth="4" />
        <circle cx="160" cy="420" r="12" fill="#6c9be1" />
        <circle cx="920" cy="420" r="12" fill="#6c9be1" />
        <circle cx="160" cy="660" r="12" fill="#f6f5f2" stroke="#3c4142" strokeWidth="2.5" />
        <circle cx="920" cy="520" r="12" fill="#f6f5f2" stroke="#3c4142" strokeWidth="2.5" />
      </>
    );
  }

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
  if (frame === 3) {
    return (
      <>
        <rect width="1080" height="1080" fill="#f4f5f4" />
        {[0, 1, 2].map((step) => (
          <g key={step}>
            <circle
              cx={270 + step * 270}
              cy="540"
              r="70"
              fill={step === 2 ? "#6c9be1" : "#f7f7f5"}
              stroke="#d7dedf"
              strokeWidth="3"
            />
            {step < 2 && (
              <line
                x1={350 + step * 270}
                y1="540"
                x2={460 + step * 270}
                y2="540"
                stroke="#d7dedf"
                strokeWidth="3"
              />
            )}
          </g>
        ))}
      </>
    );
  }

  if (frame === 2) {
    const columns = [
      { x: 170, h: 420, fill: "#d7e4ec" },
      { x: 430, h: 560, fill: "#6c9be1" },
      { x: 690, h: 300, fill: "#f4e7c8" },
    ];
    return (
      <>
        <rect width="1080" height="1080" fill="#f4f5f4" />
        {columns.map((column) => (
          <rect
            key={column.x}
            x={column.x}
            y={860 - column.h}
            width="220"
            height={column.h}
            rx="24"
            fill={column.fill}
          />
        ))}
      </>
    );
  }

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
  if (frame === 3) {
    return (
      <>
        <rect width="1080" height="1080" fill="#f7f6f4" />
        {[0, 1, 2, 3].map((step) => (
          <rect
            key={step}
            x="180"
            y={200 + step * 170}
            width={720 - step * 120}
            height="110"
            rx="20"
            fill={step === 0 ? "#243044" : "#e7ecec"}
          />
        ))}
      </>
    );
  }

  if (frame === 2) {
    return (
      <>
        <rect width="1080" height="1080" fill="#ecefee" />
        <text x="160" y="460" fill="#3c4142" fontSize="120" fontWeight="500">
          $4,280
        </text>
        <rect x="160" y="540" width="420" height="18" rx="9" fill="#d5dbdb" />
        <rect x="160" y="640" width="280" height="72" rx="16" fill="#6c9be1" />
      </>
    );
  }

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

const covers = {
  studies: Studies,
  field: Field,
  still: Still,
  room: Room,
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
    <Image
      src="/portrait.jpg"
      alt="Martin Tejeda"
      width={224}
      height={224}
      loading="eager"
      className="aspect-square w-full object-cover object-center"
    />
  );
}
