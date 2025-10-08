// Ludo Game Client
class LudoGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.ws = null;
        this.playerId = null;
        this.playerColor = null;
        this.currentTurn = null;
        this.diceValue = null;
        this.gameState = null;
        this.selectedPiece = null;
        this.movablePieces = [];
        this.botMode = false;
        
        // Game constants
        this.CELL_SIZE = 40;
        this.PIECE_RADIUS = 10; // Smaller pieces
        this.BOARD_SIZE = 15;
        
        // Audio context for sound effects
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Board path positions for simplified Ludo
        this.setupBoardPath();
        
        this.initializeUI();
        this.connectWebSocket();
        this.startAnimationLoop();
    }
    
    // Sound Effects
    playDiceSound() {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.value = 200;
        oscillator.type = 'square';
        
        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }
    
    playMoveSound() {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.value = 400;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.05);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.05);
    }
    
    playCaptureSound() {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.value = 100;
        oscillator.type = 'sawtooth';
        
        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.2);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.2);
    }
    
    playWinSound() {
        const times = [0, 0.1, 0.2];
        const freqs = [523, 659, 784]; // C, E, G
        
        times.forEach((time, i) => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.value = freqs[i];
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime + time);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + time + 0.3);
            
            oscillator.start(this.audioContext.currentTime + time);
            oscillator.stop(this.audioContext.currentTime + time + 0.3);
        });
    }

    startAnimationLoop() {
        const animate = () => {
            if (this.gameState && this.movablePieces.length > 0) {
                this.drawBoard();
            }
            requestAnimationFrame(animate);
        };
        animate();
    }

    setupBoardPath() {
        // Ludo King Professional Path - 52 squares following exact Ludo King rules
        this.path = [];
        
        // RED PATH: Left side going RIGHT (positions 0-12) - Ludo King style
        this.path.push({ x: 1, y: 6 });   // 0 - RED START
        this.path.push({ x: 2, y: 6 });   // 1
        this.path.push({ x: 3, y: 6 });   // 2
        this.path.push({ x: 4, y: 6 });   // 3
        this.path.push({ x: 5, y: 6 });   // 4
        this.path.push({ x: 6, y: 5 });   // 5 - Turn UP
        this.path.push({ x: 6, y: 4 });   // 6
        this.path.push({ x: 6, y: 3 });   // 7
        this.path.push({ x: 6, y: 2 });   // 8 - RED STAR (Safe Spot)
        this.path.push({ x: 6, y: 1 });   // 9
        this.path.push({ x: 6, y: 0 });   // 10
        this.path.push({ x: 7, y: 0 });   // 11 - Turn RIGHT
        this.path.push({ x: 8, y: 0 });   // 12
        
        // GREEN PATH: Top side going DOWN (positions 13-25) - Ludo King style
        this.path.push({ x: 8, y: 1 });   // 13 - GREEN START
        this.path.push({ x: 8, y: 2 });   // 14
        this.path.push({ x: 8, y: 3 });   // 15
        this.path.push({ x: 8, y: 4 });   // 16
        this.path.push({ x: 8, y: 5 });   // 17
        this.path.push({ x: 9, y: 6 });   // 18 - Turn RIGHT
        this.path.push({ x: 10, y: 6 });  // 19
        this.path.push({ x: 11, y: 6 });  // 20
        this.path.push({ x: 12, y: 6 });  // 21 - GREEN STAR (Safe Spot)
        this.path.push({ x: 13, y: 6 });  // 22
        this.path.push({ x: 14, y: 7 });  // 23 - Turn DOWN
        this.path.push({ x: 14, y: 8 });  // 24
        this.path.push({ x: 14, y: 9 });  // 25
        
        // BLUE PATH: Right side going LEFT (positions 26-38) - Ludo King style
        this.path.push({ x: 14, y: 10 }); // 26
        this.path.push({ x: 14, y: 11 }); // 27
        this.path.push({ x: 14, y: 12 }); // 28
        this.path.push({ x: 14, y: 13 }); // 29
        this.path.push({ x: 14, y: 14 }); // 30
        this.path.push({ x: 13, y: 14 }); // 31 - Turn LEFT
        this.path.push({ x: 12, y: 14 }); // 32
        this.path.push({ x: 11, y: 14 }); // 33
        this.path.push({ x: 10, y: 14 }); // 34 - BLUE STAR (Safe Spot)
        this.path.push({ x: 9, y: 14 });  // 35
        this.path.push({ x: 8, y: 14 });  // 36
        this.path.push({ x: 7, y: 14 });  // 37 - Turn UP
        this.path.push({ x: 6, y: 14 });  // 38
        
        // YELLOW PATH: Right side going LEFT (positions 39-51) - Ludo King style
        this.path.push({ x: 14, y: 8 });  // 39 - YELLOW START (right side)
        this.path.push({ x: 13, y: 8 });  // 40 - Go LEFT
        this.path.push({ x: 12, y: 8 });  // 41 - Go LEFT
        this.path.push({ x: 11, y: 8 });  // 42 - Go LEFT
        this.path.push({ x: 10, y: 8 });  // 43 - Go LEFT
        this.path.push({ x: 9, y: 8 });   // 44 - Turn UP
        this.path.push({ x: 8, y: 9 });   // 45 - Go UP
        this.path.push({ x: 8, y: 10 });  // 46 - Go UP
        this.path.push({ x: 8, y: 11 });  // 47 - YELLOW STAR (Safe Spot)
        this.path.push({ x: 8, y: 12 });  // 48 - Go UP
        this.path.push({ x: 8, y: 13 });  // 49 - Go UP
        this.path.push({ x: 8, y: 14 });  // 50 - Go UP
        this.path.push({ x: 7, y: 14 });  // 51 - Turn LEFT
        
        // HOME STRETCHES (6 squares each leading to center)
        // These are NOT part of the main 52-square path
        // Pieces enter home stretch after reaching their "home entry" position
        
        // Red Home Stretch (52-57): horizontal path to center
        this.path.push({ x: 1, y: 7 });   // 52 - Red home 1
        this.path.push({ x: 2, y: 7 });   // 53 - Red home 2
        this.path.push({ x: 3, y: 7 });   // 54 - Red home 3
        this.path.push({ x: 4, y: 7 });   // 55 - Red home 4
        this.path.push({ x: 5, y: 7 });   // 56 - Red home 5
        this.path.push({ x: 6, y: 7 });   // 57 - Red FINISH
        
        // Green Home Stretch (58-63): vertical path to center
        this.path.push({ x: 7, y: 1 });   // 58 - Green home 1
        this.path.push({ x: 7, y: 2 });   // 59 - Green home 2
        this.path.push({ x: 7, y: 3 });   // 60 - Green home 3
        this.path.push({ x: 7, y: 4 });   // 61 - Green home 4
        this.path.push({ x: 7, y: 5 });   // 62 - Green home 5
        this.path.push({ x: 7, y: 6 });   // 63 - Green FINISH
        
        // Yellow Home Stretch (64-69): horizontal path to center
        this.path.push({ x: 13, y: 7 }); // 64 - Yellow home 1
        this.path.push({ x: 12, y: 7 }); // 65 - Yellow home 2
        this.path.push({ x: 11, y: 7 }); // 66 - Yellow home 3
        this.path.push({ x: 10, y: 7 }); // 67 - Yellow home 4
        this.path.push({ x: 9, y: 7 });  // 68 - Yellow home 5
        this.path.push({ x: 8, y: 7 });  // 69 - Yellow FINISH
        
        // Blue Home Stretch (70-75): vertical path to center
        this.path.push({ x: 7, y: 13 }); // 70 - Blue home 1
        this.path.push({ x: 7, y: 12 }); // 71 - Blue home 2
        this.path.push({ x: 7, y: 11 }); // 72 - Blue home 3
        this.path.push({ x: 7, y: 10 }); // 73 - Blue home 4
        this.path.push({ x: 7, y: 9 });  // 74 - Blue home 5
        this.path.push({ x: 7, y: 8 });  // 75 - Blue FINISH
        
        // Ludo King Starting Positions - Professional Rules
        this.startingPositions = {
            red: 0,      // Position 0 - LEFT side (Red starts here)
            green: 13,   // Position 13 - TOP side (Green starts here)
            blue: 26,    // Position 26 - RIGHT side (Blue starts here)
            yellow: 39   // Position 39 - BOTTOM side (Yellow starts here)
        };
        
        // Home entry positions (where pieces turn into home stretch)
        this.homeEntryPositions = {
            red: 50,     // After position 50, enter red home stretch (52)
            green: 11,   // After position 11, enter green home stretch (58)
            yellow: 50,  // After position 50, enter yellow home stretch (64)
            blue: 37     // After position 37, enter blue home stretch (70)
        };
        
        // Home positions for all 4 players (matching the image)
        this.homePositions = {
            red: [
                { x: 1.5, y: 1.5 }, { x: 3.5, y: 1.5 },
                { x: 1.5, y: 3.5 }, { x: 3.5, y: 3.5 }
            ],
            green: [
                { x: 10.5, y: 1.5 }, { x: 12.5, y: 1.5 },
                { x: 10.5, y: 3.5 }, { x: 12.5, y: 3.5 }
            ],
            blue: [
                { x: 1.5, y: 10.5 }, { x: 3.5, y: 10.5 },
                { x: 1.5, y: 12.5 }, { x: 3.5, y: 12.5 }
            ],
            yellow: [
                { x: 10.5, y: 10.5 }, { x: 12.5, y: 10.5 },
                { x: 10.5, y: 12.5 }, { x: 12.5, y: 12.5 }
            ]
        };
        
        // Ludo King Safe Spots (Star Positions) - Professional Rules
        this.safeSpots = [0, 8, 13, 21, 26, 34, 39, 47];
    }

    initializeUI() {
        document.getElementById('joinBtn').addEventListener('click', () => this.joinGame());
        document.getElementById('playBotBtn').addEventListener('click', () => this.joinGameWithBot());
        document.getElementById('rollBtn').addEventListener('click', () => this.rollDice());
        document.getElementById('playAgainBtn').addEventListener('click', () => this.playAgain());
        this.canvas.addEventListener('click', (e) => this.handleCanvasClick(e));
        
        // Handle Enter key for joining
        document.getElementById('playerName').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.joinGame();
        });
    }

    connectWebSocket() {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const wsUrl = `${protocol}//${window.location.host}`;
        
        this.ws = new WebSocket(wsUrl);
        
        this.ws.onopen = () => {
            console.log('Connected to server');
            this.updateConnectionStatus(true);
        };
        
        this.ws.onclose = () => {
            console.log('Disconnected from server');
            this.updateConnectionStatus(false);
            setTimeout(() => this.connectWebSocket(), 3000);
        };
        
        this.ws.onerror = (error) => {
            console.error('WebSocket error:', error);
            this.updateConnectionStatus(false);
        };
        
        this.ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            this.handleMessage(data);
        };
    }

    updateConnectionStatus(connected) {
        const statusDot = document.getElementById('statusDot');
        const statusText = document.getElementById('connectionStatus');
        
        if (connected) {
            statusDot.classList.add('connected');
            statusText.textContent = 'Connected';
        } else {
            statusDot.classList.remove('connected');
            statusText.textContent = 'Disconnected';
        }
    }

    joinGame() {
        const playerName = document.getElementById('playerName').value.trim();
        if (!playerName) {
            alert('Please enter your name');
            return;
        }
        
        this.sendMessage({
            type: 'join',
            playerName: playerName
        });
        
        document.getElementById('waitingMessage').style.display = 'block';
        document.getElementById('joinBtn').disabled = true;
    }

    joinGameWithBot() {
        // No name required for bot mode
        const playerName = 'Player';
        if (false) {
            alert('Please enter your name');
            return;
        }
        
        this.botMode = true;
        this.playerColor = 'red';
        this.currentTurn = 'red';
        
        // Initialize bot game state with only 2 players (Red vs Yellow - opposite corners)
        this.gameState = {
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
        
        // Hide connection panel and show game board
        document.getElementById('connectionPanel').style.display = 'none';
        document.getElementById('gameBoardContainer').style.display = 'block';
        
        document.getElementById('player1Name').textContent = 'You (Red)';
        document.getElementById('player2Name').textContent = 'Bot (Yellow)';
        
        this.currentTurn = 'red';
        
        // Initialize dice display
        this.updateDiceFace(1);
        
        // Draw board
        this.drawBoard();
        
        // Update UI
        this.updateBotGameUI();
        
        // Enable roll button
        document.getElementById('rollBtn').disabled = false;
        
        this.showMessage('🎲 Your turn! Click "Roll Dice" to start!', 'success');
        
        console.log('✅ Bot game initialized successfully!');
    }

    handleMessage(data) {
        switch (data.type) {
            case 'joined':
                this.playerId = data.playerId;
                this.playerColor = data.color;
                console.log(`Joined as ${this.playerColor} player`);
                break;
                
            case 'gameStart':
                this.startGame(data);
                break;
                
            case 'gameState':
                this.updateGameState(data.state);
                break;
                
            case 'diceRolled':
                this.handleDiceRolled(data);
                break;
                
            case 'moveMade':
                this.handleMoveMade(data);
                break;
                
            case 'gameOver':
                this.handleGameOver(data);
                break;
                
            case 'error':
                this.showMessage(data.message, 'error');
                break;
        }
    }

    startGame(data) {
        document.getElementById('connectionPanel').style.display = 'none';
        document.getElementById('gameBoardContainer').style.display = 'block';
        
        document.getElementById('player1Name').textContent = data.players.red.name;
        document.getElementById('player2Name').textContent = data.players.yellow.name;
        
        this.updateGameState(data.state);
        this.drawBoard();
        
        // Initialize dice display
        this.updateDiceFace(1);
        
        this.showMessage('Game started! Red player goes first.', 'success');
    }

    updateGameState(state) {
        this.gameState = state;
        this.currentTurn = state.currentTurn;
        this.diceValue = state.lastDiceValue;
        
        // Update UI
        const isMyTurn = this.currentTurn === this.playerColor;
        document.getElementById('rollBtn').disabled = !isMyTurn || state.diceRolled;
        
        // Update turn indicator
        const turnIndicator = document.getElementById('currentTurn');
        if (isMyTurn) {
            turnIndicator.textContent = 'Your Turn';
            turnIndicator.style.color = '#4caf50';
        } else {
            turnIndicator.textContent = "Opponent's Turn";
            turnIndicator.style.color = '#ff9800';
        }
        
        // Highlight active player
        document.getElementById('player1Info').classList.toggle('active', state.currentTurn === 'red');
        document.getElementById('player2Info').classList.toggle('active', state.currentTurn === 'blue');
        
        // Update piece counts
        const redPiecesHome = state.pieces.red.filter(p => p.position === -1).length;
        const yellowPiecesHome = state.pieces.yellow ? state.pieces.yellow.filter(p => p.position === -1).length : 0;
        
        document.getElementById('player1Count').textContent = `Home: ${redPiecesHome}/4 | Finished: ${state.pieces.red.filter(p => p.finished).length}/4`;
        document.getElementById('player2Count').textContent = `Home: ${yellowPiecesHome}/4 | Finished: ${state.pieces.yellow ? state.pieces.yellow.filter(p => p.finished).length : 0}/4`;
        
        this.drawBoard();
    }

    rollDice() {
        // Play dice roll sound
        this.playDiceSound();
        
        if (this.botMode) {
            this.rollDiceBot();
        } else {
            this.sendMessage({ type: 'rollDice' });
            
            // Animate dice
            const dice = document.getElementById('dice');
            dice.classList.add('rolling');
            setTimeout(() => dice.classList.remove('rolling'), 1500);
        }
    }

    rollDiceBot() {
        // Animate dice
        const dice = document.getElementById('dice');
        dice.classList.add('rolling');
        
        // Roll dice
        this.diceValue = Math.floor(Math.random() * 6) + 1;
        this.gameState.lastDiceValue = this.diceValue;
        this.gameState.diceRolled = true;
        
        // Track consecutive 6s (Professional Ludo rule)
        if (this.diceValue === 6) {
            this.gameState.consecutiveSixes = (this.gameState.consecutiveSixes || 0) + 1;
        } else {
            this.gameState.consecutiveSixes = 0;
        }
        
        // Update dice face after animation
        setTimeout(() => {
            dice.classList.remove('rolling');
            this.updateDiceFace(this.diceValue);
        }, 1500);
        
        // Check for three consecutive 6s penalty
        if (this.gameState.consecutiveSixes >= 3) {
            this.showMessage(`Three consecutive 6s! Turn forfeited!`, 'error');
            this.gameState.consecutiveSixes = 0;
            setTimeout(() => {
                this.switchTurnBot();
            }, 2000);
            return;
        }
        
        // Find movable pieces
        this.movablePieces = this.getMovablePiecesBot(this.currentTurn, this.diceValue);
        
        if (this.movablePieces.length === 0) {
            this.showMessage(`Rolled ${this.diceValue}. No valid moves!`, 'info');
            setTimeout(() => {
                this.switchTurnBot();
            }, 1500);
        } else {
            this.showMessage(`Rolled ${this.diceValue}. Select a piece to move!`, 'success');
        }
        
        this.drawBoard();
        this.updateBotGameUI();
        
        // If bot's turn, make bot move
        if (this.currentTurn === 'blue') {
            setTimeout(() => this.makeBotMove(), 1000);
        }
    }

    handleDiceRolled(data) {
        this.diceValue = data.value;
        this.updateDiceFace(data.value);
        
        this.movablePieces = data.movablePieces || [];
        
        if (this.movablePieces.length === 0) {
            this.showMessage(`Rolled ${data.value}. No valid moves!`, 'info');
            document.getElementById('rollBtn').disabled = false;
            
            // Auto-pass turn after 2 seconds
            setTimeout(() => {
                if (this.currentTurn === this.playerColor) {
                    this.sendMessage({ type: 'endTurn' });
                }
            }, 2000);
        } else {
            this.showMessage(`Rolled ${data.value}. Select a piece to move!`, 'success');
        }
        
        this.drawBoard();
    }

    handleCanvasClick(e) {
        if (!this.gameState || this.currentTurn !== this.playerColor || this.movablePieces.length === 0) {
            return;
        }
        
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;
        const offset = 0; // No border offset - board moved left
        
        // Check if clicked on a movable piece
        const pieces = this.gameState.pieces[this.playerColor];
        for (let i = 0; i < pieces.length; i++) {
            if (!this.movablePieces.includes(i)) continue;
            
            const piece = pieces[i];
            let px, py;
            
            if (piece.position === -1) {
                // Home position
                const homePos = this.homePositions[this.playerColor][i];
                px = homePos.x * this.CELL_SIZE + this.CELL_SIZE / 2 + offset;
                py = homePos.y * this.CELL_SIZE + this.CELL_SIZE / 2 + offset;
            } else if (piece.finished) {
                continue;
            } else {
                const pathPos = this.path[piece.position];
                px = pathPos.x * this.CELL_SIZE + this.CELL_SIZE / 2 + offset;
                py = pathPos.y * this.CELL_SIZE + this.CELL_SIZE / 2 + offset;
            }
            
            const distance = Math.sqrt((x - px) ** 2 + (y - py) ** 2);
            if (distance < this.PIECE_RADIUS + 5) {
                if (this.botMode) {
                    this.movePieceBot(i);
                } else {
                    this.movePiece(i);
                }
                break;
            }
        }
    }

    movePiece(pieceIndex) {
        this.sendMessage({
            type: 'movePiece',
            pieceIndex: pieceIndex
        });
        
        this.movablePieces = [];
    }

    handleMoveMade(data) {
        this.updateGameState(data.state);
        
        // Play move sound
        this.playMoveSound();
        
        if (data.captured) {
            // Play capture sound
            this.playCaptureSound();
            this.showMessage(`Piece captured! Roll again!`, 'success');
        } else if (data.rolledSix) {
            this.showMessage(`Rolled 6! Roll again!`, 'success');
        }
    }

    handleGameOver(data) {
        // Play win sound
        this.playWinSound();
        
        document.getElementById('gameBoardContainer').style.display = 'none';
        document.getElementById('winnerPanel').style.display = 'block';
        
        const winnerName = data.winner === this.playerColor ? 'You' : data.winnerName;
        document.getElementById('winnerMessage').textContent = `${winnerName} Win${data.winner === this.playerColor ? '' : 's'}!`;
    }

    playAgain() {
        location.reload();
    }

    drawBoard() {
        if (!this.gameState) return;
        
        const ctx = this.ctx;
        
        // White background
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Light gray border (subtle)
        ctx.strokeStyle = '#cccccc';
        ctx.lineWidth = 2;
        ctx.strokeRect(1, 1, this.canvas.width - 2, this.canvas.height - 2);
        
        // Draw traditional Ludo board
        this.drawTraditionalLudoBoard();
        
        // Draw the black grid lines on top to ensure pieces follow them
        // No black grid lines needed
        
        // Draw all pieces (Red and Blue are active, Yellow and Green are inactive)
        this.drawPieces('red');
        this.drawPieces('blue');
        this.drawPieces('yellow');
        this.drawPieces('green');
    }
    
    drawBlackGridLines() {
        // No black grid lines - coins move freely
        // This function is kept but does nothing
    }

    drawTraditionalLudoBoard() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        
        // Draw white grid cells first
        this.drawWhiteGrid();
        
        // Draw 4 colored home bases (larger, in corners)
        this.drawColoredHome('red', 0, 0);
        this.drawColoredHome('green', 9, 0);
        this.drawColoredHome('yellow', 9, 9);
        this.drawColoredHome('blue', 0, 9);
        
        // Draw colored path segments leading from each home
        this.drawColoredPathSegments();
        
        // Draw colored home stretches
        this.drawColoredHomeStretches();
        
        // Draw center with 4 triangles
        this.drawCenterWithTriangles();
        
        // Draw stars at safe spots
        this.drawSafeStars();
        
        // Draw starting arrows for each color
        this.drawStartingArrows();
    }

    drawWhiteGrid() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        
        // Draw white cells with borders - exact traditional Ludo layout
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1;
        
        // Draw the main cross path (white squares)
        // Horizontal path (top to bottom)
        for (let x = 0; x < 15; x++) {
            for (let y = 6; y <= 8; y++) {
                if (x < 6 || x > 8) {
                    const px = x * size;
                    const py = y * size;
                    ctx.fillRect(px, py, size, size);
                    ctx.strokeRect(px, py, size, size);
                }
            }
        }
        
        // Vertical path (left to right)
        for (let y = 0; y < 15; y++) {
            for (let x = 6; x <= 8; x++) {
                if (y < 6 || y > 8) {
                    const px = x * size;
                    const py = y * size;
                    ctx.fillRect(px, py, size, size);
                    ctx.strokeRect(px, py, size, size);
                }
            }
        }
    }

    drawColoredHome(color, startX, startY) {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const colors = {
            red: '#E52828',
            green: '#00A651',
            blue: '#00B0F0',
            yellow: '#FFEB3B'
        };
        
        const x = startX * size;
        const y = startY * size;
        const width = size * 6;
        const height = size * 6;
        
        // Draw colored background
        ctx.fillStyle = colors[color];
        ctx.fillRect(x, y, width, height);
        
        // Draw black border
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, width, height);
        
        // Draw white center area (4x4)
        const innerX = (startX + 1) * size;
        const innerY = (startY + 1) * size;
        const innerWidth = size * 4;
        const innerHeight = size * 4;
        
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(innerX, innerY, innerWidth, innerHeight);
        
        // Draw black border around white area
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.strokeRect(innerX, innerY, innerWidth, innerHeight);
        
        // Draw 4 circles (2x2 grid)
        const positions = [
            [startX + 1.5, startY + 1.5],
            [startX + 3.5, startY + 1.5],
            [startX + 1.5, startY + 3.5],
            [startX + 3.5, startY + 3.5]
        ];
        
        positions.forEach(([px, py]) => {
            const cx = px * size + size / 2;
            const cy = py * size + size / 2;
            const radius = size * 0.45;
            
            // Draw solid colored circle (no numbers, just plain circles)
            ctx.fillStyle = colors[color];
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.fill();
            
            // Draw black border around circle
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 2;
            ctx.stroke();
        });
    }
    
    lightenColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.min(255, (num >> 16) + amt);
        const G = Math.min(255, ((num >> 8) & 0x00FF) + amt);
        const B = Math.min(255, (num & 0x0000FF) + amt);
        return '#' + (0x1000000 + (R * 0x10000) + (G * 0x100) + B).toString(16).slice(1);
    }
    
    darkenColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.max(0, (num >> 16) - amt);
        const G = Math.max(0, ((num >> 8) & 0x00FF) - amt);
        const B = Math.max(0, (num & 0x0000FF) - amt);
        return '#' + (0x1000000 + (R * 0x10000) + (G * 0x100) + B).toString(16).slice(1);
    }

    drawColoredPathSegments() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const colors = {
            red: '#E52828',
            green: '#00A651',
            blue: '#00B0F0',
            yellow: '#FFEB3B'
        };
        
        // Set border style
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1;
        
        // Red path segment (from red home going right) - 3 squares
        ctx.fillStyle = colors.red;
        for (let x = 6; x <= 8; x++) {
            ctx.fillRect(x * size, 6 * size, size, size);
            ctx.strokeRect(x * size, 6 * size, size, size);
        }
        
        // Green path segment (from green home going down) - 3 squares
        ctx.fillStyle = colors.green;
        for (let y = 6; y <= 8; y++) {
            ctx.fillRect(8 * size, y * size, size, size);
            ctx.strokeRect(8 * size, y * size, size, size);
        }
        
        // Yellow path segment (from yellow home going left) - 3 squares
        ctx.fillStyle = colors.yellow;
        for (let x = 6; x <= 8; x++) {
            ctx.fillRect(x * size, 8 * size, size, size);
            ctx.strokeRect(x * size, 8 * size, size, size);
        }
        
        // Blue path segment (from blue home going up) - 3 squares
        ctx.fillStyle = colors.blue;
        for (let y = 6; y <= 8; y++) {
            ctx.fillRect(6 * size, y * size, size, size);
            ctx.strokeRect(6 * size, y * size, size, size);
        }
    }

    drawColoredHomeStretches() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const colors = {
            red: '#E52828',
            green: '#00A651',
            blue: '#00B0F0',
            yellow: '#FFEB3B'
        };
        
        // Set border style
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1;
        
        // Red home stretch (horizontal) - connects to center
        ctx.fillStyle = colors.red;
        for (let x = 1; x <= 5; x++) {
            ctx.fillRect(x * size, 7 * size, size, size);
            ctx.strokeRect(x * size, 7 * size, size, size);
        }
        
        // Green home stretch (vertical) - connects to center
        ctx.fillStyle = colors.green;
        for (let y = 1; y <= 5; y++) {
            ctx.fillRect(7 * size, y * size, size, size);
            ctx.strokeRect(7 * size, y * size, size, size);
        }
        
        // Yellow home stretch (horizontal) - connects to center
        ctx.fillStyle = colors.yellow;
        for (let x = 9; x <= 13; x++) {
            ctx.fillRect(x * size, 7 * size, size, size);
            ctx.strokeRect(x * size, 7 * size, size, size);
        }
        
        // Blue home stretch (vertical) - connects to center
        ctx.fillStyle = colors.blue;
        for (let y = 9; y <= 13; y++) {
            ctx.fillRect(7 * size, y * size, size, size);
            ctx.strokeRect(7 * size, y * size, size, size);
        }
    }

    drawCenterWithTriangles() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const colors = {
            red: '#E52828',
            green: '#00A651',
            blue: '#00B0F0',
            yellow: '#FFEB3B'
        };

        // Center box occupies cells 6-8 (3x3 cells)
        const boxLeft = 6 * size;
        const boxRight = 9 * size;
        const boxTop = 6 * size;
        const boxBottom = 9 * size;
        const centerX = 7.5 * size;
        const centerY = 7.5 * size;

        ctx.lineJoin = 'miter';

        // Left triangle (Red) - connects to red home stretch
        ctx.fillStyle = colors.red;
        ctx.beginPath();
        ctx.moveTo(boxLeft, boxTop);
        ctx.lineTo(boxLeft, boxBottom);
        ctx.lineTo(centerX, centerY);
        ctx.closePath();
        ctx.fill();

        // Top triangle (Green) - connects to green home stretch
        ctx.fillStyle = colors.green;
        ctx.beginPath();
        ctx.moveTo(boxLeft, boxTop);
        ctx.lineTo(boxRight, boxTop);
        ctx.lineTo(centerX, centerY);
        ctx.closePath();
        ctx.fill();

        // Right triangle (Yellow) - connects to yellow home stretch
        ctx.fillStyle = colors.yellow;
        ctx.beginPath();
        ctx.moveTo(boxRight, boxTop);
        ctx.lineTo(boxRight, boxBottom);
        ctx.lineTo(centerX, centerY);
        ctx.closePath();
        ctx.fill();

        // Bottom triangle (Blue) - connects to blue home stretch
        ctx.fillStyle = colors.blue;
        ctx.beginPath();
        ctx.moveTo(boxLeft, boxBottom);
        ctx.lineTo(boxRight, boxBottom);
        ctx.lineTo(centerX, centerY);
        ctx.closePath();
        ctx.fill();

        // Draw square outline
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.strokeRect(boxLeft, boxTop, size * 3, size * 3);

        // Draw diagonal seams from center to corners
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(boxLeft, boxTop);
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(boxRight, boxTop);
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(boxRight, boxBottom);
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(boxLeft, boxBottom);
        ctx.stroke();
    }

    drawStartingArrows() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const colors = {
            red: '#E52828',
            green: '#00A651',
            blue: '#00B0F0',
            yellow: '#FFEB3B'
        };
        
        // Arrows positioned on white squares next to the start of colored path segments
        // Red arrow - on white square on the left, pointing RIGHT →
        this.drawArrowMarker(0, 6, 0, colors.red);
        
        // Green arrow - on white square at the top, pointing DOWN ↓  
        this.drawArrowMarker(8, 0, 90, colors.green);
        
        // Yellow arrow - on white square on the right, pointing LEFT ←
        this.drawArrowMarker(14, 8, 180, colors.yellow);
        
        // Blue arrow - on white square at the bottom, pointing UP ↑
        this.drawArrowMarker(6, 14, 270, colors.blue);
    }
    
    drawArrowMarker(gridX, gridY, rotation, color) {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const x = gridX * size + size / 2;
        const y = gridY * size + size / 2;
        
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((rotation * Math.PI) / 180);
        
        // Draw bold arrow with thick outline
        ctx.fillStyle = color;
        ctx.beginPath();
        // Arrow head (triangle)
        ctx.moveTo(0, -size * 0.45);
        ctx.lineTo(size * 0.35, size * 0.15);
        ctx.lineTo(size * 0.15, size * 0.15);
        // Arrow shaft
        ctx.lineTo(size * 0.15, size * 0.45);
        ctx.lineTo(-size * 0.15, size * 0.45);
        ctx.lineTo(-size * 0.15, size * 0.15);
        ctx.lineTo(-size * 0.35, size * 0.15);
        ctx.closePath();
        ctx.fill();
        
        // Draw black outline
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.restore();
    }

    drawArrow(gridX, gridY, rotation, color) {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const x = gridX * size + size / 2 + 10;
        const y = gridY * size + size / 2 + 10;
        
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((rotation * Math.PI) / 180);
        
        // Draw arrow
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, -size * 0.3);
        ctx.lineTo(size * 0.25, size * 0.15);
        ctx.lineTo(size * 0.1, size * 0.15);
        ctx.lineTo(size * 0.1, size * 0.3);
        ctx.lineTo(-size * 0.1, size * 0.3);
        ctx.lineTo(-size * 0.1, size * 0.15);
        ctx.lineTo(-size * 0.25, size * 0.15);
        ctx.closePath();
        ctx.fill();
        
        ctx.restore();
    }

    drawSafeStars() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const colors = {
            red: '#E52828',
            green: '#00A651',
            blue: '#00B0F0',
            yellow: '#FFEB3B'
        };
        
        // Star positions matching the exact second image layout
        const stars = [
            { x: 2, y: 6, color: colors.red },       // Red safe spot - left middle row
            { x: 8, y: 2, color: colors.green },     // Green safe spot - top middle column
            { x: 12, y: 8, color: colors.yellow },   // Yellow safe spot - right middle row
            { x: 8, y: 12, color: colors.blue }      // Blue safe spot - bottom middle column
        ];
        
        stars.forEach(star => {
            this.drawStarMarker(
                star.x * size + size / 2,
                star.y * size + size / 2,
                5,
                size * 0.35,
                size * 0.15,
                star.color
            );
        });
    }

    drawStarMarker(cx, cy, points, outerRadius, innerRadius, fillColor) {
        const ctx = this.ctx;
        let rot = (Math.PI / 2) * 3;
        const step = Math.PI / points;
        
        ctx.beginPath();
        ctx.moveTo(cx, cy - outerRadius);
        
        for (let i = 0; i < points; i++) {
            let x = cx + Math.cos(rot) * outerRadius;
            let y = cy + Math.sin(rot) * outerRadius;
            ctx.lineTo(x, y);
            rot += step;
            
            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            ctx.lineTo(x, y);
            rot += step;
        }
        
        ctx.lineTo(cx, cy - outerRadius);
        ctx.closePath();
        ctx.fillStyle = fillColor;
        ctx.fill();
        
        // Draw bold black outline for better visibility
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    drawGrid() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const offset = 10; // Border offset
        
        // Draw black borders for each cell
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1.5;
        
        // Draw border for each cell
        for (let row = 0; row < this.BOARD_SIZE; row++) {
            for (let col = 0; col < this.BOARD_SIZE; col++) {
                ctx.strokeRect(col * size + offset, row * size + offset, size, size);
            }
        }
    }

    drawTraditionalHome(color, startX, startY, width, height) {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        
        // Pure bright colors like the image
        const colors = {
            red: '#FF0000',
            green: '#00B050',
            blue: '#00B0F0',
            yellow: '#FFFF00'
        };
        
        const x = startX * size + 10; // Account for border
        const y = startY * size + 10;
        const w = width * size;
        const h = height * size;
        const borderThickness = size * 0.4;
        
        // Draw colored area (simple rectangle)
        ctx.fillStyle = colors[color];
        ctx.fillRect(x, y, w, h);
        
        // Draw white inner rectangle
        const innerPadding = borderThickness;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x + innerPadding, y + innerPadding, w - innerPadding * 2, h - innerPadding * 2);
        
        // Draw black border around white area
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + innerPadding, y + innerPadding, w - innerPadding * 2, h - innerPadding * 2);
        
        // Draw 4 colored circles with borders and numbers - 2x2 grid
        const circleRadius = size * 0.55;
        const positions = [
            [startX + 2, startY + 2, 1], [startX + 4, startY + 2, 2],
            [startX + 2, startY + 4, 3], [startX + 4, startY + 4, 4]
        ];
        
        positions.forEach(([px, py, num]) => {
            const cx = px * size + 10;
            const cy = py * size + 10;
            
            // Draw circle with PLAIN FLAT color (no gradient, no shadow)
            ctx.beginPath();
            ctx.arc(cx, cy, circleRadius, 0, Math.PI * 2);
            ctx.fillStyle = colors[color];
            ctx.fill();
            
            // Draw black border around circle
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // Draw white number circle
            const numCircleRadius = circleRadius * 0.4;
            const numX = cx + circleRadius * 0.35;
            const numY = cy + circleRadius * 0.35;
            
            ctx.beginPath();
            ctx.arc(numX, numY, numCircleRadius, 0, Math.PI * 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.fill();
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 1;
            ctx.stroke();
            
            // Draw number
            ctx.font = 'bold 12px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = colors[color];
            ctx.fillText(num, numX, numY);
        });
    }

    drawWhiteCross() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const offset = 10; // Border offset
        
        // Draw white cross path (3x3 grid in center)
        ctx.fillStyle = '#FFFFFF';
        
        // Horizontal bar
        for (let x = 6; x <= 8; x++) {
            for (let y = 0; y < 15; y++) {
                if (y < 6 || y > 8) {
                    ctx.fillRect(x * size + offset, y * size + offset, size, size);
                }
            }
        }
        
        // Vertical bar
        for (let y = 6; y <= 8; y++) {
            for (let x = 0; x < 15; x++) {
                if (x < 6 || x > 8) {
                    ctx.fillRect(x * size + offset, y * size + offset, size, size);
                }
            }
        }
    }

    drawHomeStretches() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const offset = 10; // Border offset
        
        const colors = {
            red: '#FF0000',
            green: '#00B050',
            blue: '#00B0F0',
            yellow: '#FFFF00'
        };
        
        // Red home stretch (horizontal left to center)
        ctx.fillStyle = colors.red;
        for (let x = 1; x <= 5; x++) {
            ctx.fillRect(x * size + offset, 7 * size + offset, size, size);
        }
        
        // Green home stretch (vertical top to center)
        ctx.fillStyle = colors.green;
        for (let y = 1; y <= 5; y++) {
            ctx.fillRect(7 * size + offset, y * size + offset, size, size);
        }
        
        // Yellow home stretch (horizontal right to center)
        ctx.fillStyle = colors.yellow;
        for (let x = 9; x <= 13; x++) {
            ctx.fillRect(x * size + offset, 7 * size + offset, size, size);
        }
        
        // Blue home stretch (vertical bottom to center)
        ctx.fillStyle = colors.blue;
        for (let y = 9; y <= 13; y++) {
            ctx.fillRect(7 * size + offset, y * size + offset, size, size);
        }
    }

    drawColoredArrows() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        
        const colors = {
            red: '#FF0000',
            green: '#00B050',
            blue: '#00B0F0',
            yellow: '#FFFF00'
        };
        
        // Red arrow (pointing right)
        this.drawArrowOnBoard(1, 8, 0, colors.red);
        
        // Green arrow (pointing down)
        this.drawArrowOnBoard(8, 1, 90, colors.green);
        
        // Yellow arrow (pointing left)
        this.drawArrowOnBoard(13, 6, 180, colors.yellow);
        
        // Blue arrow (pointing up)
        this.drawArrowOnBoard(6, 13, 270, colors.blue);
    }

    drawArrowOnBoard(gridX, gridY, rotation, color) {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const offset = 10; // Border offset
        const x = gridX * size + size / 2 + offset;
        const y = gridY * size + size / 2 + offset;
        
        // Draw white circle background
        ctx.beginPath();
        ctx.arc(x, y, size * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((rotation * Math.PI) / 180);
        
        // Draw colored arrow
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(8, 6);
        ctx.lineTo(3, 6);
        ctx.lineTo(3, 10);
        ctx.lineTo(-3, 10);
        ctx.lineTo(-3, 6);
        ctx.lineTo(-8, 6);
        ctx.closePath();
        ctx.fill();
        
        ctx.restore();
    }

    drawColoredStars() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const offset = 10; // Border offset
        
        const colors = {
            red: '#FF0000',
            green: '#00B050',
            blue: '#00B0F0',
            yellow: '#FFFF00'
        };
        
        // Define star positions exactly like the image
        const stars = [
            { x: 2, y: 8, color: colors.red },    // Red
            { x: 8, y: 2, color: colors.green },  // Green
            { x: 12, y: 6, color: colors.yellow },// Yellow
            { x: 6, y: 12, color: colors.blue }   // Blue
        ];
        
        stars.forEach(star => {
            this.drawStar(star.x * size + size / 2 + offset, star.y * size + size / 2 + offset, 5, 14, 6, star.color);
        });
    }

    drawStar(cx, cy, spikes, outerRadius, innerRadius, fillColor) {
        const ctx = this.ctx;
        let rot = (Math.PI / 2) * 3;
        let x = cx;
        let y = cy;
        const step = Math.PI / spikes;

        ctx.beginPath();
        ctx.moveTo(cx, cy - outerRadius);
        
        for (let i = 0; i < spikes; i++) {
            x = cx + Math.cos(rot) * outerRadius;
            y = cy + Math.sin(rot) * outerRadius;
            ctx.lineTo(x, y);
            rot += step;

            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            ctx.lineTo(x, y);
            rot += step;
        }
        
        ctx.lineTo(cx, cy - outerRadius);
        ctx.closePath();
        
        ctx.fillStyle = fillColor;
        ctx.fill();
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    drawCenterTriangles() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const offset = 10; // Border offset
        const shiftLeft = 5; // Shift the entire center design (reduced to move right)
        const centerX = 7.5 * size + offset - shiftLeft;
        const centerY = 7.5 * size + offset;
        
        const colors = {
            red: '#FF0000',
            green: '#00B050',
            blue: '#00B0F0',
            yellow: '#FFFF00'
        };
        
        // Red triangle
        ctx.fillStyle = colors.red;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(6 * size + offset - shiftLeft, 6 * size + offset);
        ctx.lineTo(6 * size + offset - shiftLeft, 9 * size + offset);
        ctx.closePath();
        ctx.fill();
        
        // Green triangle
        ctx.fillStyle = colors.green;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(6 * size + offset - shiftLeft, 6 * size + offset);
        ctx.lineTo(9 * size + offset - shiftLeft, 6 * size + offset);
        ctx.closePath();
        ctx.fill();
        
        // Yellow triangle
        ctx.fillStyle = colors.yellow;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(9 * size + offset - shiftLeft, 6 * size + offset);
        ctx.lineTo(9 * size + offset - shiftLeft, 9 * size + offset);
        ctx.closePath();
        ctx.fill();
        
        // Blue triangle
        ctx.fillStyle = colors.blue;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(9 * size + offset - shiftLeft, 9 * size + offset);
        ctx.lineTo(6 * size + offset - shiftLeft, 9 * size + offset);
        ctx.closePath();
        ctx.fill();
    }

    drawHomeArea(color, x, y, width, height) {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        
        // Draw colorful gradient background for home area
        const gradient = ctx.createRadialGradient(
            x * size + (width * size) / 2,
            y * size + (height * size) / 2,
            0,
            x * size + (width * size) / 2,
            y * size + (height * size) / 2,
            (width * size) / 2
        );
        
        if (color === 'red') {
            gradient.addColorStop(0, 'rgba(255, 107, 107, 0.6)');
            gradient.addColorStop(1, 'rgba(238, 90, 111, 0.4)');
        } else {
            gradient.addColorStop(0, 'rgba(77, 171, 247, 0.6)');
            gradient.addColorStop(1, 'rgba(51, 154, 240, 0.4)');
        }
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x * size, y * size, width * size, height * size);
        
        // Draw thick colorful border
        ctx.strokeStyle = color === 'red' ? '#E63946' : '#1E90FF';
        ctx.lineWidth = 5;
        ctx.strokeRect(x * size + 2, y * size + 2, width * size - 4, height * size - 4);
        
        // Draw inner decorative border
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x * size + 8, y * size + 8, width * size - 16, height * size - 16);
        
        // Draw home spots with 3D effect
        const homeSpots = this.homePositions[color];
        homeSpots.forEach((spot, index) => {
            const cx = spot.x * size + size / 2;
            const cy = spot.y * size + size / 2;
            const radius = 16;
            
            // Shadow
            ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            ctx.beginPath();
            ctx.arc(cx + 2, cy + 2, radius, 0, Math.PI * 2);
            ctx.fill();
            
            // Outer circle (darker)
            const outerGradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
            if (color === 'red') {
                outerGradient.addColorStop(0, '#FF4444');
                outerGradient.addColorStop(1, '#CC0000');
            } else {
                outerGradient.addColorStop(0, '#4499FF');
                outerGradient.addColorStop(1, '#0055CC');
            }
            
            ctx.fillStyle = outerGradient;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.fill();
            
            // White border
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // Inner highlight circle
            ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.beginPath();
            ctx.arc(cx - 4, cy - 4, radius / 3, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    drawColoredPath() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        
        // Draw each path cell with color
        this.path.forEach((pos, index) => {
            const x = pos.x * size;
            const y = pos.y * size;
            
            // Determine color based on position
            let color;
            if (index < 13) {
                color = 'rgba(255, 107, 107, 0.3)'; // Red section
            } else if (index >= 13 && index < 26) {
                color = 'rgba(77, 171, 247, 0.3)'; // Blue section
            } else if (index >= 26 && index < 39) {
                color = 'rgba(77, 171, 247, 0.3)'; // Blue section
            } else {
                color = 'rgba(255, 107, 107, 0.3)'; // Red section
            }
            
            // Starting positions have special colors
            if (index === 0) {
                color = 'rgba(255, 0, 0, 0.5)'; // Red start
            } else if (index === 26) {
                color = 'rgba(0, 100, 255, 0.5)'; // Blue start
            }
            
            ctx.fillStyle = color;
            ctx.fillRect(x + 2, y + 2, size - 4, size - 4);
            
            // Draw border
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.strokeRect(x + 2, y + 2, size - 4, size - 4);
        });
        
        // Draw arrows on starting positions
        this.drawArrow(this.path[0].x * size + size/2, this.path[0].y * size + size/2, 0, '#FF0000');
        this.drawArrow(this.path[26].x * size + size/2, this.path[26].y * size + size/2, 180, '#0066FF');
    }

    drawArrow(x, y, rotation, color) {
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((rotation * Math.PI) / 180);
        
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(6, 4);
        ctx.lineTo(2, 4);
        ctx.lineTo(2, 10);
        ctx.lineTo(-2, 10);
        ctx.lineTo(-2, 4);
        ctx.lineTo(-6, 4);
        ctx.closePath();
        ctx.fill();
        
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.stroke();
        
        ctx.restore();
    }

    drawSafeSpots() {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        
        ctx.fillStyle = '#4caf50';
        this.safeSpots.forEach(spot => {
            const pos = this.path[spot];
            ctx.beginPath();
            ctx.arc(pos.x * size + size / 2, pos.y * size + size / 2, 5, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    drawStar(cx, cy, spikes, outerRadius, innerRadius, fillColor, strokeColor) {
        const ctx = this.ctx;
        let rot = (Math.PI / 2) * 3;
        let x = cx;
        let y = cy;
        const step = Math.PI / spikes;

        ctx.beginPath();
        ctx.moveTo(cx, cy - outerRadius);
        
        for (let i = 0; i < spikes; i++) {
            x = cx + Math.cos(rot) * outerRadius;
            y = cy + Math.sin(rot) * outerRadius;
            ctx.lineTo(x, y);
            rot += step;

            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            ctx.lineTo(x, y);
            rot += step;
        }
        
        ctx.lineTo(cx, cy - outerRadius);
        ctx.closePath();
        
        ctx.fillStyle = fillColor;
        ctx.fill();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    drawCenterTriangle() {
        const ctx = this.ctx;
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const size = 40;
        
        // Draw colorful center triangle (Red player's home finish)
        ctx.save();
        
        // Red triangle
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - size);
        ctx.lineTo(centerX - size, centerY + size);
        ctx.lineTo(centerX + size, centerY + size);
        ctx.closePath();
        
        const redGradient = ctx.createLinearGradient(centerX, centerY - size, centerX, centerY + size);
        redGradient.addColorStop(0, '#FF6B6B');
        redGradient.addColorStop(1, '#EE5A6F');
        ctx.fillStyle = redGradient;
        ctx.fill();
        
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        ctx.restore();
    }

    drawPieces(color) {
        const ctx = this.ctx;
        const size = this.CELL_SIZE;
        const offset = 0; // No border offset - board moved left
        const pieces = this.gameState?.pieces?.[color];
        
        if (!pieces) return;
        
        pieces.forEach((piece, index) => {
            if (piece.finished) return;
            
            let x, y;
            
            if (piece.position === -1) {
                // Home position
                const homePos = this.homePositions[color][index];
                x = homePos.x * size + size / 2 + offset;
                y = homePos.y * size + size / 2 + offset;
            } else {
                const pathPos = this.path[piece.position];
                x = pathPos.x * size + size / 2 + offset;
                y = pathPos.y * size + size / 2 + offset;
            }
            
            // Check if this is an active player (Red or Blue)
            const isActivePlayer = (color === 'red' || color === 'blue');
            
            // Check if movable (only for active players)
            const isMovable = isActivePlayer && this.movablePieces.includes(index) && this.currentTurn === this.playerColor;
            const radius = this.PIECE_RADIUS;
            
            // Bright golden glow for movable pieces
            if (isMovable) {
                ctx.fillStyle = 'rgba(255, 215, 0, 0.6)';
                ctx.beginPath();
                ctx.arc(x, y, radius + 5, 0, Math.PI * 2);
                ctx.fill();
            }
            
            // Match board colors - all colors
            const colors = {
                red: '#E52828',
                blue: '#00B0F0',
                yellow: '#FFEB3B',
                green: '#00A651'
            };
            
            // Draw piece with solid color (no numbers)
            ctx.fillStyle = colors[color];
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
            
            // Different border for inactive players
            if (isActivePlayer) {
                // Black border for active players
                ctx.strokeStyle = '#000000';
                ctx.lineWidth = 2;
            } else {
                // Gray border for inactive players
                ctx.strokeStyle = '#888888';
                ctx.lineWidth = 1;
            }
            ctx.stroke();
        });
    }

    showMessage(message, type = 'info') {
        const messageBox = document.getElementById('messageBox');
        messageBox.textContent = message;
        messageBox.style.background = type === 'success' ? '#e8f5e9' :
                                     type === 'error' ? '#ffebee' : '#e3f2fd';
        messageBox.style.color = type === 'success' ? '#2e7d32' :
                                type === 'error' ? '#c62828' : '#1976d2';
    }

    // Bot Mode Methods
    updateBotGameUI() {
        const isMyTurn = this.currentTurn === this.playerColor;
        const rollBtn = document.getElementById('rollBtn');
        
        if (rollBtn) {
            rollBtn.disabled = !isMyTurn || this.gameState.diceRolled;
        }
        
        const turnIndicator = document.getElementById('currentTurn');
        if (turnIndicator) {
            if (isMyTurn) {
                turnIndicator.textContent = '🎲 Your Turn (Red)';
                turnIndicator.style.color = '#4caf50';
            } else {
                turnIndicator.textContent = `🤖 Bot's Turn (Yellow)`;
                turnIndicator.style.color = '#ff9800';
            }
        }
        
        // Highlight active player
        const player1Info = document.getElementById('player1Info');
        const player2Info = document.getElementById('player2Info');
        
        if (player1Info) player1Info.classList.toggle('active', this.currentTurn === 'red');
        if (player2Info) player2Info.classList.toggle('active', this.currentTurn === 'blue');
        
        // Update piece counts for 2 players (Red vs Blue)
        const redPiecesHome = this.gameState.pieces.red.filter(p => p.position === -1).length;
        const bluePiecesHome = this.gameState.pieces.blue.filter(p => p.position === -1).length;
        
        const player1Count = document.getElementById('player1Count');
        const player2Count = document.getElementById('player2Count');
        
        if (player1Count) {
            player1Count.textContent = `Home: ${redPiecesHome}/4 | Finished: ${this.gameState.pieces.red.filter(p => p.finished).length}/4`;
        }
        if (player2Count) {
            player2Count.textContent = `Home: ${bluePiecesHome}/4 | Finished: ${this.gameState.pieces.blue.filter(p => p.finished).length}/4`;
        }
    }

    getMovablePiecesBot(color, diceValue) {
        const pieces = this.gameState.pieces[color];
        const movablePieces = [];
        
        pieces.forEach((piece, index) => {
            if (piece.finished) return;
            
            if (piece.position === -1) {
                // Professional rule: Only 6 allows entry from home
                if (diceValue === 6) {
                    movablePieces.push(index);
                }
            } else {
                const newPosition = this.calculateNewPositionBot(color, piece.position, diceValue);
                if (newPosition !== null) {
                    // Check if exact roll needed for home triangle
                    const finishPositions = {
                        red: 57, yellow: 69, green: 63, blue: 75
                    };
                    
                    if (newPosition === finishPositions[color]) {
                        // Exact roll required for home triangle
                        const currentPos = piece.position;
                        const homeStretchStart = color === 'red' ? 52 : 
                                               color === 'green' ? 58 : 
                                               color === 'yellow' ? 64 : 70;
                        
                        if (currentPos >= homeStretchStart) {
                            const stepsToFinish = finishPositions[color] - currentPos;
                            if (diceValue === stepsToFinish) {
                                movablePieces.push(index);
                            }
                        } else {
                            movablePieces.push(index);
                        }
                    } else {
                        movablePieces.push(index);
                    }
                }
            }
        });
        
        return movablePieces;
    }

    isValidPosition(position) {
        // Check if position is on a black-marked square
        if (position === -1) return true; // Home position is valid
        if (position >= 0 && position < 52) return true; // Main path is valid
        if (position >= 52 && position < this.path.length) return true; // Home stretch is valid
        return false;
    }

    calculateNewPositionBot(color, currentPosition, diceValue) {
        // Ludo King Professional Movement Rules
        if (currentPosition === -1) {
            return -1; // Stay in home
        }
        
        // If in home stretch, move within home stretch
        const homeStart = color === 'red' ? 52 : color === 'yellow' ? 64 : color === 'green' ? 58 : 70;
        if (currentPosition >= homeStart) {
            const newPos = currentPosition + diceValue;
            const homeFinish = homeStart + 5;
            if (newPos <= homeFinish) {
                return newPos;
            } else {
                return null; // Can't overshoot finish - Ludo King rule
            }
        }
        
        // Main path movement (positions 0-51) - Ludo King style
        let newPos = currentPosition + diceValue;
        
        // Check if entering home stretch - Ludo King rule
        const homeEntry = this.homeEntryPositions[color];
        if (currentPosition < homeEntry && newPos >= homeEntry) {
            const overshoot = newPos - homeEntry;
            if (overshoot <= 6) {
                return homeStart + overshoot - 1;
            } else {
                return null; // Can't overshoot home stretch
            }
        }
        
        // Normal movement on main path - Ludo King wrapping
        if (newPos >= 52) {
            newPos = newPos - 52; // Wrap around to position 0
        }
        
        return newPos;
    }

    movePieceBot(pieceIndex) {
        const color = this.currentTurn;
        const piece = this.gameState.pieces[color][pieceIndex];
        const diceValue = this.diceValue;
        
        if (piece.finished) return;
        
        let newPosition;
        let captured = false;
        // Use the professional starting positions - Red vs Blue only
        const startPositions = { 
            red: this.startingPositions.red,      // Position 0 - LEFT middle going RIGHT →
            blue: this.startingPositions.blue     // Position 26 - RIGHT middle going LEFT
        };
        
        if (piece.position === -1) {
            // Professional rule: Must roll 6 to enter board
            if (diceValue === 6) {
                newPosition = startPositions[color];
                piece.position = newPosition;
                // Play move sound
                this.playMoveSound();
                captured = this.checkCaptureBot(color, newPosition, pieceIndex);
            } else {
                // Cannot enter board without rolling 6
                this.showMessage(`Must roll 6 to enter board!`, 'info');
                setTimeout(() => {
                    this.switchTurnBot();
                }, 1500);
                return;
            }
        } else {
            newPosition = this.calculateNewPositionBot(color, piece.position, diceValue);
            if (newPosition === null) {
                // Invalid move - not on black-marked square
                this.showMessage(`Invalid move! Must follow black-marked path!`, 'error');
                setTimeout(() => {
                    this.switchTurnBot();
                }, 1500);
                return;
            }
            
            // Double-check that new position is valid
            if (!this.isValidPosition(newPosition)) {
                this.showMessage(`Cannot move to invalid position!`, 'error');
                setTimeout(() => {
                    this.switchTurnBot();
                }, 1500);
                return;
            }
            
            piece.position = newPosition;
            // Play move sound
            this.playMoveSound();
            
            // Check if reached finish (end of home stretch)
            const finishPositions = {
                red: 57,      // Red finish
                yellow: 69,   // Yellow finish
                green: 63,    // Green finish
                blue: 75      // Blue finish
            };
            
            if (newPosition === finishPositions[color]) {
                piece.finished = true;
            } else if (newPosition < 52) {  // Only capture on main path, not in home stretch
                captured = this.checkCaptureBot(color, newPosition, pieceIndex);
            }
        }
        
        if (this.checkWinBot(color)) {
            this.handleWinBot(color);
            return;
        }
        
        const rolledSix = diceValue === 6;
        this.gameState.diceRolled = false;
        this.gameState.lastDiceValue = null;
        this.movablePieces = [];
        
        // Reset consecutive 6s if not rolling 6
        if (!rolledSix) {
            this.gameState.consecutiveSixes = 0;
        }
        
        this.drawBoard();
        this.updateBotGameUI();
        
        if (captured) {
            this.showMessage(`Piece captured! Roll again!`, 'success');
        } else if (rolledSix) {
            this.showMessage(`Rolled 6! Roll again!`, 'success');
        }
        
        if (!rolledSix && !captured) {
            setTimeout(() => this.switchTurnBot(), 1000);
        } else if (this.currentTurn === 'blue') {
            setTimeout(() => this.rollDiceBot(), 1000);
        }
    }

    checkCaptureBot(color, position, movingPieceIndex) {
        // Check opponent (only 2 players: red vs blue)
        const opponentColor = color === 'red' ? 'blue' : 'red';
        const opponentPieces = this.gameState.pieces[opponentColor];
        
        let captured = false;
        if (opponentPieces) {
            opponentPieces.forEach((piece, index) => {
                if (!piece.finished && piece.position === position) {
                    piece.position = -1;
                    captured = true;
                    // Play capture sound
                    this.playCaptureSound();
                }
            });
        }
        
        return captured;
    }

    checkWinBot(color) {
        const pieces = this.gameState.pieces[color];
        return pieces.every(piece => piece.finished);
    }

    handleWinBot(color) {
        // Play win sound
        this.playWinSound();
        
        document.getElementById('gameBoardContainer').style.display = 'none';
        document.getElementById('winnerPanel').style.display = 'block';
        
        const winnerName = color === 'red' ? 'You' : 'Bot';
        document.getElementById('winnerMessage').textContent = `${winnerName} Win${color === 'red' ? '' : 's'}!`;
    }

    switchTurnBot() {
        // Switch between 2 players: red ↔ yellow
        this.currentTurn = this.currentTurn === 'red' ? 'yellow' : 'red';
        this.gameState.currentTurn = this.currentTurn;
        this.gameState.diceRolled = false;
        this.gameState.lastDiceValue = null;
        this.movablePieces = [];
        
        this.drawBoard();
        this.updateBotGameUI();
        
        if (this.currentTurn === 'blue') {
            setTimeout(() => this.rollDiceBot(), 1000);
        }
    }

    makeBotMove() {
        if (this.movablePieces.length === 0) return;
        
        const botColor = this.currentTurn;
        
        // Simple AI: prioritize pieces that can capture or are furthest ahead
        let bestPiece = this.movablePieces[0];
        let bestScore = -1;
        
        this.movablePieces.forEach(pieceIndex => {
            const piece = this.gameState.pieces[botColor][pieceIndex];
            let score = 0;
            
            // Prioritize pieces on the board
            if (piece.position !== -1) {
                score += 10;
                score += piece.position; // Prefer pieces further ahead
            }
            
            // Check if can capture
            const startPos = this.getStartPosition(botColor);
            const newPos = piece.position === -1 ? startPos : this.calculateNewPositionBot(botColor, piece.position, this.diceValue);
            if (newPos !== null) {
                // Check all opponents
                const allColors = ['red', 'green', 'yellow', 'blue'];
                const opponents = allColors.filter(c => c !== botColor);
                
                opponents.forEach(opponentColor => {
                    const opponentPieces = this.gameState.pieces[opponentColor];
                    opponentPieces.forEach(rp => {
                        if (!rp.finished && rp.position === newPos) {
                            score += 50; // High priority for capture
                        }
                    });
                });
            }
            
            if (score > bestScore) {
                bestScore = score;
                bestPiece = pieceIndex;
            }
        });
        
        this.movePieceBot(bestPiece);
    }

    initializeDiceFaces() {
        // Define dot patterns for each face
        const dotConfigs = {
            1: ['center'],
            2: ['top-left', 'bottom-right'],
            3: ['top-left', 'center', 'bottom-right'],
            4: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
            5: ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
            6: ['top-left', 'top-right', 'middle-left', 'middle-right', 'bottom-left', 'bottom-right']
        };
        
        // Populate all 6 faces
        for (let i = 1; i <= 6; i++) {
            const face = document.querySelector(`.face-${i}`);
            face.innerHTML = '';
            
            const positions = dotConfigs[i];
            positions.forEach(position => {
                const dot = document.createElement('div');
                dot.className = `dot ${position}`;
                face.appendChild(dot);
            });
        }
    }

    updateDiceFace(value) {
        const dice = document.getElementById('dice');
        
        // Initialize all faces if not done yet
        if (!dice.dataset.initialized) {
            this.initializeDiceFaces();
            dice.dataset.initialized = 'true';
        }
        
        // Rotate dice to show the correct face
        const rotations = {
            1: 'rotateX(0deg) rotateY(0deg)',
            2: 'rotateX(0deg) rotateY(180deg)',
            3: 'rotateX(0deg) rotateY(90deg)',
            4: 'rotateX(0deg) rotateY(-90deg)',
            5: 'rotateX(-90deg) rotateY(0deg)',
            6: 'rotateX(90deg) rotateY(0deg)'
        };
        
        dice.style.transform = rotations[value];
    }

    sendMessage(data) {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(data));
        }
    }
}

// Initialize game when page loads
window.addEventListener('DOMContentLoaded', () => {
    new LudoGame();
});

