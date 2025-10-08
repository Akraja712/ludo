# 🎲 Professional Ludo Movements Guide

## Complete Movement System

### **Board Layout (15x15 Grid)**
```
    0 1 2 3 4 5 6 7 8 9 0 1 2 3 4
 0  . . . . . . 6 7 8 . . . . . .
 1  . . . . . . 5 9 . . . . . . .
 2  . . . . . . 4 10 . . . . . . .
 3  . . . . . . 3 11 . . . . . . .
 4  . . . . . . 2 12 . . . . . . .
 5  . . . . . . 1 13 . . . . . . .
 6  0 1 2 3 4 5 8 14 15 16 17 18 19 20 21
 7  . . . . . . 7 15 . . . . . . .
 8  . . . . . . 6 16 . . . . . . .
 9  . . . . . . 5 17 . . . . . . .
10  . . . . . . 4 18 . . . . . . .
11  . . . . . . 3 19 . . . . . . .
12  . . . . . . 2 20 . . . . . . .
13  . . . . . . 1 21 . . . . . . .
14  . . . . . . 0 22 23 24 25 26 27 28 29
```

## 🔴 RED PLAYER MOVEMENTS

### **Starting Position**: (1,6) - Position 0
### **Movement Direction**: Clockwise around the board

```
Position 0:  (1,6)  - RED START
Position 1:  (2,6)  - Move RIGHT
Position 2:  (3,6)  - Move RIGHT  
Position 3:  (4,6)  - Move RIGHT
Position 4:  (5,6)  - Move RIGHT
Position 5:  (6,5)  - Turn UP
Position 6:  (6,4)  - Move UP
Position 7:  (6,3)  - Move UP
Position 8:  (6,2)  - RED STAR ⭐ (Safe Spot)
Position 9:  (6,1)  - Move UP
Position 10: (6,0)  - Move UP
Position 11: (7,0)  - Turn RIGHT
Position 12: (8,0)  - Move RIGHT
Position 13: (8,1)  - Turn DOWN
Position 14: (8,2)  - Move DOWN
Position 15: (8,3)  - Move DOWN
Position 16: (8,4)  - Move DOWN
Position 17: (8,5)  - Move DOWN
Position 18: (9,6)  - Turn RIGHT
Position 19: (10,6) - Move RIGHT
Position 20: (11,6) - Move RIGHT
Position 21: (12,6) - GREEN STAR ⭐ (Safe Spot)
Position 22: (13,6) - Move RIGHT
Position 23: (14,7) - Turn DOWN
Position 24: (14,8) - Move DOWN
Position 25: (14,9) - Move DOWN
Position 26: (14,10) - Turn LEFT
Position 27: (14,11) - Move LEFT
Position 28: (14,12) - Move LEFT
Position 29: (14,13) - Move LEFT
Position 30: (14,14) - Move LEFT
Position 31: (13,14) - Turn LEFT
Position 32: (12,14) - Move LEFT
Position 33: (11,14) - Move LEFT
Position 34: (10,14) - BLUE STAR ⭐ (Safe Spot)
Position 35: (9,14)  - Move LEFT
Position 36: (8,14)  - Move LEFT
Position 37: (7,14)  - Turn UP
Position 38: (6,14)  - Move UP
Position 39: (6,13)  - Turn LEFT
Position 40: (6,12)  - Move LEFT
Position 41: (6,11)  - Move LEFT
Position 42: (6,10)  - Move LEFT
Position 43: (6,9)   - Move LEFT
Position 44: (5,8)   - Turn LEFT
Position 45: (4,8)   - Move LEFT
Position 46: (3,8)   - Move LEFT
Position 47: (2,8)   - YELLOW STAR ⭐ (Safe Spot)
Position 48: (1,8)   - Move LEFT
Position 49: (0,8)   - Move LEFT
Position 50: (0,7)   - Turn UP
Position 51: (0,6)   - Move UP (Back to start)
```

## 🔵 BLUE PLAYER MOVEMENTS

### **Starting Position**: (14,10) - Position 26
### **Movement Direction**: Clockwise around the board

```
Position 26: (14,10) - BLUE START
Position 27: (14,11) - Move DOWN
Position 28: (14,12) - Move DOWN
Position 29: (14,13) - Move DOWN
Position 30: (14,14) - Move DOWN
Position 31: (13,14) - Turn LEFT
Position 32: (12,14) - Move LEFT
Position 33: (11,14) - Move LEFT
Position 34: (10,14) - BLUE STAR ⭐ (Safe Spot)
Position 35: (9,14)  - Move LEFT
Position 36: (8,14)  - Move LEFT
Position 37: (7,14)  - Turn UP
Position 38: (6,14)  - Move UP
Position 39: (6,13)  - Turn LEFT
Position 40: (6,12)  - Move LEFT
Position 41: (6,11)  - Move LEFT
Position 42: (6,10)  - Move LEFT
Position 43: (6,9)   - Move LEFT
Position 44: (5,8)   - Turn LEFT
Position 45: (4,8)   - Move LEFT
Position 46: (3,8)   - Move LEFT
Position 47: (2,8)   - YELLOW STAR ⭐ (Safe Spot)
Position 48: (1,8)   - Move LEFT
Position 49: (0,8)   - Move LEFT
Position 50: (0,7)   - Turn UP
Position 51: (0,6)   - Move UP
Position 0:  (1,6)   - Move RIGHT (Back to start)
Position 1:  (2,6)   - Move RIGHT
Position 2:  (3,6)   - Move RIGHT
Position 3:  (4,6)   - Move RIGHT
Position 4:  (5,6)   - Move RIGHT
Position 5:  (6,5)   - Turn UP
Position 6:  (6,4)   - Move UP
Position 7:  (6,3)   - Move UP
Position 8:  (6,2)   - RED STAR ⭐ (Safe Spot)
Position 9:  (6,1)   - Move UP
Position 10: (6,0)   - Move UP
Position 11: (7,0)   - Turn RIGHT
Position 12: (8,0)   - Move RIGHT
Position 13: (8,1)   - Turn DOWN
Position 14: (8,2)   - Move DOWN
Position 15: (8,3)   - Move DOWN
Position 16: (8,4)   - Move DOWN
Position 17: (8,5)   - Move DOWN
Position 18: (9,6)   - Turn RIGHT
Position 19: (10,6)  - Move RIGHT
Position 20: (11,6)  - Move RIGHT
Position 21: (12,6)  - GREEN STAR ⭐ (Safe Spot)
Position 22: (13,6)  - Move RIGHT
Position 23: (14,7)  - Turn DOWN
Position 24: (14,8)  - Move DOWN
Position 25: (14,9)  - Move DOWN
```

## 🏠 HOME STRETCH MOVEMENTS

### **Red Home Stretch** (Positions 52-57):
```
Position 52: (1,7)  - Red home 1
Position 53: (2,7)  - Red home 2
Position 54: (3,7)  - Red home 3
Position 55: (4,7)  - Red home 4
Position 56: (5,7)  - Red home 5
Position 57: (6,7)  - Red FINISH (Center)
```

### **Blue Home Stretch** (Positions 70-75):
```
Position 70: (7,11) - Blue home 1
Position 71: (7,10) - Blue home 2
Position 72: (7,9)  - Blue home 3
Position 73: (7,8)  - Blue home 4
Position 74: (7,7)  - Blue home 5
Position 75: (7,6)  - Blue FINISH (Center)
```

## ⭐ SAFE SPOTS (Star Positions)

### **Safe Spots - Cannot be Captured:**
- **Position 0**: Red starting position
- **Position 8**: Red star ⭐ (6,2) - Left side
- **Position 13**: Green starting position
- **Position 21**: Green star ⭐ (12,6) - Top side
- **Position 26**: Blue starting position
- **Position 34**: Blue star ⭐ (10,14) - Right side
- **Position 39**: Yellow starting position
- **Position 47**: Yellow star ⭐ (2,8) - Bottom side

## 🎯 PROFESSIONAL MOVEMENT RULES

### **1. Starting the Game**
- **Must roll 6** to move a piece from home onto the board
- **Rolling 6** gives an extra turn
- **Three consecutive 6s** forfeits the turn (Ludo King rule)

### **2. Movement Rules**
- **Clockwise direction** around the 52-square main path
- **Exact roll required** to enter home stretch
- **Cannot overshoot** the finish position
- **Pieces can capture** opponent pieces (except on safe spots)

### **3. Capturing Rules**
- **Land on opponent's piece** to capture it
- **Captured piece returns** to home
- **Safe spots protect** pieces from capture
- **Cannot capture** on safe spots (star positions)

### **4. Home Stretch Rules**
- **Enter home stretch** after completing full circuit
- **Exact roll required** to reach finish
- **Cannot overshoot** finish position
- **First to finish all 4 pieces wins**

## 🔄 COMPLETE MOVEMENT SEQUENCE

### **52-Square Clockwise Circuit:**
```
0→1→2→3→4→5→6→7→8⭐→9→10→11→12→13→14→15→16→17→18→19→20→21⭐→22→23→24→25→26→27→28→29→30→31→32→33→34⭐→35→36→37→38→39→40→41→42→43→44→45→46→47⭐→48→49→50→51→0
```

### **Movement Patterns:**
- **RED**: Left → Up → Right → Down → Left → Up → Right
- **BLUE**: Right → Down → Left → Up → Right → Down → Left

## 🎲 DICE ROLLING RULES

### **Dice Values (1-6):**
- **1-5**: Move that many squares
- **6**: Move 6 squares + Extra turn
- **Three 6s in a row**: Forfeit turn

### **Movement Validation:**
- **Must move** if possible
- **Cannot pass** without moving
- **Exact roll** to finish
- **Cannot overshoot** finish

## 🏆 WINNING CONDITIONS

### **To Win:**
1. **Get all 4 pieces** to finish
2. **Exact roll required** to finish
3. **First player** to finish all pieces wins
4. **Game ends** when winner is determined

This professional movement system follows exact Ludo King rules and traditional Ludo gameplay!
