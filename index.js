const readline = require('readline');

// Setup for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Game statistics
let stats = {
  wins: 0,
  losses: 0,
  ties: 0
};

const moves = ['rock', 'paper', 'scissors'];

// Helper: ask a question and get an answer
function prompt(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
}

// Computer picks randomly
function getComputerMove() {
  const randomIndex = Math.floor(Math.random() * 3);
  return moves[randomIndex];
}

// Determine winner of a round
function determineWinner(user, computer) {
  if (user === computer) return 'tie';
  if (
    (user === 'rock' && computer === 'scissors') ||
    (user === 'scissors' && computer === 'paper') ||
    (user === 'paper' && computer === 'rock')
  ) {
    return 'win';
  }
  return 'lose';
}

// Update statistics after each round
function updateStats(result) {
  if (result === 'win') stats.wins++;
  else if (result === 'lose') stats.losses++;
  else if (result === 'tie') stats.ties++;
}

// Display current statistics
function showStats() {
  console.log(`\n--- Statistics ---`);
  console.log(`Wins:   ${stats.wins}`);
  console.log(`Losses: ${stats.losses}`);
  console.log(`Ties:   ${stats.ties}`);
  console.log(`-----------------\n`);
}

// Reset all statistics
function resetStats() {
  stats = { wins: 0, losses: 0, ties: 0 };
  console.log('Statistics have been reset.\n');
}

// Play one round of Rock-Paper-Scissors
async function playRound() {
  console.log('\nChoose your move:');
  console.log('1. Rock');
  console.log('2. Paper');
  console.log('3. Scissors');
  
  const choice = await prompt('Enter 1, 2, or 3: ');
  
  let userMove;
  if (choice === '1') userMove = 'rock';
  else if (choice === '2') userMove = 'paper';
  else if (choice === '3') userMove = 'scissors';
  else {
    console.log('Invalid input. Please enter 1, 2, or 3.');
    return;
  }
  
  const computerMove = getComputerMove();
  console.log(`You chose ${userMove}. Computer chose ${computerMove}.`);
  
  const result = determineWinner(userMove, computerMove);
  if (result === 'win') console.log('You win! 🎉');
  else if (result === 'lose') console.log('You lose! 😞');
  else console.log("It's a tie! 🤝");
  
  updateStats(result);
}

// Main menu loop
async function mainMenu() {
  while (true) {
    console.log('\n===== Rock-Paper-Scissors =====');
    console.log('1. Start a game');
    console.log('2. View statistics');
    console.log('3. Reset statistics');
    console.log('4. Quit');
    
    const choice = await prompt('Enter your choice (1-4): ');
    
    if (choice === '1') {
      await playRound();
    } else if (choice === '2') {
      showStats();
    } else if (choice === '3') {
      resetStats();
    } else if (choice === '4') {
      console.log('Thanks for playing! Goodbye.');
      rl.close();
      break;
    } else {
      console.log('Invalid choice. Please enter 1, 2, 3, or 4.');
    }
  }
}

// Start the game
mainMenu();