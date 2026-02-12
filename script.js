let result = document.getElementById("result");

let choices = ["rock", "paper", "scissors"];

function play(userChoice) {

  let randomIndex = Math.floor(Math.random() * 3);
  let computerChoice = choices[randomIndex];

  if (userChoice === computerChoice) {
    result.innerText = "It's a Draw 😐";
  } 
  else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    result.innerText = "You Win 😎🔥";
  } 
  else {
    result.innerText = "You Lose 😭";
  }
}

document.getElementById("rock").addEventListener("click", function() {
  play("rock");
});

document.getElementById("paper").addEventListener("click", function() {
  play("paper");
});

document.getElementById("scissors").addEventListener("click", function() {
  play("scissors");
});
