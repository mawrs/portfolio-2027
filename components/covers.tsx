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

function Suggested({ frame }: FrameProps) {
  if (frame === 3) {
    const bars = [
      { x: 180, h: 280, fill: "#d7e4ec" },
      { x: 360, h: 460, fill: "#6c9be1" },
      { x: 540, h: 360, fill: "#243044" },
      { x: 720, h: 520, fill: "#f4e7c8" },
    ];
    return (
      <>
        <rect width="1080" height="1080" fill="#f3f4f4" />
        {bars.map((bar) => (
          <rect
            key={bar.x}
            x={bar.x}
            y={860 - bar.h}
            width="140"
            height={bar.h}
            rx="20"
            fill={bar.fill}
          />
        ))}
      </>
    );
  }

  if (frame === 2) {
    const chips = [
      { x: 160, y: 280, w: 280, fill: "#243044" },
      { x: 470, y: 280, w: 200, fill: "#6c9be1" },
      { x: 700, y: 280, w: 220, fill: "#d7e4ec" },
      { x: 160, y: 480, w: 340, fill: "#f4e7c8" },
      { x: 530, y: 480, w: 180, fill: "#8e3d36" },
      { x: 740, y: 480, w: 180, fill: "#e7ecec" },
      { x: 160, y: 680, w: 220, fill: "#6c9be1" },
      { x: 410, y: 680, w: 300, fill: "#243044" },
    ];
    return (
      <>
        <rect width="1080" height="1080" fill="#f3f4f4" />
        {chips.map((chip) => (
          <rect
            key={`${chip.x}-${chip.y}`}
            x={chip.x}
            y={chip.y}
            width={chip.w}
            height="120"
            rx="60"
            fill={chip.fill}
          />
        ))}
      </>
    );
  }

  if (frame === 1) {
    const cards = [
      { x: 120, fill: "#243044" },
      { x: 400, fill: "#6c9be1" },
      { x: 680, fill: "#f4e7c8" },
    ];
    return (
      <>
        <rect width="1080" height="1080" fill="#f3f4f4" />
        {cards.map((card) => (
          <rect
            key={card.x}
            x={card.x}
            y="220"
            width="260"
            height="640"
            rx="28"
            fill={card.fill}
          />
        ))}
      </>
    );
  }

  return (
    <>
      <rect width="1080" height="1080" fill="#f3f4f4" />
      <rect x="220" y="140" width="640" height="150" rx="24" fill="#e7ecec" />
      <rect x="220" y="330" width="200" height="280" rx="20" fill="#6c9be1" />
      <rect x="440" y="330" width="200" height="280" rx="20" fill="#243044" />
      <rect x="660" y="330" width="200" height="280" rx="20" fill="#f4e7c8" />
      <rect x="220" y="650" width="640" height="120" rx="24" fill="#e7ecec" />
      <rect x="220" y="800" width="640" height="120" rx="24" fill="#d7e4ec" />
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

function Intake({ frame }: FrameProps) {
  if (frame === 3) {
    return (
      <>
        <rect width="1080" height="1080" fill="#f6f4f0" />
        {[0, 1, 2, 3].map((step) => (
          <g key={step}>
            <circle
              cx={216 + step * 216}
              cy="540"
              r="36"
              fill={step < 3 ? "#8e3d36" : "#f6f4f0"}
              stroke="#8e3d36"
              strokeWidth="4"
            />
            {step < 3 ? (
              <line
                x1={252 + step * 216}
                y1="540"
                x2={396 + step * 216}
                y2="540"
                stroke="#e4d5c8"
                strokeWidth="4"
              />
            ) : null}
          </g>
        ))}
      </>
    );
  }

  if (frame === 2) {
    return (
      <>
        <rect width="1080" height="1080" fill="#f6f4f0" />
        <rect x="140" y="460" width="220" height="160" rx="24" fill="#243044" />
        <line x1="360" y1="540" x2="500" y2="340" stroke="#e4d5c8" strokeWidth="3" />
        <line x1="360" y1="540" x2="500" y2="540" stroke="#e4d5c8" strokeWidth="3" />
        <line x1="360" y1="540" x2="500" y2="740" stroke="#e4d5c8" strokeWidth="3" />
        <rect x="500" y="260" width="400" height="160" rx="24" fill="#f4e7c8" />
        <rect x="500" y="460" width="400" height="160" rx="24" fill="#8e3d36" />
        <rect x="500" y="660" width="400" height="160" rx="24" fill="#e7ecec" />
      </>
    );
  }

  if (frame === 1) {
    return (
      <>
        <rect width="1080" height="1080" fill="#f6f4f0" />
        <rect x="160" y="180" width="280" height="720" rx="36" fill="#243044" />
        <rect x="520" y="180" width="400" height="720" rx="28" fill="#f7f7f5" />
        {[0, 1, 2, 3].map((row) => (
          <rect
            key={row}
            x="580"
            y={260 + row * 140}
            width={row === 3 ? 180 : 280}
            height="28"
            rx="14"
            fill={row === 1 ? "#8e3d36" : "#e7e2dc"}
          />
        ))}
      </>
    );
  }

  return (
    <>
      <rect width="1080" height="1080" fill="#f6f4f0" />
      {[0, 1, 2, 3].map((row) => (
        <rect
          key={row}
          x="180"
          y={180 + row * 180}
          width={row === 2 ? 420 : 720}
          height="120"
          rx="24"
          fill={row === 0 ? "#243044" : row === 2 ? "#8e3d36" : "#e7e2dc"}
        />
      ))}
    </>
  );
}

function Verify({ frame }: FrameProps) {
  if (frame === 3) {
    return (
      <>
        <rect width="1080" height="1080" fill="#f4f6f5" />
        <circle cx="540" cy="540" r="220" fill="none" stroke="#d7dedf" strokeWidth="3" />
        <circle cx="540" cy="540" r="150" fill="#243044" />
        <circle cx="540" cy="540" r="46" fill="#6c9be1" />
      </>
    );
  }

  if (frame === 2) {
    const products = [
      { x: 180, fill: "#e7ecec" },
      { x: 430, fill: "#243044" },
      { x: 680, fill: "#f4e7c8" },
    ];
    return (
      <>
        <rect width="1080" height="1080" fill="#f4f6f5" />
        {products.map((product) => (
          <rect
            key={product.x}
            x={product.x}
            y="260"
            width="220"
            height="560"
            rx="28"
            fill={product.fill}
          />
        ))}
      </>
    );
  }

  if (frame === 1) {
    return (
      <>
        <rect width="1080" height="1080" fill="#f4f6f5" />
        <circle cx="540" cy="540" r="280" fill="none" stroke="#d7dedf" strokeWidth="3" />
        <circle cx="540" cy="540" r="200" fill="none" stroke="#243044" strokeWidth="3" />
        <circle cx="540" cy="540" r="120" fill="none" stroke="#6c9be1" strokeWidth="4" />
        <line x1="220" y1="540" x2="860" y2="540" stroke="#6c9be1" strokeWidth="3" />
      </>
    );
  }

  return (
    <>
      <rect width="1080" height="1080" fill="#f4f6f5" />
      <circle cx="540" cy="540" r="260" fill="none" stroke="#d7dedf" strokeWidth="3" />
      <circle cx="540" cy="540" r="180" fill="none" stroke="#243044" strokeWidth="3" />
      <circle cx="540" cy="540" r="90" fill="#6c9be1" />
    </>
  );
}

const covers = {
  studies: Studies,
  suggested: Suggested,
  field: Field,
  still: Still,
  intake: Intake,
  verify: Verify,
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
