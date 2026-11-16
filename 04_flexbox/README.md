# 04 - Flexbox Layout System in React Native

A complete visual guide to mastering layout design in React Native using **Flexbox**: understanding the **Main Axis vs. Cross Axis**, container alignment properties (`justifyContent`, `alignItems`), the infamous **`stretch` gotcha**, and child space distribution using `flex`.

---

## 🎨 Visual Notes

![04 Flexbox Notes](./notes4.svg)

> *Editable Excalidraw source:* [`notes4.excalidraw`](./notes4.excalidraw)

---

## 🌐 Web CSS Flexbox vs. React Native Flexbox

While React Native's Flexbox engine (**Yoga**) works very similarly to standard web CSS Flexbox, there are crucial differences tailored for mobile devices:

| Feature | 🌐 Web CSS Flexbox | 📱 React Native Flexbox |
| :--- | :--- | :--- |
| **Default `flexDirection`** | `row` (horizontal desktop layouts) | `column` (vertical mobile screens) |
| **Default `alignItems`** | `stretch` | `stretch` |
| **Measurement Units** | `px`, `rem`, `em`, `vh`, `vw`, `%` | Unitless (density-independent pixels / `dp`) or `%` strings |
| **Layout Engine** | Web browser layout engines (Blink, WebKit, Gecko) | **Yoga** (Meta's cross-platform C++ layout engine) |
| **Flex Shorthand** | `flex: 1 1 0%` (shorthand for grow, shrink, basis) | Single number `flex: 1` (primarily acts like `flexGrow`) |

---

## 🧭 The Core Concept: Main Axis vs. Cross Axis

Every Flexbox container is oriented around **two perpendicular axes**. How items behave depends entirely on which direction is currently set as the **Main Axis**:

```
flexDirection: "column" (Default)
---------------------------------
  ⬇️ MAIN AXIS (Vertical)
      └── Controlled by: justifyContent
  ➡️ CROSS AXIS (Horizontal)
      └── Controlled by: alignItems

flexDirection: "row"
---------------------------------
  ➡️ MAIN AXIS (Horizontal)
      └── Controlled by: justifyContent
  ⬇️ CROSS AXIS (Vertical)
      └── Controlled by: alignItems
```

---

## 📦 Container Properties (Parent)

### 1. `flexDirection`
Defines the primary direction in which children are placed:
* `'column'` *(Default)*: Children stack vertically from top to bottom.
* `'row'`: Children arrange horizontally from left to right.
* `'column-reverse'`: Stack vertically from bottom to top.
* `'row-reverse'`: Arrange horizontally from right to left.

---

### 2. `justifyContent` (Main Axis Alignment)
Controls how remaining free space is distributed along the **Main Axis**:

| Property Value | Behavior |
| :--- | :--- |
| `'flex-start'` *(Default)* | Items packed at the beginning of the axis |
| `'center'` | Items centered along the axis |
| `'flex-end'` | Items packed at the end of the axis |
| `'space-between'` | Evenly distributed; first item at start, last item at end |
| `'space-around'` | Evenly distributed with equal space around each item |
| `'space-evenly'` | Space between any two items and the edges is identical |

---

### 3. `alignItems` (Cross Axis Alignment)
Controls how children align along the perpendicular **Cross Axis**:

| Property Value | Behavior |
| :--- | :--- |
| `'stretch'` *(Default)* | Expands children to match the cross-axis dimension of the container |
| `'flex-start'` | Aligns children to the start of the cross axis |
| `'center'` | Centers children along the cross axis |
| `'flex-end'` | Aligns children to the end of the cross axis |
| `'baseline'` | Aligns text children along their common baseline |

---

### ⚠️ The Infamous "Stretch Gotcha"
Beginners often set `alignItems: "stretch"`, but notice **nothing happens**!

> **Why?** A child component will **never stretch** if it has a hardcoded, fixed dimension on the cross-axis!
> * In `flexDirection: "row"` $\rightarrow$ Cross-axis is **height**. Children with fixed `height: 100` **cannot stretch**. Remove `height` to allow stretching!
> * In `flexDirection: "column"` $\rightarrow$ Cross-axis is **width**. Children with fixed `width: 100` **cannot stretch**. Remove `width` to allow stretching!

---

### 4. Spacing: `gap`, `rowGap`, and `columnGap`
Instead of adding individual `marginRight` or `marginBottom` hacks with `:last-child` exceptions, use `gap` directly on the flex container:

```tsx
<View style={{ flexDirection: "row", gap: 12 }}>
  <View style={styles.box} />
  <View style={styles.box} />
</View>
```

---

## ⚖️ Child Item Properties

### 1. Proportional Sizing with `flex`
The `flex` property defines how much of the **available free space** a child should take inside its parent:

* **Equal distribution (`flex: 1, 1, 1`)**:
  All three children share the space equally (each gets 33.3% of available space).
* **Weighted distribution (`flex: 1, 2, 1`)**:
  Total parts = $1 + 2 + 1 = 4$.
  - First box: $1/4$ (25%)
  - Second box: $2/4$ (50%)
  - Third box: $1/4$ (25%)
* **Progressive distribution (`flex: 1, 2, 3`)**:
  Total parts = $1 + 2 + 3 = 6$.
  - First box: $1/6$ (~16.6%)
  - Second box: $2/6$ (~33.3%)
  - Third box: $3/6$ (50%)

#### Mixing Fixed Dimensions with `flex`:
You can give one item a fixed size (e.g. `width: 100`) and give the remaining siblings `flex: 1`. The flex items will dynamically fill whatever screen space remains.

---

### 2. `alignSelf`
Allows an individual child to override its parent's `alignItems` setting:

```tsx
// Parent centers everything horizontally
<View style={{ flex: 1, alignItems: "center" }}>
  <View style={styles.box} />
  {/* This box alone stretches full width */}
  <View style={[styles.box, { alignSelf: "stretch" }]} />
</View>
```

---

## 💡 Code Demonstration (`src/app/index.tsx`)

```tsx
import { StyleSheet, View } from 'react-native'
import React from 'react'

const Index = () => {
  return (
    <View style={styles.container}>
      {/* Box 1: Fixed 100px width */}
      <View style={[styles.box]} />

      {/* Box 2: Takes 1 share of remaining space */}
      <View style={[styles.box, { backgroundColor: "blue", flex: 1 }]} />

      {/* Box 3: Takes 2 shares of remaining space */}
      <View style={[styles.box, { backgroundColor: "orange", flex: 2 }]} />
    </View>
  )
}

export default Index

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    gap: 8,
    flexDirection: "row", // Horizontal main axis
  },
  box: {
    width: 100,
    height: 100,
    backgroundColor: "red",
  },
})
```

---

## 💻 Running This Project

1. **Install dependencies:**
   ```bash
   bun install
   # or: npm install
   ```

2. **Start the Expo server:**
   ```bash
   npx expo start
   ```

3. **Open on your device:**
   * Scan the QR code with **Expo Go** on Android or iOS.
   * Press **`i`** for iOS Simulator.
   * Press **`a`** for Android Emulator.

---

## 📺 Video Reference

* **Video:** Episode 04 - Flexbox Layouts in React Native (Hindi)
* **YouTube Playlist:** [Watch the Full Course on YouTube](https://www.youtube.com/playlist?list=PLZMDDTxfsYKE)
