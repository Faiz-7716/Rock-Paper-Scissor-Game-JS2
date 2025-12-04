const score = JSON.parse(localStorage.getItem("score")) || { 
  win: 0,
  loose: 0, 
  tie: 0
 };

function resetScore() {
  score.win = 0;
  score.loose = 0;
  score.tie = 0;
  localStorage.setItem("score", JSON.stringify(score));
  console.log(`Wins : ${score.win} Loose : ${score.loose} Tie : ${score.tie}`);
  updateScore();
}

function pickComputerMove() {
  const randomNumber = Math.random();
  let ComputerChoice = "";
  if (0 <= randomNumber && randomNumber < 1 / 3) {
    ComputerChoice = "Rock";
  } else if (1 / 3 <= randomNumber && randomNumber < 2 / 3) {
    ComputerChoice = "Paper";
  } else {
    ComputerChoice = "Scissors";
  }
  return ComputerChoice;
}
let intervalId;
checkConsole = false;
buttonAuto = document.querySelector('.autoPlay');
function autoPlay(){
if(!checkConsole){
 intervalId = setInterval(function(){
    const playerInput = pickComputerMove();
    playerChoice(playerInput);}, 1500);
  checkConsole = true;
  buttonAuto.innerHTML = "Stop Play";

}
else{
  clearInterval(intervalId);
  checkConsole = false;
  buttonAuto.innerHTML = "Auto Play";
}
}

function playerChoice(playerInput) {
  const ComputerChoice = pickComputerMove();
  console.log(ComputerChoice);

  let result = "";
  if (playerInput == "Scissors") {
    if (ComputerChoice == "Rock") {
      result = "Loose";
    } else if (ComputerChoice == "Paper") {
      result = "Win";
    } else {
      result = "Tie";
    }
  } else if (playerInput == "Rock") {
    if (ComputerChoice == "Rock") {
      result = "Tie";
    } else if (ComputerChoice == "Paper") {
      result = "Loose";
    } else {
      result = "Win";
    }
  } else if (playerInput == "Paper") {
    if (ComputerChoice == "Rock") {
      result = "Win";
    } else if (ComputerChoice == "Paper") {
      result = "Tie";
    } else {
      result = "Loose";
    }
  }
  scoreUpdate(result);
  updateScore();
  console.log(result);
  document.querySelector(
    ".js-move-p"
  ).innerHTML = `You Choose : <img src="${playerInput.toLowerCase()}-emoji.png">  -  Computer Choice : <img src="${ComputerChoice.toLowerCase()}-emoji.png"> `;
  document.querySelector(".js-result-p").innerHTML = `Result : ${result}`;
}

function scoreUpdate(result) {
  if (result == "Win") {
    score.win += 1;
  } else if (result == "Loose") {
    score.loose += 1;
  } else {
    score.tie += 1;
  }
  localStorage.setItem("score", JSON.stringify(score));
  return score;
}

function updateScore() {
  document.querySelector(
    ".js-score-p"
  ).innerHTML = `Wins : ${score.win} Loose : ${score.loose} Tie : ${score.tie}`;
}
updateScore();
