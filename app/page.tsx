"use client";

import { useEffect, useRef, useState } from "react";

type Pocket = "corner" | "side" | "near";
type Quiz = {
  question: string;
  options: { label: string; value: string }[];
  answer: string;
  explanation: string;
};

const quizzes: Quiz[] = [
  {
    question:
      "For a straight-in shot, where should the cue ball contact the object ball?",
    options: [
      { label: "Center", value: "center" },
      { label: "Outer edge", value: "edge" },
      { label: "A rail", value: "rail" },
    ],
    answer: "center",
    explanation:
      "Correct. A straight-in shot follows a center-to-center line. The ghost ball sits directly behind the object ball.",
  },
  {
    question: "What does the ghost-ball position represent?",
    options: [
      { label: "The pocket location", value: "pocket" },
      { label: "Cue ball at impact", value: "ghost" },
      { label: "The cue tip", value: "tip" },
    ],
    answer: "ghost",
    explanation:
      "Exactly. It is the imagined cue-ball position at the instant it contacts the object ball.",
  },
  {
    question: "What defines the object-ball path on a pot?",
    options: [
      { label: "Cue-stick direction", value: "cue" },
      { label: "Object ball to pocket line", value: "path" },
      { label: "Rail angle", value: "rail" },
    ],
    answer: "path",
    explanation:
      "Right. Visualize a line from the object-ball center toward the pocket center.",
  },
];

function PoolTable({
  angle,
  distance,
  pocket,
  guides,
}: {
  angle: number;
  distance: number;
  pocket: Pocket;
  guides: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const W = 1000,
      H = 562,
      R = 19;
    const pockets: Record<Pocket, [number, number]> = {
      corner: [950, 52],
      side: [500, 52],
      near: [950, 510],
    };
    const target = pockets[pocket];
    const ob = { x: 650, y: 280 };
    const dx = target[0] - ob.x,
      dy = target[1] - ob.y,
      plen = Math.hypot(dx, dy);
    const ux = dx / plen,
      uy = dy / plen,
      perp = { x: -uy, y: ux };
    const a = (angle * Math.PI) / 180;
    const ghost = { x: ob.x - ux * R * 2, y: ob.y - uy * R * 2 };
    const cue = {
      x:
        ghost.x -
        perp.x * Math.sin(a) * 180 * distance -
        ux * Math.cos(a) * 210 * distance,
      y:
        ghost.y -
        perp.y * Math.sin(a) * 180 * distance -
        uy * Math.cos(a) * 210 * distance,
    };
    ctx.clearRect(0, 0, W, H);
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#16734e");
    grad.addColorStop(1, "#0c5037");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(229,239,220,.15)";
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, W - 36, H - 36);
    ctx.fillStyle = "#d7b77b";
    for (let x = 110; x < 950; x += 130) {
      ctx.beginPath();
      ctx.arc(x, 9, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, H - 9, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    Object.values(pockets).forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 29, 0, Math.PI * 2);
      ctx.fillStyle = "#07100e";
      ctx.fill();
      ctx.strokeStyle = "#99704b";
      ctx.lineWidth = 5;
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.arc(target[0], target[1], 31, 0, Math.PI * 2);
    ctx.strokeStyle = "#e9bd68";
    ctx.lineWidth = 3;
    ctx.stroke();
    if (guides) {
      ctx.setLineDash([10, 8]);
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#86d6a3";
      ctx.beginPath();
      ctx.moveTo(ob.x, ob.y);
      ctx.lineTo(target[0], target[1]);
      ctx.stroke();
      ctx.strokeStyle = "rgba(245,240,220,.72)";
      ctx.beginPath();
      ctx.moveTo(cue.x, cue.y);
      ctx.lineTo(ghost.x, ghost.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(ghost.x, ghost.y, R, 0, Math.PI * 2);
      ctx.strokeStyle = "#ef786b";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ghost.x, ghost.y);
      ctx.lineTo(ob.x, ob.y);
      ctx.strokeStyle = "#ef786b";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    const ball = (x: number, y: number, c1: string, c2: string) => {
      const g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.4, 2, x, y, R);
      g.addColorStop(0, "#fff");
      g.addColorStop(0.45, c1);
      g.addColorStop(1, c2);
      ctx.beginPath();
      ctx.arc(x, y, R, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = "#18221d";
      ctx.lineWidth = 2;
      ctx.stroke();
    };
    ball(cue.x, cue.y, "#f7f0dc", "#b9ad95");
    ball(ob.x, ob.y, "#e8bd67", "#9d6d2c");
    ctx.fillStyle = "#28302b";
    ctx.font = "bold 14px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("8", ob.x, ob.y);
    ctx.fillStyle = "#f5e9ce";
    ctx.font = "bold 13px system-ui";
    ctx.fillText("CUE", cue.x, cue.y - 34);
    ctx.fillStyle = "#f0c878";
    ctx.fillText("OBJECT", ob.x, ob.y - 34);
  }, [angle, distance, pocket, guides]);

  return (
    <div className="table">
      <canvas
        className="table-canvas"
        ref={canvasRef}
        width={1000}
        height={562}
        aria-label="Pool table showing cue ball, object ball, ghost ball, and pocket paths"
      />
    </div>
  );
}

export default function Home() {
  const [angle, setAngle] = useState(30);
  const [distance, setDistance] = useState(2);
  const [pocket, setPocket] = useState<Pocket>("corner");
  const [guides, setGuides] = useState(true);
  const [shotSeed, setShotSeed] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const quiz = quizzes[quizIndex];

  const angleTip =
    angle < 10
      ? "Nearly straight: the ghost-ball center sits almost directly behind the object ball on the pocket line."
      : angle < 35
        ? `At ${angle}°, use a thin-to-medium cut. Aim through the ghost-ball center; avoid steering at the object ball’s visible center.`
        : angle < 55
          ? `At ${angle}°, this is a thinner cut. Take time to visualize the contact point and use a controlled stroke.`
          : `At ${angle}°, the cut is very thin. Prioritize the object-ball path and use only enough speed to hold the line.`;

  function newShot() {
    const next = shotSeed + 1;
    setShotSeed(next);
    setAngle([15, 25, 40, 55, 65][next % 5]);
    setDistance(1 + (next % 3));
    setPocket((["corner", "side", "near"] as Pocket[])[next % 3]);
  }
  function nextQuiz() {
    setQuizIndex((quizIndex + 1) % quizzes.length);
    setAnswer(null);
  }

  return (
    <main className="l-page">
      <header className="l-header">
        <div className="brand">
          <div className="brand-mark">8</div>
          <div>
            <h1 className="brand-title">CAROMZ</h1>
            <span className="brand-subtitle">
              A billiards angle training and visualizer
            </span>
          </div>
        </div>
      </header>
      <section className="intro">
        <div className="eyebrow">YOUR PRACTICE TABLE</div>
        <h2 className="intro-title">See the angle. Own the shot!</h2>
        <p className="intro-text">
          Train your cut-angle vision with a movable shot, a ghost-ball aiming
          guide, and short drills that connect potting accuracy to cue-ball
          position.
        </p>
      </section>
      <div className="l-grid">
        <section className="panel">
          <div className="panel-head">
            <h3 className="panel-title">Interactive shot simulator</h3>
            <span className="panel-meta">TOP-DOWN VIEW · ILLUSTRATIVE</span>
          </div>
          <div className="panel-stage">
            <PoolTable
              angle={angle}
              distance={distance}
              pocket={pocket}
              guides={guides}
            />
            <div className="legend">
              <span>
                <i className="legend-dot legend-dot-cue" />
                Cue ball
              </span>
              <span>
                <i className="legend-dot legend-dot-object" />
                Object ball
              </span>
              <span>
                <i className="legend-dot legend-dot-ghost" />
                Ghost-ball position
              </span>
              <span>
                <i className="legend-dot legend-dot-path" />
                Object-ball path
              </span>
            </div>
          </div>
          <div className="controls">
            <div className="controls-field">
              <label className="controls-label" htmlFor="angle">
                Cut angle
              </label>
              <strong className="controls-value">{angle}°</strong>
            </div>
            <input
              className="controls-range"
              id="angle"
              type="range"
              min="0"
              max="75"
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
            />
            <div className="controls-field">
              <label className="controls-label" htmlFor="distance">
                Shot distance
              </label>
              <strong className="controls-value">
                {["", "Short", "Medium", "Long"][distance]}
              </strong>
            </div>
            <input
              className="controls-range"
              id="distance"
              type="range"
              min="1"
              max="3"
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
            />
            <div className="controls-field">
              <label className="controls-label" htmlFor="pocket">
                Pocket target
              </label>
              <select
                className="controls-select"
                id="pocket"
                value={pocket}
                onChange={(e) => setPocket(e.target.value as Pocket)}
              >
                <option value="corner">Far corner</option>
                <option value="side">Side pocket</option>
                <option value="near">Near corner</option>
              </select>
            </div>
            <div className="controls-actions">
              <button className="btn btn-primary" onClick={newShot}>
                New shot setup
              </button>
              <button className="btn" onClick={() => setGuides(!guides)}>
                {guides ? "Hide guide lines" : "Show guide lines"}
              </button>
              <button
                className="btn"
                onClick={() => {
                  setAngle(30);
                  setDistance(2);
                  setPocket("corner");
                  setGuides(true);
                }}
              >
                Reset
              </button>
            </div>
          </div>
        </section>
        <aside className="l-sidebar">
          <section className="panel lesson">
            <div className="eyebrow">THE CONCEPT</div>
            <h3 className="lesson-title">Ghost-ball aiming</h3>
            <p className="lesson-text">
              Imagine the cue ball arriving at the exact spot where it would
              just touch the object ball while sending it toward the pocket.
              That imagined cue-ball position is the <b>ghost ball</b>.
            </p>
            <div className="lesson-tip">{angleTip}</div>
            <div className="steps">
              <div className="steps-item">
                <b className="steps-num">1</b>
                <span>
                  <strong className="steps-title">Find the pocket line</strong>
                  <small className="steps-text">
                    Draw a line from the object-ball center to the pocket
                    center.
                  </small>
                </span>
              </div>
              <div className="steps-item">
                <b className="steps-num">2</b>
                <span>
                  <strong className="steps-title">Place the ghost ball</strong>
                  <small className="steps-text">
                    Move one ball-radius behind the object ball, opposite the
                    pocket.
                  </small>
                </span>
              </div>
              <div className="steps-item">
                <b className="steps-num">3</b>
                <span>
                  <strong className="steps-title">
                    Deliver through center
                  </strong>
                  <small className="steps-text">
                    Send the cue ball through the ghost-ball center with a
                    smooth stroke.
                  </small>
                </span>
              </div>
            </div>
          </section>
          <section className="panel practice">
            <div className="eyebrow">QUICK KNOWLEDGE CHECK</div>
            <h3 className="practice-title">Test your aiming knowledge</h3>
            <p className="practice-text">{quiz.question}</p>
            <div className="practice-options">
              {quiz.options.map((option) => (
                <button
                  key={option.value}
                  className={`btn practice-option${answer === option.value ? " is-selected" : ""}`}
                  disabled={answer !== null}
                  onClick={() => setAnswer(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <div
              className={`practice-feedback${answer === null ? "" : answer === quiz.answer ? " is-success" : " is-error"}`}
              aria-live="polite"
            >
              {answer === null
                ? "Choose an answer to check your understanding."
                : answer === quiz.answer
                  ? quiz.explanation
                  : `Not quite. ${quiz.explanation}`}
            </div>
            <button className="btn btn-next" onClick={nextQuiz}>
              Next question ↗
            </button>
          </section>
        </aside>
      </div>
      <footer className="l-footer">
        Practice note: start with stop-shot speed and center-ball contact. Add
        draw, follow, and sidespin after you can predict the natural roll.
      </footer>
    </main>
  );
}
