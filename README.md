# Boundary Lab

Interactive ML Module 1 study site for Candidate Elimination and Find-S. Includes editable training examples, BAI503 worked questions, practice quizzes and exam mode with per-step feedback.

## Local use

Serve the static files with `python -m http.server 8000 --directory dist` and open http://localhost:8000. Choose Find-S or Candidate Elimination, then select the simulator, worked problems, practice or exam mode.

## Tests

Use Node.js 20 or newer. Run `node test.js` and `node find-test.js` from the repository root.

## Hosting

Serve only the dist directory. Access control is provided by the hosting platform. Restrict access to the owner before deployment. The app keeps progress in memory until reload.
