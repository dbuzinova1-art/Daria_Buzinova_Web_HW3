
let player = 'X';
let gameOver = false;
let board = document.getElementById('board');
let statusText = document.getElementById('status');
let resetButton = document.getElementById('reset');
let game = ['', '', '', '', '', '', '', '', ''];

// выигрышные комбинации
let wins = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

// игровое поле
for (let i = 0; i < 9; i++) {
    let cell = document.createElement('div');
    cell.className = 'cell';
    cell.index = i;  
    board.appendChild(cell);

    cell.onclick = function () {
        if (game[this.index] !== '' || gameOver) {
            return;
        }
        game[this.index] = player;
        this.innerText = player;
        checkWin();

  
        if (!gameOver) {
            if (player === 'X') {
                player = 'O';
            } else {
                player = 'X';
            }
            statusText.innerText = 'Ходит игрок: ' + player;
        }
    };
}

// проверка победы и ничьи
function checkWin() {
    for (let i = 0; i < wins.length; i++) {
        let a = wins[i][0];
        let b = wins[i][1];
        let c = wins[i][2];

        if (
            game[a] !== '' &&
            game[a] === game[b] &&
            game[a] === game[c]
        ) {
            statusText.innerText = 'Победил игрок: ' + player;
            gameOver = true;
            return;
        }
    }

    // проверка ничьи
    let empty = false;
    for (let i = 0; i < game.length; i++) {
        if (game[i] === '') {
            empty = true;
        }
    }

    if (!empty) {
        statusText.innerText = 'Ничья';
        gameOver = true;
    }
}

// сброс игры
resetButton.onclick = function () {
    player = 'X';
    gameOver = false;
    statusText.innerText = 'Ходит игрок: X';

    for (let i = 0; i < game.length; i++) {
        game[i] = '';
        board.children[i].innerText = '';
    }
};
