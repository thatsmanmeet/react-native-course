# 05 - Lists & Performance in React Native: ScrollView vs FlatList

A practical guide to rendering lists efficiently in React Native, comparing the familiar React web approach (**`ScrollView` + `.map()`**) with React Native's virtualized **`FlatList`**, and understanding how virtualization protects app memory and performance on large datasets.

---

## 🎨 Visual Notes

![05 Lists Notes](./notes.svg)

> *Editable Excalidraw source:* [`notes.excalidraw`](./notes.excalidraw)

---

## 🔍 `ScrollView` + `.map()` vs. `FlatList`

| Feature | 🌐 `ScrollView` + `.map()` (React Web Way) | ⚡ `FlatList` (React Native Way) |
| :--- | :--- | :--- |
| **Rendering Strategy** | Renders **all** items in memory at once | **Virtualization**: renders only visible viewport items + a small buffer |
| **Memory Footprint** | High on large lists (keeps off-screen items mounted) | Low (mounts new items on scroll, unmounts old off-screen items) |
| **Scroll Performance** | Can lag or crash with 1000+ heavy items | Smooth scrolling even on large, dynamic datasets |
| **Syntax Familiarity** | Familiar to React web developers | Purpose-built React Native list API (`data`, `renderItem`) |
| **Key Handling** | Manual `key` prop inside `.map()` | `keyExtractor` prop (or `id`/`key` property on items) |
| **Best Use Case** | Small, fixed layouts or a handful of elements | Long, scrollable, or dynamic lists (feeds, menus, catalogs) |

---

## 🌐 The React Web Way: `ScrollView` + `.map()`

In React on the web, rendering a list is usually done by mapping over an array inside a scrollable container. In React Native, that translates to wrapping `.map()` inside a `<ScrollView>`:

```tsx
<ScrollView>
  {menu.map((item) => {
    console.log(`item: ${item.id}`);
    return (
      <StyleCard
        key={item.id}
        imageUrl={item.image}
        title={item.title}
        description={item.description}
        price={item.price}
      />
    );
  })}
</ScrollView>
```

### ⚠️ Why This Fails at Scale
* **All items mount immediately:** On initial render, every single item in the array is created and kept in memory—even items far below the fold.
* **Memory example:** If you have **1,000+ items** and each item consumes around **2 MB** of memory (e.g., cards with high-resolution images), rendering them all at once would consume roughly **2 GB** of memory—far too heavy for mobile devices and likely to cause severe lag or OS termination.

---

## ⚡ The React Native Way: `FlatList` & Virtualization

`<FlatList>` is React Native's core component built specifically for rendering large lists efficiently.

### 🧠 How Virtualization Works
Instead of mounting the entire dataset upfront:
1. `FlatList` renders only the items currently visible inside the **viewport**, plus a small **buffer** of items just above and below.
2. As the user scrolls down, upcoming items are rendered on demand while scrolled-past items are **unmounted** from memory.
3. Even with **1,000+ items**, memory usage stays nearly constant and proportional to what fits on screen.

### 🔑 Essential `FlatList` Props
* **`data`**: The array of items to render (e.g., `menu`).
* **`renderItem`**: Function receiving `{ item }` (and `index`) that returns the JSX component for a single row.
* **`keyExtractor`**: Function returning a unique string key for each item (e.g., `(item) => item.id`).
* **`showsVerticalScrollIndicator`**: Boolean to toggle the vertical scrollbar visibility (`false` hides it).

---

## 💡 Code Walkthrough

This episode renders a **200-item food menu** (`src/data.ts`) using a reusable card component (`src/components/StyleCard.tsx`):

### 1. Reusable Card (`src/components/StyleCard.tsx`)
```tsx
import { View, Text, Image, Pressable, StyleSheet } from 'react-native'

const StyleCard = ({
  imageUrl,
  title,
  description,
  price,
}: {
  imageUrl: string
  title: string
  description: string
  price: number
}) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      <Pressable>
        <View style={styles.orderBtn}>
          <Text style={styles.orderText}>Order Now ${price}</Text>
        </View>
      </Pressable>
    </View>
  )
}
```

### 2. List Screen (`src/app/index.tsx`)
```tsx
import StyleCard from "@/components/StyleCard";
import { menu } from "@/data";
import { Text, View, StyleSheet, FlatList } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Menu</Text>
      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          console.log(`item: ${item.id}`);
          return (
            <StyleCard
              imageUrl={item.image}
              title={item.title}
              description={item.description}
              price={item.price}
            />
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
});
```

> **Tip:** Watch your terminal logs while running the app! With `ScrollView`, all 200 `item: <id>` logs print immediately on load. With `FlatList`, only the initial viewport + buffer items log on load, and additional items log lazily as you scroll.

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

* **Video:** Episode 05 - Lists & Performance in React Native: ScrollView vs FlatList (Hindi)
* **YouTube Playlist:** [Watch the Full Course on YouTube](https://www.youtube.com/playlist?list=PLZMDDTxfsYKE)
