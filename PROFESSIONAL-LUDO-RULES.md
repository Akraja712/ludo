# 🎲 Professional Ludo Rules (Based on Ludo King)

## Official Game Rules from Ludo King

### 🎯 **Objective**
Be the first player to move all four tokens from your starting area, around the board, and into your home triangle at the center.

### 🎮 **Game Setup**
- **Players**: 2-4 players
- **Board**: Cross-shaped board with four colored sections (Red, Green, Yellow, Blue)
- **Tokens**: Each player has 4 tokens matching their color
- **Dice**: Single six-sided die

### 🚀 **Starting the Game**
1. **Turn Order**: Players roll dice; highest roll goes first
2. **Turns**: Proceed clockwise around the table
3. **Enter Board**: Must roll **6** to bring a token from home to starting square

### 🎲 **Movement Rules**

#### **Basic Movement**
- Roll dice and move one token the number of spaces shown
- **Rolling 6**: Get an additional turn
- **Three consecutive 6s**: Turn is forfeited (penalty)

#### **Token Entry**
- Tokens start in their colored home area
- Must roll **6** to enter the board at starting square
- Only one token can be moved per turn (unless rolling 6)

#### **Capturing Opponents**
- Landing on opponent's token sends it back to their home
- **Safe squares** (colored squares) cannot be captured
- Captured tokens must start over from home

### 🛡️ **Safe Squares (Cannot be Captured)**
- **Starting squares** of each color
- **Colored squares** on the main path
- **Home stretch squares** (colored path to center)

### 🏠 **Home Stretch Rules**
- After completing full circuit, tokens enter their colored home column
- **Exact roll required** to enter home triangle
- Cannot overshoot home triangle
- First to get all 4 tokens home wins

---

## 🗺️ **Professional Board Layout**

### **Starting Positions (Must roll 6 to enter)**
```
🔴 RED    → Position 0  → (1, 6)  → Left middle, moving RIGHT
🟢 GREEN  → Position 13 → (8, 1)  → Top middle, moving DOWN  
🟡 YELLOW → Position 36 → (8, 14) → Bottom middle, moving LEFT
🔵 BLUE   → Position 39 → (6, 13) → Left middle, moving UP
```

### **Safe Squares (Stars ⭐)**
- Position **0** - Red start
- Position **8** - Safe spot  
- Position **13** - Green start
- Position **21** - Safe spot
- Position **36** - Yellow start
- Position **34** - Safe spot
- Position **39** - Blue start
- Position **47** - Safe spot

### **Home Stretch Entry Points**
- **Red**: After position 51 → enters (1,7) → moves RIGHT to center
- **Green**: After position 11 → enters (7,1) → moves DOWN to center
- **Yellow**: After position 34 → enters (13,7) → moves LEFT to center
- **Blue**: After position 37 → enters (7,13) → moves UP to center

---

## 🎯 **Professional Movement Path**

### **Main Circuit (52 squares clockwise)**
```
All players follow the SAME path around the board:

0 → 1 → 2 → 3 → 4 → 5 (Red section)
↓
6 → 7 → 8 → 9 → 10 (Left edge)
↓
11 → 12 → 13 → 14 → 15 → 16 → 17 (Green section)
↓
18 → 19 → 20 → 21 → 22 → 23 → 24 → 25 → 26 → 27 → 28 (Top edge)
↓
29 → 30 → 31 → 32 → 33 → 34 → 35 → 36 → 37 → 38 (Right edge)
↓
39 → 40 → 41 → 42 → 43 → 44 → 45 → 46 → 47 → 48 → 49 → 50 → 51 (Bottom edge)
↓
Wraps back to 0
```

### **Home Stretch (6 squares each)**
```
🔴 Red:    (1,7) → (2,7) → (3,7) → (4,7) → (5,7) → (6,7) → CENTER
🟢 Green:  (7,1) → (7,2) → (7,3) → (7,4) → (7,5) → (7,6) → CENTER
🟡 Yellow: (13,7) → (12,7) → (11,7) → (10,7) → (9,7) → (8,7) → CENTER
🔵 Blue:   (7,13) → (7,12) → (7,11) → (7,10) → (7,9) → (7,8) → CENTER
```

---

## 🏆 **Winning Conditions**

### **Complete Victory Requirements**
1. **All 4 tokens** must complete the full circuit
2. **All 4 tokens** must enter their home stretch
3. **All 4 tokens** must reach the center home triangle
4. **Exact rolls** required for home triangle entry

### **Game End**
- First player to get all 4 tokens home wins
- Game continues until one player achieves complete victory

---

## 🎮 **Professional Strategy Tips**

### **Early Game**
- Focus on getting tokens onto the board (roll 6s)
- Protect tokens on safe squares
- Block opponents when possible

### **Mid Game**
- Advance tokens around the board
- Capture opponents when safe
- Avoid leaving tokens vulnerable

### **End Game**
- Get tokens to home stretch
- Use exact rolls for home triangle
- Block opponents from winning

---

## 🔧 **Technical Implementation**

### **Dice Rolling**
- Random number 1-6
- Rolling 6 grants extra turn
- Track consecutive 6s for penalty

### **Token Movement**
- Move along numbered path positions
- Check for captures after each move
- Validate home stretch entry

### **Game State**
- Track all token positions
- Monitor turn order
- Check win conditions

---

## 📱 **Ludo King Features**

Based on the official [Ludo King](https://ludoking.com/) game:

- **1 Billion+ Downloads** worldwide
- **Online & Offline** multiplayer modes
- **Colorful design** with engaging gameplay
- **Nostalgic appeal** of classic Ludo
- **Professional rules** implementation

---

**Total Moves to Win**: 52 (main circuit) + 6 (home stretch) = **58 squares per token** ✨

*Reference: [Ludo King Official Website](https://ludoking.com/)*