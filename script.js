
const playButton = document.querySelector(".playBtn");
playButton.addEventListener("click", playGame);

let humanScore = 0;
let computerScore = 0;
const ROUND_NUMBERS = 5


function playGame() {
    let humanSelection = 0;
    let computerSelection = 0;
    
    for (let i=ROUND_NUMBERS;i>0;i--) {
        humanSelection = getHumanChoice();
        computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    if(humanScore > computerScore){
        console.log(`>>>Congratulations, you have won!! You scored: ${humanScore}, and computer scored: ${computerScore}`);
    } else if (humanScore < computerScore) {
        console.log(`>>>Unlucky, you lose! You scored: ${humanScore}, and computer scored: ${computerScore}`);
    } else {
        console.log(`>>>It's a Draw! You scored: ${humanScore}, and computer scored: ${computerScore}`);
    }
    //reset scores
    humanScore = 0;
    computerScore = 0;
}

function playRound(humanSelection, computerSelection) {
    if(humanSelection === computerSelection){
        console.log("It's a Draw! ");
    } else if(humanSelection === 'rock' && computerSelection === 'scissors') {
        humanScore++;
        console.log("You win! Rock beats scissors");
    } else if(humanSelection === 'rock' && computerSelection === 'paper') {
        computerScore++;
        console.log("You lose! Paper beats Rock");
    } else if(humanSelection === 'paper' && computerSelection === 'rock') {
        humanScore++;
        console.log("You win! Paper beats Rock");
    } else if(humanSelection === 'paper' && computerSelection === 'scissors') {
        computerScore++;
        console.log("You lose! Scissors beats paper");
    } else if(humanSelection === 'scissors' && computerSelection === 'paper') {
        humanScore++;
        console.log("You win! Scissors beats paper");
    } else if(humanSelection === 'scissors' && computerSelection === 'rock') {
        computerScore++;
        console.log("You lose! Rock beats scissors");
    } else{
        console.log("Error! Incorrect choice");
    }
}

function getComputerChoice() {
    const min = 1;
    const max = 3;
    let choice = Math.floor(Math.random() * (max - min + 1) + min);

    if(choice === 1){
        return "rock";
    }
    else if (choice === 2) {
        return "paper";
    }
    else if(choice === 3) {
        return "scissors";
    }
    else {
        return "error";
    }
}

function getHumanChoice() {
    let humanChoice = prompt("Rock, Paper or Scissors?").toLowerCase();
    return humanChoice;
}