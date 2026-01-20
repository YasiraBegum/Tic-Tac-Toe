const cells = document.querySelectorAll('.cell')
const titleHeader = document.querySelector('#titleHeader')
const xPlayerDisplay = document.querySelector('#xPlayerDisplay')
const oPlayerDisplay = document.querySelector('#oPlayerDisplay')
const restartBtn = document.querySelector('#restartBtn')

let player = 'X'
let isPauseGame = false
let isGameStart = false
let humanPlayer = 'X' 

const inputCells = ['', '', '',
                    '', '', '',
                    '', '', '']

const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6] 
]

cells.forEach((cell, index) => {
    cell.addEventListener('click', () => tapCell(cell, index))
})

function tapCell(cell, index) {
    if (cell.textContent == '' &&
        !isPauseGame &&
        player === humanPlayer 
    ) {
        isGameStart = true
        updateCell(cell, index)

        if (!checkWinner()) {
            changePlayer()
            if (player !== humanPlayer) {
                computerMove()
            }
        }
    }
}

function updateCell(cell, index) {
    cell.textContent = player
    inputCells[index] = player
    
    cell.style.color = (player == 'X') ? '#FF6BC9' : '#6BCEFF'
    cell.classList.add(player.toLowerCase())
}

function changePlayer() {
    player = (player == 'X') ? 'O' : 'X'
}

function computerMove() {
    
    isPauseGame = true
    
    setTimeout(() => {
        let moveIndex = -1
        
        moveIndex = findWinningMove(player)
        
        if (moveIndex === -1) {
            moveIndex = findWinningMove(humanPlayer)
        }
        
        if (moveIndex === -1 && inputCells[4] === '') {
            moveIndex = 4
        }
        
        if (moveIndex === -1) {
            const corners = [0, 2, 6, 8]
            const emptyCorners = corners.filter(index => inputCells[index] === '')
            if (emptyCorners.length > 0) {
                moveIndex = emptyCorners[Math.floor(Math.random() * emptyCorners.length)]
            }
        }
        
        if (moveIndex === -1) {
            const edges = [1, 3, 5, 7]
            const emptyEdges = edges.filter(index => inputCells[index] === '')
            if (emptyEdges.length > 0) {
                moveIndex = emptyEdges[Math.floor(Math.random() * emptyEdges.length)]
            }
        }
        
        if (moveIndex === -1) {
            const emptyCells = []
            inputCells.forEach((cell, idx) => {
                if (cell === '') emptyCells.push(idx)
            })
            if (emptyCells.length > 0) {
                moveIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)]
            }
        }
        if (moveIndex !== -1) {
            cells[moveIndex].textContent = player
            inputCells[moveIndex] = player
            cells[moveIndex].style.color = (player == 'X') ? '#FF6BC9' : '#6BCEFF'
            cells[moveIndex].classList.add(player.toLowerCase())
            
            if (!checkWinner()) {
                changePlayer()
                isPauseGame = false
            }
        } else {
            isPauseGame = false
        }
    }, 600) 
}

function findWinningMove(currentPlayer) {
    for (const [a, b, c] of winConditions) {
        const line = [inputCells[a], inputCells[b], inputCells[c]]
        const emptyIndex = [a, b, c].find(index => inputCells[index] === '')
        
        if (line.filter(cell => cell === currentPlayer).length === 2 && emptyIndex !== undefined) {
            return emptyIndex
        }
    }
    return -1
}

function checkWinner() {
    for (const [a, b, c] of winConditions) {
        if (inputCells[a] == player &&
            inputCells[b] == player &&
            inputCells[c] == player
        ) {
            declareWinner([a, b, c])
            return true
        }
    }
    
    if (inputCells.every(cell => cell != '')) {
        declareDraw()
        return true
    }
    
    return false
}

function declareWinner(winningIndices) {
    titleHeader.textContent = `${player} Wins!`
    titleHeader.style.color = (player == 'X') ? '#FF6BC9' : '#6BCEFF'
    isPauseGame = true

    winningIndices.forEach((index) => {
        cells[index].style.background = 'linear-gradient(145deg, #FF6BC9, #8B7CFF)'
        cells[index].style.border = '3px solid #FFB8E7'
        cells[index].style.boxShadow = '0 0 20px rgba(255, 107, 201, 0.6)'
    })

    restartBtn.style.visibility = 'visible'
}

function declareDraw() {
    titleHeader.textContent = "Draw!"
    titleHeader.style.color = '#FFB8E7'
    isPauseGame = true
    restartBtn.style.visibility = 'visible'
}

function choosePlayer(selectedPlayer) {
    if (!isGameStart) {
        humanPlayer = selectedPlayer
        
        if (selectedPlayer == 'X') {
            player = 'X' 
            xPlayerDisplay.classList.add('player-active')
            oPlayerDisplay.classList.remove('player-active')
        } else {
            player = 'X' 
            xPlayerDisplay.classList.remove('player-active')
            oPlayerDisplay.classList.add('player-active')
            
            isGameStart = true
            isPauseGame = true
            
            setTimeout(() => {
                computerMove()
            }, 600)
        }
    }
}

restartBtn.addEventListener('click', () => {
    restartBtn.style.visibility = 'hidden'
    inputCells.fill('')
    cells.forEach(cell => {
        cell.textContent = ''
        cell.style.background = ''
        cell.style.border = ''
        cell.style.boxShadow = ''
        cell.classList.remove('x', 'o')
    })
    
    
    isPauseGame = false
    isGameStart = false
    player = 'X'
    humanPlayer = 'X'
    
    titleHeader.textContent = 'Choose'
    titleHeader.style.color = '#FFB8E7'
    xPlayerDisplay.classList.add('player-active')
    oPlayerDisplay.classList.remove('player-active')
})