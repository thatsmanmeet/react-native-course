# 📱 React Native Course (Hindi)

![React Native Course Banner](./assets/series.png)

> A hands-on, project-based YouTube series for mastering modern React Native, Expo, and TypeScript. Each episode breaks down mobile development concepts step-by-step with practical code and visual notes.

[![YouTube Playlist](https://img.shields.io/badge/YouTube-Course%20Playlist-red?style=for-the-badge&logo=youtube)](https://www.youtube.com/playlist?list=PLZMDDTxfsYKE)
[![GitHub Repository](https://img.shields.io/badge/GitHub-thatsmanmeet%2Freact--native--course-blue?style=for-the-badge&logo=github)](https://github.com/thatsmanmeet/react-native-course)
[![Framework](https://img.shields.io/badge/Built%20With-Expo%20%26%20React%20Native-black?style=for-the-badge&logo=expo)](https://expo.dev)

---

## 📺 Course Overview

* **Instructor:** [Manmeet Singh (@thatsmanmeet)](https://github.com/thatsmanmeet)
* **Language:** Hindi
* **YouTube Playlist:** [Watch the Full Course on YouTube](https://www.youtube.com/playlist?list=PLZMDDTxfsYKE)
* **Format:** Concept walkthroughs + visual architecture notes + hands-on code examples for each episode.

In this series, you will learn how to build production-ready, cross-platform Android and iOS mobile applications using React Native, the Expo ecosystem, TypeScript, and modern best practices (including Expo Router, core components, styling, gestures, and performance optimization).

---

## 📚 Curriculum & Episodes

```
react-native-course/
├── 01_intro/               # Introduction, Architecture & Expo Setup
├── 02_basic_components/    # Core Components (View, Text, Image, Inputs, etc.)
├── 03_styling/             # Styling Strategies (Inline Styles vs StyleSheet API)
├── 04_flexbox/             # Flexbox Layouts (Main/Cross Axis, Alignment & Proportions)
├── 05_lists/               # Rendering Lists & Performance (ScrollView + map vs FlatList)
└── 06_safearea/            # Safe Areas (Insets, Notches & System UI)
```

---

### Episode 01: Introduction, Architecture & Expo Setup
📂 **Folder:** [`01_intro/`](./01_intro/README.md)

Understanding cross-platform mobile development, how React Native bridges native views under the hood, and why Expo is the modern framework standard.

* **Key Topics Covered:**
  * **Native vs. Cross-Platform:** Android (Kotlin/Jetpack Compose) vs. iOS (Swift/SwiftUI) tech stacks and the cost of separate codebases.
  * **React Native Solution:** Single JavaScript/TypeScript codebase targeting both platforms natively.
  * **True Native vs. WebViews:** Why React Native out-performs hybrid WebView wrappers (Cordova/PhoneGap) by rendering real native views (`<Text />` &rarr; `<TextView>` / `<UITextView>`).
  * **Core React vs. Renderers:** Separation between React core logic and platform renderers (`react-dom` vs. `react-native`).
  * **Expo Framework vs. Bare CLI:** Why the Expo ecosystem is recommended by the React Native team (Expo Go workflow, file-based routing, and EAS cloud builds).

👉 **[View Full Episode Notes & Visual Diagram](./01_intro/README.md)**

---

### Episode 02: Core Components Deep Dive
📂 **Folder:** [`02_basic_components/`](./02_basic_components/README.md)

Mastering React Native's foundational core components, input handling, and platform-specific behavior.

* **Key Topics Covered:**
  * **Native UI Components vs. Core Components:** Platform SDK widgets vs. unified JavaScript APIs.
  * **`<View>`:** Layout container using Flexbox defaults.
  * **`<Text>`:** Rules for wrapping text and text nesting.
  * **`<Image>`:** Loading network images (`uri` with dimensions), local assets via `require()`, and Base64 images.
  * **`<TextInput>`:** Controlled vs. uncontrolled inputs and `keyboardType` settings.
  * **`<Pressable>`:** Gesture detection, press events, and expanding touch targets using `hitSlop`.
  * **`<ScrollView>`:** Scrollable containers and memory performance warnings for large lists (1000+ items).
  * **`<Button>` & `<Switch>`:** Native button elements and controlled state toggles.

👉 **[View Full Episode Notes & Code Examples](./02_basic_components/README.md)**

---

### Episode 03: Styling: Inline Styles vs. StyleSheet API
📂 **Folder:** [`03_styling/`](./03_styling/README.md)

Structuring and managing styles in React Native, comparing Inline Styles against `StyleSheet.create()`, and composing styles using arrays.

* **Key Topics Covered:**
  * **Inline Styles:** Fast one-off styling and dynamic state values, with trade-offs in JSX clutter.
  * **`StyleSheet.create()`:** Separation of concerns, editor autocomplete, property validation, and performance advantages.
  * **Combining Styles with Arrays:** Applying multiple static and dynamic style objects using array syntax with override precedence.
  * **Component Walkthrough:** Direct comparison between `InlineCard.tsx` and `StyleCard.tsx`.

👉 **[View Full Episode Notes & Code Examples](./03_styling/README.md)**

---

### Episode 04: Flexbox Layout System in React Native
📂 **Folder:** [`04_flexbox/`](./04_flexbox/README.md)

Mastering mobile UI layouts with Flexbox: axes orientation, container alignment rules, the `stretch` gotcha, and proportional child scaling.

* **Key Topics Covered:**
  * **React Native vs. Web Flexbox:** Yoga layout engine, default `flexDirection: 'column'`, and unitless dimensions.
  * **Main Axis vs. Cross Axis:** How the primary axis shifts between `column` and `row`.
  * **`justifyContent`:** Distributing items along the main axis (`flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`).
  * **`alignItems`:** Cross-axis alignment (`flex-start`, `center`, `flex-end`, `stretch`).
  * **The "Stretch Gotcha":** Why children must omit fixed cross-axis dimensions (height in row, width in column) for `stretch` to take effect.
  * **Space Distribution with `flex`:** Dividing available space with ratio shares (`flex: 1, 1, 1`, `1: 2: 1`, `1: 2: 3`) and mixing fixed sizes with flex items.
  * **`alignSelf` & `gap`:** Item-level alignment overrides and container spacing.

👉 **[View Full Episode Notes & Visual Diagram](./04_flexbox/README.md)**

---

### Episode 05: Lists & Performance: ScrollView vs. FlatList
📂 **Folder:** [`05_lists/`](./05_lists/README.md)

Rendering dynamic lists efficiently in React Native by comparing the traditional `ScrollView` + `.map()` approach against React Native's virtualized `FlatList`.

* **Key Topics Covered:**
  * **`ScrollView` + `.map()` (The React Web Way):** Familiar syntax, but renders every item at once and causes high memory usage on large lists.
  * **`FlatList` (The React Native Way):** Purpose-built list component for large datasets.
  * **Virtualization & Memory:** How `FlatList` only mounts visible viewport items plus a small buffer, unmounting off-screen items during scroll.
  * **Core `FlatList` Props:** Configuring `data`, `renderItem`, `keyExtractor`, and `showsVerticalScrollIndicator`.
  * **Practical Menu App:** Rendering a 200-item food menu (`src/data.ts`) with reusable `StyleCard` components.

👉 **[View Full Episode Notes, Visual Diagram & Code Examples](./05_lists/README.md)**

---

### Episode 06: Safe Areas in React Native
📂 **Folder:** [`06_safearea/`](./06_safearea/README.md)

Protecting mobile layouts from device system UI by using safe-area context, insets, and viewport-aware padding.

* **Key Topics Covered:**
  * **Safe Areas:** Understanding status bars, notches, rounded corners, home indicators, and navigation bars.
  * **`useSafeAreaInsets`:** Reading `top`, `bottom`, `left`, and `right` values for fine-grained layout control.
  * **`SafeAreaView`:** Wrapping full screens in a container that automatically respects device boundaries.
  * **Dynamic Insets:** Adapting padding to each phone rather than using fixed screen offsets.
  * **Practical Full-Screen Layout:** Keeping a network image clear of unsafe system regions.

👉 **[View Full Episode Notes, Visual Diagram & Code Examples](./06_safearea/README.md)**

---

## ⚡ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) (v18 or newer)
- [Bun](https://bun.sh) or [npm](https://www.npmjs.com)
- Physical Device with the **Expo Go** app installed ([iOS App Store](https://apps.apple.com/app/expo-go/id982107779) / [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)), or an iOS Simulator / Android Emulator.

### Running Any Episode
Navigate to any episode's directory, install dependencies, and start the development server:

```bash
# Example: Running episode 02
cd 02_basic_components

# Install dependencies
bun install
# or: npm install

# Start the Expo development server
npx expo start
```

Once running:
- Scan the displayed QR code with your mobile camera (iOS) or the **Expo Go** app (Android).
- Press **`i`** to open the iOS Simulator.
- Press **`a`** to open the Android Emulator.
- Press **`w`** to open in a web browser.

---

## 🔗 Useful Links & Resources

* 📺 [YouTube Course Playlist](https://www.youtube.com/playlist?list=PLZMDDTxfsYKE)
* 📖 [React Native Documentation](https://reactnative.dev/docs/getting-started)
* 🚀 [Expo Documentation](https://docs.expo.dev/)
* 🧭 [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
* 📦 [GitHub Repository](https://github.com/thatsmanmeet/react-native-course)
