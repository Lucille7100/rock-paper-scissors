function getComputerChoice () {
    const randomComputerChoice = (Math.random() * 100);

    if (randomComputerChoice > 70) {
        console.log("rock");
    }
    else if (randomComputerChoice > 40) {
        console.log("paper");
    }
    else {
        console.log("scissors");
    }

    return randomComputerChoice;
}