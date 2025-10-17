const computer = document.getElementById("computer");
const player = document.getElementById("player");
const resultD = document.getElementById("resultD");

const choice = ["rock","paper","scissors"];

function play(playerChoice){
    const computerChoice = choice[Math.floor(Math.random()*3)];
    let result = ``;
    if(playerChoice === computerChoice){
        result = "It's a Tie !";
    }
    else{
        switch(playerChoice){
            case "rock":
                result = (computerChoice === "paper") ?"You Lose !":"You Win !";
                break;
            case "paper":
                result = (computerChoice === "scissors") ? "You Lose !":"You Win !";
                break;
            case "scissors":
                result = (computerChoice === "rock") ? "You Lose !":"You Win !";
                break;
        }
    }
    player.textContent =`Players Choice : ${playerChoice}`; 
    computer.textContent =`Computers Choice : ${computerChoice}`; 
    resultD.textContent = `${result}`;
}
