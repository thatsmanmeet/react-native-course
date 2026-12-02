# 06 - Safe Areas in React Native

A practical guide to keeping React Native UI out of device system areas such as the status bar, notches, rounded screen corners, and the iOS home indicator.

---

## 🎨 Visual Notes

![06 Safe Area View Notes](./safeareaview.svg)

> *Editable Excalidraw source:* [`safeareaview.excalidraw`](./safeareaview.excalidraw)

---

## 📱 What Is a Safe Area?

A **safe area** is the region of the screen where app content can be displayed without overlapping hardware or operating-system UI.

Depending on the device, unsafe regions can include:

* The status bar and notification area
* The iPhone notch or Dynamic Island
* Android camera cutouts
* Rounded screen corners
* The iOS home indicator
* Landscape navigation inset areas

React Native apps must use measured **insets** because each phone has different dimensions and hardware cutouts.

---

## 🧭 `SafeAreaView` vs. `useSafeAreaInsets`

| Approach | Description | Best Use |
| :--- | :--- | :--- |
| **`SafeAreaView`** | A wrapper that automatically applies padding around its children | Simple screens that need safe-area padding |
| **`useSafeAreaInsets`** | Returns measured `{ top, bottom, left, right }` values | Fine-grained control over padding or layout calculations |

The `react-native-safe-area-context` package provides both APIs. Expo projects may also include a safe-area provider automatically, but wrapping the app in `SafeAreaProvider` is required in projects that do not already provide one.

### Key inset properties

* **`top`**: Space occupied by the status bar, notch, or Dynamic Island
* **`bottom`**: Space occupied by the iOS home indicator or system navigation area
* **`left`**: Safe horizontal inset for landscape screens
* **`right`**: Safe horizontal inset for landscape screens

---

## 💡 Project Example

This episode displays a full-screen image while keeping content outside device system areas:

```tsx
import { Image, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Index() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
        },
      ]}
    >
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1622023798750-8835db5b45f7",
        }}
        style={{ width: "100%", height: "100%" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
```

The container uses `flex: 1`, while the inset values dynamically add padding for the active device. This keeps the image away from unsafe regions on both iOS and Android.

### Wrapper alternative

For a whole-screen wrapper, `SafeAreaView` can be used instead:

```tsx
import { SafeAreaView } from "react-native-safe-area-context";

export default function Screen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Screen content */}
    </SafeAreaView>
  );
}
```

---

## 🔧 Installation

Install the package when starting from a project that does not already include it:

```bash
npx expo install react-native-safe-area-context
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

* **Video:** Episode 06 - Safe Area View in React Native (Hindi)
* **YouTube Playlist:** [Watch the Full Course on YouTube](https://www.youtube.com/playlist?list=PLZMDDTxfsYKE)
