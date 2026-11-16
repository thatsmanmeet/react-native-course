# 03 - React Native Styling: Inline Styles vs StyleSheet

An in-depth guide to styling React Native applications, comparing **Inline Styles** with the **`StyleSheet` API**, understanding best practices, and learning how to combine styles using arrays.

---

## 🎨 Visual Notes

![03 Styling Notes](./notes3.svg)

> *Editable Excalidraw source:* [`notes3.excalidraw`](./notes3.excalidraw)

---

## 🔍 Inline Styles vs. StyleSheet API

| Feature | 🎨 Inline Styles | 📜 StyleSheet API (`StyleSheet.create`) |
| :--- | :--- | :--- |
| **Definition** | Directly inside JSX `style={{ ... }}` | Defined outside JSX in a separate style object |
| **Readability** | Clutters JSX as styles grow | Clean, declarative JSX separation |
| **Reusability** | Hard to reuse across multiple elements | Highly reusable named style objects |
| **Validation** | Limited editor property validation | Strict type checking and flags invalid properties |
| **Dynamic Values** | Great for state-dependent or computed styles | Best suited for static, reusable styles |
| **Performance** | New object allocated on every re-render | Sent through native bridge efficiently |

---

## 💡 Code Comparison: InlineCard vs. StyleCard

This chapter contains two component implementations of the same UI card to demonstrate the contrast:

### 1. `InlineCard.tsx` (Using Inline Styles)
Styles are declared directly on elements via the `style` prop:

```tsx
// src/components/InlineCard.tsx
import { View, Text, Image, Pressable } from 'react-native'
import React from 'react'

const InlineCard = () => {
  return (
    <View style={{ padding: 10, gap: 10, elevation: 4, backgroundColor: "white" }}>
      <Image 
        source={{ uri: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd..." }} 
        style={{ width: "100%", height: 200 }} 
      />
      <Text style={{ fontSize: 22, fontWeight: "900" }}>Burger</Text>
      <Text style={{ fontSize: 12, color: "#555" }}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit...
      </Text>
      <Pressable>
        <View style={{ padding: 10, justifyContent: "center", alignItems: "center", backgroundColor: "orange", borderRadius: 12 }}>
          <Text style={{ color: "white", fontWeight: "900" }}>Order Now $5.99</Text>
        </View>
      </Pressable>
    </View>
  )
}

export default InlineCard
```

### 2. `StyleCard.tsx` (Using `StyleSheet.create`)
Clean separation between markup structure and styling rules:

```tsx
// src/components/StyleCard.tsx
import { View, Text, Image, Pressable, StyleSheet } from 'react-native'

const StyleCard = () => {
  return (
    <View style={styles.container}>
      <Image 
        source={{ uri: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd..." }} 
        style={styles.image} 
      />
      <Text style={styles.title}>Burger</Text>
      <Text style={styles.description}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit...
      </Text>
      <Pressable>
        <View style={styles.orderBtn}>
          <Text style={styles.orderText}>Order Now $5.99</Text>
        </View>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { padding: 10, gap: 10, elevation: 4, backgroundColor: "white" },
  image: { width: "100%", height: 200 },
  title: { fontSize: 22, fontWeight: "900" },
  description: { fontSize: 12, color: "#555" },
  orderBtn: { padding: 10, justifyContent: "center", alignItems: "center", backgroundColor: "orange", borderRadius: 12 },
  orderText: { color: "white", fontWeight: "900" }
})

export default StyleCard
```

---

## ⚡ Combining Styles Using Arrays

You do not have to choose strictly between one or the other. React Native allows passing an **Array of style objects** to the `style` prop:

```tsx
<View style={[
  styles.baseCard, 
  isActive && styles.activeCard, 
  { backgroundColor: dynamicUserColor }
]}>
  <Text style={[styles.text, { fontSize: customSize }]}>Dynamic Text</Text>
</View>
```

> **Precedence Rule:** Styles defined later in the array override earlier styles. This is ideal for combining static styles from `StyleSheet` with dynamic or conditional properties.

---

## 🏆 Recommendation: Which is Better?

* **Use `StyleSheet.create()`** by default for all static layout, spacing, typography, and theme styling. It ensures code readability, reusability, and validation.
* **Use Inline Styles** sparingly for dynamic styles that depend on runtime variables (e.g., dynamic width calculation, user theme color selection).
* **Use Style Arrays** to merge the two seamlessly.

---

## 💻 Running This Project

1. **Install dependencies:**
   ```bash
   bun install
   # or npm install
   ```

2. **Start Expo server:**
   ```bash
   npx expo start
   ```

3. **Open on your device:**
   - Scan the QR code with **Expo Go** on Android or iOS.
   - Or press **`i`** for iOS Simulator / **`a`** for Android Emulator.

---

## 📺 Video Reference

- **Video:** React Native Styling: Inline Styles vs StyleSheet (Hindi)
- **YouTube Playlist:** [Watch the Full Course on YouTube](https://www.youtube.com/playlist?list=PLZMDDTxfsYKE)
