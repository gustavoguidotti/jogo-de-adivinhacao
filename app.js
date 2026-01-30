const guesses = [];

let randomNum, remainingAttempts, isGameOver;

const startGame = () => {
    randomNum = Math.ceil(Math.random() * 100);
    guesses.length = 0;
    remainingAttempts = 10;
    isGameOver = false;
    retryBtn.classList.add('hidden');
    guessBtn.classList.remove('hidden');
    showTries(remainingAttempts);
    showMessage('');
    console.log(randomNum);
};

const getId = id => document.getElementById(id);

const input = getId('palpite');
const messageEl = getId('mensagem');
const attemptsEl = getId('tentativas');
const guessBtn = getId('chutar');
const retryBtn = getId('reiniciar');

const showTries = remainingAttempts => {
    attemptsEl.textContent = `Voce tem ${remainingAttempts} tentativa(s) restante(s).`;
};

const showMessage = message => {
    messageEl.textContent = message;
};

//
const guess = () => {
    const inputValue = parseInt(input.value);
    if (!isValidGuess(inputValue)) {
        showMessage(
            'Digite um número entre 1 e 100 que ainda não foi tentado.',
        );
        return;
    }
    guesses.push(inputValue);

    remainingAttempts--;
    if (remainingAttempts === 0) {
        isGameOver = true;
        updateUI();
    } else {
        updateUI(inputValue);
    }
};

// Compares input number to random number and updates UI
const updateUI = numInput => {
    input.value = '';
    if (!isGameOver) {
        if (numInput < randomNum) {
            showMessage('O número secreto é maior');
            showTries(remainingAttempts);
        } else if (numInput > randomNum) {
            showMessage('O número secreto é menor');
            showTries(remainingAttempts);
        } else {
            isGameOver = true;
            showMessage('Você acertou!');
            attemptsEl.textContent = '';
            guessBtn.classList.add('hidden');
            retryBtn.classList.remove('hidden');
        }
    } else {
        showMessage(`Você perdeu! O número era ${randomNum}`);
        attemptsEl.textContent = '';
        guessBtn.classList.add('hidden');
        retryBtn.classList.remove('hidden');
    }
};

const isValidGuess = inputValue =>
    0 < inputValue && inputValue <= 100 && !guesses.includes(inputValue);

// Event Handlers
guessBtn.addEventListener('click', guess);
retryBtn.addEventListener('click', startGame);
document.addEventListener('keydown', evt => {
    if (evt.key === 'Enter' && input.value) guess();
    else if (evt.key === 'Enter' && isGameOver) startGame();
});

startGame();
