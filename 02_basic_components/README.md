# 02 - React Native Core Components

A hands-on exploration of React Native's essential core components: `<View>`, `<Text>`, `<Image>`, `<TextInput>`, `<Pressable>`, `<ScrollView>`, `<Button>`, and `<Switch>`.

---

## 🎨 Visual Notes

![02 Basic Components Notes](./notes2.svg)

> *Editable Excalidraw source:* [`notes2.excalidraw`](./notes2.excalidraw)

---

## 🧱 Native Components vs. Core Components

| Category | Native UI Components | React Native Core Components |
| :--- | :--- | :--- |
| **Origin** | Implemented using native platform SDKs | Provided out-of-the-box by React Native |
| **Languages** | Kotlin / Java (Android), Swift / Objective-C (iOS) | JavaScript / TypeScript |
| **Direct Access** | Not directly accessible from JS | Accessible directly via unified JS API |
| **Rendering** | Platform-specific widgets | Bridges to respective native widgets per OS |
| **Examples** | Android: `TextView`, `View`, `Button`<br>iOS: `UITextView`, `UIView`, `UIButton` | `Text`, `View`, `Image`, `TextInput`, `Pressable`, `ScrollView`, `Button`, `Switch` |

---

## 📦 Core Components Overview & Usage

### 1. 🌁 `<View>`
* **Role**: The foundational layout container for grouping and organizing child components.
* **Web Equivalent**: Similar to a `<div>`.
* **Layout Model**: Flexbox by default with `flexDirection: 'column'`.

```tsx
<View style={{ padding: 10 }}>
  <Text>Content inside a View</Text>
</View>
```

---

### 2. 📄 `<Text>`
* **Role**: Displays text content on the screen.
* **Important Rule**: Unlike the web where strings can sit directly inside `<div>`, in React Native **all text must be wrapped in a `<Text>` component**.
* Supports nesting for inline styling inheritance.

```tsx
<Text>Hello World</Text>
<Text>This is dynamic: {fullName}</Text>
```

---

### 3. 🌄 `<Image>`
* **Role**: Renders bitmap images or vector graphics.
* **Self-closing component**: `<Image source={...} style={...} />`.
* **Three ways to load images**:

```tsx
// 1. Network Image (Must explicitly provide width & height in style)
<Image 
  source={{ uri: "https://images.unsplash.com/photo-..." }} 
  style={{ width: "100%", height: 200 }} 
/>

// 2. Local Asset (Dimensions are automatically inferred)
<Image 
  source={require("@/assets/images/coffee.jpg")} 
  style={{ width: "100%", height: 200 }} 
/>

// 3. Base64 Encoded Image (Requires width & height)
<Image 
  source={{ uri: "data:image/png;base64,iVBORw0KGgoAAAANS..." }} 
  style={{ width: 100, height: 100 }} 
/>
```

---

### 4. 📝 `<TextInput>`
* **Role**: Allows the user to enter text.
* **Controlled vs. Uncontrolled**:
  * *Uncontrolled*: No state attached.
  * *Controlled*: State attached with `value` and `onChangeText`.
* **Input Types**: Configured with `keyboardType` (e.g., `'default'`, `'numeric'`, `'email-address'`, `'phone-pad'`).

```tsx
// Controlled TextInput with numeric keyboard
<TextInput 
  placeholder="Enter your phone number" 
  keyboardType="numeric" 
  value={phoneNumber} 
  onChangeText={setPhoneNumber} 
  style={{ borderColor: "red", borderWidth: 2, padding: 8 }} 
/>
```

---

### 5. ⬇️ `<Pressable>`
* **Role**: A core touch-handling wrapper that detects clicks and gestures on child components.
* **Features**:
  * Event callbacks: `onPress`, `onLongPress`, `onPressIn`, `onPressOut`.
  * `hitSlop`: Expands the touchable area outside the visual boundary to make tapping easier without disrupting layout.

```tsx
<Pressable 
  onPress={() => alert("Image clicked!")} 
  hitSlop={20}
>
  <Image source={{ uri: "..." }} style={{ width: "100%", height: 300 }} />
</Pressable>
```

---

### 6. 📋 `<ScrollView>` & Performance Considerations
* **Role**: A scrollable container for vertical or horizontal content.
* **Performance Alert**:
  > ⚠️ `<ScrollView>` renders **all** child components in memory at once, even those far off-screen.
  > If rendering lists with hundreds or thousands of items (1000+), `<ScrollView>` causes high memory consumption and lag. For large or dynamic datasets, use **`<FlatList>`** or **`<SectionList>`** which virtualize views.

```tsx
<ScrollView style={{ padding: 10 }}>
  {/* Children to scroll through */}
</ScrollView>
```

---

### 7. ⬇️ `<Button>` & 🎛️ `<Switch>`
* **`<Button>`**: Renders a simple, platform-native button with native styling (`title`, `onPress`, `color`). It is less customizable than building a button using `<Pressable>` + `<View>`.
* **`<Switch>`**: Renders a boolean toggle switch controlled by state (`value` and `onValueChange`).

```tsx
<Button 
  title="Click Me" 
  onPress={() => alert("Button pressed")} 
  color="red" 
/>

<Switch 
  value={enabled} 
  onValueChange={setEnabled} 
/>
```

---

## 💻 Running This Project

1. **Install dependencies:**
   ```bash
   bun install
   # or npm install
   ```

2. **Start the Expo development server:**
   ```bash
   npx expo start
   ```

3. **Open the app:**
   - Press **`s`** to switch to Expo Go if needed.
   - Scan the QR code using the **Expo Go** app on iOS or Android.
   - Press **`a`** for Android emulator or **`i`** for iOS simulator.

---

## 📺 Video Reference

- **Video:** React Native Core Components: View, Text, Image & More (Hindi)
- **YouTube Playlist:** [Watch the Full Course on YouTube](https://www.youtube.com/playlist?list=PLZMDDTxfsYKE)
