document.addEventListener('DOMContentLoaded', () => {
    const state = {
        currentPlayer: 0,
        gameActive: true,
        turn: 0,
        board: ['', '', '', '', '', '', '', '', '',],
        players: ['X', 'O']
    }

    const actions = {
        "replay": () => {
            resetGame();
            hideModal();
        },
        "stop": () => {
            elements.gameTitle.textContent = 'Obrigado por jogar';
            elements.replayBtn.classList.remove('hidden');
            state.gameActive = false;
            hideModal();
        }
    }

    const winConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontais
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Verticais
        [0, 4, 8], [2, 4, 6]             // Diagonais
    ];

    const elements = {
        board: document.querySelector('.board'),
        gameTitle: document.querySelector('.game-title'),
        replayBtn: document.querySelector('#replay-btn'),
        modal: document.querySelector('.modal'),
        modalTitle: document.querySelector('.modal-title'),
        overlay: document.querySelector('.overlay')
    }

    const switchPlayer = activePlayer => activePlayer ^ 1;

    const showModal = () => {
        elements.modal.classList.remove('hidden');
        elements.overlay.classList.remove('hidden');
    }

    const hideModal = () => {
        elements.modal.classList.add('hidden');
        elements.overlay.classList.add('hidden');
    }

    const resetGame = () => {
        state.currentPlayer = 0;
        state.gameActive = true;
        state.turn = 0;
        state.board = ['', '', '', '', '', '', '', '', '',];

        elements.gameTitle.textContent = 'JOGO DA VELHA';
        elements.modalTitle.textContent = '';
        elements.replayBtn.classList.add('hidden');

        renderGame();
    }

    function updateState(index) {
        if (state.board[index] !== '' || !state.gameActive) return;

        const playerMark = state.players[state.currentPlayer];

        state.board[index] = playerMark;
        state.turn++;

        renderGame();

        if (checkWinner()){
            showModal();
        }

        if (state.turn === 9 && !checkWinner()){
            elements.modalTitle.textContent = "Empate!";
            showModal();
        }

        state.currentPlayer = switchPlayer(state.currentPlayer);
    }

    function checkWinner () {
        if (state.turn < 5) return;

        let roundWon = false;
        for (let i = 0; i < winConditions.length; i++){
            const [a, b, c] = winConditions[i];
            if (state.board[a] && state.board[a] === state.board[b] && state.board[a] === state.board[c]){
                elements.modalTitle.textContent = `O jogador ${state.players[state.currentPlayer]} venceu!`;
                roundWon = true;
                return roundWon;
            }
        }

        return roundWon;
    }

    function renderGame(){
        const cells = elements.board.children;
        const arrayCells = Array.from(cells);

        arrayCells.forEach((cell, i) => {
            cell.textContent = state.board[i];
        });
    }

    elements.board.addEventListener('click', event => {
        const box = event.target.closest('.cell');
        if (!box) return;

        const index = parseInt(box.dataset.index);
        if (index === undefined) return;

        updateState(index);
    });

    document.body.addEventListener('click', e => {
        const button = e.target.closest('.btn');
        if (!button) return;

        const action = button.dataset.action;

        if (actions[action]) {
            actions[action]();
        }
    });

    renderGame();
});