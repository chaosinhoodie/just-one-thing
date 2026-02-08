// === STATE ===
let tasks = JSON.parse(localStorage.getItem('jot-tasks-v2')) || [...DEFAULT_TASKS];
let log = JSON.parse(localStorage.getItem('jot-log')) || [];
let selectedEnergy = 'low';
let selectedCategories = new Set();
let currentTask = null;
let timerInterval = null;
let timerSeconds = 600;
let timerSelectedMin = 10;
let rerollCount = 0;

function saveTasks() { localStorage.setItem('jot-tasks-v2', JSON.stringify(tasks)); }
function saveLog() { localStorage.setItem('jot-log', JSON.stringify(log)); }

// === SERVICE WORKER ===
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

// === NAV ===
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`screen-${btn.dataset.screen}`).classList.add('active');
    if (btn.dataset.screen === 'tasks') renderTasks();
    if (btn.dataset.screen === 'log') renderLog();
  });
});

// === ENERGY ===
document.querySelectorAll('.energy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.energy-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedEnergy = btn.dataset.level;
  });
});

// === CATEGORIES ===
const catToggle = document.getElementById('catToggle');
const catChips = document.getElementById('catChips');

CATEGORIES.forEach(cat => {
  const chip = document.createElement('button');
  chip.className = 'cat-chip';
  chip.dataset.cat = cat;
  chip.textContent = cat === 'Chaos Recovery' ? '\u{1F5A4} ' + tCat(cat) : tCat(cat);
  chip.addEventListener('click', () => {
    chip.classList.toggle('selected');
    if (selectedCategories.has(cat)) selectedCategories.delete(cat);
    else selectedCategories.add(cat);
  });
  catChips.appendChild(chip);
});

catToggle.addEventListener('click', () => {
  catToggle.classList.toggle('open');
  catChips.classList.toggle('visible');
});

// === DICE ===
const diceBtn = document.getElementById('diceBtn');
const diceArea = document.getElementById('diceArea');
const taskResult = document.getElementById('taskResult');
const completionScreen = document.getElementById('completionScreen');

function getFilteredTasks() {
  return tasks.filter(t => {
    if (t.energy !== selectedEnergy) return false;
    if (selectedCategories.size > 0 && !selectedCategories.has(t.category)) return false;
    return true;
  });
}

function rollTask() {
  const filtered = getFilteredTasks();
  if (filtered.length === 0) {
    const noTaskMsg = lang === 'de'
      ? 'Keine Aufgaben passen zu deinen Filtern.<br>Probier ein anderes Energielevel oder eine andere Kategorie!'
      : 'No tasks match your filters.<br>Try a different energy level or category.';
    diceArea.querySelector('.dice-prompt').innerHTML = noTaskMsg;
    return;
  }

  const cube = document.getElementById('diceCube');
  diceBtn.classList.add('rolling');
  cube.classList.remove('rolling');
  void cube.offsetHeight; // force reflow to restart animation
  cube.classList.add('rolling');

  setTimeout(() => {
    cube.classList.remove('rolling');
    diceBtn.classList.remove('rolling');
    currentTask = filtered[Math.floor(Math.random() * filtered.length)];
    showTaskResult();
  }, 1000);
}

function showTaskResult() {
  diceArea.style.display = 'none';
  taskResult.classList.add('visible');
  completionScreen.classList.remove('visible');

  const isChaos = currentTask.category === 'Chaos Recovery';
  const card = document.getElementById('resultCard');
  card.className = 'result-card' + (isChaos ? ' chaos' : '');

  const tags = document.getElementById('resultTags');
  const catClass = isChaos ? 'category-chaos' : 'category';
  const minLabel = lang === 'de' ? 'Min' : 'min';
  const energyLabel = lang === 'de' ? (UI_DE[currentTask.energy] || currentTask.energy) : currentTask.energy;
  tags.innerHTML = `
    <span class="tag ${catClass}">${tCat(currentTask.category)}</span>
    <span class="tag energy-${currentTask.energy}">${energyLabel}</span>
    <span class="tag time">~${currentTask.time} ${minLabel}</span>
  `;

  document.getElementById('resultName').textContent = tName(currentTask.name);
  document.getElementById('rerollQuip').textContent = '';
  document.getElementById('timerDisplay').classList.remove('visible');
  clearInterval(timerInterval);
  rerollCount = 0;
}

function resetToRoll() {
  diceArea.style.display = 'flex';
  const prompt = lang === 'de'
    ? 'W\u00e4hle dein Energielevel.<br>Dann w\u00fcrfle.'
    : 'Pick your energy level.<br>Then roll the dice.';
  diceArea.querySelector('.dice-prompt').innerHTML = prompt;
  taskResult.classList.remove('visible');
  completionScreen.classList.remove('visible');
  document.getElementById('summaryScreen').classList.remove('visible');
  document.getElementById('timerDisplay').classList.remove('visible');
  clearInterval(timerInterval);
  rerollCount = 0;
}

diceBtn.addEventListener('click', rollTask);

document.getElementById('btnNext').addEventListener('click', () => {
  rerollCount++;
  const quips = lang === 'de' ? REROLL_DE : REROLL_QUIPS;
  const quip = quips[Math.floor(Math.random() * quips.length)];

  const filtered = getFilteredTasks();
  if (filtered.length <= 1) {
    document.getElementById('rerollQuip').textContent = lang === 'de'
      ? "Das ist die einzige Aufgabe f\u00fcr deine Filter. Probier ein anderes Level oder eine andere Kategorie."
      : "That's the only task matching your filters. Try changing energy or category.";
    return;
  }

  const oldTask = currentTask;
  let newTask = oldTask;
  let attempts = 0;
  while (newTask === oldTask && attempts < 20) {
    newTask = filtered[Math.floor(Math.random() * filtered.length)];
    attempts++;
  }
  currentTask = newTask;

  const isChaos = currentTask.category === 'Chaos Recovery';
  const card = document.getElementById('resultCard');
  card.className = 'result-card' + (isChaos ? ' chaos' : '');

  const catClass = isChaos ? 'category-chaos' : 'category';
  const minLabel = lang === 'de' ? 'Min' : 'min';
  const energyLabel = lang === 'de' ? (UI_DE[currentTask.energy] || currentTask.energy) : currentTask.energy;
  document.getElementById('resultTags').innerHTML = `
    <span class="tag ${catClass}">${tCat(currentTask.category)}</span>
    <span class="tag energy-${currentTask.energy}">${energyLabel}</span>
    <span class="tag time">~${currentTask.time} ${minLabel}</span>
  `;
  document.getElementById('resultName').textContent = tName(currentTask.name);
  document.getElementById('rerollQuip').textContent = quip;

  // Re-trigger card animation
  card.style.animation = 'none';
  card.offsetHeight;
  card.style.animation = '';
});

document.getElementById('btnDoIt').addEventListener('click', completeTask);

// === TIMER ===
document.getElementById('btnTimer').addEventListener('click', () => {
  const td = document.getElementById('timerDisplay');
  td.classList.toggle('visible');
  timerSeconds = timerSelectedMin * 60;
  updateTimerDisplay();
});

document.querySelectorAll('.timer-option').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.timer-option').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
    timerSelectedMin = parseInt(opt.dataset.min);
    timerSeconds = timerSelectedMin * 60;
    updateTimerDisplay();
    clearInterval(timerInterval);
    document.getElementById('timerStart').textContent = lang === 'de' ? UI_DE.timerStart : 'Start';
  });
});

function updateTimerDisplay() {
  const min = Math.floor(timerSeconds / 60);
  const sec = timerSeconds % 60;
  document.getElementById('timerTime').textContent =
    `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

document.getElementById('timerStart').addEventListener('click', function() {
  const startLabel = lang === 'de' ? UI_DE.timerStart : 'Start';
  const pauseLabel = lang === 'de' ? UI_DE.timerPause : 'Pause';
  if (this.textContent === startLabel || this.textContent === 'Start') {
    this.textContent = pauseLabel;
    timerInterval = setInterval(() => {
      timerSeconds--;
      updateTimerDisplay();
      if (timerSeconds <= 0) {
        clearInterval(timerInterval);
        document.getElementById('timerTime').textContent = lang === 'de' ? UI_DE.timesUp : "Time's up!";
        document.getElementById('timerStart').textContent = startLabel;
        document.getElementById('timerDisplay').querySelector('.timer-label').textContent =
          lang === 'de' ? UI_DE.timerEndLabel : "That's it! You can stop. Or keep going. Your call.";
      }
    }, 1000);
  } else {
    clearInterval(timerInterval);
    this.textContent = startLabel;
  }
});

document.getElementById('timerDone').addEventListener('click', () => {
  clearInterval(timerInterval);
  completeTask();
});

// === COMPLETION ===
function completeTask() {
  if (!currentTask) return;

  log.unshift({
    name: currentTask.name,
    category: currentTask.category,
    energy: currentTask.energy,
    completedAt: new Date().toISOString()
  });
  saveLog();

  taskResult.classList.remove('visible');
  completionScreen.classList.add('visible');

  const msgs = lang === 'de' ? COMPLETION_DE : COMPLETION_MESSAGES;
  const msg = msgs[Math.floor(Math.random() * msgs.length)];
  document.getElementById('completionMsg').textContent = msg;
  document.getElementById('completionTask').textContent = `\u2713 ${tName(currentTask.name)}`;

  launchConfetti();
}

document.getElementById('btnRollAgain').addEventListener('click', () => {
  completionScreen.classList.remove('visible');
  diceArea.style.display = 'flex';
  rollTask();
});

document.getElementById('btnDone').addEventListener('click', showDailySummary);

// === DAILY SUMMARY ===
function getTodaysTasks() {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return log.filter(l => new Date(l.completedAt).getTime() >= startOfDay);
}

function showDailySummary() {
  const todaysTasks = getTodaysTasks();
  const count = todaysTasks.length;

  completionScreen.classList.remove('visible');
  taskResult.classList.remove('visible');
  diceArea.style.display = 'none';
  document.getElementById('timerDisplay').classList.remove('visible');
  clearInterval(timerInterval);

  const summaryScreen = document.getElementById('summaryScreen');
  summaryScreen.classList.add('visible');

  const msgBank = lang === 'de' ? SUMMARY_DE : SUMMARY_MESSAGES;
  let msg;
  if (count <= 5) {
    msg = msgBank[count] || msgBank[1];
  } else {
    msg = msgBank.many;
  }

  if (count > 5) {
    document.getElementById('summaryHeadline').textContent = `${count} ${msg.headline}`;
  } else {
    document.getElementById('summaryHeadline').textContent = msg.headline;
  }

  document.getElementById('summaryMessage').textContent = msg.message;
  document.getElementById('summaryCloser').textContent = msg.closer;

  const listEl = document.getElementById('summaryList');
  let listHtml = '';
  todaysTasks.forEach((task, i) => {
    listHtml += `
      <div class="summary-item" style="animation-delay: ${i * 0.1}s">
        <div class="summary-item-check">\u2713</div>
        <div class="summary-item-name">${tName(task.name)}</div>
      </div>
    `;
  });
  listEl.innerHTML = listHtml;

  const totalTime = todaysTasks.reduce((sum, t) => {
    const match = tasks.find(pool => pool.name === t.name);
    return sum + (match ? match.time : 0);
  }, 0);
  if (totalTime > 0) {
    const timeMsg = lang === 'de'
      ? ` Das sind ungef\u00e4hr ${totalTime} Minuten deines Lebens, die du investiert hast, um Dinge besser zu machen.`
      : ` That's roughly ${totalTime} minutes of your life spent making things better.`;
    document.getElementById('summaryMessage').textContent = msg.message + timeMsg;
  }

  launchConfetti();
}

document.getElementById('btnSummaryClose').addEventListener('click', () => {
  document.getElementById('summaryScreen').classList.remove('visible');
  resetToRoll();
});

// === CONFETTI ===
function launchConfetti() {
  const container = document.getElementById('confetti');
  const colors = ['#e8553a', '#f4845f', '#f0c24a', '#4ecb71', '#5b9bf5', '#a78bfa'];

  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.setProperty('--drift', (Math.random() * 200 - 100) + 'px');
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.width = (Math.random() * 8 + 5) + 'px';
    piece.style.height = (Math.random() * 8 + 5) + 'px';
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    piece.style.animationDuration = (Math.random() * 1.5 + 1.5) + 's';
    container.appendChild(piece);
  }

  setTimeout(() => { container.innerHTML = ''; }, 3500);
}

// === ADD TASK MODAL ===
const addTaskModal = document.getElementById('addTaskModal');
let newTaskEnergy = 'low';
let newTaskTime = 10;

document.getElementById('btnAddTask').addEventListener('click', () => {
  addTaskModal.classList.add('visible');
  document.getElementById('newTaskName').value = '';
  document.getElementById('modalError').textContent = '';
  document.getElementById('newTaskName').focus();
});

document.getElementById('modalClose').addEventListener('click', () => {
  addTaskModal.classList.remove('visible');
});

addTaskModal.addEventListener('click', (e) => {
  if (e.target === addTaskModal) addTaskModal.classList.remove('visible');
});

document.querySelectorAll('#modalEnergy .modal-option').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#modalEnergy .modal-option').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    newTaskEnergy = btn.dataset.value;
  });
});

document.querySelectorAll('#modalTime .modal-option').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#modalTime .modal-option').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    newTaskTime = parseInt(btn.dataset.value);
  });
});

document.getElementById('btnSubmitTask').addEventListener('click', () => {
  const name = document.getElementById('newTaskName').value.trim();
  const category = document.getElementById('newTaskCategory').value;
  const errorEl = document.getElementById('modalError');

  if (!name) {
    errorEl.textContent = lang === 'de' ? UI_DE.errNoName : "Give the task a name. Even chaos needs a label.";
    return;
  }

  if (name.length < 3) {
    errorEl.textContent = lang === 'de' ? UI_DE.errTooShort : "Be a bit more specific \u2014 your future self will thank you.";
    return;
  }

  const duplicate = tasks.find(t => t.name.toLowerCase() === name.toLowerCase());
  if (duplicate) {
    errorEl.textContent = lang === 'de' ? UI_DE.errDuplicate : "That task already exists. Your brain isn't as forgetful as you think.";
    return;
  }

  tasks.push({
    name: name,
    category: category,
    energy: newTaskEnergy,
    time: newTaskTime,
    custom: true
  });

  saveTasks();
  addTaskModal.classList.remove('visible');
  renderTasks();
});

// === RENDER TASKS ===
function renderTasks() {
  const container = document.getElementById('tasksList');
  container.innerHTML = '';
  const tasksLabel = lang === 'de' ? 'Aufgaben' : 'tasks';
  document.getElementById('taskCountBadge').textContent = `${tasks.length} ${tasksLabel}`;

  CATEGORIES.forEach(cat => {
    const catTasks = tasks.filter(t => t.category === cat);
    if (catTasks.length === 0) return;

    const group = document.createElement('div');
    group.className = 'task-category-group';

    const isChaos = cat === 'Chaos Recovery';
    group.innerHTML = `<div class="task-category-title${isChaos ? ' chaos' : ''}">
      ${isChaos ? '\u{1F5A4} ' : ''}${tCat(cat)}
      <span class="task-category-count">${catTasks.length}</span>
    </div>`;

    catTasks.forEach(task => {
      const globalIdx = tasks.indexOf(task);
      const item = document.createElement('div');
      item.className = 'task-item';
      item.innerHTML = `
        <div class="task-item-energy ${task.energy}"></div>
        <div class="task-item-name">${tName(task.name)}</div>
        <div class="task-item-time">${task.time}m</div>
        <button class="task-item-delete" data-idx="${globalIdx}">\u00d7</button>
      `;
      group.appendChild(item);
    });

    container.appendChild(group);
  });

  container.querySelectorAll('.task-item-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      tasks.splice(parseInt(btn.dataset.idx), 1);
      saveTasks();
      renderTasks();
    });
  });
}

// === RENDER LOG ===
function renderLog() {
  const container = document.getElementById('logContent');

  if (log.length === 0) {
    const emptyText = lang === 'de'
      ? 'Noch nichts hier.<br>W\u00fcrfle eine Aufgabe und tu das Ding.<br>Kein Druck. Wirklich.'
      : 'Nothing here yet.<br>Roll a task and do the thing.<br>No pressure. Seriously.';
    container.innerHTML = `
      <div class="log-empty">
        <div class="log-empty-icon">\ud83d\udcdd</div>
        <div class="log-empty-text">${emptyText}</div>
      </div>
    `;
    return;
  }

  const thisWeek = log.filter(l => {
    const d = new Date(l.completedAt);
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    return d >= weekAgo;
  });

  const weekLabel = lang === 'de'
    ? 'Dinge diese Woche erledigt \u2014 schau dich an'
    : 'things done this week \u2014 look at you go';
  const locale = lang === 'de' ? 'de-DE' : 'en-US';
  let html = `
    <div class="log-summary">
      <div class="log-summary-count">${thisWeek.length}</div>
      <div class="log-summary-label">${weekLabel}</div>
    </div>
    <div class="log-list">
  `;

  log.forEach(l => {
    const d = new Date(l.completedAt);
    const dateStr = d.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
    const timeStr = d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
    html += `
      <div class="log-item">
        <div class="log-check">\u2713</div>
        <div class="log-info">
          <div class="log-task-name">${tName(l.name)}</div>
          <div class="log-meta">${tCat(l.category)} \u00b7 ${dateStr} \u00b7 ${timeStr}</div>
        </div>
      </div>
    `;
  });

  const clearText = lang === 'de' ? UI_DE.clearLog : 'Clear log';
  const clearConfirmText = lang === 'de' ? UI_DE.clearConfirm : "Tap again to confirm \u2014 this can't be undone";
  html += `</div>
    <button class="log-clear" id="clearLog">${clearText}</button>
  `;

  container.innerHTML = html;

  const clearBtn = document.getElementById('clearLog');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (clearBtn.dataset.confirm === 'true') {
        log = [];
        saveLog();
        renderLog();
      } else {
        clearBtn.dataset.confirm = 'true';
        clearBtn.textContent = clearConfirmText;
        clearBtn.style.borderColor = 'var(--accent)';
        clearBtn.style.color = 'var(--accent)';
        setTimeout(() => {
          clearBtn.dataset.confirm = 'false';
          clearBtn.textContent = clearText;
          clearBtn.style.borderColor = '';
          clearBtn.style.color = '';
        }, 3000);
      }
    });
  }
}

// === LANGUAGE SWITCH ===
function switchLanguage(newLang) {
  lang = newLang;
  localStorage.setItem('jot-lang', lang);

  // Toggle buttons
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`.lang-btn[data-lang="${lang}"]`).classList.add('active');

  // Header
  document.querySelector('[data-i18n="subtitle"]').textContent = lang === 'de' ? UI_DE.subtitle : 'Because one is enough';

  // Nav
  const navBtns = document.querySelectorAll('.nav-btn');
  navBtns[0].textContent = lang === 'de' ? UI_DE.roll : 'Roll';
  navBtns[1].textContent = lang === 'de' ? UI_DE.tasks : 'Tasks';
  navBtns[2].textContent = lang === 'de' ? UI_DE.log : 'Log';

  // Energy
  document.querySelector('.energy-label').textContent = lang === 'de' ? UI_DE.energyLabel : "How's your energy?";
  const eBtns = document.querySelectorAll('.energy-btn');
  eBtns[0].innerHTML = `<span class="energy-icon">\u{1FAAB}</span> <span>${lang === 'de' ? UI_DE.low : 'Low'}</span>`;
  eBtns[1].innerHTML = `<span class="energy-icon">\u26a1</span> <span>${lang === 'de' ? UI_DE.medium : 'Medium'}</span>`;
  eBtns[2].innerHTML = `<span class="energy-icon">\u{1F525}</span> <span>${lang === 'de' ? UI_DE.high : 'High'}</span>`;

  // Category filter
  document.getElementById('catToggle').innerHTML = `<span class="arrow">\u25b8</span> <span>${lang === 'de' ? UI_DE.filterByRoom : 'Filter by room'}</span>`;
  document.querySelectorAll('.cat-chip').forEach(chip => {
    const cat = chip.dataset.cat;
    chip.textContent = cat === 'Chaos Recovery' ? '\u{1F5A4} ' + tCat(cat) : tCat(cat);
  });

  // Dice area
  const dicePrompt = diceArea.querySelector('.dice-prompt');
  if (dicePrompt) dicePrompt.innerHTML = lang === 'de' ? UI_DE.dicePrompt : 'Pick your energy level.<br>Then roll the dice.';
  const diceHint = document.querySelector('.dice-hint');
  if (diceHint) diceHint.textContent = lang === 'de' ? UI_DE.tapToRoll : 'tap to roll';

  // Task result buttons
  document.getElementById('btnDoIt').textContent = lang === 'de' ? UI_DE.letsDoIt : "Let's do it \u2713";
  document.getElementById('btnNext').textContent = lang === 'de' ? UI_DE.nahNext : 'Nah, next one';
  document.getElementById('btnTimer').textContent = lang === 'de' ? UI_DE.timer : '\u23f1 Timer';

  // Timer
  document.querySelector('.timer-label').textContent = lang === 'de' ? UI_DE.timerLabel : 'Just this long. You got it.';
  document.getElementById('timerStart').textContent = lang === 'de' ? UI_DE.timerStart : 'Start';
  document.getElementById('timerDone').textContent = lang === 'de' ? UI_DE.timerDone : 'Done!';
  document.querySelectorAll('.timer-option').forEach(btn => {
    const minLabel = lang === 'de' ? 'Min' : 'min';
    btn.textContent = `${btn.dataset.min} ${minLabel}`;
  });

  // Completion
  document.getElementById('btnRollAgain').textContent = lang === 'de' ? UI_DE.rollAgain : 'Roll again';
  document.getElementById('btnDone').textContent = lang === 'de' ? UI_DE.doneForNow : "I'm done for now";

  // Summary
  document.getElementById('btnSummaryClose').textContent = lang === 'de' ? UI_DE.proudOfMe : "That's enough. I'm proud of me.";

  // Tasks header
  document.querySelector('.tasks-title').textContent = lang === 'de' ? UI_DE.yourTaskPool : 'Your Task Pool';
  document.getElementById('btnAddTask').textContent = lang === 'de' ? UI_DE.addTask : '+ Add task';

  // Add task modal
  document.querySelector('.modal-title').textContent = lang === 'de' ? UI_DE.addTaskTitle : 'Add a task';
  document.querySelector('.modal-subtitle').textContent = lang === 'de' ? UI_DE.addTaskSubtitle : "Make it specific. One action. One surface. You know the drill.";
  const modalLabels = document.querySelectorAll('.modal-label');
  modalLabels[0].textContent = lang === 'de' ? UI_DE.taskNameLabel : "What's the task?";
  modalLabels[1].textContent = lang === 'de' ? UI_DE.energyLevelLabel : 'Energy level';
  modalLabels[2].textContent = lang === 'de' ? UI_DE.categoryLabel : 'Category';
  modalLabels[3].textContent = lang === 'de' ? UI_DE.estTimeLabel : 'Estimated time';
  document.getElementById('newTaskName').placeholder = lang === 'de' ? UI_DE.taskNamePlaceholder : 'e.g. Wipe down the coffee table';
  document.getElementById('btnSubmitTask').textContent = lang === 'de' ? UI_DE.addTaskBtn : 'Add task';

  // Modal energy buttons
  const modalEBtns = document.querySelectorAll('#modalEnergy .modal-option');
  modalEBtns[0].textContent = `\u{1FAAB} ${lang === 'de' ? UI_DE.low : 'Low'}`;
  modalEBtns[1].textContent = `\u26a1 ${lang === 'de' ? UI_DE.medium : 'Medium'}`;
  modalEBtns[2].textContent = `\u{1F525} ${lang === 'de' ? UI_DE.high : 'High'}`;

  // Modal time buttons
  document.querySelectorAll('#modalTime .modal-option').forEach(btn => {
    const minLabel = lang === 'de' ? 'Min' : 'min';
    btn.textContent = `${btn.dataset.value}${minLabel === 'Min' ? ' Min' : 'm'}`;
  });

  // Category dropdown in modal
  const catSelect = document.getElementById('newTaskCategory');
  const catOptions = catSelect.querySelectorAll('option');
  CATEGORIES.forEach((cat, i) => {
    if (catOptions[i]) {
      catOptions[i].textContent = cat === 'Chaos Recovery' ? '\u{1F5A4} ' + tCat(cat) : tCat(cat);
    }
  });

  // Update current task result if visible
  if (currentTask && taskResult.classList.contains('visible')) {
    const isChaos = currentTask.category === 'Chaos Recovery';
    const catClass = isChaos ? 'category-chaos' : 'category';
    const minLabel = lang === 'de' ? 'Min' : 'min';
    const energyLabel = lang === 'de' ? (UI_DE[currentTask.energy] || currentTask.energy) : currentTask.energy;
    document.getElementById('resultTags').innerHTML = `
      <span class="tag ${catClass}">${tCat(currentTask.category)}</span>
      <span class="tag energy-${currentTask.energy}">${energyLabel}</span>
      <span class="tag time">~${currentTask.time} ${minLabel}</span>
    `;
    document.getElementById('resultName').textContent = tName(currentTask.name);
  }

  // Re-render dynamic content
  renderTasks();
  const activeScreen = document.querySelector('.nav-btn.active');
  if (activeScreen && activeScreen.dataset.screen === 'log') renderLog();
}

// Toggle event listeners
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => switchLanguage(btn.dataset.lang));
});

// Restore saved language
const savedLang = localStorage.getItem('jot-lang');
if (savedLang && savedLang !== 'en') switchLanguage(savedLang);
