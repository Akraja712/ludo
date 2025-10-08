# 🎲 Ludo Path - Numbered Positions

## Complete Board with Position Numbers

```
┌─────────────────────────────────────────────────────────────┐
│  RED HOME       │10│11│12│        GREEN HOME                │
│                 ├──┼──┼──┤                                   │
│   🔴 🔴        │ 9│58│13│        🟢 🟢                     │
│                 │  │59│  │                                   │
│   🔴 🔴        │ 8│60│14│        🟢 🟢                     │
│                 │  │61│  │                                   │
│                 │ 7│62│15│                                   │
│                 │  │63│  │                                   │
│                 │ 6│🏁│16│                                   │
├──┬──┬──┬──┬──┬──┼──┼──┼──┼──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┤
│51│ 0│ 1│ 2│ 3│ 4│ 5│52│17│18│19│20│21│22│23│24│25│26│27│28│
├──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┤
│50│49│48│47│46│45│44│🏁│68│67│66│65│64│69│70│71│72│73│74│75│
├──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┤
│  │43│42│41│40│39│38│75│31│32│33│34│35│36│37│70│  │  │  │  │
│                 │74│  │                                   │
│  BLUE HOME      │73│32│       YELLOW HOME                │
│                 │72│  │                                   │
│   🔵 🔵        │71│33│        🟡 🟡                     │
│                 │70│  │                                   │
│   🔵 🔵        │⬆️│34│        🟡 🟡                     │
│                 │  │  │                                   │
│                 │  │35│                                   │
└─────────────────┴──┴──┴──┴────────────────────────────────┘
```

## 🔴 RED Path (Positions 0-57)

**Start**: Roll 6 → Enter at position **0** (left middle, arrow ➡️)

### Main Circuit (0-51):
```
0 → 1 → 2 → 3 → 4 → 5 (moving RIGHT)
↓
6 → 7 → 8 → 9 → 10 (moving UP)
↓
11 → 12 → 13 → 14 → 15 → 16 → 17 (turning right)
↓
18 → 19 → 20 → 21 → 22 → 23 → 24 → 25 → 26 → 27 → 28 (moving RIGHT)
↓
29 → 30 → 31 → 32 → 33 → 34 → 35 → 36 → 37 → 38 (moving DOWN)
↓
39 → 40 → 41 → 42 → 43 → 44 → 45 → 46 → 47 → 48 → 49 → 50 → 51 (moving LEFT)
```

### Home Stretch (52-57):
```
51 → 52 → 53 → 54 → 55 → 56 → 57 🏁 FINISH!
     (turn into red home path, move RIGHT to center)
```

**Total Moves to Win**: 58 squares

---

## 🟢 GREEN Path (Positions 13-63)

**Start**: Roll 6 → Enter at position **13** (top middle, arrow ⬇️)

### Main Circuit:
```
Start at 13 → 14 → 15 → 16 → 17 (moving DOWN)
↓
18 → 19 → 20 → 21 → 22 → 23 → 24 → 25 → 26 → 27 → 28 (moving RIGHT)
↓
29 → 30 → 31 → 32 → 33 → 34 → 35 → 36 → 37 → 38 (moving DOWN)
↓
39 → 40 → 41 → 42 → 43 → 44 → 45 → 46 → 47 → 48 → 49 → 50 → 51 (moving LEFT)
↓
0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10 → 11 (moving UP)
```

### Home Stretch (58-63):
```
11 → 58 → 59 → 60 → 61 → 62 → 63 🏁 FINISH!
     (turn into green home path, move DOWN to center)
```

**Total Moves to Win**: 52 (main path) + 6 (home) = 58 squares

---

## 🟡 YELLOW Path (Positions 36-69)

**Start**: Roll 6 → Enter at position **36** (bottom row, arrow ⬅️)

### Main Circuit:
```
Start at 36 → continues clockwise...
↓
Eventually reaches position 34
```

### Home Stretch (64-69):
```
34 → 64 → 65 → 66 → 67 → 68 → 69 🏁 FINISH!
     (turn into yellow home path, move LEFT to center)
```

**Total Moves to Win**: 52 (main path) + 6 (home) = 58 squares

---

## 🔵 BLUE Path (Positions 39-75)

**Start**: Roll 6 → Enter at position **39** (bottom middle, arrow ⬆️)

### Main Circuit:
```
Start at 39 → continues clockwise...
↓
Eventually reaches position 37
```

### Home Stretch (70-75):
```
37 → 70 → 71 → 72 → 73 → 74 → 75 🏁 FINISH!
     (turn into blue home path, move UP to center)
```

**Total Moves to Win**: 52 (main path) + 6 (home) = 58 squares

---

## 🔄 Simple Movement Flow

```
All Players Move CLOCKWISE:

   ┌─────┐
   │  ⬆️  │
   │     │
➡️ ─┤  🏁  ├─ ⬅️
   │     │
   │  ⬇️  │
   └─────┘
```

### Example Red Player Journey:
1. **At Home**: 4 coins waiting
2. **Roll 6**: Bring coin to position 0
3. **Roll 4**: Move to position 4
4. **Keep moving**: Position 10, 20, 30, 40, 51...
5. **At Position 51**: Next move enters home stretch at position 52
6. **Position 57**: FINISH! 🏆
7. **Repeat** for remaining 3 coins

---

## ⭐ Safe Positions (Cannot be Captured)

- Position **0** - Red start ⭐
- Position **8** - Safe spot
- Position **13** - Green start ⭐
- Position **21** - Safe spot
- Position **36** - Yellow start ⭐
- Position **34** - Safe spot
- Position **39** - Blue start ⭐
- Position **47** - Safe spot

---

## 📱 Quick Tips

1. **All coins follow the SAME numbered path** (0-51)
2. **Each player starts at a different position**:
   - 🔴 Red → 0
   - 🟢 Green → 13
   - 🟡 Yellow → 36
   - 🔵 Blue → 39

3. **After completing 52 squares**, enter your colored home stretch
4. **Move through 6 home squares** to reach the center
5. **First player to get all 4 coins home WINS!** 🏆

---

**The coins always follow the black grid lines on the board!** ✨

