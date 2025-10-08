# 🎲 Ludo Game - Online Multiplayer

A beautiful, modern online multiplayer Ludo game built with vanilla JavaScript, WebSockets, and Node.js. Play one-on-one with friends in real-time!

## Features

- 🎮 **Real-time Multiplayer**: Play with another player online using WebSocket technology
- 🤖 **Bot Mode**: Play against an AI opponent for solo practice and testing
- 🎨 **Beautiful Design**: Modern, responsive UI with smooth animations
- 🎲 **Classic Ludo Rules**: Traditional gameplay with dice rolling and piece movement
- 🏆 **Win Detection**: Automatic winner detection when all pieces reach home
- 📱 **Responsive**: Works on desktop and mobile devices
- ⚡ **Fast & Smooth**: Real-time game state synchronization

## Game Rules

1. **Starting**: Roll a 6 to bring a piece out of home
2. **Moving**: Roll the dice and select a piece to move
3. **Capturing**: Land on an opponent's piece to send it back home
4. **Bonus Turn**: Roll a 6 or capture a piece to get another turn
5. **Winning**: First player to get all 4 pieces to the finish wins!

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Server**
   ```bash
   npm start
   ```

3. **Open Your Browser**
   - Navigate to `http://localhost:8080`
   - Open the same URL in another browser window/tab or on another device on the same network
   - Enter player names and start playing!

## How to Play

### Play with Bot (Solo Mode)
1. **Enter Name**: Type your name
2. **Click "Play with Bot"**: Start immediately against an AI opponent
3. **Roll Dice**: When it's your turn, click "Roll Dice"
4. **Move Pieces**: Click on a highlighted piece to move it
5. **Bot Plays**: The bot automatically plays its turn
6. **Win**: Get all your pieces to the finish line first!

### Play Online (Multiplayer)
1. **Join Game**: Enter your name and click "Play Online"
2. **Wait for Opponent**: The first player waits for a second player to join
3. **Roll Dice**: When it's your turn, click "Roll Dice"
4. **Move Pieces**: Click on a highlighted piece to move it
5. **Win**: Get all your pieces to the finish line first!

## Development

For development with auto-restart on file changes:

```bash
npm run dev
```

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express
- **Real-time Communication**: WebSocket (ws library)
- **Canvas**: HTML5 Canvas for game board rendering

## File Structure

```
ludo/
├── index.html          # Main HTML file
├── style.css           # Styling and animations
├── game.js             # Client-side game logic
├── server.js           # WebSocket server and game logic
├── package.json        # Node.js dependencies
└── README.md          # This file
```

## Features in Detail

### Player Management
- Red and Blue players
- Turn-based gameplay
- Real-time status updates

### Game Board
- Visual path representation
- Home areas for both players
- Safe spots marked in green
- Animated dice rolling

### Movement System
- Click to select movable pieces
- Valid move highlighting
- Automatic capture detection
- Home stretch for finishing pieces

### User Interface
- Connection status indicator
- Turn indicator
- Piece counters
- Message system for game events
- Winner celebration screen

## Network Play

To play over network:
1. Start the server on your computer
2. Find your local IP address
3. Share `http://YOUR_IP:8080` with your friend
4. Both players can join and play!

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Future Enhancements

- [ ] 4-player support
- [ ] Game rooms with room codes
- [ ] Chat functionality
- [ ] Game replay
- [ ] Sound effects and music
- [ ] Multiple board themes
- [ ] Player statistics

## License

MIT License - feel free to use and modify!

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

---

Enjoy playing Ludo! 🎲🎮

