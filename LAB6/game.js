// Game state variables
let gameStarted = false;
let playerName = "";
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = [];

// Image file mapping for each choice
const choiceImages = {
  rock: "rock.jpeg",
  paper: "paper.png",
  scissors: "scissor.jpeg"
};

// Start the game after validating player name
function startGame() {
  const input = document.getElementById("playerName").value.trim();

  if (input === "") {
    alert("Please enter your name.");
    return;
  }

  playerName = input;
  gameStarted = true;

  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + playerName + "!";
  document.getElementById("startTime").innerHTML = "Started on: " + new Date();
}

// Pick a random choice for the computer
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const index = Math.floor(Math.random() * 3);
  return choices[index];
}

// Play one round of Rock, Paper, Scissors
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  const computerChoice = getComputerChoice();
  roundCount++;

  // Update images and labels
  document.getElementById("playerImg").src = choiceImages[playerChoice];
  document.getElementById("computerImg").src = choiceImages[computerChoice];
  document.getElementById("playerChoiceText").innerHTML = playerChoice.toUpperCase();
  document.getElementById("computerChoiceText").innerHTML = computerChoice.toUpperCase();

  // Determine winner using if...else
  let outcome = "";
  let color = "grey";

  if (playerChoice === computerChoice) {
    outcome = "Draw";
    draws++;
    color = "grey";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcome = "Win";
    wins++;
    color = "green";
  } else {
    outcome = "Lose";
    losses++;
    color = "red";
  }

  // Store result and update scoreboard
  results.push(outcome);
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Update result message and colour
  const resultEl = document.getElementById("result");
  resultEl.innerHTML =
    playerName + " chose " + playerChoice + ", Computer chose " + computerChoice + " &mdash; " + outcome + "!";
  resultEl.style.color = color;

  // Append row to the history table
  const historyBody = document.getElementById("historyBody");
  historyBody.innerHTML +=
    "<tr>" +
    "<td>" + roundCount + "</td>" +
    "<td>" + playerChoice + "</td>" +
    "<td>" + computerChoice + "</td>" +
    "<td style='color:" + color + ";font-weight:bold;'>" + outcome + "</td>" +
    "</tr>";
}

// Count wins with a for loop and display rounded win percentage
function showSummary() {
  const totalRounds = results.length;

  if (totalRounds === 0) {
    document.getElementById("summary").innerHTML = "You have not played any rounds yet.";
    return;
  }

  let winCount = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  const percentage = Math.round((winCount / totalRounds) * 100);
  document.getElementById("summary").innerHTML =
    "You played " + totalRounds + " rounds and won " + percentage + "%.";
}

// Reset scores, history, and messages
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  roundCount = 0;
  results = [];

  document.getElementById("wins").innerHTML = "0";
  document.getElementById("losses").innerHTML = "0";
  document.getElementById("draws").innerHTML = "0";
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("result").style.color = "";
  document.getElementById("summary").innerHTML = "";
}