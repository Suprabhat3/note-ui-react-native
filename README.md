# Notes App UI

## Overview
This project is a React Native Notes App User Interface built with Expo. It provides a clean, responsive, and visually distinct interface featuring a custom neon aesthetic that adapts to both light and dark environments. 

## Screenshots

| Dark Theme Landing Page | Light Theme Landing Page | Add Note Editor | Note UI Details |
| :---: | :---: | :---: | :---: |
| ![Dark Theme Landing Page](./assets/images/dark-landing-page.jpeg) | ![Light Theme Landing Page](./assets/images/light-landing-page.jpeg) | ![Add Note Editor](./assets/images/add-note.jpeg) | ![Note UI Details](./assets/images/note-ui.jpeg) |

## Features
- **Notes Listing Screen:** Displays a scrollable grid or list of notes using `FlatList`. Includes a functional search input to filter notes and a custom theme toggle switch.
- **Note Editor Screen:** A detailed view for creating or editing notes. It features a large title input, a multiline content area, and a custom header featuring an image background.
- **Responsive Layout:** The application automatically adapts its layout based on screen size, switching between a single-column and multi-column grid on larger devices (such as tablets).
- **Dynamic Theming:** Supports both system-level and manual theme switching between Light and Dark modes. The design utilizes a striking neon accent scheme with a stark white background in light mode and a deep dark background in dark mode.

## Implementation Details

### Core Components
The UI is constructed from React Native core components to ensure optimal performance and a native feel:
- `View` and `Text` for fundamental structure and typography.
- `FlatList` for efficient rendering of the note items.
- `TextInput` for the search filter and note editor fields.
- `Pressable` for interactive elements such as cards, custom navigation buttons, and the Floating Action Button.
- `Switch` for the custom theme toggle.
- `KeyboardAvoidingView` to ensure input fields remain visible and accessible when the on-screen keyboard is active.
- `ImageBackground` to construct the visually engaging header in the editor screen.

### React Hooks
- `useColorScheme`: Utilized to initialize the application theme based on the user's system preferences.
- `useWindowDimensions`: Employed to dynamically adjust layout properties, such as the number of columns in the `FlatList` and the editor container width, ensuring a responsive experience across phones and tablets.
- `useState`: Used for local state management, including search queries, editor input, and manual theme overrides.

### Styling Practices
Styles are strictly managed using standard styling best practices:
- `StyleSheet.create()` is used to define all static styles, keeping the code clean, readable, and performant.
- `StyleSheet.compose()` and `StyleSheet.flatten()` are utilized extensively within `Pressable` components to efficiently merge static styles with dynamic, state-driven styles (such as active press states and neon shadow effects).

## Getting Started

### Prerequisites
- Node.js installed on your system.
- Expo CLI and the Expo Go application installed on your mobile device for physical testing.

### Installation
Install dependencies via npm:

```bash
npm install
```

### Running the Project
Start the Expo development server:

```bash
npx expo start
```

If you are developing on a different network than your mobile device, you can use the tunnel option:

```bash
npx expo start --tunnel
```

Scan the provided QR code with the Expo Go app on your physical device, or press `a` to open on an Android emulator or `i` for an iOS simulator.
