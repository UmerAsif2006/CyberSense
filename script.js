// script.js - Safety Checker logic.
// Uses QUESTIONS and MESSAGES from data.js.

// ---------- small SVG icon set ----------
const ICONS = {
  gift: '<path d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H8a2.5 2.5 0 110-5c2 0 4 5 4 5zm0 0h4a2.5 2.5 0 100-5c-2 0-4 5-4 5z"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18"/>',
  flag: '<path d="M5 21V4h11l-1.5 4L16 12H5"/>',
  check: '<path d="M5 12l5 5 9-10"/>'
};

function icon(name, size) {
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" ' +
    'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ' +
    'aria-hidden="true">' + ICONS[name] + '</svg>';
}

// ---------- page state ----------
let selectedMessageId = MESSAGES[0].id;   // first message is picked by default
const answers = {};                        // { urgency: true, login: false, ... }

// ---------- grab elements ----------
const messageList = document.getElementById("message-list");
const questionList = document.getElementById("question-list");
const checkBtn = document.getElementById("check-btn");
const formError = document.getElementById("form-error");
const resultBox = document.getElementById("result");

// ---------- step 1: draw the message choices ----------
function renderMessages() {
  messageList.innerHTML = "";
  MESSAGES.forEach(function (msg) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "message-option";
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", msg.id === selectedMessageId ? "true" : "false");
    btn.innerHTML =
      '<span class="msg-icon">' + icon(msg.icon, 22) + '</span>' +
      '<span>' +
        '<span class="msg-top">' +
          '<span class="msg-title">' + msg.title + '</span>' +
          '<span class="msg-from">From: ' + msg.from + '</span>' +
        '</span>' +
        '<p class="msg-preview">' + msg.preview + '</p>' +
      '</span>' +
      '<span class="radio"></span>';

    btn.addEventListener("click", function () {
      selectedMessageId = msg.id;
      renderMessages();
      clearResult();
    });
    messageList.appendChild(btn);
  });
}

// ---------- step 2: draw the Yes / No questions ----------
function renderQuestions() {
  questionList.innerHTML = "";
  QUESTIONS.forEach(function (q) {
    const row = document.createElement("div");
    row.className = "question-row";

    const text = document.createElement("span");
    text.className = "question-text";
    text.textContent = q.text;

    const group = document.createElement("div");
    group.className = "yn";

    [["Yes", true], ["No", false]].forEach(function (pair) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = pair[0];
      b.setAttribute("aria-pressed", answers[q.id] === pair[1] ? "true" : "false");
      b.addEventListener("click", function () {
        answers[q.id] = pair[1];
        formError.hidden = true;
        renderQuestions();
      });
      group.appendChild(b);
    });

    row.appendChild(text);
    row.appendChild(group);
    questionList.appendChild(row);
  });
}

// ---------- helpers ----------
function getSelectedMessage() {
  return MESSAGES.find(function (m) { return m.id === selectedMessageId; });
}

function clearResult() {
  resultBox.innerHTML =
    '<p class="placeholder">Your result will appear here after you press <strong>Check message</strong>.</p>';
}

function allAnswered() {
  return QUESTIONS.every(function (q) { return answers[q.id] !== undefined; });
}

// ---------- step 3: count the flags and decide the verdict ----------
function checkMessage() {
  if (!allAnswered()) {
    formError.textContent = "Please answer all four questions first.";
    formError.hidden = false;
    return;
  }
  formError.hidden = true;

  const msg = getSelectedMessage();

  // 1) count the red flags the user said "Yes" to
  let flagCount = 0;
  const foundFlags = [];
  QUESTIONS.forEach(function (q) {
    if (answers[q.id] === true) {
      flagCount++;
      foundFlags.push(q);
    }
  });

  // 2) if / else verdict
  let level, title, action;
  if (flagCount >= 3) {
    level = "high";
    title = "High risk";
    action = "Do not respond or click anything in this message.";
  } else if (flagCount === 2) {
    level = "medium";
    title = "Medium risk";
    action = "Be careful. Check with the real organisation before you do anything.";
  } else if (flagCount === 1) {
    level = "low";
    title = "Low risk";
    action = "One warning sign found. Double-check before you reply or click.";
  } else {
    level = "low";
    title = "Looks safe";
    action = "No red flags found, but verify through the official website if unsure.";
  }

  // 3) compare with what the message really contains
  const missed = msg.flags.filter(function (id) { return answers[id] !== true; });
  const extra = QUESTIONS.filter(function (q) {
    return answers[q.id] === true && msg.flags.indexOf(q.id) === -1;
  });

  showResult(msg, level, title, action, flagCount, foundFlags, missed, extra);
}

function showResult(msg, level, title, action, flagCount, foundFlags, missed, extra) {
  // meter: 4 bars, filled according to flag count
  let meter = "";
  for (let i = 0; i < QUESTIONS.length; i++) {
    meter += '<span class="' + (i < flagCount ? "on" : "") + '"></span>';
  }

  // warning signs list
  let warnings;
  if (foundFlags.length === 0) {
    warnings = '<p class="none-found">You did not mark any warning signs.</p>';
  } else {
    warnings = '<ul class="warning-list">' + foundFlags.map(function (q) {
      const note = msg.flagNotes[q.id] || q.warningText;
      return '<li><span class="warn-icon">' + icon("flag", 20) + '</span>' +
        '<div><div class="warn-title">' + q.warningTitle + '</div>' +
        '<div class="warn-text">' + note + '</div></div></li>';
    }).join("") + '</ul>';
  }

  // what to do list
  const todo = '<ul class="todo-list">' + msg.advice.map(function (item) {
    return '<li><span class="tick">' + icon("check", 14) + '</span>' + item + '</li>';
  }).join("") + '</ul>';

  // feedback note when the answers do not match the message
  let note = "";
  if (missed.length > 0) {
    const names = missed.map(function (id) {
      return QUESTIONS.find(function (q) { return q.id === id; }).warningTitle.toLowerCase();
    });
    note = '<div class="note">Look again: this message also shows ' + names.join(", ") + '.</div>';
  } else if (extra.length > 0) {
    note = '<div class="note">Check again: some of your "Yes" answers do not match this message.</div>';
  }

  resultBox.innerHTML =
    '<div class="verdict ' + level + '">' +
      '<div class="verdict-top"><h3>' + title + '</h3>' +
      '<span class="count">' + flagCount + ' of ' + QUESTIONS.length + ' red flags</span></div>' +
      '<div class="meter">' + meter + '</div>' +
      '<p class="action">' + action + '</p>' +
    '</div>' +
    '<div class="section-label">Warning signs found</div>' + warnings +
    '<div class="section-label">What to do</div>' + todo + note;
}

// ---------- start ----------
checkBtn.addEventListener("click", checkMessage);
renderMessages();
renderQuestions();