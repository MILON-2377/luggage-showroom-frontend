const finishes = {
  wine: ["#ce5960", "#80182e", "#400817"],
  brass: ["#fff0b6", "#d49a49", "#885021"],
  steel: ["#fffbf0", "#b4b0ab", "#686060"],
  ink: ["#68605a", "#362f2c", "#171414"],
  kraft: ["#fbdda3", "#d79b54", "#935c2b"],
};

export default function ProductionScene({ step }: { step: number }) {
  const paint = (name: keyof typeof finishes) => "url(#mf-" + step + name + ")";
  const wine = paint("wine"),
    gold = paint("brass"),
    steel = paint("steel"),
    ink = paint("ink"),
    kraft = paint("kraft");
  return (
    <div className="mf-model" aria-hidden="true">
      <svg viewBox="0 0 440 258">
        <defs>
          {Object.entries(finishes).map(([key, colors]) => (
            <linearGradient key={key} id={"mf-" + step + key} x2=".22" y2="1">
              {colors.map((color, i) => (
                <stop key={color} offset={i / 2} stopColor={color} />
              ))}
            </linearGradient>
          ))}
        </defs>
        <ellipse
          cx="220"
          cy="221"
          rx="181"
          ry="24"
          fill="#a46b3010"
          stroke="#ba93587a"
        />
        <ellipse
          cx="220"
          cy="221"
          rx="155"
          ry="17"
          fill="none"
          stroke="#bd8d49"
          strokeDasharray="4 6"
          className="mf-track"
        />
        {step === 5 && (
          <g className="mf-road">
            <path
              d="M58 227h324"
              stroke="#764b2d"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M70 234h300"
              stroke="#b18b50"
              strokeWidth="3"
              strokeDasharray="28 16"
            />
          </g>
        )}
        <g className="mf-object">
          {step === 1 && (
            <>
              <rect x="108" y="198" width="231" height="28" rx="9" fill={ink} />
              <rect
                x="101"
                y="187"
                width="231"
                height="26"
                rx="9"
                fill={wine}
              />
              <rect x="265" y="45" width="62" height="148" rx="8" fill={ink} />
              <rect x="258" y="49" width="45" height="144" rx="7" fill={wine} />
              {[90, 108, 126].map((y) => (
                <circle key={y} cx="281" cy={y} r="5" fill={gold} />
              ))}
              <rect
                x="118"
                y="174"
                width="128"
                height="15"
                rx="7"
                fill={gold}
              />
              <g className="mf-blank">
                <rect
                  x="105"
                  y="165"
                  width="150"
                  height="9"
                  rx="4"
                  fill={wine}
                />
                <path d="M118 169h125" stroke="#ffc675" strokeDasharray="5 4" />
              </g>
              <g className="mf-press">
                <rect x="171" y="37" width="22" height="78" fill={steel} />
                <rect
                  x="120"
                  y="111"
                  width="124"
                  height="25"
                  rx="7"
                  fill={ink}
                />
                <path d="M134 136h96v10H134z" fill={gold} />
              </g>
              <rect x="100" y="36" width="227" height="37" rx="9" fill={ink} />
              <rect x="96" y="30" width="219" height="37" rx="9" fill={wine} />
              <path d="M115 58H291" stroke="#edbf73" strokeWidth="2" />
            </>
          )}
          {step === 2 && (
            <>
              <rect
                x="100"
                y="196"
                width="232"
                height="26"
                rx="10"
                fill={ink}
              />
              <rect x="94" y="186" width="232" height="24" rx="8" fill={gold} />
              <rect
                x="250"
                y="66"
                width="67"
                height="127"
                rx="14"
                fill={wine}
              />
              <circle cx="313" cy="92" r="31" fill={ink} />
              <circle cx="314" cy="92" r="21" fill={gold} />
              <rect x="256" y="22" width="8" height="40" fill={steel} />
              <rect x="241" y="31" width="38" height="27" rx="5" fill={wine} />
              <path
                d="M244 37L145 57V179"
                fill="none"
                stroke="#972743"
                strokeWidth="2"
              />
              <g className="mf-needle">
                <rect x="138" y="108" width="13" height="47" fill={steel} />
                <path d="M145 150v24" stroke="#45362d" strokeWidth="3" />
              </g>
              <path
                d="M116 135V80Q116 55 141 55H285Q304 55 304 78V178H251V123Q251 102 227 102H186Q174 102 174 117V135Z"
                fill={wine}
              />
              <path d="M129 70H282" stroke="#ffc478" strokeWidth="3" />
              <path d="M92 182H235L205 207H62Z" fill="#771933" />
              <path
                d="M78 197H145V182"
                className="mf-thread"
                stroke="#ffe193"
                strokeWidth="3"
                strokeDasharray="7 4"
              />
            </>
          )}
          {step === 3 && (
            <>
              <g transform="translate(222 130) rotate(-12)">
                <rect
                  x="-107"
                  y="-74"
                  width="214"
                  height="158"
                  rx="23"
                  fill={ink}
                />
                <rect
                  x="-110"
                  y="-81"
                  width="218"
                  height="158"
                  rx="23"
                  fill={wine}
                />
                <rect
                  x="-101"
                  y="-72"
                  width="200"
                  height="140"
                  rx="16"
                  strokeDasharray="5 4"
                  stroke="#ffc981"
                  fill="none"
                />
                <circle cx="-77" cy="-48" r="10" fill={gold} />
                <circle cx="-77" cy="-48" r="5" fill="#471023" />
                <path
                  d="M-77 -48Q-173 -162 -146 -56Q-130 -18 -77 -48"
                  stroke="#ad7531"
                  strokeWidth="5"
                  fill="none"
                />
                <g className="mf-monogram">
                  <circle r="50" fill="none" stroke="#e9ba70" strokeWidth="2" />
                  <text
                    x="-38"
                    y="16"
                    fill={gold}
                    fontFamily="Georgia"
                    fontStyle="italic"
                    fontSize="58"
                    letterSpacing="-14"
                  >
                    CC
                  </text>
                </g>
              </g>
            </>
          )}
          {step === 3 && (
            <g className="mf-stamp">
              <rect
                x="169"
                y="87"
                width="106"
                height="44"
                rx="11"
                fill={gold}
              />
              <path
                d="M195 89 Q222 79 203 48 H241 Q222 79 249 89Z"
                fill={ink}
              />
              <rect x="191" y="20" width="62" height="36" rx="18" fill={wine} />
            </g>
          )}
          {step === 4 && (
            <>
              <g transform="rotate(-8 210 135)">
                <rect
                  x="133"
                  y="41"
                  width="154"
                  height="181"
                  rx="13"
                  fill={wine}
                />
                <rect
                  x="144"
                  y="51"
                  width="132"
                  height="157"
                  rx="5"
                  fill="#fff7df"
                />
                <rect
                  x="174"
                  y="32"
                  width="72"
                  height="32"
                  rx="9"
                  fill={gold}
                />
                {[91, 130, 169].map((y) => (
                  <g key={y} className="mf-check">
                    <path
                      d={"M158 " + y + "l7 7 13-16"}
                      fill="none"
                      stroke="#516750"
                      strokeWidth="4"
                    />
                    <path
                      d={"M189 " + y + "h66"}
                      stroke="#cbb388"
                      strokeWidth="6"
                    />
                  </g>
                ))}
              </g>
              <g className="mf-lens">
                <path
                  d="M253 149l54 56"
                  stroke="#461329"
                  strokeWidth="20"
                  strokeLinecap="round"
                />
                <circle
                  cx="225"
                  cy="121"
                  r="43"
                  fill="#b3e6e94d"
                  stroke={gold}
                  strokeWidth="10"
                />
                <path
                  d="M196 119Q199 98 222 94"
                  stroke="white"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            </>
          )}
          {step === 5 && (
            <g className="mf-van">
              <g className="mf-chassis">
                <path d="M250 94H307L348 142V194H250Z" fill={wine} />
                <path d="M275 106H301L330 141H275Z" fill={ink} />
                <path d="M280 111H298L318 135H280Z" fill="#c6d3ce" />
                <rect
                  x="79"
                  y="54"
                  width="177"
                  height="132"
                  rx="9"
                  fill={kraft}
                />
                <rect
                  x="88"
                  y="63"
                  width="159"
                  height="113"
                  rx="6"
                  fill={wine}
                  stroke="#ffe3a0"
                  strokeDasharray="4 3"
                />
                <text
                  x="126"
                  y="139"
                  fill={gold}
                  fontFamily="Georgia"
                  fontSize="64"
                  fontStyle="italic"
                  letterSpacing="-15"
                >
                  CC
                </text>
                <rect
                  x="74"
                  y="183"
                  width="282"
                  height="16"
                  rx="5"
                  fill={ink}
                />
                <rect
                  x="332"
                  y="165"
                  width="17"
                  height="11"
                  rx="4"
                  fill="#ffde82"
                />
              </g>
              {[125, 298].map((x) => (
                <g key={x} transform={"translate(" + x + " 198)"}>
                  <circle r="26" fill={ink} />
                  <circle r="15" fill={gold} />
                  <path
                    className="mf-wheel"
                    d="M-11 0h22M0 -11v22"
                    stroke="#724329"
                    strokeWidth="4"
                  />
                  <circle r="5" fill={steel} />
                </g>
              ))}
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
