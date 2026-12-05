const missions = {
  army: {
    name: "Army Cadets",
    description: "Discover fieldcraft, teamwork, navigation, and outdoor adventure.",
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
let questionIndex = 0;
let missionScore = 0;
let answered = false;

const menuView = document.getElementById("menu-view");
const gameView = document.getElementById("game-view");
const completeView = document.getElementById("complete-view");

function getSavedState() {
  try {
    return JSON.parse(localStorage.getItem("operationCadetState")) || { points: 0, badges: [] };
  } catch {
    return { points: 0, badges: [] };
  }
}

function saveState(state) {
  localStorage.setItem("operationCadetState", JSON.stringify(state));
}

function updateStateUI() {
  const state = getSavedState();
  document.getElementById("total-score").textContent = state.points;
  const rack = document.getElementById("badge-rack");
  rack.innerHTML = "";
  Object.entries(missions).forEach(([key, mission]) => {
    const badge = document.createElement("span");
    const earned = state.badges.includes(key);
    badge.className = `badge${earned ? " earned" : ""}`;
    badge.textContent = `${earned ? "★" : "☆"} ${mission.badge}`;
    rack.appendChild(badge);
  });
}

function showView(view) {
  [menuView, gameView, completeView].forEach((item) => item.classList.add("hidden"));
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

function renderQuestion() {
  answered = false;
  const mission = missions[activeBranch];
  const item = mission.questions[questionIndex];
  document.getElementById("challenge-number").textContent = `Challenge ${questionIndex + 1}`;
  document.getElementById("challenge-points").textContent = "+20 points";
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
  showView(completeView);
}

document.querySelectorAll(".branch-card").forEach((button) => {
  button.addEventListener("click", () => startMission(button.dataset.branch));
});
document.getElementById("next-button").addEventListener("click", () => {
  if (questionIndex < missions[activeBranch].questions.length - 1) {
    questionIndex += 1;
    renderQuestion();
  } else {
    finishMission();
  }
});
document.getElementById("exit-button").addEventListener("click", () => showView(menuView));
document.getElementById("brand-button").addEventListener("click", () => showView(menuView));
document.getElementById("complete-button").addEventListener("click", () => showView(menuView));

updateStateUI();
