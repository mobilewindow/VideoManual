const fs = require("fs");
const base = "C:/Users/gmcc/OneDrive/文档/VideoManual";
let css = fs.readFileSync(base + "/src/styles.css", "utf-8");

// Find the .machine block boundaries
const machineStart = css.indexOf("\n.machine {");
const casterRightEnd = css.indexOf(".caster.right {");
// Find the closing } of .caster.right
const bracketEnd = css.indexOf("}", css.indexOf("}", css.indexOf("{", casterRightEnd) + 1) + 1);

// Remove the old .machine through .caster.right sections
css = css.substring(0, machineStart) + css.substring(bracketEnd + 1);

// Now build the new 3D CSS and insert
const newMachine = `

/* ===== 3D 仿真制氧机 ===== */
.machine {
  position: relative;
  width: 270px;
  height: 500px;
  margin: 0 auto;
  border-radius: 28px 28px 22px 22px;
  background:
    linear-gradient(135deg, #ffffff 0%, #e8edf2 28%, #d0d8e0 55%, #c2cdd6 78%, #b8c4cf 100%);
  border: 3px solid #eef2f6;
  box-shadow:
    0 1px 2px rgba(0,0,0,.06),
    0 2px 6px rgba(0,0,0,.08),
    0 8px 18px rgba(0,0,0,.12),
    0 20px 50px rgba(0,0,0,.18),
    0 40px 80px rgba(0,0,0,.15),
    inset 4px 0 18px rgba(255,255,255,.6),
    inset -6px 0 24px rgba(0,0,0,.08),
    inset 0 4px 12px rgba(255,255,255,.5),
    inset 0 -4px 16px rgba(0,0,0,.1);
  transform:
    perspective(800px)
    rotateX(6deg)
    rotateY(-3deg);
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.machine::before {
  content: "";
  position: absolute;
  inset: 6px;
  border-radius: 24px 24px 18px 18px;
  background:
    linear-gradient(160deg, rgba(255,255,255,.3) 0%, transparent 40%, transparent 70%, rgba(0,0,0,.04) 100%);
  pointer-events: none;
  z-index: 2;
}

.machine::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 60%;
  border-radius: 0 0 22px 22px;
  background: linear-gradient(to top, rgba(0,0,0,.06) 0%, transparent 100%);
  pointer-events: none;
}

.machine-hero {
  transform:
    perspective(800px)
    rotateX(6deg)
    rotateY(-16deg)
    scale(1.05);
}

.machine-hero:hover {
  transform:
    perspective(800px)
    rotateX(2deg)
    rotateY(-8deg)
    scale(1.08);
}

.machine-top {
  position: relative;
  z-index: 1;
  height: 76px;
  display: grid;
  place-items: center;
  border-bottom: 1px solid rgba(0,0,0,.08);
  font-weight: 900;
  font-size: 16px;
  color: #2c5282;
  letter-spacing: 1px;
  background:
    linear-gradient(180deg, rgba(255,255,255,.5) 0%, rgba(255,255,255,.15) 50%, transparent 100%);
  border-radius: 28px 28px 0 0;
}

.display {
  position: relative;
  z-index: 1;
  width: 190px;
  height: 88px;
  margin: 22px auto 12px;
  border-radius: 10px;
  background: linear-gradient(180deg, #1a2535 0%, #0d1520 100%);
  box-shadow:
    inset 0 2px 8px rgba(0,0,0,.6),
    inset 0 -1px 3px rgba(255,255,255,.05),
    0 2px 4px rgba(0,0,0,.2);
  overflow: hidden;
}

.display::after {
  content: "";
  position: absolute;
  inset: 4px;
  border-radius: 6px;
  border: 1px solid rgba(255,255,255,.06);
  pointer-events: none;
}

.screen {
  position: absolute;
  left: 18px;
  top: 18px;
  color: #88f5ff;
  font-size: 34px;
  font-weight: 900;
  text-shadow: 0 0 12px rgba(136, 245, 255, .5);
  font-family: "Courier New", monospace;
  z-index: 3;
}

.light {
  position: absolute;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  right: 18px;
  z-index: 3;
  border: 2px solid rgba(0,0,0,.3);
}

.light.green  { top: 12px; background: #31d158; color: #31d158; box-shadow: 0 0 12px rgba(49,209,88,.6); }
.light.yellow { top: 30px; background: #ffd166; color: #ffd166; box-shadow: 0 0 12px rgba(255,209,102,.6); }
.light.red    { top: 48px; background: #ef476f; color: #ef476f; box-shadow: 0 0 12px rgba(239,71,111,.6); }
.light.white  { top: 66px; background: #f7f7f7; color: #f7f7f7; box-shadow: 0 0 8px rgba(247,247,247,.4); }

.buttons {
  position: relative;
  z-index: 1;
  width: 198px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.buttons button {
  height: 38px;
  border: 0;
  border-radius: 10px;
  background: linear-gradient(180deg, #f0f3f6 0%, #dce3e9 100%);
  color: #14213d;
  font-size: 13px;
  font-weight: 800;
  box-shadow:
    0 3px 0 #bcc5ce,
    0 2px 6px rgba(0,0,0,.12),
    inset 0 1px 0 rgba(255,255,255,.7);
  transition: transform 0.1s, box-shadow 0.1s;
  cursor: pointer;
}

.buttons button:active {
  transform: translateY(2px);
  box-shadow:
    0 1px 0 #bcc5ce,
    0 1px 3px rgba(0,0,0,.1),
    inset 0 1px 0 rgba(255,255,255,.5);
}

.buttons button:last-child {
  grid-column: 1 / -1;
  background: linear-gradient(180deg, #00c4d4 0%, #00838f 100%);
  color: #fff;
  box-shadow:
    0 3px 0 #005f6b,
    0 2px 8px rgba(0, 131, 143, .35);
}

.buttons button:last-child:active {
  box-shadow:
    0 1px 0 #005f6b,
    0 1px 4px rgba(0, 131, 143, .25);
}

.flow {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 28px auto 0;
  color: #005f8a;
  font-weight: 900;
  font-size: 15px;
}

.vents {
  position: absolute;
  left: 44px;
  right: 44px;
  bottom: 62px;
  height: 60px;
  border-radius: 8px;
  background:
    linear-gradient(180deg, rgba(0,0,0,.15) 0%, rgba(0,0,0,.08) 50%, rgba(0,0,0,.12) 100%);
  box-shadow: inset 0 2px 6px rgba(0,0,0,.2);
}

.vents::after {
  content: "";
  position: absolute;
  inset: 6px 8px;
  background: repeating-linear-gradient(90deg, rgba(0,0,0,.25) 0 6px, transparent 6px 14px);
  border-radius: 4px;
}

.caster {
  position: absolute;
  bottom: -16px;
  width: 46px;
  height: 32px;
  border-radius: 12px 12px 18px 18px;
  background: linear-gradient(180deg, #3a4555 0%, #222a33 100%);
  box-shadow:
    0 4px 10px rgba(0,0,0,.25),
    inset 0 1px 0 rgba(255,255,255,.1);
}

.caster::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 4px;
  transform: translateX(-50%);
  width: 28px;
  height: 8px;
  border-radius: 4px;
  background: rgba(0,0,0,.3);
}

.caster.left  { left: 42px; }
.caster.right { right: 42px; }
`;

css += newMachine;
fs.writeFileSync(base + "/src/styles.css", css, "utf-8");
console.log("3D CSS injected. File size:", css.length, "chars");
