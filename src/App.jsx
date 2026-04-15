import { useState, useCallback } from "react";

const GAMES = ["SNOOKER", "POOL"];

// Snooker balls
const SNOOKER_BALLS = [
  { label: "Red", value: 1, color: "#dc2626", text: "#fff" },
  { label: "Yellow", value: 2, color: "#eab308", text: "#000" },
  { label: "Green", value: 3, color: "#16a34a", text: "#fff" },
  { label: "Brown", value: 4, color: "#92400e", text: "#fff" },
  { label: "Blue", value: 5, color: "#2563eb", text: "#fff" },
  { label: "Pink", value: 6, color: "#ec4899", text: "#fff" },
  { label: "Black", value: 7, color: "#111827", text: "#fff" },
];

const FOUL_VALUES = [4, 5, 6, 7];

// Pool
const POOL_GROUPS = {
  A: { label: "Solids", color: "#f59e0b", range: [1, 7] },
  B: { label: "Stripes", color: "#7c3aed", range: [9, 15] },
};

// ─── RULES DATA ──────────────────────────────────────────────────────────────
const RULES = {
  SNOOKER: {
    title: "Snooker Rules",
    icon: "🔴",
    sections: [
      {
        heading: "Objective",
        body: "Score more points than your opponent by potting balls legally. A full match is played over an odd number of frames — the player winning the most frames wins the match."
      },
      {
        heading: "Ball Values",
        items: [
          { dot: "#dc2626", label: "Red", value: "1 point" },
          { dot: "#eab308", label: "Yellow", value: "2 points" },
          { dot: "#16a34a", label: "Green", value: "3 points" },
          { dot: "#92400e", label: "Brown", value: "4 points" },
          { dot: "#2563eb", label: "Blue", value: "5 points" },
          { dot: "#ec4899", label: "Pink", value: "6 points" },
          { dot: "#374151", label: "Black", value: "7 points" },
        ]
      },
      {
        heading: "How to Play",
        body: "Players alternate turns (visits). On each visit, you must first pot a red ball, then a colour, then red again and so on. Once all reds are gone, pot the colours in order: Yellow → Green → Brown → Blue → Pink → Black."
      },
      {
        heading: "Breaks",
        body: "A break is the total points scored in a single uninterrupted visit. The maximum possible break is 147 (15 reds + 15 blacks + all colours). Your turn ends when you miss or commit a foul."
      },
      {
        heading: "Fouls",
        items: [
          { label: "Minimum foul", value: "4 pts to opponent" },
          { label: "Hit/pot wrong ball", value: "Value of that ball (min 4)" },
          { label: "Pot cue ball (in-off)", value: "4 pts to opponent" },
          { label: "No ball hit", value: "4 pts to opponent" },
          { label: "Foul on pink/black", value: "6 or 7 pts" },
        ]
      },
      {
        heading: "Snooker (Free Ball)",
        body: "If a player is snookered after a foul, they can nominate any ball as a free ball. If potted, it counts as the ball it replaces (red or the colour on sequence)."
      },
      {
        heading: "End of Frame",
        body: "The frame ends when all balls are potted or when a player concedes. The player with the higher score wins the frame. In case of a tie, the black is re-spotted and the players lag for the right to play."
      },
    ]
  },
  POOL: {
    title: "8-Ball Pool Rules",
    icon: "🎱",
    sections: [
      {
        heading: "Objective",
        body: "Pot all your group of balls (solids 1–7 or stripes 9–15) and then legally pot the 8-ball to win the rack."
      },
      {
        heading: "Ball Groups",
        items: [
          { dot: "#f59e0b", label: "Solids", value: "Balls 1 – 7" },
          { dot: "#7c3aed", label: "Stripes", value: "Balls 9 – 15" },
          { dot: "#111827", label: "8-Ball", value: "Win ball (last)" },
        ]
      },
      {
        heading: "Break & Assignment",
        body: "The opening player breaks by hitting the racked balls. Groups are NOT assigned until a player legally pots a ball after the break. The first ball potted assigns that group to the player who potted it; their opponent gets the other group."
      },
      {
        heading: "Legal Shot",
        body: "The cue ball must first contact one of your own group's balls, and either a ball must be potted OR the cue ball or any ball must reach a cushion after contact. Failure = foul."
      },
      {
        heading: "Fouls",
        items: [
          { label: "Cue ball potted (scratch)", value: "Opponent gets ball-in-hand" },
          { label: "Hit opponent's ball first", value: "Foul — opponent's turn" },
          { label: "No rail after contact", value: "Foul — opponent's turn" },
          { label: "Foot leaves floor", value: "Foul" },
          { label: "8-ball potted on break", value: "Re-rack or spot the 8" },
        ]
      },
      {
        heading: "Ball in Hand",
        body: "After a foul, the incoming player may place the cue ball anywhere on the table (full table ball-in-hand) before their shot."
      },
      {
        heading: "Winning & Losing",
        items: [
          { label: "Pot 8-ball legally after clearing group", value: "🏆 WIN" },
          { label: "Pot 8-ball before clearing group", value: "❌ LOSS" },
          { label: "Scratch on the 8-ball shot", value: "❌ LOSS" },
          { label: "8-ball off the table", value: "❌ LOSS" },
        ]
      },
      {
        heading: "Calling Shots (Optional)",
        body: "In competitive play, the 8-ball pocket must be called before the shot. Accidental pots of other balls still count. Most casual games skip this rule."
      },
    ]
  }
};

// ─── RULES SHEET ─────────────────────────────────────────────────────────────
function RulesSheet({ game, onClose }) {
  const rules = RULES[game];
  if (!rules) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 100,
      background: "rgba(0,0,0,0.7)",
      backdropFilter: "blur(6px)",
      display: "flex", alignItems: "flex-end",
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        width: "100%", maxWidth: 480, margin: "0 auto",
        background: "linear-gradient(180deg, #0f1f12 0%, #090f0a 100%)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "20px 20px 0 0",
        maxHeight: "88vh", overflowY: "auto",
        padding: "0 0 40px 0",
      }}>
        {/* Handle */}
        <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 0" }}>
          <div style={{ width: 36, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.15)" }} />
        </div>
        {/* Header */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "12px 20px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          position: "sticky", top: 0,
          background: "linear-gradient(180deg, #0f1f12 0%, #0f1f12ee 100%)",
          backdropFilter: "blur(8px)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 24 }}>{rules.icon}</span>
            <div>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 18, fontWeight: 700, letterSpacing: 1 }}>
                {rules.title}
              </div>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: 2 }}>
                OFFICIAL RULES
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 8, color: "rgba(255,255,255,0.5)",
            width: 32, height: 32, cursor: "pointer",
            fontFamily: "'Oswald', sans-serif", fontSize: 16,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>✕</button>
        </div>

        {/* Sections */}
        <div style={{ padding: "16px 20px 0" }}>
          {rules.sections.map((sec, i) => (
            <div key={i} style={{ marginBottom: 20 }}>
              <div style={{
                fontFamily: "'Oswald', sans-serif", fontSize: 13, fontWeight: 600,
                letterSpacing: 2, color: "#4ade80",
                marginBottom: 8, textTransform: "uppercase",
                display: "flex", alignItems: "center", gap: 8,
              }}>
                <div style={{ width: 3, height: 14, borderRadius: 2, background: "#4ade80" }} />
                {sec.heading}
              </div>

              {sec.body && (
                <div style={{
                  fontFamily: "'Oswald', sans-serif", fontSize: 13, fontWeight: 300,
                  color: "rgba(255,255,255,0.65)", lineHeight: 1.7,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 10, padding: "10px 12px",
                }}>{sec.body}</div>
              )}

              {sec.items && (
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {sec.items.map((item, j) => (
                    <div key={j} style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: 10, padding: "9px 12px",
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        {item.dot && (
                          <div style={{
                            width: 12, height: 12, borderRadius: "50%",
                            background: item.dot,
                            border: "1.5px solid rgba(255,255,255,0.2)",
                            flexShrink: 0,
                          }} />
                        )}
                        <span style={{
                          fontFamily: "'Oswald', sans-serif", fontSize: 13,
                          color: "rgba(255,255,255,0.7)", fontWeight: 400,
                        }}>{item.label}</span>
                      </div>
                      <span style={{
                        fontFamily: "'Oswald', sans-serif", fontSize: 13,
                        fontWeight: 600, color: "#fff",
                        textAlign: "right", maxWidth: "50%",
                      }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BallBtn({ ball, onClick, size = "md" }) {
  const s = size === "sm" ? 44 : 56;
  return (
    <button
      onClick={() => onClick(ball)}
      style={{
        width: s, height: s, borderRadius: "50%",
        background: ball.color,
        color: ball.text,
        border: "3px solid rgba(255,255,255,0.18)",
        fontSize: size === "sm" ? 11 : 13,
        fontWeight: 800,
        fontFamily: "'Oswald', sans-serif",
        cursor: "pointer",
        boxShadow: `0 4px 18px ${ball.color}66, inset 0 2px 4px rgba(255,255,255,0.25)`,
        transition: "transform 0.1s, box-shadow 0.1s",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexDirection: "column", gap: 1,
        lineHeight: 1.1,
        userSelect: "none",
        WebkitTapHighlightColor: "transparent",
      }}
      onPointerDown={e => e.currentTarget.style.transform = "scale(0.9)"}
      onPointerUp={e => e.currentTarget.style.transform = "scale(1)"}
      onPointerLeave={e => e.currentTarget.style.transform = "scale(1)"}
    >
      <span style={{ fontSize: size === "sm" ? 14 : 18 }}>{ball.value}</span>
      <span style={{ fontSize: 9, opacity: 0.85 }}>{ball.label.toUpperCase()}</span>
    </button>
  );
}

function ScoreCard({ player, score, isActive, color, frames }) {
  return (
    <div style={{
      flex: 1, borderRadius: 16,
      background: isActive
        ? `linear-gradient(135deg, ${color}22, ${color}44)`
        : "rgba(255,255,255,0.04)",
      border: `2px solid ${isActive ? color : "rgba(255,255,255,0.08)"}`,
      padding: "14px 12px",
      textAlign: "center",
      transition: "all 0.3s",
      position: "relative",
      overflow: "hidden",
    }}>
      {isActive && (
        <div style={{
          position: "absolute", top: 8, right: 8,
          width: 8, height: 8, borderRadius: "50%",
          background: color,
          boxShadow: `0 0 8px ${color}`,
          animation: "pulse 1.2s infinite",
        }} />
      )}
      <div style={{
        fontFamily: "'Oswald', sans-serif",
        fontSize: 13, fontWeight: 400,
        color: "rgba(255,255,255,0.55)",
        letterSpacing: 2, marginBottom: 4,
        textTransform: "uppercase",
      }}>{player}</div>
      <div style={{
        fontFamily: "'Oswald', sans-serif",
        fontSize: 52, fontWeight: 700,
        color: isActive ? color : "#fff",
        lineHeight: 1,
        textShadow: isActive ? `0 0 30px ${color}88` : "none",
        transition: "all 0.3s",
      }}>{score}</div>
      {frames !== undefined && (
        <div style={{
          marginTop: 6,
          fontFamily: "'Oswald', sans-serif",
          fontSize: 12, color: "rgba(255,255,255,0.4)",
          letterSpacing: 1,
        }}>FRAMES: {frames}</div>
      )}
    </div>
  );
}

// ─── SNOOKER GAME ────────────────────────────────────────────────────────────
function SnookerGame() {
  const [showRules, setShowRules] = useState(false);
  const [state, setState] = useState({
    scores: [0, 0],
    frames: [0, 0],
    currentBreak: 0,
    highestBreak: [0, 0],
    turn: 0, // 0 = P1, 1 = P2
    log: [],
    history: [], // for undo
    showFoul: false,
  });

  const addPoints = useCallback((ball) => {
    setState(prev => {
      const newScores = [...prev.scores];
      newScores[prev.turn] += ball.value;
      const newBreak = prev.currentBreak + ball.value;
      const newHighest = [...prev.highestBreak];
      if (newBreak > newHighest[prev.turn]) newHighest[prev.turn] = newBreak;
      const entry = { type: "point", player: prev.turn, ball, break: newBreak };
      return {
        ...prev,
        scores: newScores,
        currentBreak: newBreak,
        highestBreak: newHighest,
        log: [entry, ...prev.log.slice(0, 19)],
        history: [...prev.history, prev],
        showFoul: false,
      };
    });
  }, []);

  const endTurn = useCallback(() => {
    setState(prev => ({
      ...prev,
      turn: prev.turn === 0 ? 1 : 0,
      currentBreak: 0,
      history: [...prev.history, prev],
    }));
  }, []);

  const addFoul = useCallback((pts) => {
    setState(prev => {
      const victim = prev.turn === 0 ? 1 : 0;
      const newScores = [...prev.scores];
      newScores[victim] += pts;
      const entry = { type: "foul", player: prev.turn, pts };
      return {
        ...prev,
        scores: newScores,
        turn: victim,
        currentBreak: 0,
        log: [entry, ...prev.log.slice(0, 19)],
        history: [...prev.history, prev],
        showFoul: false,
      };
    });
  }, []);

  const newFrame = useCallback(() => {
    setState(prev => {
      const winner = prev.scores[0] > prev.scores[1] ? 0 : 1;
      const newFrames = [...prev.frames];
      if (prev.scores[0] !== prev.scores[1]) newFrames[winner]++;
      return {
        ...prev,
        scores: [0, 0],
        frames: newFrames,
        currentBreak: 0,
        turn: 0,
        log: [],
        history: [],
        showFoul: false,
      };
    });
  }, []);

  const undo = useCallback(() => {
    setState(prev => {
      if (prev.history.length === 0) return prev;
      return prev.history[prev.history.length - 1];
    });
  }, []);

  const { scores, frames, currentBreak, highestBreak, turn, log, showFoul } = state;
  const COLORS = ["#f59e0b", "#a78bfa"];

  return (
    <div>
      {/* Scores */}
      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <ScoreCard player="PLAYER 1" score={scores[0]} isActive={turn === 0}
          color={COLORS[0]} frames={frames[0]} />
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "center", gap: 4,
        }}>
          <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 11,
            color: "rgba(255,255,255,0.3)", letterSpacing: 1 }}>VS</div>
        </div>
        <ScoreCard player="PLAYER 2" score={scores[1]} isActive={turn === 1}
          color={COLORS[1]} frames={frames[1]} />
      </div>

      {/* Break info */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        background: "rgba(255,255,255,0.04)",
        borderRadius: 12, padding: "10px 16px",
        marginBottom: 16, border: "1px solid rgba(255,255,255,0.07)",
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontFamily: "'Oswald', sans-serif", letterSpacing: 1 }}>BREAK</div>
          <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "'Oswald', sans-serif", color: COLORS[turn] }}>{currentBreak}</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontFamily: "'Oswald', sans-serif", letterSpacing: 1 }}>P1 BEST</div>
          <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "'Oswald', sans-serif", color: "#fff" }}>{highestBreak[0]}</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontFamily: "'Oswald', sans-serif", letterSpacing: 1 }}>P2 BEST</div>
          <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "'Oswald', sans-serif", color: "#fff" }}>{highestBreak[1]}</div>
        </div>
      </div>

      {/* Ball buttons */}
      <div style={{
        display: "flex", flexWrap: "wrap", gap: 10,
        justifyContent: "center", marginBottom: 16,
      }}>
        {SNOOKER_BALLS.map(ball => (
          <BallBtn key={ball.label} ball={ball} onClick={addPoints} />
        ))}
      </div>

      {/* Action buttons */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button onClick={endTurn} style={actionBtn("#16a34a")}>
          ✓ End Turn
        </button>
        <button onClick={() => setState(p => ({ ...p, showFoul: !p.showFoul }))}
          style={actionBtn("#dc2626")}>
          ⚠ Foul
        </button>
        <button onClick={undo} style={actionBtn("#6b7280")}>
          ↩ Undo
        </button>
      </div>

      {/* Foul panel */}
      {showFoul && (
        <div style={{
          background: "rgba(220,38,38,0.12)", border: "1px solid rgba(220,38,38,0.3)",
          borderRadius: 12, padding: 12, marginBottom: 12,
        }}>
          <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 12,
            color: "#fca5a5", marginBottom: 8, letterSpacing: 1 }}>
            SELECT FOUL PENALTY
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {FOUL_VALUES.map(v => (
              <button key={v} onClick={() => addFoul(v)} style={{
                flex: 1, padding: "10px 0",
                background: "rgba(220,38,38,0.2)",
                border: "1px solid rgba(220,38,38,0.4)",
                borderRadius: 8, color: "#fca5a5",
                fontFamily: "'Oswald', sans-serif",
                fontSize: 18, fontWeight: 700, cursor: "pointer",
              }}>{v}</button>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button onClick={newFrame} style={{ ...actionBtn("#2563eb"), flex: 1 }}>
          🏆 End Frame
        </button>
        <button onClick={() => setShowRules(true)} style={{ ...actionBtn("#4ade80"), flex: "0 0 auto", padding: "12px 14px" }}>
          📖 Rules
        </button>
      </div>

      {showRules && <RulesSheet game="SNOOKER" onClose={() => setShowRules(false)} />}

      {/* Shot log */}
      {log.length > 0 && (
        <div style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 12, padding: 12, maxHeight: 160, overflowY: "auto",
        }}>
          <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 11,
            color: "rgba(255,255,255,0.3)", letterSpacing: 2, marginBottom: 8 }}>
            SHOT LOG
          </div>
          {log.map((entry, i) => (
            <div key={i} style={{
              fontSize: 12, color: "rgba(255,255,255,0.55)",
              fontFamily: "'Oswald', sans-serif",
              padding: "4px 0",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
              display: "flex", gap: 8,
            }}>
              <span style={{ color: COLORS[entry.player] }}>P{entry.player + 1}</span>
              {entry.type === "point"
                ? <span>potted <span style={{ color: entry.ball.color !== "#111827" ? entry.ball.color : "#9ca3af" }}>{entry.ball.label}</span> (+{entry.ball.value}) | break: {entry.break}</span>
                : <span style={{ color: "#fca5a5" }}>FOUL — opponent +{entry.pts}</span>
              }
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── POOL GAME ────────────────────────────────────────────────────────────────
function PoolGame() {
  const [showRules, setShowRules] = useState(false);
  const initState = () => ({
    scores: [0, 0],
    racks: [0, 0],
    turn: 0,
    assignment: [null, null], // null | "solids" | "stripes"
    pottedBalls: new Set(),
    log: [],
    history: [],
    gameOver: false,
    winner: null,
    eightPotted: false,
  });

  const [state, setState] = useState(initState);

  const balls = [
    ...Array.from({ length: 7 }, (_, i) => ({ n: i + 1, type: "solid", color: "#f59e0b" })),
    { n: 8, type: "eight", color: "#111827" },
    ...Array.from({ length: 7 }, (_, i) => ({ n: i + 9, type: "stripe", color: "#7c3aed" })),
  ];

  const potBall = useCallback((ball) => {
    setState(prev => {
      if (prev.gameOver || prev.pottedBalls.has(ball.n)) return prev;

      const opponent = prev.turn === 0 ? 1 : 0;
      let newAssignment = [...prev.assignment];

      // ── Assignment: first non-8 ball potted assigns groups ──
      if (!prev.assignment[0] && ball.type !== "eight") {
        newAssignment[prev.turn] = ball.type === "solid" ? "solids" : "stripes";
        newAssignment[opponent] = ball.type === "solid" ? "stripes" : "solids";
      }

      const myGroup = newAssignment[prev.turn];

      // ── 8-ball potted ──
      if (ball.type === "eight") {
        const myBallNums = myGroup === "solids" ? [1,2,3,4,5,6,7] : myGroup === "stripes" ? [9,10,11,12,13,14,15] : [];
        const allCleared = myBallNums.length > 0 && myBallNums.every(n => prev.pottedBalls.has(n));
        const gameWinner = allCleared ? prev.turn : opponent;
        const reason = allCleared ? "legal 8-ball pot 🏆" : "8-ball potted early — LOSS ❌";
        return {
          ...prev,
          assignment: newAssignment,
          pottedBalls: new Set([...prev.pottedBalls, ball.n]),
          gameOver: true,
          winner: gameWinner,
          eightPotted: true,
          log: [{ player: prev.turn, ball, reason }, ...prev.log.slice(0, 19)],
          history: [...prev.history, prev],
        };
      }

      // ── Wrong group = FOUL, opponent gets the point, ball stays potted ──
      const isWrongGroup =
        myGroup !== null &&
        ((myGroup === "solids" && ball.type === "stripe") ||
         (myGroup === "stripes" && ball.type === "solid"));

      if (isWrongGroup) {
        const newPottedFoul = new Set(prev.pottedBalls);
        newPottedFoul.add(ball.n);
        const foulScores = [...prev.scores];
        foulScores[opponent] += 1;
        return {
          ...prev,
          assignment: newAssignment,
          pottedBalls: newPottedFoul,
          scores: foulScores,
          turn: opponent,
          log: [{ player: prev.turn, ball, foul: true, reason: `potted opponent's ball — +1 to P${opponent + 1}` }, ...prev.log.slice(0, 19)],
          history: [...prev.history, prev],
        };
      }

      // ── Legal pot ──
      const newPotted = new Set(prev.pottedBalls);
      newPotted.add(ball.n);
      const newScores = [...prev.scores];
      newScores[prev.turn] += 1;

      return {
        ...prev,
        scores: newScores,
        assignment: newAssignment,
        pottedBalls: newPotted,
        log: [{ player: prev.turn, ball }, ...prev.log.slice(0, 19)],
        history: [...prev.history, prev],
      };
    });
  }, []);

  const endTurn = useCallback(() => {
    setState(prev => ({
      ...prev,
      turn: prev.turn === 0 ? 1 : 0,
      history: [...prev.history, prev],
    }));
  }, []);

  const foul = useCallback(() => {
    setState(prev => ({
      ...prev,
      turn: prev.turn === 0 ? 1 : 0,
      history: [...prev.history, prev],
      log: [{ player: prev.turn, ball: null, foul: true }, ...prev.log.slice(0, 19)],
    }));
  }, []);

  const undo = useCallback(() => {
    setState(prev => {
      if (!prev.history.length) return prev;
      return prev.history[prev.history.length - 1];
    });
  }, []);

  const newRack = useCallback(() => {
    setState(prev => {
      const newRacks = [...prev.racks];
      if (prev.winner !== null) newRacks[prev.winner]++;
      return { ...initState(), racks: newRacks };
    });
  }, []);

  const { scores, racks, turn, assignment, pottedBalls, log, gameOver, winner } = state;
  const COLORS = ["#f59e0b", "#a78bfa"];

  return (
    <div>
      {/* Scores */}
      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <ScoreCard player="PLAYER 1" score={scores[0]} isActive={turn === 0 && !gameOver}
          color={COLORS[0]} frames={racks[0]} />
        <ScoreCard player="PLAYER 2" score={scores[1]} isActive={turn === 1 && !gameOver}
          color={COLORS[1]} frames={racks[1]} />
      </div>

      {/* Assignment badges */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        {[0, 1].map(p => (
          <div key={p} style={{
            flex: 1, textAlign: "center", padding: "8px 0",
            borderRadius: 10,
            background: assignment[p]
              ? (assignment[p] === "solids" ? "rgba(245,158,11,0.15)" : "rgba(124,58,237,0.15)")
              : "rgba(255,255,255,0.04)",
            border: `1px solid ${assignment[p]
              ? (assignment[p] === "solids" ? "#f59e0b44" : "#7c3aed44")
              : "rgba(255,255,255,0.07)"}`,
          }}>
            <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 10,
              color: "rgba(255,255,255,0.35)", letterSpacing: 1 }}>P{p + 1}</div>
            <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 14,
              fontWeight: 700,
              color: assignment[p]
                ? (assignment[p] === "solids" ? "#f59e0b" : "#a78bfa")
                : "rgba(255,255,255,0.2)" }}>
              {assignment[p] ? assignment[p].toUpperCase() : "TBD"}
            </div>
          </div>
        ))}
      </div>

      {/* Game over banner */}
      {gameOver && winner !== null && (
        <div style={{
          background: `linear-gradient(135deg, ${COLORS[winner]}22, ${COLORS[winner]}44)`,
          border: `2px solid ${COLORS[winner]}`,
          borderRadius: 14, padding: "14px 16px",
          textAlign: "center", marginBottom: 14,
        }}>
          <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 22,
            fontWeight: 700, color: COLORS[winner],
            textShadow: `0 0 20px ${COLORS[winner]}` }}>
            🎱 PLAYER {winner + 1} WINS!
          </div>
        </div>
      )}

      {/* Ball grid */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(5, 1fr)",
        gap: 8, marginBottom: 14,
        background: "rgba(255,255,255,0.03)",
        borderRadius: 14, padding: 12,
        border: "1px solid rgba(255,255,255,0.07)",
      }}>
        {balls.map(ball => {
          const isPotted = pottedBalls.has(ball.n);
          return (
            <button key={ball.n} onClick={() => potBall(ball)} disabled={isPotted || gameOver}
              style={{
                height: 48, borderRadius: 10,
                background: isPotted ? "rgba(255,255,255,0.05)" : `${ball.color}22`,
                border: `2px solid ${isPotted ? "rgba(255,255,255,0.06)" : ball.color + "88"}`,
                color: isPotted ? "rgba(255,255,255,0.2)" : ball.color,
                fontFamily: "'Oswald', sans-serif",
                fontSize: ball.n === 8 ? 18 : 16, fontWeight: 800,
                cursor: isPotted ? "default" : "pointer",
                textDecoration: isPotted ? "line-through" : "none",
                transition: "all 0.2s",
                display: "flex", alignItems: "center", justifyContent: "center",
                gap: 3,
                WebkitTapHighlightColor: "transparent",
              }}>
              {ball.n === 8 ? "8●" : ball.n}
              {ball.type === "stripe" && !isPotted && (
                <span style={{ fontSize: 8, opacity: 0.6 }}>▣</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Actions */}
      {!gameOver ? (
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <button onClick={endTurn} style={actionBtn("#16a34a")}>✓ End Turn</button>
          <button onClick={foul} style={actionBtn("#dc2626")}>⚠ Foul</button>
          <button onClick={undo} style={actionBtn("#6b7280")}>↩ Undo</button>
          <button onClick={() => setShowRules(true)} style={{ ...actionBtn("#4ade80"), flex: "0 0 auto", padding: "12px 10px" }}>📖</button>
        </div>
      ) : (
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <button onClick={newRack} style={{ ...actionBtn("#2563eb"), flex: 1 }}>
            🎱 New Rack
          </button>
          <button onClick={() => setShowRules(true)} style={{ ...actionBtn("#4ade80"), flex: "0 0 auto", padding: "12px 14px" }}>
            📖 Rules
          </button>
        </div>
      )}

      {showRules && <RulesSheet game="POOL" onClose={() => setShowRules(false)} />}

      {/* Log */}
      {log.length > 0 && (
        <div style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 12, padding: 12, maxHeight: 140, overflowY: "auto",
        }}>
          <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 11,
            color: "rgba(255,255,255,0.3)", letterSpacing: 2, marginBottom: 8 }}>
            SHOT LOG
          </div>
          {log.map((entry, i) => (
            <div key={i} style={{
              fontSize: 12, color: "rgba(255,255,255,0.55)",
              fontFamily: "'Oswald', sans-serif",
              padding: "4px 0",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
              display: "flex", gap: 8,
            }}>
              <span style={{ color: COLORS[entry.player] }}>P{entry.player + 1}</span>
              {entry.foul
                ? <span style={{ color: "#fca5a5" }}>{entry.reason || "FOUL — turn passes"}</span>
                : entry.reason
                  ? <span style={{ color: entry.reason.includes("LOSS") ? "#fca5a5" : "#4ade80" }}>{entry.reason}</span>
                  : <span>potted <span style={{ color: entry.ball?.color !== "#111827" ? entry.ball?.color : "#9ca3af" }}>
                      {entry.ball?.n === 8 ? "8-ball" : `ball ${entry.ball?.n}`}
                    </span></span>
              }
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── SHARED BUTTON STYLE ─────────────────────────────────────────────────────
function actionBtn(color) {
  return {
    flex: 1, padding: "12px 8px",
    background: `${color}22`,
    border: `1.5px solid ${color}66`,
    borderRadius: 10, color: color,
    fontFamily: "'Oswald', sans-serif",
    fontSize: 13, fontWeight: 600,
    cursor: "pointer", letterSpacing: 0.5,
    WebkitTapHighlightColor: "transparent",
  };
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [game, setGame] = useState(null);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #0a1a0e 0%, #071510 40%, #0d0d14 100%)",
      fontFamily: "'Oswald', sans-serif",
      color: "#fff",
      maxWidth: 480,
      margin: "0 auto",
      padding: "0 0 40px 0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.3)} }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
      `}</style>

      {/* Header */}
      <div style={{
        padding: "20px 20px 14px",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        display: "flex", alignItems: "center", gap: 12,
        background: "rgba(0,0,0,0.3)",
        backdropFilter: "blur(10px)",
        position: "sticky", top: 0, zIndex: 10,
      }}>
        <div style={{ fontSize: 28 }}>🎱</div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 2, lineHeight: 1 }}>
            CUE SPORTS
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: 3 }}>
            SCORE TRACKER
          </div>
        </div>
        {game && (
          <button onClick={() => setGame(null)} style={{
            marginLeft: "auto",
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 8, color: "rgba(255,255,255,0.5)",
            padding: "6px 12px", cursor: "pointer",
            fontFamily: "'Oswald', sans-serif",
            fontSize: 11, letterSpacing: 1,
          }}>← MENU</button>
        )}
      </div>

      <div style={{ padding: "16px 16px 0" }}>
        {!game ? (
          // Game selector
          <div>
            <div style={{
              textAlign: "center", marginBottom: 32, marginTop: 20,
              color: "rgba(255,255,255,0.4)",
              fontSize: 13, letterSpacing: 2,
            }}>SELECT GAME</div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { id: "SNOOKER", icon: "🔴", label: "SNOOKER", sub: "7 colored balls · Frames · Breaks · Fouls" },
                { id: "POOL", icon: "🎱", label: "8-BALL POOL", sub: "Solids & Stripes · Rack scoring · Fouls" },
              ].map(g => (
                <button key={g.id} onClick={() => setGame(g.id)} style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1.5px solid rgba(255,255,255,0.1)",
                  borderRadius: 16, padding: "20px 20px",
                  cursor: "pointer", textAlign: "left",
                  display: "flex", alignItems: "center", gap: 16,
                  transition: "all 0.2s",
                  WebkitTapHighlightColor: "transparent",
                }} onPointerDown={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
                   onPointerUp={e => e.currentTarget.style.background = "rgba(255,255,255,0.04)"}
                   onPointerLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.04)"}>
                  <span style={{ fontSize: 36 }}>{g.icon}</span>
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 700, color: "#fff", letterSpacing: 2 }}>
                      {g.label}
                    </div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 4, letterSpacing: 0.5 }}>
                      {g.sub}
                    </div>
                  </div>
                  <span style={{ marginLeft: "auto", color: "rgba(255,255,255,0.2)", fontSize: 20 }}>›</span>
                </button>
              ))}
            </div>

            <div style={{
              marginTop: 40, textAlign: "center",
              fontSize: 11, color: "rgba(255,255,255,0.15)",
              letterSpacing: 1,
            }}>TRACK · SCORE · WIN</div>
          </div>
        ) : game === "SNOOKER" ? (
          <SnookerGame />
        ) : (
          <PoolGame />
        )}
      </div>
    </div>
  );
}
