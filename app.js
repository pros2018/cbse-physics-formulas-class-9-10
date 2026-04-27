const formulas = [
  f("9", "Motion", "Speed", "speed = distance / time", "speed: rate of motion, distance: path length, time: duration", "Use this when only total path length and total time are important.", "Speed compares how much distance is covered in each unit of time.", "If a cyclist covers 120 m in 10 s, speed = 12 m/s.", "speed", [["distance", 120, 0, 300, "m"], ["time", 10, 1, 60, "s"]]),
  f("9", "Motion", "Velocity", "velocity = displacement / time", "velocity: speed in a given direction, displacement: shortest directed change in position", "Use velocity when direction matters.", "Velocity tells the directed displacement completed per unit time.", "Displacement 50 m east in 5 s gives velocity = 10 m/s east.", "speed", [["displacement", 50, -150, 150, "m"], ["time", 5, 1, 60, "s"]]),
  f("9", "Motion", "Acceleration", "a = (v - u) / t", "a: acceleration, u: initial velocity, v: final velocity, t: time", "Use this to measure how fast velocity changes.", "Acceleration is the change in velocity divided by the time taken.", "u = 0 m/s, v = 20 m/s, t = 5 s, so a = 4 m/s^2.", "motion", [["u", 0, 0, 60, "m/s"], ["v", 20, 0, 80, "m/s"], ["time", 5, 1, 30, "s"]]),
  f("9", "Motion", "First Equation of Motion", "v = u + at", "u: initial velocity, v: final velocity, a: acceleration, t: time", "Find final velocity under uniform acceleration.", "It rearranges acceleration = change in velocity / time.", "u = 5 m/s, a = 2 m/s^2, t = 4 s, so v = 13 m/s.", "motion", [["u", 5, 0, 60, "m/s"], ["a", 2, -10, 10, "m/s^2"], ["time", 4, 1, 30, "s"]]),
  f("9", "Motion", "Second Equation of Motion", "s = ut + (1/2)at^2", "s: displacement, u: initial velocity, a: acceleration, t: time", "Find displacement when motion has uniform acceleration.", "Displacement equals the area under a velocity-time graph.", "u = 0, a = 2 m/s^2, t = 5 s, so s = 25 m.", "motion", [["u", 0, 0, 50, "m/s"], ["a", 2, 0, 10, "m/s^2"], ["time", 5, 1, 20, "s"]]),
  f("9", "Motion", "Third Equation of Motion", "v^2 - u^2 = 2as", "u: initial velocity, v: final velocity, a: acceleration, s: displacement", "Connect velocity and displacement when time is not given.", "It follows by removing time from the first two equations of motion.", "u = 0, a = 2 m/s^2, s = 25 m, so v = 10 m/s.", "motion", [["u", 0, 0, 50, "m/s"], ["a", 2, 0, 10, "m/s^2"], ["s", 25, 0, 200, "m"]]),
  f("9", "Force and Laws of Motion", "Momentum", "p = mv", "p: momentum, m: mass, v: velocity", "Momentum describes the quantity of motion in a body.", "A heavier or faster object is harder to stop, so both mass and velocity matter.", "m = 4 kg, v = 3 m/s, so p = 12 kg m/s.", "motion", [["mass", 4, 0, 50, "kg"], ["velocity", 3, -30, 30, "m/s"]]),
  f("9", "Force and Laws of Motion", "Newton's Second Law", "F = ma", "F: force, m: mass, a: acceleration", "Find force needed to produce acceleration.", "Force is proportional to change in momentum; for constant mass, that becomes ma.", "m = 10 kg, a = 2 m/s^2, so F = 20 N.", "force", [["mass", 10, 0, 80, "kg"], ["acceleration", 2, -10, 10, "m/s^2"]]),
  f("9", "Gravitation", "Weight", "W = mg", "W: weight, m: mass, g: acceleration due to gravity", "Weight is the gravitational force on a mass.", "Near Earth, gravity gives every mass an acceleration g, so force = mg.", "m = 50 kg, g = 9.8 m/s^2, so W = 490 N.", "force", [["mass", 50, 0, 100, "kg"], ["g", 9.8, 0, 20, "m/s^2"]]),
  f("9", "Gravitation", "Universal Gravitation", "F = Gm1m2 / r^2", "G: universal gravitational constant, m1 and m2: masses, r: distance between centres", "Every two masses attract each other gravitationally.", "The force grows with masses and weakens with the square of distance.", "Doubling distance makes gravitational force one-fourth.", "inverse", [["m1", 10, 1, 100, "kg"], ["m2", 10, 1, 100, "kg"], ["r", 5, 1, 50, "m"]]),
  f("9", "Gravitation", "Pressure", "P = F / A", "P: pressure, F: thrust or force, A: area", "Pressure increases when the same force acts on a smaller area.", "Pressure is force shared over each unit area.", "F = 100 N, A = 2 m^2, so P = 50 Pa.", "pressure", [["force", 100, 0, 500, "N"], ["area", 2, 0.1, 20, "m^2"]]),
  f("9", "Gravitation", "Density", "rho = m / V", "rho: density, m: mass, V: volume", "Density tells how much mass is packed into unit volume.", "For the same volume, larger mass means more dense material.", "m = 20 kg, V = 4 m^3, so density = 5 kg/m^3.", "density", [["mass", 20, 0, 100, "kg"], ["volume", 4, 0.1, 20, "m^3"]]),
  f("9", "Work and Energy", "Work Done", "W = Fs", "W: work, F: force, s: displacement in direction of force", "Work is done when force causes displacement.", "More force or more displacement transfers more energy.", "F = 10 N, s = 5 m, so W = 50 J.", "force", [["force", 10, 0, 100, "N"], ["displacement", 5, 0, 50, "m"]]),
  f("9", "Work and Energy", "Kinetic Energy", "KE = (1/2)mv^2", "KE: kinetic energy, m: mass, v: speed", "Kinetic energy is energy due to motion.", "Energy rises with mass and with the square of speed.", "m = 2 kg, v = 3 m/s, so KE = 9 J.", "energy", [["mass", 2, 0, 50, "kg"], ["velocity", 3, 0, 40, "m/s"]]),
  f("9", "Work and Energy", "Potential Energy", "PE = mgh", "PE: gravitational potential energy, m: mass, g: gravity, h: height", "Potential energy is stored because of height above a reference level.", "Lifting a body does work against gravity, stored as PE.", "m = 5 kg, g = 9.8 m/s^2, h = 2 m, so PE = 98 J.", "energy", [["mass", 5, 0, 50, "kg"], ["g", 9.8, 0, 20, "m/s^2"], ["height", 2, 0, 30, "m"]]),
  f("9", "Work and Energy", "Power", "P = W / t", "P: power, W: work or energy, t: time", "Power measures how quickly work is done.", "Same work done in less time means greater power.", "W = 100 J, t = 5 s, so P = 20 W.", "energy", [["work", 100, 0, 1000, "J"], ["time", 5, 1, 60, "s"]]),
  f("9", "Sound", "Wave Speed", "v = frequency x wavelength", "v: wave speed, frequency: waves per second, wavelength: length of one wave", "Use this to connect speed, frequency, and wavelength of sound.", "In one second, the wave moves one wavelength for every vibration.", "f = 50 Hz, lambda = 6.8 m, so v = 340 m/s.", "wave", [["frequency", 50, 1, 500, "Hz"], ["wavelength", 6.8, 0.1, 20, "m"]]),
  f("9", "Sound", "Frequency and Time Period", "f = 1 / T", "f: frequency, T: time period", "Frequency and time period are reciprocals.", "If one vibration takes T seconds, 1/T vibrations happen each second.", "T = 0.02 s, so f = 50 Hz.", "wave", [["time_period", 0.02, 0.01, 2, "s"]]),
  f("10", "Light", "Mirror Formula", "1/f = 1/v + 1/u", "f: focal length, v: image distance, u: object distance", "Use the sign convention carefully for spherical mirrors.", "It links focal length with object and image positions for paraxial rays.", "u = -30 cm, f = -15 cm gives v = -30 cm for a concave mirror.", "optics", [["u", -30, -100, -5, "cm"], ["f", -15, -80, -5, "cm"]]),
  f("10", "Light", "Lens Formula", "1/v - 1/u = 1/f", "f: focal length, v: image distance, u: object distance", "Use this for thin lenses with the Cartesian sign convention.", "It relates object position, image position, and focal length.", "u = -20 cm, f = 10 cm gives v = 20 cm.", "optics", [["u", -20, -100, -5, "cm"], ["f", 10, 5, 80, "cm"]]),
  f("10", "Light", "Magnification", "m = h'/h = -v/u", "m: magnification, h': image height, h: object height, v and u: image and object distances", "Magnification shows image size compared with object size.", "Similar triangles in ray diagrams give the ratio of heights and distances.", "v = 20 cm, u = -10 cm, so m = 2.", "optics", [["v", 20, -100, 100, "cm"], ["u", -10, -100, -5, "cm"]]),
  f("10", "Light", "Power of Lens", "P = 1 / f(in metres)", "P: power in dioptre, f: focal length in metre", "Lens power measures how strongly a lens converges or diverges light.", "Shorter focal length means stronger bending of light.", "f = 0.5 m, so P = 2 D.", "optics", [["f", 0.5, -2, 2, "m"]]),
  f("10", "Electricity", "Ohm's Law", "V = IR", "V: potential difference, I: current, R: resistance", "For an ohmic conductor at constant temperature, voltage is proportional to current.", "Resistance is the constant ratio V/I for an ohmic conductor.", "I = 2 A, R = 5 ohm, so V = 10 V.", "circuit", [["current", 2, 0, 20, "A"], ["resistance", 5, 0, 100, "ohm"]]),
  f("10", "Electricity", "Resistance", "R = V / I", "R: resistance, V: voltage, I: current", "Resistance opposes the flow of electric current.", "For a given voltage, lower current means greater opposition.", "V = 12 V, I = 3 A, so R = 4 ohm.", "circuit", [["voltage", 12, 0, 240, "V"], ["current", 3, 0.1, 20, "A"]]),
  f("10", "Electricity", "Resistivity Relation", "R = rho L / A", "rho: resistivity, L: length, A: area", "A longer wire has more resistance; a thicker wire has less.", "Longer path increases collisions, larger area gives more paths for charges.", "If length doubles, resistance doubles when area and material stay same.", "circuit", [["rho", 1, 0.1, 10, "unit"], ["length", 5, 0.1, 20, "m"], ["area", 2, 0.1, 10, "m^2"]]),
  f("10", "Electricity", "Series Resistance", "Rs = R1 + R2 + R3", "Rs: equivalent series resistance", "In series, total resistance is the sum of all resistances.", "Current passes through each resistor one after another, so opposition adds.", "2 ohm + 3 ohm + 5 ohm = 10 ohm.", "circuit", [["R1", 2, 0, 100, "ohm"], ["R2", 3, 0, 100, "ohm"], ["R3", 5, 0, 100, "ohm"]]),
  f("10", "Electricity", "Parallel Resistance", "1/Rp = 1/R1 + 1/R2 + 1/R3", "Rp: equivalent parallel resistance", "In parallel, total resistance becomes less than the smallest branch resistance.", "Parallel branches provide extra paths for current.", "2 ohm and 2 ohm in parallel give 1 ohm.", "circuit", [["R1", 2, 0.1, 100, "ohm"], ["R2", 3, 0.1, 100, "ohm"], ["R3", 5, 0.1, 100, "ohm"]]),
  f("10", "Electricity", "Electric Power", "P = VI = I^2R = V^2/R", "P: power, V: voltage, I: current, R: resistance", "Electric power is the rate at which electrical energy is used.", "Power is energy per time, and electrical energy transferred per charge is voltage.", "V = 220 V, I = 2 A, so P = 440 W.", "energy", [["voltage", 220, 0, 250, "V"], ["current", 2, 0, 20, "A"]]),
  f("10", "Electricity", "Electrical Energy", "E = Pt", "E: energy, P: power, t: time", "Energy consumed depends on appliance power and running time.", "Power is energy used per unit time.", "A 100 W bulb for 10 h uses 1 kWh.", "energy", [["power", 100, 0, 3000, "W"], ["time", 10, 0, 24, "h"]]),
  f("10", "Electricity", "Heat Produced by Current", "H = I^2Rt", "H: heat energy, I: current, R: resistance, t: time", "Joule heating explains heating effects in resistors and appliances.", "Electrical energy lost as heat grows with square of current.", "I = 2 A, R = 5 ohm, t = 10 s, so H = 200 J.", "energy", [["current", 2, 0, 20, "A"], ["resistance", 5, 0, 100, "ohm"], ["time", 10, 0, 60, "s"]])
];

const state = { selected: 0, filtered: [], values: {}, deferredPrompt: null };
const els = {
  search: document.querySelector("#searchInput"),
  classFilter: document.querySelector("#classFilter"),
  chapterFilter: document.querySelector("#chapterFilter"),
  list: document.querySelector("#formulaList"),
  count: document.querySelector("#formulaCount"),
  chapterTag: document.querySelector("#chapterTag"),
  formulaName: document.querySelector("#formulaName"),
  formulaText: document.querySelector("#formulaText"),
  variables: document.querySelector("#variablesText"),
  summary: document.querySelector("#summaryText"),
  justification: document.querySelector("#justificationText"),
  example: document.querySelector("#exampleText"),
  sliders: document.querySelector("#sliderControls"),
  result: document.querySelector("#resultText"),
  canvas: document.querySelector("#visualCanvas"),
  referenceSummary: document.querySelector("#referenceSummary"),
  installButton: document.querySelector("#installButton")
};

function f(classLevel, chapter, name, formula, variables, summary, justification, example, visual, inputs) {
  return { classLevel, chapter, name, formula, variables, summary, justification, example, visual, inputs };
}

function init() {
  setupChapters();
  bindEvents();
  renderSummary();
  applyFilters();
  registerServiceWorker();
}

function bindEvents() {
  [els.search, els.classFilter, els.chapterFilter].forEach((el) => el.addEventListener("input", applyFilters));
  document.querySelectorAll(".tab").forEach((tab) => tab.addEventListener("click", () => activateTab(tab.dataset.tab)));
  window.addEventListener("resize", drawVisual);
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    state.deferredPrompt = event;
    els.installButton.hidden = false;
  });
  els.installButton.addEventListener("click", async () => {
    if (!state.deferredPrompt) return;
    state.deferredPrompt.prompt();
    await state.deferredPrompt.userChoice;
    state.deferredPrompt = null;
    els.installButton.hidden = true;
  });
}

function setupChapters() {
  const selectedClass = els.classFilter.value;
  const chapters = [...new Set(formulas.filter((item) => selectedClass === "all" || item.classLevel === selectedClass).map((item) => item.chapter))].sort();
  const current = els.chapterFilter.value;
  els.chapterFilter.innerHTML = `<option value="all">All chapters</option>${chapters.map((chapter) => `<option value="${chapter}">${chapter}</option>`).join("")}`;
  els.chapterFilter.value = chapters.includes(current) ? current : "all";
}

function applyFilters() {
  setupChapters();
  const query = els.search.value.trim().toLowerCase();
  const classValue = els.classFilter.value;
  const chapterValue = els.chapterFilter.value;
  state.filtered = formulas.filter((item) => {
    const haystack = `${item.name} ${item.formula} ${item.chapter} ${item.summary}`.toLowerCase();
    return (classValue === "all" || item.classLevel === classValue) && (chapterValue === "all" || item.chapter === chapterValue) && (!query || haystack.includes(query));
  });
  state.selected = 0;
  renderList();
  renderSelected();
}

function renderList() {
  els.count.textContent = state.filtered.length;
  els.list.innerHTML = state.filtered.map((item, index) => `
    <button class="formula-item ${index === state.selected ? "active" : ""}" type="button" data-index="${index}">
      <strong>${item.name}</strong>
      <span>Class ${item.classLevel} | ${item.chapter}</span>
    </button>
  `).join("");
  els.list.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    state.selected = Number(button.dataset.index);
    renderList();
    renderSelected();
  }));
}

function renderSelected() {
  const item = state.filtered[state.selected];
  if (!item) {
    els.formulaName.textContent = "No formula found";
    els.formulaText.textContent = "Try another search or filter.";
    return;
  }
  els.chapterTag.textContent = `Class ${item.classLevel} | ${item.chapter}`;
  els.formulaName.textContent = item.name;
  els.formulaText.textContent = item.formula;
  els.variables.textContent = item.variables;
  els.summary.textContent = item.summary;
  els.justification.textContent = item.justification;
  els.example.textContent = item.example;
  state.values = Object.fromEntries(item.inputs.map(([name, value]) => [name, value]));
  renderSliders(item);
  updateResult();
}

function renderSliders(item) {
  els.sliders.innerHTML = item.inputs.map(([name, value, min, max, unit]) => `
    <div class="slider-row">
      <label for="slider-${name}">${name} (${unit})</label>
      <input id="slider-${name}" type="range" min="${min}" max="${max}" step="${stepFor(min, max)}" value="${value}" data-name="${name}" />
      <output id="output-${name}">${format(value)}</output>
    </div>
  `).join("");
  els.sliders.querySelectorAll("input").forEach((input) => input.addEventListener("input", () => {
    state.values[input.dataset.name] = Number(input.value);
    document.querySelector(`#output-${input.dataset.name}`).textContent = format(Number(input.value));
    updateResult();
  }));
}

function calculate(item, v) {
  switch (item.formula) {
    case "speed = distance / time": return [v.distance / v.time, "m/s"];
    case "velocity = displacement / time": return [v.displacement / v.time, "m/s"];
    case "a = (v - u) / t": return [(v.v - v.u) / v.time, "m/s^2"];
    case "v = u + at": return [v.u + v.a * v.time, "m/s"];
    case "s = ut + (1/2)at^2": return [v.u * v.time + 0.5 * v.a * v.time ** 2, "m"];
    case "v^2 - u^2 = 2as": return [Math.sqrt(Math.max(0, v.u ** 2 + 2 * v.a * v.s)), "m/s"];
    case "p = mv": return [v.mass * v.velocity, "kg m/s"];
    case "F = ma": return [v.mass * v.acceleration, "N"];
    case "W = mg": return [v.mass * v.g, "N"];
    case "F = Gm1m2 / r^2": return [v.m1 * v.m2 / v.r ** 2, "scaled force"];
    case "P = F / A": return [v.force / v.area, "Pa"];
    case "rho = m / V": return [v.mass / v.volume, "kg/m^3"];
    case "W = Fs": return [v.force * v.displacement, "J"];
    case "KE = (1/2)mv^2": return [0.5 * v.mass * v.velocity ** 2, "J"];
    case "PE = mgh": return [v.mass * v.g * v.height, "J"];
    case "P = W / t": return [v.work / v.time, "W"];
    case "v = frequency x wavelength": return [v.frequency * v.wavelength, "m/s"];
    case "f = 1 / T": return [1 / v.time_period, "Hz"];
    case "1/f = 1/v + 1/u": return [1 / (1 / v.f - 1 / v.u), "cm image distance"];
    case "1/v - 1/u = 1/f": return [1 / (1 / v.f + 1 / v.u), "cm image distance"];
    case "m = h'/h = -v/u": return [-v.v / v.u, "x"];
    case "P = 1 / f(in metres)": return [1 / v.f, "D"];
    case "V = IR": return [v.current * v.resistance, "V"];
    case "R = V / I": return [v.voltage / v.current, "ohm"];
    case "R = rho L / A": return [v.rho * v.length / v.area, "ohm"];
    case "Rs = R1 + R2 + R3": return [v.R1 + v.R2 + v.R3, "ohm"];
    case "1/Rp = 1/R1 + 1/R2 + 1/R3": return [1 / (1 / v.R1 + 1 / v.R2 + 1 / v.R3), "ohm"];
    case "P = VI = I^2R = V^2/R": return [v.voltage * v.current, "W"];
    case "E = Pt": return [v.power * v.time / 1000, "kWh"];
    case "H = I^2Rt": return [v.current ** 2 * v.resistance * v.time, "J"];
    default: return [0, ""];
  }
}

function updateResult() {
  const item = state.filtered[state.selected];
  const [answer, unit] = calculate(item, state.values);
  els.result.textContent = `${format(answer)} ${unit}`;
  drawVisual();
}

function drawVisual() {
  const item = state.filtered[state.selected];
  if (!item) return;
  const canvas = els.canvas;
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.max(320, rect.width) * ratio;
  canvas.height = 360 * ratio;
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  const w = canvas.width / ratio;
  const h = canvas.height / ratio;
  const [answer, unit] = calculate(item, state.values);
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#fbfcff";
  ctx.fillRect(0, 0, w, h);
  write(ctx, item.name, 22, 28, 18, "#152033", "700");
  write(ctx, item.formula, 22, 55, 15, "#2563eb", "700", "Consolas");
  if (["speed", "motion"].includes(item.visual)) drawMotion(ctx, w, h, answer, state.values);
  if (item.visual === "force") drawForce(ctx, w, h, answer, state.values);
  if (item.visual === "pressure") drawPressure(ctx, w, h, state.values);
  if (item.visual === "density") drawDensity(ctx, w, h, state.values);
  if (item.visual === "energy") drawEnergy(ctx, w, h, answer, state.values);
  if (item.visual === "wave") drawWave(ctx, w, h, state.values);
  if (item.visual === "circuit") drawCircuit(ctx, w, h);
  if (item.visual === "optics") drawOptics(ctx, w, h, answer, state.values);
  if (item.visual === "inverse") drawInverse(ctx, w, h, state.values);
  write(ctx, Object.entries(state.values).map(([key, value]) => `${key}=${format(value)}`).join(" | "), 22, h - 24, 13, "#5d6b82");
  write(ctx, `Answer: ${format(answer)} ${unit}`, 22, h - 48, 16, "#168a52", "700");
}

function drawMotion(ctx, w, h, answer) {
  const y = h * 0.62;
  line(ctx, 55, y, w - 55, y, "#94a3b8", 4);
  const x = 75 + (w - 150) * Math.min(Math.abs(answer), 120) / 120;
  circle(ctx, x, y, 24, "#38bdf8", "#0f5e7a");
  arrow(ctx, x, y - 42, x + (answer >= 0 ? 90 : -90), y - 42, "#dc2626");
}

function drawForce(ctx, w, h, answer) {
  const x = w * 0.42;
  const y = h * 0.58;
  rect(ctx, x - 62, y - 42, 124, 84, "#fde68a", "#b45309");
  write(ctx, "object", x - 26, y + 5, 14, "#78350f", "700");
  arrow(ctx, x + 72, y, x + 72 + Math.max(-160, Math.min(160, answer)), y, "#dc2626");
}

function drawPressure(ctx, w, h, v) {
  const y = h * 0.65;
  const width = Math.max(55, Math.min(230, 260 / Math.sqrt(v.area)));
  rect(ctx, w / 2 - width, y - 24, width * 2, 48, "#bfdbfe", "#1d4ed8");
  arrow(ctx, w / 2, h * 0.25, w / 2, y - 32, "#dc2626", Math.max(3, Math.min(11, v.force / 55)));
  write(ctx, "Same force on smaller area gives more pressure.", w / 2 - 160, y + 72, 14, "#334155");
}

function drawDensity(ctx, w, h, v) {
  const size = Math.max(70, Math.min(190, 70 + v.volume * 6));
  rect(ctx, w / 2 - size / 2, h / 2 - size / 2, size, size, "#c084fc", "#7e22ce");
  write(ctx, "mass packed in volume", w / 2 - 76, h / 2 + 4, 14, "#ffffff", "700");
}

function drawEnergy(ctx, w, h, answer) {
  const bar = Math.min(h * 0.55, 20 + Math.abs(answer % 900) / 900 * h * 0.55);
  rect(ctx, w / 2 - 70, h - 80 - bar, 140, bar, "#22c55e", "#166534");
  arrow(ctx, w / 2 + 100, h - 80, w / 2 + 100, h - 80 - bar, "#168a52");
  write(ctx, "larger value means more energy or power", w / 2 - 135, h - 44, 14, "#334155");
}

function drawWave(ctx, w, h, v) {
  const cycles = Math.max(1, Math.min(10, Math.floor((v.frequency || 50) / 45) + 1));
  ctx.beginPath();
  for (let i = 0; i <= 520; i++) {
    const x = 55 + i * (w - 110) / 520;
    const y = h * 0.57 + 45 * Math.sin(2 * Math.PI * cycles * i / 520);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "#2563eb";
  ctx.lineWidth = 4;
  ctx.stroke();
  write(ctx, "More frequency means more waves in the same space.", w / 2 - 165, h * 0.3, 14, "#334155");
}

function drawCircuit(ctx, w, h) {
  const x1 = 105, x2 = w - 105, y1 = h * 0.37, y2 = h * 0.66;
  line(ctx, x1, y1, x2, y1, "#475569", 4);
  line(ctx, x2, y1, x2, y2, "#475569", 4);
  line(ctx, x2, y2, x1, y2, "#475569", 4);
  line(ctx, x1, y2, x1, y1, "#475569", 4);
  rect(ctx, w / 2 - 58, y1 - 18, 116, 36, "#fecaca", "#991b1b");
  write(ctx, "R", w / 2 - 5, y1 + 6, 16, "#7f1d1d", "700");
  circle(ctx, x1, (y1 + y2) / 2, 22, "#dbeafe", "#1d4ed8");
  write(ctx, "V", x1 - 6, (y1 + y2) / 2 + 5, 15, "#1e3a8a", "700");
  arrow(ctx, w / 2 - 120, y2 + 35, w / 2 + 120, y2 + 35, "#168a52");
}

function drawOptics(ctx, w, h, answer, v) {
  const axis = h * 0.58;
  const center = w / 2;
  line(ctx, 55, axis, w - 55, axis, "#94a3b8", 3);
  line(ctx, center, axis - 115, center, axis + 115, "#2563eb", 4);
  const objectX = center - Math.min(240, Math.abs(v.u || -30) * 4);
  const imageX = center + Math.max(-240, Math.min(240, answer * 4));
  arrow(ctx, objectX, axis, objectX, axis - 82, "#f97316");
  arrow(ctx, imageX, axis, imageX, axis - (answer >= 0 ? 58 : -58), "#168a52");
  write(ctx, "object", objectX - 24, axis + 26, 13, "#9a3412");
  write(ctx, "image", imageX - 20, axis + 26, 13, "#166534");
}

function drawInverse(ctx, w, h, v) {
  const y = h * 0.58;
  const distance = Math.min(w - 210, v.r * 12);
  const left = w / 2 - distance / 2;
  const right = w / 2 + distance / 2;
  circle(ctx, left, y, 29, "#a7f3d0", "#047857");
  circle(ctx, right, y, 29, "#fde68a", "#b45309");
  line(ctx, left + 34, y, right - 34, y, "#64748b", 2);
  write(ctx, "force drops quickly as r increases", w / 2 - 105, h * 0.32, 14, "#334155");
}

function renderSummary() {
  const class9 = formulas.filter((item) => item.classLevel === "9").length;
  const class10 = formulas.filter((item) => item.classLevel === "10").length;
  const chapters = formulas.reduce((acc, item) => {
    const key = `Class ${item.classLevel} - ${item.chapter}`;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
  els.referenceSummary.textContent = `Total formulas: ${formulas.length}
Class 9 formulas: ${class9}
Class 10 formulas: ${class10}

Chapter coverage:
${Object.entries(chapters).map(([chapter, count]) => `- ${chapter}: ${count}`).join("\n")}

How students can use it:
- Search by topic such as force, power, lens, pressure, or velocity.
- Read the formula card for variables, meaning, example, and justification.
- Move sliders in the Visual tab to see how the answer changes.
- Use SI units and remember sign convention in mirror and lens questions.

References:
- NCERT Science Textbook, Class 9.
- NCERT Science Textbook, Class 10.
- CBSE physics numericals usually follow SI units and Cartesian sign convention.`;
}

function activateTab(name) {
  document.querySelectorAll(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.tab === name));
  document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
  document.querySelector(`#${name}Panel`).classList.add("active");
  if (name === "visual") requestAnimationFrame(drawVisual);
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  }
}

function stepFor(min, max) {
  return max - min <= 5 ? 0.01 : max - min <= 30 ? 0.1 : 1;
}

function format(value) {
  if (!Number.isFinite(value)) return "undefined";
  if (Math.abs(value) >= 1000 || (Math.abs(value) > 0 && Math.abs(value) < 0.01)) return value.toExponential(2);
  return Number(value.toFixed(3)).toString();
}

function write(ctx, text, x, y, size, color, weight = "400", family = "Segoe UI") {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.fillText(text, x, y);
}

function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function rect(ctx, x, y, w, h, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);
}

function circle(ctx, x, y, r, fill, stroke) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.fill();
  ctx.stroke();
}

function arrow(ctx, x1, y1, x2, y2, color, width = 5) {
  line(ctx, x1, y1, x2, y2, color, width);
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 14;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

init();
