# 01 - React Native Introduction, Architecture & Expo Setup

An introduction to mobile application development with React Native, understanding how React Native works under the hood, comparing native vs. hybrid approaches, and exploring the Expo framework.

---

## 🎨 Visual Notes

![01 Intro Notes](./notes1.svg)

> *Editable Excalidraw source:* [`notes1.excalidraw`](./notes1.excalidraw)

---

## 📱 The Mobile Development Dilemma

When building native mobile applications, developers traditionally have to maintain two completely separate platforms:

| Platform | Programming Language | Modern UI Framework | Native Concepts |
| :--- | :--- | :--- | :--- |
| **Android** | Kotlin / Java | Jetpack Compose | Activities, Fragments, Android Lifecycle |
| **iOS** | Swift / Objective-C | SwiftUI / UIKit | ViewControllers, Storyboards, iOS Lifecycle |

### ❌ The Traditional Native Problem:
- **Two separate codebases**: Any feature or bugfix must be implemented twice.
- **Different tech stacks**: Requires hiring separate Android and iOS engineering teams.
- **Higher cost and maintenance**: Development and maintenance overhead is doubled.

---

## 🚀 What is React Native?

> **React Native** is an open-source framework created by Meta (Facebook) for building cross-platform native mobile applications using React and JavaScript/TypeScript.

### ✅ Why React Native?
- **Single Codebase**: Write once in JavaScript / TypeScript and deploy natively to both Android and iOS.
- **Cost-Effective & Faster Maintenance**: One team maintains a single codebase for multiple platforms.
- **Web-to-Mobile Transition**: Web developers familiar with React can transition to mobile app development with minimal learning curve.
- **Rich Ecosystem**: Leverage the massive npm package ecosystem alongside native device capabilities.

---

## ⚙️ How React Native Works Under the Hood

### 1. Truly Native vs. WebView-based Wrappers (e.g., Cordova / PhoneGap)
* **Cordova / PhoneGap**: Renders your app inside an embedded browser (`WebView`). HTML/CSS components mimic native elements, which often leads to sluggish performance and an un-native feel.
* **React Native**: Does **not** use a WebView. Instead, it renders genuine, platform-native UI widgets directly on each OS.

```
       React Native Component (<Text />)
                     |
       -----------------------------
       |                           |
  Android Native               iOS Native
  <TextView>                  <UITextView>
```

### 2. Core React vs. Renderers
React was designed to separate core logic from rendering:
* **React (Core Library)**: Handles state management, lifecycle, hooks, and virtual DOM diffing.
* **Renderers**:
  * **Web (`react-dom`)**: Renders React elements to browser DOM elements (`<div>`, `<span>`, `<p>`).
  * **Mobile (`react-native`)**: Renders React elements to platform native views (`Android View`, `iOS UIView`).

---

## 🛠️ Expo Framework vs. Bare React Native CLI

| Feature | 📦 Expo Framework (Recommended) | ⚙️ React Native CLI (Bare) |
| :--- | :--- | :--- |
| **Setup & Configuration** | Minimal setup, ready out of the box | Requires installing full Android Studio / Xcode native toolchains |
| **Development Workflow** | **Expo Go** allows instant testing on physical devices | Requires local native builds and emulators / simulators |
| **Routing** | Built-in file-based routing (`expo-router`) | Must configure third-party routing (e.g. React Navigation) manually |
| **APIs & Modules** | Curated, high-quality Expo SDK modules | Requires installing and linking individual community packages |
| **Cloud Builds** | **EAS (Expo Application Services)** can build iOS apps even on Windows | Local builds only (Mac required for iOS builds) |
| **Recommendation** | **Official recommendation** by React Native & Expo teams | Only for advanced legacy code or bespoke C++ native modules |

---

## 📺 Video Reference

This module is part of the **React Native Series in Hindi** by **Manmeet Singh** (`@thatsmanmeet`).

- **YouTube Playlist:** [Watch the Full Course on YouTube](https://www.youtube.com/playlist?list=PLZMDDTxfsYKE)
