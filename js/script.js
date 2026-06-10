const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');

const scoreElement = document.createElement('div');
scoreElement.id = 'score';
scoreElement.textContent = 'Score: 0';
document.body.appendChild(scoreElement);

const gameOverScreen = document.createElement('div');
gameOverScreen.id = 'game-over-screen';
gameOverScreen.innerHTML = `
    <h1 id="game-over-title">GAME OVER</h1>
    <p id="final-score">Score: 0</p>
    <button id="reset-btn">▶ JOGAR NOVAMENTE</button>
`;
document.body.appendChild(gameOverScreen);

let score = 0;
let scoreInterval = setInterval(() => {
    score++;
    scoreElement.textContent = `Score: ${score}`;
}, 100);

const jump = () => {
    mario.classList.add('jump');
    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
}

const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {

        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`;

        mario.src = './img/game-over.png';
        mario.style.width = '75px';
        mario.style.marginLeft = '50px';

        clearInterval(scoreInterval);

        document.getElementById('final-score').textContent = `Score: ${score}`;
        gameOverScreen.style.display = 'flex';

        clearInterval(loop);
    }
}, 10);

document.addEventListener('keydown', jump);

document.getElementById('reset-btn').addEventListener('click', () => {
    window.location.reload();
});