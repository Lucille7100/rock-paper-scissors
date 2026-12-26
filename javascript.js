let humanScore = 0;
let computerScore = 0;


function getComputerChoice () {
    const randomComputerChoice = (Math.random());

    if (randomComputerChoice > .70) {
        return "rock";
    }
    else if (randomComputerChoice > .40) {
        return "paper";
    }
    else {
        return "scissors";
    }
}

function getHumanChoice () {
    let userInput = prompt ("You choose?");
    let convertInput = userInput.toLowerCase();

        if (convertInput === "rock") {
         return "rock";
        }
        else if (convertInput === "paper") {
         return "paper";
        }
        else if (convertInput === "scissors") {
         return "scissors";
        }
        else {
            return "Invalid input";
        }

    
}

function playRound (humanChoice = getHumanChoice(), computerChoice = getComputerChoice()) {
    let determineWinner = humanChoice; {
        if (humanChoice === "rock" && computerChoice === "scissors") {
            console.log("You win! rock beats scissors");
        } 
        else if (humanChoice === "rock" && computerChoice === "paper") {
            console.log("You win! rock beats paper");
        }
        else if (humanChoice === "rock" && computerChoice === "rock") {
            console.log("Draw! rock can't beat rock");
        }
        else if (humanChoice === "paper" && computerChoice === "scissors") {
            console.log("You lose! scissors beat paper");
        } 
        else if (humanChoice === "paper" && computerChoice === "rock") {
            console.log("You win! paper beats rock");
        } 
        else if (humanChoice === "paper" && computerChoice === "paper") {
            console.log("Draw! paper can't beat paper");
        }
        else if (humanChoice === "scissors" && computerChoice === "paper") {
            console.log("You win scissors beats paper"); 
        }
        else if (humanChoice === "scissors" && computerChoice === "rock") {
            console.log("You lose! rock beats scissors"); 
        }
        else if (humanChoice === "scissors" && computerChoice === "scissors") {
            console.log("Draw! scissors can't beat scissors"); 
        }
        else {
            return "Invalid round";
        }

        
    }
    }