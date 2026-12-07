const missions = {
  army: {
    name: "Army Cadets",
    description: "Discover fieldcraft, teamwork, navigation, and outdoor adventure.",
    historyPeriod: "1859 • Volunteer roots",
    history: "Organized army cadet groups in Britain grew from volunteer units formed in 1859. Today, cadet programs around the world help young people build confidence, teamwork, leadership, and practical outdoor skills.",
    objective: "Plan a safe route, make sound field decisions, and work as a team.",
    badge: "Field Explorer",
    emblem: "▲",
    color: "#587b42",
    questions: [
      { question: "Before setting out on an expedition, what should a good team do first?", answers: ["Check the map and plan a route", "Run ahead of everyone", "Ignore the weather", "Leave without telling anyone"], correct: 0, fact: "Planning the route and telling someone helps keep an expedition safe." },
      { question: "What does a compass help you find?", answers: ["The temperature", "A direction", "The time", "A first-aid kit"], correct: 1, fact: "A compass points out directions and helps with navigation." },
      { question: "Which item is essential for a safe outdoor adventure?", answers: ["A water bottle", "A television", "A stack of plates", "A beach towel"], correct: 0, fact: "Staying hydrated is important while exploring outdoors." },
      { question: "How should teammates communicate during a challenge?", answers: ["Give clear instructions", "Talk only when they win", "Move without warning", "Keep every idea secret"], correct: 0, fact: "Clear communication helps a team stay coordinated and safe." },
      { question: "What is fieldcraft mainly about?", answers: ["Using skills outdoors", "Building only with bricks", "Playing only computer games", "Cooking every meal"], correct: 0, fact: "Fieldcraft includes practical skills used when working and learning outdoors." }
    ]
  },
  navy: {
    name: "Navy Cadets",
    description: "Learn maritime knowledge, teamwork, and naval traditions.",
    historyPeriod: "1958 • A modern US program",
    history: "Naval cadet programs have developed in many countries. In the United States, the Navy League founded the Naval Sea Cadet Corps in 1958 to introduce young people to seamanship, naval traditions, and maritime careers.",
    objective: "Read the situation at sea and choose safe, coordinated actions.",
    badge: "Navy Navigator",
    emblem: "⚓",
    color: "#1c4e72",
    questions: [
      { question: "What is the main purpose of a maritime chart?", answers: ["To show safe routes and features", "To decorate a ship", "To measure wind on land", "To predict the weather forever"], correct: 0, fact: "Charts show important navigational features and safe routes." },
      { question: "Why is teamwork important on a vessel?", answers: ["Everyone has an important role", "It makes the ship heavier", "It replaces safety checks", "It stops communication"], correct: 0, fact: "Crew members coordinate tasks to operate safely." },
      { question: "What should you wear near open water?", answers: ["Only loose long sleeves", "Appropriate safety equipment", "Normal shoes near rough edges", "Nothing special"], correct: 1, fact: "A correctly fitted life jacket and suitable safety gear are essential." },
      { question: "What does a lookout watch for?", answers: ["Ships, hazards, and changes", "Only seabirds", "Only sunsets", "Only stars"], correct: 0, fact: "A lookout watches for nearby traffic, hazards, and changes in conditions." },
      { question: "What is seamanship?", answers: ["Skills needed to work safely at sea", "A sport played indoors", "A way to read a map", "A kind of aviation"], correct: 0, fact: "Seamanship describes the practical skills used when operating at sea." }
    ]
  },
  air: {
    name: "Air Cadets",
    description: "Explore aviation, aircraft knowledge, science, and flight.",
    historyPeriod: "1941 • A new generation takes flight",
    history: "The UK's Air Training Corps was established in 1941 during the Second World War. It gave young people a way to learn about aviation and prepare for service, and later grew into a youth organization focused on aviation, science, and leadership.",
    objective: "Use aviation knowledge and careful planning to complete your briefing.",
    badge: "Sky Discoverer",
    emblem: "✈",
    color: "#568baa",
    questions: [
      { question: "What helps an aircraft move forward?", answers: ["Thrust", "Gravity only", "A compass", "Static electricity"], correct: 0, fact: "Engines provide thrust, which moves an aircraft through the air." },
      { question: "Which force pulls an aircraft toward Earth?", answers: ["Lift", "Drag", "Gravity", "Thrust"], correct: 2, fact: "Gravity pulls aircraft toward Earth; lift works against that force." },
      { question: "What do pilots use to know the aircraft's direction?", answers: ["A compass and instruments", "A map only", "A life jacket", "A compass rose on the ground"], correct: 0, fact: "Pilots use maps and cockpit instruments to track position and direction." },
      { question: "Why do aircraft check the weather before flying?", answers: ["To understand safe flying conditions", "To choose a paint color", "To count clouds", "To make the flight longer"], correct: 0, fact: "Weather affects visibility, aircraft performance, and flight safety." },
      { question: "What do engineers help keep an aircraft?", answers: ["Safe and ready to fly", "Stuck on the ground", "Underwater", "Hidden from the pilot"], correct: 0, fact: "Aircraft engineers inspect and maintain aircraft to keep them safe." }
    ]
  },
  sea: {
    name: "Sea Cadets",
    description: "Build boating confidence, water safety, and shipboard skills.",
    historyPeriod: "1856 • A maritime tradition",
    history: "The UK's Sea Cadets trace their beginnings to 1856, when naval veterans organized young people to learn seamanship and discipline. The movement has since grown into a youth organization where water safety, boating, and teamwork are central.",
    objective: "Keep your crew safe and make smart decisions around the water.",
    badge: "Harbor Hero",
    emblem: "⚑",
    color: "#17808c",
    questions: [
      { question: "What is the safest first step before taking a boat out?", answers: ["Wear suitable safety gear", "Stand near the edge", "Pack only snacks", "Start quickly"], correct: 0, fact: "Suitable safety gear and a pre-trip check come before setting off." },
      { question: "What does a buoy marking a channel help sailors do?", answers: ["Navigate safely", "Land a plane", "Build a bridge", "Measure rain"], correct: 0, fact: "Buoys and markers help identify routes and hazards." },
      { question: "What should you do if someone falls overboard?", answers: ["Raise the alarm and follow the plan", "Jump in and leave the group", "Ignore it", "Turn off the radio"], correct: 0, fact: "Raise the alarm, keep visual contact, and follow the trained rescue plan." },
      { question: "Which skill helps you control a small boat?", answers: ["Steering and boat handling", "Aircraft rigging", "Map coloring", "Digging"], correct: 0, fact: "Boat handling includes steering, awareness, and controlled movement." },
      { question: "Why is good communication important afloat?", answers: ["It keeps the crew coordinated", "It makes the boat sink", "It replaces life jackets", "It hides hazards"], correct: 0, fact: "Clear commands and listening help everyone act together safely." }
    ]
  }
};

let activeBranch = null;
let briefingBranch = null;
let questionIndex = 0;
let missionScore = 0;
let answered = false;

const menuView = document.getElementById("menu-view");
const historyView = document.getElementById("history-view");
const gameView = document.getElementById("game-view");
const completeView = document.getElementById("complete-view");

function getSavedState() {
  try {
    const saved = JSON.parse(localStorage.getItem("operationCadetState"));
    if (!saved || typeof saved !== "object") return { points: 0, badges: [], profile: {} };
    return {
      points: Number.isFinite(saved.points) ? saved.points : 0,
      badges: Array.isArray(saved.badges) ? saved.badges : [],
      profile: saved.profile && typeof saved.profile === "object" ? saved.profile : {}
    };
  } catch {
    return { points: 0, badges: [], profile: {} };
  }
}

function saveState(state) {
  localStorage.setItem("operationCadetState", JSON.stringify(state));
}

function updateStateUI() {
  const state = getSavedState();
  document.getElementById("total-score").textContent = state.points;
  const order = Object.keys(missions);
  const completedCount = order.filter((key) => state.badges.includes(key)).length;
  document.getElementById("campaign-progress").innerHTML =
    `<span>${String(completedCount).padStart(2, "0")} <span class="progress-divider">/</span> 04 SERVICES COMPLETE</span>` +
    `<span class="campaign-progress-track"><span style="width:${(completedCount / order.length) * 100}%"></span></span>`;
  document.querySelectorAll(".branch-card").forEach((card) => {
    const index = order.indexOf(card.dataset.branch);
    const complete = state.badges.includes(card.dataset.branch);
    const locked = !complete && index > completedCount;
    card.disabled = locked;
    card.classList.toggle("locked", locked);
    card.classList.toggle("completed", complete);
    card.querySelector(".branch-state").textContent = complete ? "MISSION COMPLETE" : locked ? "LOCKED • COMPLETE THE PRIOR MISSION" : index === completedCount ? "NEXT ASSIGNMENT" : "REPLAY MISSION";
  });
  const rack = document.getElementById("badge-rack");
  rack.innerHTML = "";
  Object.entries(missions).forEach(([key, mission]) => {
    const badge = document.createElement("span");
    const earned = state.badges.includes(key);
    badge.className = `badge${earned ? " earned" : ""}`;
    badge.textContent = `${earned ? "★" : "☆"} ${mission.badge}`;
    rack.appendChild(badge);
  });
  applyProfile(state.profile);
}

function showView(view) {
  [menuView, historyView, gameView, completeView].forEach((item) => item.classList.add("hidden"));
  view.classList.remove("hidden");
}

function startMission(branchKey) {
  activeBranch = branchKey;
  questionIndex = 0;
  missionScore = 0;
  const mission = missions[branchKey];
  document.getElementById("mission-kicker").textContent = `${mission.name} mission`;
  document.getElementById("mission-title").textContent = mission.name;
  document.getElementById("mission-description").textContent = mission.description;
  showView(gameView);
  renderQuestion();
}

function showHistory(branchKey) {
  const order = Object.keys(missions);
  const state = getSavedState();
  const completedCount = order.filter((key) => state.badges.includes(key)).length;
  if (!missions[branchKey] || (!state.badges.includes(branchKey) && order.indexOf(branchKey) > completedCount)) return;
  briefingBranch = branchKey;
  const mission = missions[branchKey];
  const index = order.indexOf(branchKey);
  document.getElementById("history-number").textContent = String(index + 1).padStart(2, "0");
  document.getElementById("history-emblem").textContent = mission.emblem;
  document.getElementById("history-title").textContent = mission.name;
  document.getElementById("history-kicker").textContent = `${mission.name} • SERVICE HISTORY`;
  document.getElementById("history-period").textContent = mission.historyPeriod;
  document.getElementById("history-description").textContent = mission.history;
  document.getElementById("history-objective").textContent = mission.objective;
  document.getElementById("history-art").style.setProperty("--service-color", mission.color);
  showView(historyView);
}

function applyProfile(profile) {
  const tones = { sun: ["#e4b391", "#b9785e"], olive: ["#d49a75", "#9d6248"], deep: ["#a66d50", "#64402f"] };
  const hairColors = { dark: ["#51413a", "#251f1c"], brown: ["#896044", "#4d3023"], light: ["#d2ad6d", "#8d693b"] };
  const uniforms = {
    field: ["#65735c", "#303d34"],
    navy: ["#47677b", "#253b4c"],
    sky: ["#7191a0", "#3b5866"],
    sea: ["#4c807a", "#294d4b"]
  };
  const skin = tones[profile.skin] ? profile.skin : "sun";
  const hair = hairColors[profile.hair] ? profile.hair : "dark";
  const uniform = uniforms[profile.uniform] ? profile.uniform : "field";
  document.getElementById("face-light").setAttribute("stop-color", tones[skin][0]);
  document.getElementById("face-shadow").setAttribute("stop-color", tones[skin][1]);
  document.getElementById("hair-light").setAttribute("stop-color", hairColors[hair][0]);
  document.getElementById("hair-shadow").setAttribute("stop-color", hairColors[hair][1]);
  document.getElementById("uniform-light").setAttribute("stop-color", uniforms[uniform][0]);
  document.getElementById("uniform-shadow").setAttribute("stop-color", uniforms[uniform][1]);
  document.querySelectorAll("[data-customize]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.value === ({ skin, hair, uniform })[button.dataset.customize]));
  });
  const callsign = typeof profile.callsign === "string" ? profile.callsign.trim().slice(0, 16) : "";
  const callsignInput = document.getElementById("callsign");
  if (document.activeElement !== callsignInput) callsignInput.value = callsign;
  document.getElementById("character-callsign").textContent = callsign ? `${callsign.toUpperCase()} • READY FOR ASSIGNMENT` : "RECRUIT • READY FOR ASSIGNMENT";
}

function saveProfileField(field, value) {
  const state = getSavedState();
  state.profile[field] = value;
  saveState(state);
  applyProfile(state.profile);
}

function renderQuestion() {
  answered = false;
  const mission = missions[activeBranch];
  const item = mission.questions[questionIndex];
  document.getElementById("challenge-number").textContent = `Challenge ${questionIndex + 1}`;
  document.getElementById("challenge-points").textContent = "+20 XP";
  document.getElementById("question-text").textContent = item.question;
  document.getElementById("progress-text").textContent = `${questionIndex + 1} / ${mission.questions.length}`;
  document.getElementById("progress-bar").style.width = `${((questionIndex + 1) / mission.questions.length) * 100}%`;

  const answerList = document.getElementById("answer-list");
  answerList.innerHTML = "";
  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span>${answer}</span>`;
    button.addEventListener("click", () => answerQuestion(index, button));
    answerList.appendChild(button);
  });
  document.getElementById("feedback").className = "feedback hidden";
  document.getElementById("next-button").classList.add("hidden");
}

function answerQuestion(selectedIndex, selectedButton) {
  if (answered) return;
  answered = true;
  const mission = missions[activeBranch];
  const item = mission.questions[questionIndex];
  const buttons = document.querySelectorAll(".answer-button");
  const isCorrect = selectedIndex === item.correct;

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.correct) button.classList.add("correct");
  });
  if (!isCorrect) selectedButton.classList.add("incorrect");
  if (isCorrect) missionScore += 20;

  const feedback = document.getElementById("feedback");
  feedback.className = `feedback ${isCorrect ? "correct" : "incorrect"}`;
  feedback.textContent = `${isCorrect ? "Excellent! " : "Good try! "}${item.fact}`;

  const nextButton = document.getElementById("next-button");
  nextButton.classList.remove("hidden");
  nextButton.innerHTML = questionIndex === mission.questions.length - 1
    ? `Finish mission <span aria-hidden="true">→</span>`
    : `Next challenge <span aria-hidden="true">→</span>`;
}

function finishMission() {
  const mission = missions[activeBranch];
  const state = getSavedState();
  state.points += missionScore;
  if (!state.badges.includes(activeBranch)) state.badges.push(activeBranch);
  saveState(state);
  updateStateUI();
  document.getElementById("complete-emblem").textContent = mission.emblem;
  document.getElementById("complete-emblem").style.background = mission.color;
  document.getElementById("complete-emblem").style.borderColor = mission.color;
  document.getElementById("complete-title").textContent = `${mission.badge} earned!`;
  document.getElementById("complete-text").textContent = `You completed ${mission.name} training and learned all five challenges. Great teamwork, Cadet!`;
  document.getElementById("complete-score").textContent = missionScore;
  const nextBranch = Object.keys(missions)[Object.keys(missions).indexOf(activeBranch) + 1];
  document.getElementById("unlock-message").textContent = nextBranch
    ? `${missions[nextBranch].name} is now unlocked. Your next briefing is ready.`
    : "All four service missions complete. You have earned your place in the Cadet Corps.";
  document.getElementById("complete-button").innerHTML = nextBranch
    ? `Continue to next service <span aria-hidden="true">→</span>`
    : `Return to campaign <span aria-hidden="true">→</span>`;
  showView(completeView);
}

document.querySelectorAll(".branch-card").forEach((button) => {
  button.addEventListener("click", () => showHistory(button.dataset.branch));
});
document.getElementById("start-mission-button").addEventListener("click", () => startMission(briefingBranch));
document.getElementById("history-back").addEventListener("click", () => showView(menuView));
document.getElementById("next-button").addEventListener("click", () => {
  if (questionIndex < missions[activeBranch].questions.length - 1) {
    questionIndex += 1;
    renderQuestion();
  } else {
    finishMission();
  }
});
document.getElementById("exit-button").addEventListener("click", () => showView(historyView));
document.getElementById("brand-button").addEventListener("click", () => showView(menuView));
document.getElementById("complete-button").addEventListener("click", () => {
  const order = Object.keys(missions);
  const nextBranch = order[order.indexOf(activeBranch) + 1];
  if (nextBranch && !getSavedState().badges.includes(nextBranch)) showHistory(nextBranch);
  else showView(menuView);
});
document.getElementById("callsign").addEventListener("input", (event) => saveProfileField("callsign", event.target.value));
document.querySelectorAll("[data-customize]").forEach((button) => {
  button.addEventListener("click", () => saveProfileField(button.dataset.customize, button.dataset.value));
});

updateStateUI();
