
// This function runs when the user clicks "Check message"
function checkMessage() {

  // 1. Get the answers
  var a1 = document.querySelector('input[name="q1"]:checked');
  var a2 = document.querySelector('input[name="q2"]:checked');
  var a3 = document.querySelector('input[name="q3"]:checked');
  var a4 = document.querySelector('input[name="q4"]:checked');

  // 2. Make sure all 4 questions are answered
  if (a1 == null || a2 == null || a3 == null || a4 == null) {
    alert("Broo answer all 4 questions first -_-");
    return;
  }

  // 3. Count red flags and collect warning signs
  var flags = 0;
  var warningsHTML = "";

  if (a1.value == "yes") {
    flags = flags + 1;
    warningsHTML += makeWarning(
      "False urgency",
      "A short deadline is meant to make you panic and skip thinking."
    );
  }

  if (a2.value == "yes") {
    flags = flags + 1;
    warningsHTML += makeWarning(
      "Asks for your login",
      "Real universities never ask for your password by message."
    );
  }

  if (a3.value == "yes") {
    flags = flags + 1;
    warningsHTML += makeWarning(
      "Too good to be true",
      "You cannot win a prize in a contest you never entered."
    );
  }

  if (a4.value == "yes") {
    flags = flags + 1;
    warningsHTML += makeWarning(
      "Unfamiliar sender or link",
      "If you do not know the sender, do not trust the link."
    );
  }

  // 4. Decide the risk level
  var level = "";
  var colorClass = "";
  var advice = "";

  if (flags >= 3) {
    level = "High risk";
    colorClass = "high";
    advice = "Do not respond or click anything in this message.";
  }
  else if (flags == 2) {
    level = "Medium risk";
    colorClass = "medium";
    advice = "Be careful. Check with someone you trust first.";
  }
  else if (flags == 1) {
    level = "Low risk";
    colorClass = "low";
    advice = "Looks mostly fine, but double-check the sender.";
  }
  else {
    level = "Looks safe";
    colorClass = "safe";
    advice = "No red flags found. Still stay alert online.";
  }

  // 5. If there are no warnings, show a friendly message
  if (warningsHTML == "") {
    warningsHTML = '<p class="empty-text">No warning signs found.</p>';
  }

  // 6. Create the "What to do" list
  var todoList = [];

  if (flags >= 3) {
    todoList = [
      "Do not click the link",
      "Never share your password or codes",
      "Tell your university IT desk",
      "Delete the message"
    ];
  }
  else if (flags >= 1) {
    todoList = [
      "Do not click the link yet",
      "Contact the sender using an official number",
      "Ask a teacher or friend",
      "Report it if you are unsure"
    ];
  }
  else {
    todoList = [
      "Keep your password private",
      "Check the sender's address",
      "Stay alert for new messages"
    ];
  }

  // 7. Convert the list into HTML
  var todoHTML = "";

  for (var j = 0; j < todoList.length; j++) {
    todoHTML +=
      '<div class="todo">' +
        '<span class="tick">✔</span>' +
        todoList[j] +
      '</div>';
  }

  // 8. Display everything in the Result card
  var resultBox = document.getElementById("result");

  resultBox.innerHTML =
    '<div class="result-box ' + colorClass + '">' +

      '<div class="result-top">' +
        '<span class="result-title">' + level + '</span>' +
        '<span class="result-count">' + flags + ' of 4 red flags</span>' +
      '</div>' +

      '<p class="result-message">' + advice + '</p>' +

    '</div>' +

    '<div class="small-heading">WARNING SIGNS FOUND</div>' +

    warningsHTML +

    '<div class="small-heading">WHAT TO DO</div>' +

    todoHTML;
}


// 9. Helper function to create one warning sign
function makeWarning(title, text) {

  return '<div class="warning">' +
           '<span class="icon">🚩</span>' +
           '<div>' +
             '<b>' + title + '</b>' +
             '<span>' + text + '</span>' +
           '</div>' +
         '</div>';
}
