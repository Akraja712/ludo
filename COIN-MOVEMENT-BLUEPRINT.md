# 🎲 Ludo Coin Movement Blueprint

## Board Layout (15x15 Grid)
```
Grid coordinates: (x, y) where x=0-14, y=0-14

     0   1   2   3   4   5   6   7   8   9  10  11  12  13  14
   ┌───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┐
 0 │   RED HOME    │   │   │   │       GREEN HOME          │
 1 │               │   │   │   │                           │
 2 │               │   │ ⭐│   │                           │
 3 │               │   │   │   │                           │
 4 │               │   │   │   │                           │
 5 │               │   │   │   │                           │
   ├───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┤
 6 │   │   │ ⭐│   │   │   │🔴│🟢│🟢│   │   │   │   │   │➡️ │
   ├───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┤
 7 │   │   │   │   │   │   │🔴│🏁│🟡│   │   │   │   │   │   │
   ├───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┤
 8 │➡️│🔴│🔴│🔴│🔴│🔴│🔵│🏁│🟡│🟡│🟡│🟡│🟡│🟡│ ⭐│
   ├───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┤
 9 │   │   │   │   │   │   │   │🔵│   │   │   │   │   │   │   │
10 │   │   │   │   │   │   │   │🔵│   │                       │
11 │   │   │   │   │   │   │   │🔵│   │                       │
12 │   │   │   │   │   │   │   │🔵│ ⭐│      YELLOW HOME      │
13 │   │   │   │   │   │   │   │🔵│   │                       │
14 │   │BLUE HOME     │   │⬆️│   │                       │
   └───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┴───┘

Legend:
🔴 = Red path segment
🟢 = Green path segment  
🟡 = Yellow path segment
🔵 = Blue path segment
⭐ = Safe spot (star)
➡️ = Starting arrow direction
🏁 = Center finish area
```

---

## 🔴 RED Player Movement Path

### Starting Position
- **Home Circles**: (1.5, 1.5), (3.5, 1.5), (1.5, 3.5), (3.5, 3.5)
- **Entry Arrow**: Position (0, 6) ➡️ pointing RIGHT
- **First Square on Board**: (1, 6) - Position 0

### Main Path (Clockwise - 52 squares total)
```
Position 0-5: Move RIGHT along row 6
   (1,6) → (2,6) → (3,6) → (4,6) → (5,6) → (6,5)

Position 6-12: Move UP along column 6
   (6,4) → (6,3) → (6,2) → (6,1) → (6,0) → (7,0) → (8,0)

Position 13-22: Move DOWN and RIGHT (entering green zone)
   (8,1) → (8,2) → (8,3) → (8,4) → (8,5) → (9,6) → (10,6) → (11,6) → (12,6) → (13,6)

Position 23-38: Move DOWN along right edge
   (14,7) → (14,8) → ... → (14,14) → (13,14) → ... → (6,14)

Position 39-51: Move UP and LEFT (bottom path)
   (8,13) → (8,12) → ... → (8,9) → (7,8) → (6,8) → ... → (0,7)

Then wraps back to Position 0
```

### 🏠 Red Home Stretch (Entry at Position 51)
```
After completing 51 squares, Red enters HOME STRETCH:

Position 52-57: Move RIGHT to center
   (1,7) → (2,7) → (3,7) → (4,7) → (5,7) → (6,7) FINISH! 🏁
```

---

## 🟢 GREEN Player Movement Path

### Starting Position
- **Home Circles**: (10.5, 1.5), (12.5, 1.5), (10.5, 3.5), (12.5, 3.5)
- **Entry Arrow**: Position (8, 0) ⬇️ pointing DOWN
- **First Square on Board**: (8, 1) - Position 13

### Main Path (Clockwise - 52 squares total)
```
Starting at Position 13:
   (8,1) → (8,2) → ... → (8,5) → turns right
   → (9,6) → ... → (14,7) → goes down
   → (14,8) → ... → turns left at bottom
   → continues around and wraps to (8,1) after 52 moves
```

### 🏠 Green Home Stretch (Entry at Position 11)
```
After reaching position 11, Green enters HOME STRETCH:

Position 58-63: Move DOWN to center
   (7,1) → (7,2) → (7,3) → (7,4) → (7,5) → (7,6) FINISH! 🏁
```

---

## 🟡 YELLOW Player Movement Path

### Starting Position
- **Home Circles**: (10.5, 10.5), (12.5, 10.5), (10.5, 12.5), (12.5, 12.5)
- **Entry Arrow**: Position (14, 8) ⬅️ pointing LEFT
- **First Square on Board**: (8, 14) - Position 36

### Main Path (Clockwise - 52 squares total)
```
Starting at Position 36:
   (8,14) → goes left along bottom
   → (7,14) → (6,14) → turns up
   → continues along left side
   → (0,7) → wraps up to top
   → continues around to starting point after 52 moves
```

### 🏠 Yellow Home Stretch (Entry at Position 34)
```
After reaching position 34, Yellow enters HOME STRETCH:

Position 64-69: Move LEFT to center
   (13,7) → (12,7) → (11,7) → (10,7) → (9,7) → (8,7) FINISH! 🏁
```

---

## 🔵 BLUE Player Movement Path

### Starting Position
- **Home Circles**: (1.5, 10.5), (3.5, 10.5), (1.5, 12.5), (3.5, 12.5)
- **Entry Arrow**: Position (6, 14) ⬆️ pointing UP
- **First Square on Board**: (6, 13) - Position 39

### Main Path (Clockwise - 52 squares total)
```
Starting at Position 39:
   (8,13) → (8,12) → ... → (8,9)
   → turns left → (7,8) → ... → (0,7)
   → wraps up to top edge
   → continues around back to starting point after 52 moves
```

### 🏠 Blue Home Stretch (Entry at Position 37)
```
After reaching position 37, Blue enters HOME STRETCH:

Position 70-75: Move UP to center
   (7,13) → (7,12) → (7,11) → (7,10) → (7,9) → (7,8) FINISH! 🏁
```

---

## 📍 Safe Spots (Stars ⭐)

Coins cannot be captured on these positions:
- **Position 0**: Red start (1, 6) - Red Star ⭐
- **Position 8**: (6, 2) - Safe spot
- **Position 13**: Green start (8, 1) - Green Star ⭐
- **Position 21**: (12, 6) - Safe spot
- **Position 36**: Yellow start (8, 14) - Yellow Star ⭐
- **Position 34**: (12, 8) - Safe spot
- **Position 39**: Blue start (6, 13) - Blue Star ⭐
- **Position 47**: (2, 6) - Safe spot

---

## 🎯 Movement Rules

### Starting the Game
1. **Roll a 6** to bring a coin from home to the starting square
2. Red → (1, 6), Green → (8, 1), Yellow → (13, 8), Blue → (6, 13)

### Moving Around the Board
1. Each coin moves clockwise around the board
2. Total path: **52 squares** + **6 home stretch squares** = 58 squares to win
3. Must move to home stretch after completing the main circuit

### Entering Home Stretch
- **Red**: After position 51 → enters (1, 7) and moves right to center
- **Green**: After position 11 → enters (7, 1) and moves down to center
- **Yellow**: After position 24 → enters (13, 7) and moves left to center
- **Blue**: After position 37 → enters (7, 13) and moves up to center

### Winning
- Move all 4 coins through the complete path
- Enter home stretch
- Reach the center finish square (7, 7) or nearby colored triangle

---

## 🔄 Path Direction Summary

```
      GREEN ⬇️
         │
         │
RED ➡️ ──┼── ⬅️ YELLOW
         │
         │
      BLUE ⬆️
```

All players move **CLOCKWISE** around the board following the black grid lines!

---

## 📊 Quick Reference Table

| Color  | Start Pos | Entry Point | Home Entry | Home Stretch | Finish    |
|--------|-----------|-------------|------------|--------------|-----------|
| 🔴 Red   | (1, 6)    | Position 0  | Position 51| (1,7)→(6,7) | (6, 7)    |
| 🟢 Green | (8, 1)    | Position 13 | Position 11| (7,1)→(7,6) | (7, 6)    |
| 🟡 Yellow| (8, 14)   | Position 36 | Position 34| (13,7)→(8,7)| (8, 7)    |
| 🔵 Blue  | (6, 13)   | Position 39 | Position 37| (7,13)→(7,8)| (7, 8)    |

---

**Total Moves to Win**: 52 (main path) + 6 (home stretch) = **58 squares per coin** ✨

