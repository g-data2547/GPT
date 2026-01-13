const state = {
  hunger: 80,
  energy: 70,
  fun: 75,
  cleanliness: 80,
  mood: "Feliz",
};

const moodEl = document.getElementById("mood");
const messageEl = document.getElementById("message");
const spriteEl = document.getElementById("petSprite");

const fills = {
  hunger: document.getElementById("hungerFill"),
  energy: document.getElementById("energyFill"),
  fun: document.getElementById("funFill"),
  cleanliness: document.getElementById("cleanlinessFill"),
};

const values = {
  hunger: document.getElementById("hungerValue"),
  energy: document.getElementById("energyValue"),
  fun: document.getElementById("funValue"),
  cleanliness: document.getElementById("cleanlinessValue"),
};

const logList = document.getElementById("logList");

const clamp = (value) => Math.max(0, Math.min(100, value));

const addLog = (text) => {
  const item = document.createElement("li");
  const time = new Date().toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  item.textContent = `${time} - ${text}`;
  logList.prepend(item);
  if (logList.children.length > 6) {
    logList.removeChild(logList.lastChild);
  }
};

const updateMood = () => {
  const average = (state.hunger + state.energy + state.fun + state.cleanliness) / 4;
  if (average > 75) {
    state.mood = "Radiante";
    messageEl.textContent = "Estou me sentindo incrível!";
    spriteEl.classList.add("is-happy");
    spriteEl.classList.remove("is-tired");
  } else if (average > 55) {
    state.mood = "Feliz";
    messageEl.textContent = "Está tudo bem por aqui!";
    spriteEl.classList.add("is-happy");
    spriteEl.classList.remove("is-tired");
  } else if (average > 35) {
    state.mood = "Pensativo";
    messageEl.textContent = "Podemos fazer algo divertido?";
    spriteEl.classList.remove("is-happy", "is-tired");
  } else {
    state.mood = "Cansado";
    messageEl.textContent = "Preciso de cuidados e descanso.";
    spriteEl.classList.add("is-tired");
    spriteEl.classList.remove("is-happy");
  }
  moodEl.textContent = state.mood;
};

const updateUI = () => {
  Object.keys(fills).forEach((key) => {
    fills[key].style.width = `${state[key]}%`;
    values[key].textContent = state[key];
  });
  updateMood();
};

const actions = {
  feed: () => {
    state.hunger = clamp(state.hunger + 15);
    state.energy = clamp(state.energy - 5);
    addLog("Você alimentou o tamagochi.");
  },
  play: () => {
    state.fun = clamp(state.fun + 18);
    state.energy = clamp(state.energy - 12);
    state.hunger = clamp(state.hunger - 6);
    addLog("Vocês brincaram juntos.");
  },
  sleep: () => {
    state.energy = clamp(state.energy + 20);
    state.hunger = clamp(state.hunger - 8);
    state.fun = clamp(state.fun - 4);
    addLog("Hora de descansar.");
  },
  clean: () => {
    state.cleanliness = clamp(state.cleanliness + 20);
    state.fun = clamp(state.fun + 4);
    addLog("Um banho rápido deixou tudo limpo!");
  },
};

const decay = () => {
  state.hunger = clamp(state.hunger - 4);
  state.energy = clamp(state.energy - 3);
  state.fun = clamp(state.fun - 2);
  state.cleanliness = clamp(state.cleanliness - 3);
  updateUI();
};

updateUI();

setInterval(decay, 6000);

const buttons = document.querySelectorAll(".action");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    actions[action]?.();
    updateUI();
  });
});
