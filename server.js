const WebSocket = require('ws');
const http = require('http');
const express = require('express');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Serve static files
app.use(express.static(__dirname));

// Game state
let waitingPlayer = null;
let games = new Map();
let gameIdCounter = 0;

class LudoGameServer {
    constructor(gameId, player1, player2) {
        this.gameId = gameId;
        this.players = {
            red: player1,
            yellow: player2
        };
        
        // Initialize game state
        this.state = {
            currentTurn: 'red',
            lastDiceValue: null,
            diceRolled: false,
            pieces: {
                red: [
                    { position: -1, finished: false },
                    { position: -1, finished: false },
                    { position: -1, finished: false },
                    { position: -1, finished: false }
                ],
                yellow: [
                    { position: -1, finished: false },
                    { position: -1, finished: false },
                    { position: -1, finished: false },
                    { position: -1, finished: false }
                ]
            }
        };
        
        // Professional Ludo starting positions (where pieces enter on rolling 6)
        this.startPositions = {
            red: 0,      // Red starts at position 0 - LEFT middle going RIGHT →
            yellow: 26   // Yellow starts at position 26 - RIGHT middle going DOWN (clockwise)
        };
        
        // Home entry positions (where pieces turn into home stretch)
        this.homeEntryPositions = {
            red: 50,     // After position 50, enter red home stretch
            yellow: 24   // After position 24, enter yellow home stretch (goes 26→27→...→51→0→...→24)
        };
        
        // Finish positions (end of home stretch)
        this.finishPositions = {
            red: 57,     // Red finishes at 57
            yellow: 69   // Yellow finishes at 69
        };
        
        // Total path length
        this.pathLength = 52;
        
        this.startGame();
    }
    
    startGame() {
        // Notify both players
        const gameStartData = {
            type: 'gameStart',
            players: {
                red: { name: this.players.red.name },
                yellow: { name: this.players.yellow.name }
            },
            state: this.state
        };
        
        this.players.red.ws.send(JSON.stringify(gameStartData));
        this.players.yellow.ws.send(JSON.stringify(gameStartData));
    }
    
    handleRollDice(player) {
        const color = this.getPlayerColor(player);
        
        if (this.state.currentTurn !== color) {
            this.sendError(player, 'Not your turn!');
            return;
        }
        
        if (this.state.diceRolled) {
            this.sendError(player, 'Already rolled the dice!');
            return;
        }
        
        // Roll dice
        const diceValue = Math.floor(Math.random() * 6) + 1;
        this.state.lastDiceValue = diceValue;
        this.state.diceRolled = true;
        
        // Find movable pieces
        const movablePieces = this.getMovablePieces(color, diceValue);
        
        // Send dice result
        const diceData = {
            type: 'diceRolled',
            value: diceValue,
            movablePieces: movablePieces
        };
        
        this.broadcast(diceData);
        
        // If no movable pieces, switch turn after client delay
        if (movablePieces.length === 0) {
            setTimeout(() => {
                this.switchTurn();
            }, 2500);
        }
    }
    
    getMovablePieces(color, diceValue) {
        const pieces = this.state.pieces[color];
        const movablePieces = [];
        
        pieces.forEach((piece, index) => {
            if (piece.finished) return;
            
            // Piece at home
            if (piece.position === -1) {
                if (diceValue === 6) {
                    movablePieces.push(index);
                }
            } else {
                // Check if move is valid
                const newPosition = this.calculateNewPosition(color, piece.position, diceValue);
                if (newPosition !== null) {
                    movablePieces.push(index);
                }
            }
        });
        
        return movablePieces;
    }
    
    calculateNewPosition(color, currentPosition, diceValue) {
        const pieces = this.state.pieces[color];
        const newPos = currentPosition + diceValue;
        
        // Check if piece reaches finish
        if (color === 'red') {
            if (currentPosition < 50 && newPos >= 50) {
                // Entering home stretch
                const overshoot = newPos - 50;
                if (overshoot <= 5) {
                    return newPos;
                } else {
                    return null; // Can't overshoot
                }
            } else if (currentPosition >= 50) {
                // Already in home stretch
                if (newPos <= 55) {
                    return newPos;
                } else {
                    return null; // Can't overshoot
                }
            }
        } else if (color === 'yellow') {
            // Yellow starts at 26, goes clockwise: 26→27→...→51→0→1→...→24 then enters home at 64
            if (currentPosition < 24 && newPos >= 24 && currentPosition < 52) {
                // Approaching home entry at position 24
                if (newPos === 24) {
                    return 24; // Can land on home entry
                } else if (newPos > 24 && newPos < 52) {
                    // Entering home stretch
                    const overshoot = newPos - 24 - 1;
                    if (overshoot <= 5) {
                        return 64 + overshoot; // Enter yellow home stretch (64-69)
                    } else {
                        return null;
                    }
                }
            } else if (currentPosition >= 64 && currentPosition < 70) {
                // Already in yellow home stretch (64-69)
                if (newPos <= 69) {
                    return newPos;
                } else {
                    return null; // Can't overshoot
                }
            } else if (newPos >= this.pathLength) {
                // Wrap around the main path
                return newPos - this.pathLength;
            }
        }
        
        // Normal move on main path
        if (newPos < this.pathLength) {
            return newPos;
        } else if (color === 'red') {
            return newPos; // Red continues to home stretch
        } else {
            return newPos % this.pathLength; // Blue wraps around
        }
    }
    
    handleMovePiece(player, pieceIndex) {
        const color = this.getPlayerColor(player);
        
        if (this.state.currentTurn !== color) {
            this.sendError(player, 'Not your turn!');
            return;
        }
        
        if (!this.state.diceRolled) {
            this.sendError(player, 'Roll the dice first!');
            return;
        }
        
        const piece = this.state.pieces[color][pieceIndex];
        const diceValue = this.state.lastDiceValue;
        
        // Validate move
        if (piece.finished) {
            this.sendError(player, 'This piece has already finished!');
            return;
        }
        
        let newPosition;
        let captured = false;
        
        if (piece.position === -1) {
            // Move from home
            if (diceValue === 6) {
                newPosition = this.startPositions[color];
                piece.position = newPosition;
                
                // Check for capture
                captured = this.checkCapture(color, newPosition, pieceIndex);
            } else {
                this.sendError(player, 'Need 6 to start!');
                return;
            }
        } else {
            // Normal move
            newPosition = this.calculateNewPosition(color, piece.position, diceValue);
            
            if (newPosition === null) {
                this.sendError(player, 'Invalid move!');
                return;
            }
            
            piece.position = newPosition;
            
            // Check if finished (reached end of home stretch)
            if (newPosition === this.finishPositions[color]) {
                piece.finished = true;
            } else if (newPosition < 52) {
                // Check for capture (only on main path, not in home stretch)
                captured = this.checkCapture(color, newPosition, pieceIndex);
            }
        }
        
        // Check win condition
        if (this.checkWin(color)) {
            this.handleWin(color);
            return;
        }
        
        // Reset dice
        const rolledSix = diceValue === 6;
        this.state.diceRolled = false;
        this.state.lastDiceValue = null;
        
        // Broadcast move
        this.broadcast({
            type: 'moveMade',
            color: color,
            pieceIndex: pieceIndex,
            captured: captured,
            rolledSix: rolledSix,
            state: this.state
        });
        
        // Switch turn if not 6 and no capture
        if (!rolledSix && !captured) {
            setTimeout(() => {
                this.switchTurn();
            }, 1000);
        }
    }
    
    checkCapture(color, position, movingPieceIndex) {
        const opponentColor = color === 'red' ? 'yellow' : 'red';
        const opponentPieces = this.state.pieces[opponentColor];
        
        let captured = false;
        
        opponentPieces.forEach((piece, index) => {
            if (!piece.finished && piece.position === position) {
                // Send opponent piece back home
                piece.position = -1;
                captured = true;
            }
        });
        
        return captured;
    }
    
    checkWin(color) {
        const pieces = this.state.pieces[color];
        return pieces.every(piece => piece.finished);
    }
    
    handleWin(color) {
        const winner = this.players[color];
        
        this.broadcast({
            type: 'gameOver',
            winner: color,
            winnerName: winner.name
        });
        
        // Clean up game after 10 seconds
        setTimeout(() => {
            games.delete(this.gameId);
        }, 10000);
    }
    
    handleEndTurn(player) {
        const color = this.getPlayerColor(player);
        
        if (this.state.currentTurn === color) {
            this.switchTurn();
        }
    }
    
    switchTurn() {
        this.state.currentTurn = this.state.currentTurn === 'red' ? 'yellow' : 'red';
        this.state.diceRolled = false;
        this.state.lastDiceValue = null;
        
        this.broadcast({
            type: 'gameState',
            state: this.state
        });
    }
    
    getPlayerColor(player) {
        if (this.players.red === player) return 'red';
        if (this.players.yellow === player) return 'yellow';
        return null;
    }
    
    broadcast(data) {
        const message = JSON.stringify(data);
        
        if (this.players.red.ws.readyState === WebSocket.OPEN) {
            this.players.red.ws.send(message);
        }
        
        if (this.players.yellow.ws.readyState === WebSocket.OPEN) {
            this.players.yellow.ws.send(message);
        }
    }
    
    sendError(player, message) {
        if (player.ws.readyState === WebSocket.OPEN) {
            player.ws.send(JSON.stringify({
                type: 'error',
                message: message
            }));
        }
    }
    
    handleDisconnect(player) {
        const color = this.getPlayerColor(player);
        const opponent = color === 'red' ? this.players.yellow : this.players.red;
        
        if (opponent && opponent.ws.readyState === WebSocket.OPEN) {
            opponent.ws.send(JSON.stringify({
                type: 'error',
                message: 'Opponent disconnected!'
            }));
        }
        
        games.delete(this.gameId);
    }
}

// WebSocket connection handling
wss.on('connection', (ws) => {
    console.log('New client connected');
    
    let player = null;
    let currentGame = null;
    
    ws.on('message', (message) => {
        try {
            const data = JSON.parse(message);
            
            switch (data.type) {
                case 'join':
                    player = {
                        ws: ws,
                        name: data.playerName,
                        id: Date.now()
                    };
                    
                    // Send joined confirmation
                    if (!waitingPlayer) {
                        // First player (red)
                        waitingPlayer = player;
                        ws.send(JSON.stringify({
                            type: 'joined',
                            playerId: player.id,
                            color: 'red'
                        }));
                    } else {
                        // Second player (yellow) - start game
                        const player1 = waitingPlayer;
                        const player2 = player;
                        waitingPlayer = null;
                        
                        ws.send(JSON.stringify({
                            type: 'joined',
                            playerId: player.id,
                            color: 'yellow'
                        }));
                        
                        // Create new game
                        const gameId = gameIdCounter++;
                        const game = new LudoGameServer(gameId, player1, player2);
                        games.set(gameId, game);
                        
                        currentGame = game;
                        
                        // Update player's game reference
                        player1.ws._gameId = gameId;
                        player2.ws._gameId = gameId;
                    }
                    break;
                    
                case 'rollDice':
                    if (!currentGame) {
                        currentGame = games.get(ws._gameId);
                    }
                    if (currentGame) {
                        currentGame.handleRollDice(player);
                    }
                    break;
                    
                case 'movePiece':
                    if (!currentGame) {
                        currentGame = games.get(ws._gameId);
                    }
                    if (currentGame) {
                        currentGame.handleMovePiece(player, data.pieceIndex);
                    }
                    break;
                    
                case 'endTurn':
                    if (!currentGame) {
                        currentGame = games.get(ws._gameId);
                    }
                    if (currentGame) {
                        currentGame.handleEndTurn(player);
                    }
                    break;
            }
        } catch (error) {
            console.error('Error handling message:', error);
        }
    });
    
    ws.on('close', () => {
        console.log('Client disconnected');
        
        if (waitingPlayer && waitingPlayer.ws === ws) {
            waitingPlayer = null;
        }
        
        if (currentGame) {
            currentGame.handleDisconnect(player);
        } else if (ws._gameId) {
            const game = games.get(ws._gameId);
            if (game) {
                game.handleDisconnect(player);
            }
        }
    });
    
    ws.on('error', (error) => {
        console.error('WebSocket error:', error);
    });
});

const PORT = process.env.PORT || 8080;

server.listen(PORT, () => {
    console.log(`Ludo Game Server running on port ${PORT}`);
    console.log(`Open http://localhost:${PORT} in your browser`);
});


