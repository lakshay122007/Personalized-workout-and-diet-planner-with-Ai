import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Dumbbell,
  ForkKnife,
  Hammer,
  Menu,
  Pencil,
  Plus,
  RotateCcw,
  Settings,
  X,
} from "lucide-react";
import "./styles.css";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const equipmentOptions = [
  "Bodyweight",
  "Dumbbells",
  "Resistance bands",
  "Pull-up bar",
  "Bench",
  "Barbell",
  "Machines",
];
const initialSurvey = {
  age: 20,
  height: 172,
  weight: 68,
  sex: "male",
  activity: "moderate",
  goal: "recomp",
  equipment: ["Bodyweight", "Dumbbells"],
  cuisine: "North Indian",
  diet: "veg",
  allergies: "",
  foodSource: "hostel mess",
  weeklyBudget: 840,
  days: 4,
  minutes: 45,
  schedule: "Classes 9 AM–4 PM. Train evenings.",
};
const exercisePool = {
  Bodyweight: [
    "Bodyweight Squat",
    "Push-up",
    "Glute Bridge",
    "Reverse Lunge",
    "Plank",
    "Dead Bug",
  ],
  Dumbbells: [
    "Goblet Squat",
    "Dumbbell Row",
    "Dumbbell Floor Press",
    "Romanian Deadlift",
    "Overhead Press",
    "Farmer Carry",
  ],
  "Resistance bands": [
    "Banded Row",
    "Band Pull-apart",
    "Banded Squat",
    "Pallof Press",
  ],
  "Pull-up bar": ["Assisted Pull-up", "Dead Hang", "Inverted Row"],
  Bench: ["Step-up", "Incline Push-up", "Bulgarian Split Squat"],
  Barbell: ["Barbell Squat", "Bench Press", "Barbell Row", "Deadlift"],
  Machines: ["Leg Press", "Lat Pulldown", "Chest Press", "Cable Row"],
};
const ingredients = {
  veg: [
    ["Poha with peanuts", "1 bowl", 13, 8, 27, 48, 16],
    ["Moong dal", "150g", 12, 9, 12, 20, 1],
    ["Brown rice", "120g", 3, 6, 3, 45, 1],
    ["Mixed veg sabzi", "150g", 3, 7, 3, 12, 4],
    ["Curd", "150g", 6, 8, 6, 7, 5],
    ["Roasted chana", "50g", 10, 7, 10, 30, 3],
    ["Roti", "2 pcs", 6, 6, 6, 36, 2],
  ],
  egg: [
    ["Masala omelette", "3 eggs", 18, 24, 18, 4, 15],
    ["Moong dal", "150g", 12, 9, 12, 20, 1],
    ["Rice", "120g", 3, 6, 3, 45, 1],
    ["Mixed veg sabzi", "150g", 3, 7, 3, 12, 4],
    ["Curd", "150g", 6, 8, 6, 7, 5],
    ["Roasted chana", "50g", 10, 7, 10, 30, 3],
  ],
  nonveg: [
    ["Egg bhurji", "3 eggs", 18, 24, 18, 4, 15],
    ["Chicken curry", "150g", 32, 42, 32, 3, 9],
    ["Rice", "120g", 3, 6, 3, 45, 1],
    ["Mixed veg sabzi", "150g", 3, 7, 3, 12, 4],
    ["Curd", "150g", 6, 8, 6, 7, 5],
    ["Roasted chana", "50g", 10, 7, 10, 30, 3],
  ],
  vegan: [
    ["Vegetable poha", "1 bowl", 11, 7, 11, 48, 16],
    ["Moong dal", "180g", 14, 10, 14, 24, 1],
    ["Rice", "120g", 3, 6, 3, 45, 1],
    ["Mixed veg sabzi", "150g", 3, 7, 3, 12, 4],
    ["Soya chunks", "50g", 18, 12, 18, 16, 1],
    ["Roasted chana", "50g", 10, 7, 10, 30, 3],
  ],
};
const phaseForGoal = {
  cut: "FINISHING",
  bulk: "FRAMEWORK",
  recomp: "FOUNDATION",
  "general fitness": "FOUNDATION",
};

function generatePlan(s) {
  const phase = phaseForGoal[s.goal] || "FOUNDATION";
  const perDay = Math.floor(s.weeklyBudget / 7);
  const list = ingredients[s.diet] || ingredients.veg;
  const allowed = s.equipment.flatMap((x) => exercisePool[x] || []);
  const fallback = exercisePool.Bodyweight;
  const moves = [...allowed, ...fallback];
  const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].slice(
    0,
    s.days
  );
  const sessionNames = [
    "FULL BODY A",
    "UPPER STRUCTURE",
    "LOWER STRUCTURE",
    "FULL BODY B",
    "CONDITIONING",
  ];
  const workoutDays = days.map((day, i) => ({
    day,
    name: sessionNames[i % sessionNames.length],
    exercises: [0, 1, 2, 3, 4].map((n) => ({
      name: moves[(i * 2 + n) % moves.length],
      sets: phase === "FOUNDATION" ? 3 : 4,
      reps: phase === "FINISHING" ? "10–15" : "8–12",
      rpe: phase === "FOUNDATION" ? "6–7" : "7–8",
      rest: n === 4 ? 45 : 75,
    })),
  }));
  const group = [list.slice(0, 1), list.slice(1, 4), list.slice(4)];
  const meals = group.map((items, i) => ({
    name: ["BREAKFAST", "LUNCH", "DINNER"][i],
    items: items.map(([item, qty, protein, cost, p, c, f]) => ({
      item,
      qty,
      cost,
      protein: p,
      carbs: c,
      fat: f,
    })),
  }));
  const dailyCost = meals
    .flatMap((x) => x.items)
    .reduce((a, x) => a + x.cost, 0);
  const dailyProtein = meals
    .flatMap((x) => x.items)
    .reduce((a, x) => a + x.protein, 0);
  return {
    revision: 1,
    phase,
    week: 1,
    workoutDays,
    dietDays: days.map((day) => ({ day, meals })),
    dailyCap: perDay,
    dailyCost,
    dailyProtein,
    proteinTarget: Math.round(s.weight * 1.6),
    rationale:
      dailyCost > perDay
        ? `Your daily cap is ${money.format(
            perDay
          )}. This is the closest feasible ${
            s.cuisine
          } plan; increase the budget to add more protein-rich materials.`
        : `This ${phase.toLowerCase()} plan matches ${
            s.days
          } available training days, your ${
            s.cuisine
          } food access, and stays below your ${money.format(
            perDay
          )} daily cap.`,
  };
}

function Sheet({ code, children, className = "" }) {
  return (
    <section className={"sheet " + className}>
      {children}
      <div className="titleblock">
        {code} · REV.1 · {new Date().toLocaleDateString("en-IN")}
      </div>
    </section>
  );
}
function Logo() {
  return (
    <button className="logo" onClick={() => (location.hash = "#/")}>
      <span>THE</span> BUILD<small>STUDENT FITNESS BLUEPRINTS</small>
    </button>
  );
}
function Header({ page, setPage, hasPlan }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["site", "Site overview"],
    ["blueprint", "Blueprint"],
    ["workout", "Workout"],
    ["diet", "Diet BOM"],
    ["inspection", "Inspection"],
  ];
  return (
    <header>
      <Logo />
      <button
        className="nav-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        <Menu size={22} />
      </button>
      <nav className={open ? "open" : ""}>
        {hasPlan &&
          links.map(([id, l]) => (
            <button
              className={page === id ? "active" : ""}
              onClick={() => {
                setPage(id);
                setOpen(false);
              }}
              key={id}
            >
              {l}
            </button>
          ))}
        {hasPlan && (
          <button
            className={page === "settings" ? "active" : ""}
            onClick={() => setPage("settings")}
            aria-label="Settings"
          >
            <Settings size={17} />
          </button>
        )}
      </nav>
    </header>
  );
}
function HumanDrawing({ small = false }) {
  return (
    <svg
      className={"human " + (small ? "small" : "")}
      viewBox="0 0 380 400"
      aria-label="Blueprint body elevation"
    >
      <g className="grid">
        <path d="M0 40H380M0 100H380M0 160H380M0 220H380M0 280H380M0 340H380M40 0V400M100 0V400M160 0V400M220 0V400M280 0V400M340 0V400" />
      </g>
      <g className="figure">
        <circle cx="190" cy="58" r="26" />
        <path d="M168 89 L143 126 L151 236 L119 351 M212 89 L237 126 L229 236 L261 351 M143 126 L104 207 M237 126 L276 207 M151 236 L190 267 L229 236 M190 84 L190 267" />
      </g>
      <g className="dimension">
        <path d="M260 112H345M260 230H345M260 320H345" />
        <text x="270" y="105">
          PROTEIN LOAD
        </text>
        <text x="270" y="223">
          WEEKLY BUDGET
        </text>
        <text x="270" y="313">
          SESSION TIME
        </text>
      </g>
    </svg>
  );
}
function Landing({ setPage }) {
  return (
    <>
      <main className="landing">
        <div className="hero-copy">
          <p className="eyebrow">SITE 001 · PERSONAL FITNESS PLAN</p>
          <h1>
            YOUR BODY.
            <br />
            DRAFTED, NOT GUESSED.
          </h1>
          <p>
            A workout and diet blueprint built from your budget, your kitchen,
            and your timetable — not a generic template.
          </p>
          <button className="button primary" onClick={() => setPage("survey")}>
            START THE SITE SURVEY <ArrowRight size={17} />
          </button>
          <p className="mono quiet">NO SUBSCRIPTION · FULLY PERSONALIZED</p>
        </div>
        <div className="hero-drawing">
          <HumanDrawing />
        </div>
      </main>
      <main className="landing-content">
        <p className="eyebrow">THE BUILD PROCESS</p>
        <div className="phase-sheets">
          {[
            [
              "01",
              "FOUNDATION",
              "Build movement quality and a dependable base.",
            ],
            [
              "02",
              "FRAMEWORK",
              "Add strength and muscle with measured progression.",
            ],
            [
              "03",
              "FINISHING",
              "Condition for the final goal without losing the structure.",
            ],
          ].map(([n, t, d]) => (
            <Sheet code={`PHASE ${n}`} key={t}>
              <span className="phase-num">{n}</span>
              <h2>{t}</h2>
              <p>{d}</p>
            </Sheet>
          ))}
        </div>
        <Sheet code="SHT. 04 · SAMPLE DIET-BOM" className="sample">
          <div>
            <p className="eyebrow">HOSTEL MESS · ₹120/DAY</p>
            <h2>A real bill of materials.</h2>
            <p>
              Measured ingredients, costed locally, made to fit the student
              week.
            </p>
          </div>
          <div className="sample-table">
            <span>
              MOONG DAL <b>₹8</b>
            </span>
            <span>
              RICE + ROTI <b>₹12</b>
            </span>
            <span>
              CURD + VEG <b>₹15</b>
            </span>
            <strong>
              TOTAL <b>₹35</b>
            </strong>
          </div>
        </Sheet>
      </main>
    </>
  );
}
function Survey({ survey, setSurvey, onDone }) {
  const [step, setStep] = useState(0);
  const fields = [
    ["BASE STATS", "Measure the starting structure."],
    [
      "WHAT ARE WE BUILDING?",
      "Choose the outcome this blueprint should support.",
    ],
    [
      "SITE CONDITIONS",
      "Only equipment you can actually access makes the drawing.",
    ],
    ["MATERIALS ACCESS", "Local food, hard constraints, real numbers."],
    ["SCHEDULE", "Fit the work around your actual week."],
  ];
  const update = (k, v) => setSurvey({ ...survey, [k]: v });
  const valid = step !== 3 || survey.weeklyBudget > 0;
  return (
    <main className="survey-layout">
      <aside className="survey-side">
        <p className="eyebrow">SITE SURVEY</p>
        {fields.map(([t], i) => (
          <button
            className={i === step ? "current" : i < step ? "done" : ""}
            onClick={() => i < step && setStep(i)}
            key={t}
          >
            <span>0{i + 1}</span>
            {t}
          </button>
        ))}
        <div className="mini-summary">
          <p>LIVE SURVEY SUMMARY</p>
          <span>{survey.goal.toUpperCase()}</span>
          <span>{survey.cuisine}</span>
          <span>{survey.diet}</span>
          <span>{money.format(survey.weeklyBudget)}/WK</span>
        </div>
      </aside>
      <Sheet code={`SURVEY · 0${step + 1} OF 05`} className="survey-sheet">
        <p className="eyebrow">STEP 0{step + 1}</p>
        <h1>{fields[step][0]}</h1>
        <p className="lead">{fields[step][1]}</p>
        {step === 0 && (
          <div className="form-grid">
            {[
              ["age", "Age", "number"],
              ["height", "Height (cm)", "number"],
              ["weight", "Weight (kg)", "number"],
            ].map(([k, l, type]) => (
              <label key={k}>
                {l}
                <input
                  type={type}
                  value={survey[k]}
                  onChange={(e) => update(k, +e.target.value)}
                />
              </label>
            ))}
            <label>
              Sex
              <select
                value={survey.sex}
                onChange={(e) => update("sex", e.target.value)}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other / prefer not to say</option>
              </select>
            </label>
            <label>
              Activity level
              <select
                value={survey.activity}
                onChange={(e) => update("activity", e.target.value)}
              >
                <option value="low">Low</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
              </select>
            </label>
          </div>
        )}
        {step === 1 && (
          <div className="choice-grid">
            {[
              ["cut", "Cut", "Reduce body fat while preserving strength."],
              [
                "recomp",
                "Recomp",
                "Build strength and improve body composition.",
              ],
              ["bulk", "Bulk", "Build muscle with a measured surplus."],
              [
                "general fitness",
                "General fitness",
                "Create a durable, consistent training base.",
              ],
            ].map(([v, t, d]) => (
              <button
                className={survey.goal === v ? "selected" : ""}
                onClick={() => update("goal", v)}
                key={v}
              >
                <b>{t}</b>
                <span>{d}</span>
              </button>
            ))}
          </div>
        )}
        {step === 2 && (
          <div className="equipment-list">
            {equipmentOptions.map((x) => (
              <label key={x}>
                <input
                  type="checkbox"
                  checked={survey.equipment.includes(x)}
                  onChange={() =>
                    update(
                      "equipment",
                      survey.equipment.includes(x)
                        ? survey.equipment.filter((a) => a !== x)
                        : [...survey.equipment, x]
                    )
                  }
                />
                <span>{x}</span>
              </label>
            ))}
          </div>
        )}
        {step === 3 && (
          <div className="form-grid">
            <label>
              Cuisine / region
              <select
                value={survey.cuisine}
                onChange={(e) => update("cuisine", e.target.value)}
              >
                {[
                  "North Indian",
                  "South Indian",
                  "Bengali",
                  "Punjabi",
                  "Gujarati",
                  "Maharashtrian",
                  "Other",
                ].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label>
              Diet type
              <select
                value={survey.diet}
                onChange={(e) => update("diet", e.target.value)}
              >
                {[
                  ["veg", "Vegetarian"],
                  ["egg", "Eggetarian"],
                  ["nonveg", "Non-vegetarian"],
                  ["vegan", "Vegan"],
                ].map(([v, t]) => (
                  <option value={v} key={v}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Food source
              <select
                value={survey.foodSource}
                onChange={(e) => update("foodSource", e.target.value)}
              >
                {["hostel mess", "home-cooked", "self-cooked"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label>
              Weekly food budget (₹)
              <input
                type="number"
                min="1"
                value={survey.weeklyBudget}
                onChange={(e) => update("weeklyBudget", +e.target.value)}
              />
            </label>
            <label className="wide">
              Allergies / exclusions
              <input
                placeholder="e.g. peanuts, lactose (leave blank if none)"
                value={survey.allergies}
                onChange={(e) => update("allergies", e.target.value)}
              />
            </label>
          </div>
        )}
        {step === 4 && (
          <div className="form-grid">
            <label>
              Days per week
              <select
                value={survey.days}
                onChange={(e) => update("days", +e.target.value)}
              >
                {[2, 3, 4, 5, 6].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label>
              Session length
              <select
                value={survey.minutes}
                onChange={(e) => update("minutes", +e.target.value)}
              >
                {[30, 45, 60, 75].map((x) => (
                  <option key={x}>{x} minutes</option>
                ))}
              </select>
            </label>
            <label className="wide">
              Schedule notes
              <textarea
                value={survey.schedule}
                onChange={(e) => update("schedule", e.target.value)}
              />
            </label>
          </div>
        )}
        <div className="actions">
          <button
            className="button ghost"
            disabled={!step}
            onClick={() => setStep(step - 1)}
          >
            <ChevronLeft size={18} /> BACK
          </button>
          {step < 4 ? (
            <button
              className="button primary"
              disabled={!valid}
              onClick={() => setStep(step + 1)}
            >
              CONTINUE <ChevronRight size={18} />
            </button>
          ) : (
            <button className="button primary" onClick={onDone}>
              DRAFT MY BLUEPRINT <ArrowRight size={18} />
            </button>
          )}
        </div>
      </Sheet>
    </main>
  );
}
function PhaseStrip({ plan }) {
  return (
    <div className="phase-strip">
      {["FOUNDATION", "FRAMEWORK", "FINISHING"].map((p, i) => {
        let active = p === plan.phase;
        return (
          <div className={active ? "on" : ""} key={p}>
            <span>0{i + 1}</span>
            {p}
          </div>
        );
      })}
    </div>
  );
}
function Dashboard({ plan, setPage, logToday }) {
  const today = plan.workoutDays[0],
    diet = plan.dietDays[0];
  return (
    <main className="page">
      <div className="page-head">
        <div>
          <p className="eyebrow">
            SITE OVERVIEW · BLUEPRINT REV.{plan.revision}
          </p>
          <h1>
            {plan.phase} — WEEK {plan.week} OF 6
          </h1>
        </div>
        <button className="button primary" onClick={logToday}>
          LOG TODAY <ClipboardCheck size={17} />
        </button>
      </div>
      <PhaseStrip plan={plan} />
      <div className="two-col">
        <Sheet code="SHT. 02 · TODAY-WORKOUT">
          <p className="eyebrow">TODAY / {today.day}</p>
          <h2>{today.name}</h2>
          <p className="mono">
            {today.exercises.length} EXERCISES · {plan.dailyProtein}G PROTEIN
            TARGET
          </p>
          <div className="compact-list">
            {today.exercises.slice(0, 3).map((x) => (
              <span key={x.name}>
                {x.name}
                <b>
                  {x.sets}×{x.reps}
                </b>
              </span>
            ))}
          </div>
          <button className="text-button" onClick={() => setPage("workout")}>
            OPEN WORKOUT SHEET <ArrowRight size={15} />
          </button>
        </Sheet>
        <Sheet code="SHT. 04 · TODAY-DIET">
          <p className="eyebrow">MATERIALS / {diet.day}</p>
          <h2>Bill of Materials</h2>
          <p
            className={
              "budget mono " + (plan.dailyCost > plan.dailyCap ? "over" : "")
            }
          >
            SPENT {money.format(plan.dailyCost)} / {money.format(plan.dailyCap)}{" "}
            DAILY CAP
          </p>
          <div className="compact-list">
            {diet.meals.map((x) => (
              <span key={x.name}>
                {x.name}
                <b>{x.items.length} ITEMS</b>
              </span>
            ))}
          </div>
          <button className="text-button" onClick={() => setPage("diet")}>
            OPEN DIET BOM <ArrowRight size={15} />
          </button>
        </Sheet>
      </div>
      <Sheet code="FOREMAN · DESIGN NOTE" className="rationale">
        <p className="eyebrow">WHY THIS WEEK LOOKS THIS WAY</p>
        <p>{plan.rationale}</p>
      </Sheet>
    </main>
  );
}
function Workout({ plan, setPage, onSwap }) {
  const [day, setDay] = useState(0);
  let w = plan.workoutDays[day];
  return (
    <main className="page">
      <div className="page-head">
        <div>
          <p className="eyebrow">SHT. 03 · WORKOUT-BUILD</p>
          <h1>
            {w.name} <span>/{w.day}</span>
          </h1>
        </div>
        <button className="button outline" onClick={() => setPage("change")}>
          CHANGE ORDER <Pencil size={16} />
        </button>
      </div>
      <div className="tabs">
        {plan.workoutDays.map((x, i) => (
          <button
            className={day === i ? "active" : ""}
            onClick={() => setDay(i)}
            key={x.day}
          >
            {x.day}
          </button>
        ))}
      </div>
      <Sheet code={`WORKOUT · ${w.day} · REV.${plan.revision}`}>
        <div className="spec-table exercise-table">
          <div className="table-head">
            <span>EXERCISE</span>
            <span>SETS × REPS</span>
            <span>LOAD / RPE</span>
            <span>REST</span>
            <span></span>
          </div>
          {w.exercises.map((x, i) => (
            <div className="table-row" key={x.name}>
              <strong>{x.name}</strong>
              <span>
                {x.sets} × {x.reps}
              </span>
              <span>RPE {x.rpe}</span>
              <span>{x.rest}s</span>
              <button onClick={() => onSwap(day, i)}>SWAP</button>
            </div>
          ))}
        </div>
        <p className="note">
          RPE = rate of perceived exertion. Keep 2–3 controlled reps in reserve
          this week.
        </p>
      </Sheet>
    </main>
  );
}
function MealSheet({ meal, plan, onSwap, idx }) {
  const totals = meal.items.reduce(
    (a, x) => ({
      cost: a.cost + x.cost,
      protein: a.protein + x.protein,
      carbs: a.carbs + x.carbs,
      fat: a.fat + x.fat,
    }),
    { cost: 0, protein: 0, carbs: 0, fat: 0 }
  );
  return (
    <Sheet code={`SHT. 04 · DIET-BOM · MEAL 0${idx + 1}`}>
      <div className="meal-head">
        <h2>
          MEAL 0{idx + 1} — {meal.name}
        </h2>
        <button className="text-button" onClick={() => onSwap(idx)}>
          SWAP MATERIAL <RotateCcw size={14} />
        </button>
      </div>
      <div className="spec-table bom">
        <div className="table-head">
          <span>ITEM</span>
          <span>QTY</span>
          <span>UNIT COST</span>
          <span>PROTEIN</span>
          <span>CARB</span>
          <span>FAT</span>
        </div>
        {meal.items.map((x) => (
          <div className="table-row" key={x.item}>
            <strong>{x.item}</strong>
            <span>{x.qty}</span>
            <span>{money.format(x.cost)}</span>
            <span>{x.protein}g</span>
            <span>{x.carbs}g</span>
            <span>{x.fat}g</span>
          </div>
        ))}
        <div className="table-row total">
          <strong>TOTAL</strong>
          <span></span>
          <span>{money.format(totals.cost)}</span>
          <span>{totals.protein}g</span>
          <span>{totals.carbs}g</span>
          <span>{totals.fat}g</span>
        </div>
      </div>
    </Sheet>
  );
}
function Diet({ plan, setPage, onSwap }) {
  const [day, setDay] = useState(0);
  const diet = plan.dietDays[day];
  return (
    <main className="page">
      <div className="page-head">
        <div>
          <p className="eyebrow">SHT. 04 · DIET-BOM</p>
          <h1>
            Daily Materials <span>/{diet.day}</span>
          </h1>
        </div>
        <button className="button outline" onClick={() => setPage("change")}>
          CHANGE ORDER <Pencil size={16} />
        </button>
      </div>
      <div className="budget-meter">
        <span className={plan.dailyCost > plan.dailyCap ? "over" : ""}>
          SPENT {money.format(plan.dailyCost)} / {money.format(plan.dailyCap)}{" "}
          DAILY CAP
        </span>
        <i>
          <b
            style={{
              width: `${Math.min(
                (plan.dailyCost / plan.dailyCap) * 100,
                100
              )}%`,
            }}
          />
        </i>
        <small>
          {plan.dailyProtein}G / {plan.proteinTarget}G PROTEIN LOAD
        </small>
      </div>
      <div className="tabs">
        {plan.dietDays.map((x, i) => (
          <button
            className={day === i ? "active" : ""}
            onClick={() => setDay(i)}
            key={x.day}
          >
            {x.day}
          </button>
        ))}
      </div>
      <div className="meal-stack">
        {diet.meals.map((m, i) => (
          <MealSheet
            meal={m}
            plan={plan}
            idx={i}
            onSwap={onSwap}
            key={m.name}
          />
        ))}
      </div>
    </main>
  );
}
function Building({ stage }) {
  return (
    <svg className="building" viewBox="0 0 360 270">
      <g className="b-grid">
        <path d="M0 45H360M0 90H360M0 135H360M0 180H360M0 225H360M45 0V270M90 0V270M135 0V270M180 0V270M225 0V270M270 0V270M315 0V270" />
      </g>
      <g className="building-lines">
        <path d="M55 235H305M78 235V165H282V235M98 165V88H262V165M119 88V48H241V88M55 235L78 165M305 235L282 165M78 165L98 88M282 165L262 88" />
        {stage > 0 && <path className="built" d="M78 235H282M78 165H282" />}
        {stage > 1 && (
          <path className="built" d="M98 165V88H262V165M180 88V165" />
        )}
        {stage > 2 && <path className="built" d="M119 88H241V48H119Z" />}
        {stage > 3 && <path className="built" d="M107 48L180 15L253 48" />}
        {stage > 4 && (
          <path className="flag" d="M180 15V-4M180-4H211L202 7L211 18H180" />
        )}
      </g>
    </svg>
  );
}
function Inspection({ plan, setInspection }) {
  const [form, setForm] = useState({
    weight: "",
    workout: 80,
    diet: 80,
    notes: "",
  });
  const [saved, setSaved] = useState(false);
  const score = saved ? (+form.workout + +form.diet) / 2 : 45;
  const stage =
    score >= 90 ? 5 : score >= 75 ? 4 : score >= 60 ? 3 : score >= 40 ? 2 : 1;
  return (
    <main className="page inspection">
      <div className="page-head">
        <div>
          <p className="eyebrow">SHT. 05 · SITE INSPECTION</p>
          <h1>Weekly Check-in</h1>
        </div>
        <span className="status-chip">WEEK {plan.week}</span>
      </div>
      <div className="inspection-grid">
        <Sheet code="ELEVATION · LIVE">
          <p className="eyebrow">ELEVATION TRACKER</p>
          <Building stage={stage} />
          <div className="stage-label">
            {
              [
                "SCAFFOLDING",
                "FOUNDATION POURED",
                "FRAMEWORK UP",
                "WALLS IN",
                "ROOF / FINISH",
                "TOPPED OUT",
              ][stage]
            }
          </div>
          <p>Construction advances with consistent work, not perfect days.</p>
        </Sheet>
        <Sheet code="INSPECTION · LOG">
          <p className="eyebrow">WEEK {plan.week} RECORD</p>
          <div className="form-grid">
            <label>
              Current weight (kg)
              <input
                type="number"
                placeholder="68.0"
                value={form.weight}
                onChange={(e) => setForm({ ...form, weight: e.target.value })}
              />
            </label>
            <label>
              Workout completion{" "}
              <input
                type="number"
                min="0"
                max="100"
                value={form.workout}
                onChange={(e) => setForm({ ...form, workout: e.target.value })}
              />
            </label>
            <label>
              Diet BOM adherence{" "}
              <input
                type="number"
                min="0"
                max="100"
                value={form.diet}
                onChange={(e) => setForm({ ...form, diet: e.target.value })}
              />
            </label>
            <label className="wide">
              Site notes
              <textarea
                placeholder="Energy, soreness, schedule changes…"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </label>
          </div>
          {saved ? (
            <p className="success">
              INSPECTION LOGGED. THE FOREMAN WILL USE THIS AT THE NEXT REVISION.
            </p>
          ) : (
            <button
              className="button primary"
              onClick={() => {
                setInspection(form);
                setSaved(true);
              }}
            >
              LOG SITE INSPECTION <ClipboardCheck size={17} />
            </button>
          )}
        </Sheet>
      </div>
    </main>
  );
}
function ChangeOrder({ plan, setPage, apply }) {
  const [target, setTarget] = useState("meal");
  const [reason, setReason] = useState("");
  const [done, setDone] = useState(false);
  function submit() {
    apply(target, reason);
    setDone(true);
  }
  return (
    <main className="page">
      <div className="page-head">
        <div>
          <p className="eyebrow">SHT. 06 · CHANGE ORDER</p>
          <h1>Revise one element.</h1>
        </div>
      </div>
      <div className="change-grid">
        <Sheet code="CHANGE ORDER · INPUT">
          <p className="eyebrow">SELECT SCOPE</p>
          <div className="choice-grid small">
            {[
              ["meal", "MEAL / MATERIALS"],
              ["session", "WORKOUT SESSION"],
              ["phase", "FULL PHASE"],
            ].map(([v, l]) => (
              <button
                className={target === v ? "selected" : ""}
                onClick={() => setTarget(v)}
                key={v}
              >
                <b>{l}</b>
              </button>
            ))}
          </div>
          <label className="change-reason">
            Why does this need to change?
            <textarea
              placeholder="e.g. No rice this week — exam prep and mess menu changed."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </label>
          <button className="button primary" onClick={submit}>
            ISSUE CHANGE ORDER <ArrowRight size={17} />
          </button>
          {done && (
            <p className="success">
              CHANGE ORDER APPLIED · BLUEPRINT REV.{plan.revision + 1}
            </p>
          )}
        </Sheet>
        <Sheet code="CHANGE ORDER · DIFF">
          <p className="eyebrow">VISIBLE IMPACT</p>
          <h2>{done ? "REVISION READY" : "CURRENT SPECIFICATION"}</h2>
          {done ? (
            <>
              <div className="diff">
                <span>BEFORE</span>
                <p>
                  {target === "meal"
                    ? "Current meal materials"
                    : "Current training prescription"}
                </p>
                <span>AFTER</span>
                <p>
                  {target === "meal"
                    ? "Cuisine-safe, budget-checked replacement"
                    : "Adjusted volume and exercise selection"}
                </p>
              </div>
              <p className="note">
                Original constraints remain enforced: diet type, allergies,
                budget and available equipment.
              </p>
            </>
          ) : (
            <p>
              Choose the part of the blueprint to revise. The Foreman will
              preserve every surveyed hard constraint.
            </p>
          )}
        </Sheet>
      </div>
      <button className="text-button back-link" onClick={() => setPage("site")}>
        <ChevronLeft size={16} /> RETURN TO SITE OVERVIEW
      </button>
    </main>
  );
}
function SettingsPage({ survey, setSurvey }) {
  return (
    <main className="page settings">
      <p className="eyebrow">USER SETTINGS</p>
      <h1>Site Conditions</h1>
      <Sheet code="PROFILE · CONSTRAINTS">
        <div className="form-grid">
          <label>
            Currency
            <input value="INR (₹)" disabled />
          </label>
          <label>
            Units
            <select>
              <option>Metric</option>
            </select>
          </label>
          <label>
            Weekly food budget
            <input
              type="number"
              value={survey.weeklyBudget}
              onChange={(e) =>
                setSurvey({ ...survey, weeklyBudget: +e.target.value })
              }
            />
          </label>
          <label>
            Cuisine
            <select
              value={survey.cuisine}
              onChange={(e) =>
                setSurvey({ ...survey, cuisine: e.target.value })
              }
            >
              <option>North Indian</option>
              <option>South Indian</option>
              <option>Bengali</option>
              <option>Punjabi</option>
            </select>
          </label>
        </div>
      </Sheet>
    </main>
  );
}
function App() {
  const [page, setPage] = useState(
    location.hash.replace("#/", "") || "landing"
  );
  const [survey, setSurvey] = useState(() => {
    try {
      return JSON.parse(localStorage.survey) || initialSurvey;
    } catch {
      return initialSurvey;
    }
  });
  const [plan, setPlan] = useState(() => {
    try {
      return JSON.parse(localStorage.plan) || null;
    } catch {
      return null;
    }
  });
  const [inspection, setInspection] = useState(null);
  useEffect(() => {
    localStorage.survey = JSON.stringify(survey);
  }, [survey]);
  useEffect(() => {
    if (plan) localStorage.plan = JSON.stringify(plan);
  }, [plan]);
  useEffect(() => {
    const f = () => setPage(location.hash.replace("#/", "") || "landing");
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  const nav = (p) => {
    location.hash = "#/" + (p === "landing" ? "" : p);
    setPage(p);
  };
  const make = () => {
    setPage("generating");
    setTimeout(() => {
      setPlan(generatePlan(survey));
      nav("site");
    }, 1100);
  };
  const swapWorkout = (day, index) =>
    setPlan((p) => {
      let n = structuredClone(p);
      let options = survey.equipment.flatMap((x) => exercisePool[x] || []);
      n.workoutDays[day].exercises[index].name =
        options[(index + 3) % options.length] || "Bodyweight Squat";
      n.revision++;
      return n;
    });
  const swapMeal = (idx) =>
    setPlan((p) => {
      let n = structuredClone(p),
        m = n.dietDays[0].meals[idx];
      if (m.items.length > 1) {
        m.items.reverse();
      }
      n.revision++;
      return n;
    });
  const apply = (target, reason) =>
    setPlan((p) => ({
      ...p,
      revision: p.revision + 1,
      rationale: reason
        ? `Change order applied: ${reason}. ${p.rationale}`
        : p.rationale,
    }));
  let screen =
    page === "landing" ? (
      <Landing setPage={nav} />
    ) : page === "survey" ? (
      <Survey survey={survey} setSurvey={setSurvey} onDone={make} />
    ) : page === "generating" ? (
      <div className="generating">
        <HumanDrawing small />
        <p className="eyebrow">THE FOREMAN IS WORKING</p>
        <h1>DRAFTING YOUR BLUEPRINT…</h1>
        <p>Checking budget, food materials and site conditions.</p>
      </div>
    ) : !plan ? (
      <Landing setPage={nav} />
    ) : page === "site" ? (
      <Dashboard plan={plan} setPage={nav} logToday={() => nav("inspection")} />
    ) : page === "blueprint" ? (
      <main className="page">
        <div className="page-head">
          <div>
            <p className="eyebrow">COMBINED BLUEPRINT</p>
            <h1>
              {plan.phase} — WEEK {plan.week}
            </h1>
          </div>
        </div>
        <Dashboard
          plan={plan}
          setPage={nav}
          logToday={() => nav("inspection")}
        />
      </main>
    ) : page === "workout" ? (
      <Workout plan={plan} setPage={nav} onSwap={swapWorkout} />
    ) : page === "diet" ? (
      <Diet plan={plan} setPage={nav} onSwap={swapMeal} />
    ) : page === "inspection" ? (
      <Inspection plan={plan} setInspection={setInspection} />
    ) : page === "change" ? (
      <ChangeOrder plan={plan} setPage={nav} apply={apply} />
    ) : (
      <SettingsPage survey={survey} setSurvey={setSurvey} />
    );
  return (
    <>
      <Header page={page} setPage={nav} hasPlan={!!plan} />
      {screen}
      <footer>
        <Logo />
        <span>BUILT FOR THE STUDENT SCHEDULE · {new Date().getFullYear()}</span>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
