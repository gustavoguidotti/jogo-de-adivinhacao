let randomNum = Math.ceil(Math.random() * 100);
const guesses = [];
let remainingAttempts = 10;
let isGameOver = false;

const getId = id => document.getElementById(id);

const input = getId('palpite');
const messageEl = getId('mensagem');
const attemptsEl = getId('tentativas');
const guessBtn = getId('chutar');

const showTries = remainingAttempts => {
  attemptsEl.textContent = `Voce tem ${remainingAttempts} tentativa(s) restante(s).`;
};

const showMessage = message => {
  messageEl.textContent = message;
};

const clearInput = () => (input.value = '');

//
const guess = () => {
  const inputValue = parseInt(input.value);
  if (!isValidGuess(inputValue) || isGameOver) return;

  remainingAttempts--;
  updateUI(inputValue);
  if (remainingAttempts === 0) {
    gameOver();
    showMessage('Você perdeu!');
  }
  guesses.push(inputValue);
};

// Compares input number to random number and updates UI
const updateUI = numInput => {
  if (numInput < randomNum) {
    clearInput();
    showMessage('O número secreto é maior');
    showTries(remainingAttempts);
  } else if (numInput > randomNum) {
    clearInput();
    showMessage('O número secreto é menor');
    showTries(remainingAttempts);
  } else {
    gameOver();
    showMessage('Você acertou!');
  }
};

// Event Handlers
guessBtn.addEventListener('click', guess);
document.addEventListener('keypress', evt => {
  if (evt.key === 'Enter' && input.value) guess();
});

const isValidGuess = inputValue =>
  0 < inputValue && inputValue <= 100 && !guesses.includes(inputValue);

const gameOver = () => {
  isGameOver = true;
  clearInput();
  attemptsEl.textContent = '';
};
