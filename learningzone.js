// Simple Quiz Script for Learning Zone (Module 8)
let topic = "phishing";                                                     // Stores the currently selected quiz topic
let index = 0;                                                              // Tracks the current question number (0 = first question)
let score = 0;                                                              // Counts how many questions the user got right

// Start or switch a quiz
function startQuiz(newTopic) {                                              // Runs when a user clicks one of the 5 topic buttons
  topic = newTopic;                                                         // Save the newly clicked topic name
  index = 0;                                                                // Reset back to the first question
  score = 0;                                                                // Reset the score back to 0
  showQuestion();                                                           // Display the first question on the page
}                                                                           // End of startQuiz function

// Show the current question
function showQuestion() {                                                   // Draws the active question or the final score screen
  let list = QUIZ_QUESTIONS[topic];                                         // Get the array of questions for this topic (from data.js)
  let box = document.getElementById("quiz-box");                            // Find the HTML container where the quiz is shown
  document.getElementById("score-display").textContent = "Score: " + score; // Update the score text at the top of the card

  // Quiz finished
  if (index >= list.length) {                                               // Check if all questions in this topic are finished
    document.getElementById("question-counter").textContent = "Done!";      // Change the counter text to "Done!"
    box.innerHTML =                                                         // Replace the quiz box with the final result screen
      "<h2>Your score: " + score + " / " + list.length + "</h2>" +          // Show final score out of total questions
      '<button class="btn-primary" onclick="startQuiz(\'' + topic + '\')">Try Again</button>'; // Button to restart the same quiz
    return;                                                                 // Stop the function here so no more questions are drawn
  }                                                                         // End of if block

  let q = list[index];                                                      // Get the current question object
  let letters = ["A", "B", "C", "D"];                                       // Labels shown before each answer choice
  document.getElementById("question-counter").textContent =                 // Update the "Question X of Y" counter text
    "Question " + (index + 1) + " of " + list.length;                       // Add 1 to index so users see 1 instead of 0

  let html = '<h2 class="question-text">' + q.question + '</h2><div class="options-list">'; // Start building HTML with the question text
  for (let i = 0; i < q.options.length; i++) {                              // Loop through every option for this question
    html += '<button class="option-btn" onclick="checkAnswer(' + i + ')">' + // Create a button that passes its option number to checkAnswer
              letters[i] + ". " + q.options[i] +                            // Show the letter (A/B/C/D) and the option text
            "</button>";                                                    // Close the option button tag
  }                                                                         // End of options loop
  html += '</div><p id="feedback"></p>';                                    // Close options list and add empty feedback paragraph
  html += '<button id="next-btn" class="btn-primary" onclick="nextQuestion()" disabled>Next</button>'; // Add Next button (disabled until answered)

  box.innerHTML = html;                                                     // Put the finished HTML inside the quiz box on screen
}                                                                           // End of showQuestion function

// Check the answer and show instant feedback
function checkAnswer(choice) {                                              // Runs when the user clicks an option button
  let q = QUIZ_QUESTIONS[topic][index];                                     // Get the current question object
  let feedback = document.getElementById("feedback");                       // Find the feedback paragraph element

  if (choice === q.correctAnswer) {                                         // Check if the clicked option matches the right answer
    score++;                                                                // Add 1 to the score
    feedback.className = "feedback-box correct";                            // Apply the green/purple "correct" style
    feedback.textContent = "Correct! " + q.explanation;                     // Show "Correct!" and the explanation
  } else {                                                                  // Otherwise, the user picked a wrong option
    feedback.className = "feedback-box wrong";                              // Apply the red "wrong" style
    feedback.textContent = "Wrong! " + q.explanation;                       // Show "Wrong!" and the explanation
  }                                                                         // End of if / else block

  document.getElementById("score-display").textContent = "Score: " + score; // Update the score text at the top
  document.getElementById("next-btn").disabled = false;                     // Enable the Next button so user can continue
}                                                                           // End of checkAnswer function

// Go to the next question
function nextQuestion() {                                                   // Runs when the user clicks the Next button
  index++;                                                                  // Move to the next question number
  showQuestion();                                                           // Draw the new question on screen
}                                                                           // End of nextQuestion function

startQuiz("phishing");                                                      // Automatically start Phishing Basics when page loads
