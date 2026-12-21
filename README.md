# Three-Question Quiz

A beginner-friendly quiz built with HTML, CSS and vanilla JavaScript. It completes the EdBytes Milestone 4 requirements.

## Features
- Reads a supplied JavaScript question array.
- Displays one question and three answer buttons at a time.
- Allows only one answer per question.
- Shows correct or incorrect feedback immediately.
- Displays the final score out of three.
- Includes a restart button and progress indicator.
- Responsive layout and keyboard-visible focus styles.
- Uses `textContent` for question and answer text.

## Project files
- `index.html` — page structure and accessible status areas.
- `style.css` — responsive design and visual styles.
- `app.js` — question data, answer handling, scoring and restart logic.

## Run the project
1. Extract the ZIP file.
2. Open the `three-question-quiz-project` folder.
3. Double-click `index.html`, or open it with Chrome.
4. Select one answer for each question.
5. Choose **Next question** after answering.
6. After question three, review the score. Select **Try again** to restart.

No installation, database or server is required.

## Test cases
1. **All-correct run:** choose `h1`, `CSS`, and `7`. Expected result: `3 / 3`.
2. **Mixed run:** choose `p`, `CSS`, and `5`. Expected result: `1 / 3`.
3. **Boundary check:** try clicking multiple answers for one question. Only the first answer is counted; the remaining choices become disabled.
4. **Navigation check:** the Next button remains disabled until an answer is selected.

## What the JavaScript does
- `renderQuestion()` displays the current question and creates answer buttons.
- `selectAnswer()` checks the selected choice and updates the score once.
- `updateProgress()` updates the progress bar.
- `showResult()` displays the final score.
- The restart handler resets the quiz to its initial state.

## Submission evidence
Add your own screenshots showing:
- The first question and its answer choices.
- Correct-answer feedback.
- Incorrect-answer feedback.
- The final score for an all-correct run and a mixed-answer run.

Explain in your own words what you changed and one thing you learned. Use only fictional/local practice data.
