const prompt = require('prompt-sync')()

// 🧩 Function to handle a player's move
function makeMove(turn, board) {
    while (true) {
        // Ask player for row and column input
        const row = parseInt(prompt("Enter the row:"))
        const col = parseInt(prompt("Enter the col:"))

        // ✅ Validate input:
        // - Must be within 1 to 3
        // - Must be a number
        // - Must be an empty cell
        if ((row < 1 || row > 3) || (col < 1 || col > 3) || isNaN(row) || isNaN(col) || board[row - 1][col - 1] !== " ") {
            console.log('invalid position..') // Show error if input is invalid
        } else {
            // 📝 Place the player's symbol (X or O) on the board
            board[row - 1][col - 1] = turn
            break // Exit loop once a valid move is made
        }
    }
}

// 🎨 Function to print the board in a readable format
function printBoard(board) {
    for (let i = 0; i < board.length; i++) {
        const row = board[i]
        let rowString = ""
        for (let j = 0; j < row.length; j++) {
            rowString += row[j] // Add cell content
            if (j !== row.length - 1) {
                rowString += " | " // Add vertical separator between cells
            }
        }
        console.log(rowString) // Print the row
        if (i !== board.length - 1) {
            console.log("-----------") // Add horizontal separator between rows
        }
    }
}

// 🏆 Function to check if the current player has won
function checkWin(board, turn){
    const lines = [
        // Winning combinations: rows
        [[0, 0], [0, 1], [0, 2]],
        [[1, 0], [1, 1], [1, 2]],
        [[2, 0], [2, 1], [2, 2]],

        // Winning combinations: columns
        [[0, 0], [1, 0], [2, 0]],
        [[0, 1], [1, 1], [2, 1]],
        [[0, 2], [1, 2], [2, 2]],

        // Winning combinations: diagonals
        [[0, 0], [1, 1], [2, 2]],
        [[0, 2], [1, 1], [2, 0]]
    ]

    // 🔍 Loop through each winning line
    for (let line of lines){
        let win = true // Assume it's a win until proven otherwise

        // Check each position in the line
        for(let pos of line){
            const [row, col] = pos
            if(board[row][col] !== turn){
                win = false // If any cell doesn't match the player's symbol, it's not a win
                break // Exit inner loop early
            }
        }

        if(win) {
            return true // Found a winning line
        }
    }

    return false // No winning line found
}

// 🎮 Initialize empty board
const board = [
    [" ", " ", " "],
    [" ", " ", " "],
    [" ", " ", " "],
]

let turn = "X" // X always starts
let turnCount = 0 // Track number of moves
printBoard(board) // Show initial empty board
console.log()

let win = false // Track if someone has won

// 🔁 Main game loop: max 9 turns (3x3 board)
while (turnCount < 9) {
    console.log(turn, 'player move:')
    console.log()

    makeMove(turn, board) // Let current player make a move
    printBoard(board)     // Show updated board
    console.log()

    win = checkWin(board, turn) // Check if current player won

    if(win){
        console.log(turn, "has won") // Announce winner
        break // Exit loop if game is won
    }

    // 🔄 Switch turn to the other player
    if (turn === 'X') {
        turn = 'O'
    } else {
        turn = 'X'
    }

    turnCount++ // Increase move count
}

// 🧨 If no one won after 9 moves, it's a tie
if (!win){
    console.log('match has tied!')
}
