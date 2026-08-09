# Software Engineering Practice Questions App

This is a React Native mobile application powered by **Expo** for practicing Software Engineering MCQ questions.

## How to Run the Application

### 1. Prerequisites
Ensure you have **Node.js** (version 18 or 20+ recommended) installed on your system.

### 2. Navigate to the Frontend Directory
Open your terminal and change your working directory to the `frontend` folder:
```bash
cd frontend
```

### 3. Install Dependencies
Install all package dependencies configured for the project:
```bash
npm install
```

### 4. Start the Application
Run one of the following commands depending on where you want to test the app:

* **To run on your Physical Mobile Device (via Expo Go):**
  ```bash
  npm start
  ```
  This starts the Metro bundler and displays a QR code in the terminal. Install the **Expo Go** app on your Android or iOS device, open it, and scan the QR code to load the app.
  
* **To run on a Web Browser:**
  ```bash
  npm run web
  ```
  This builds and opens the project using React Native Web in your default web browser.

* **To run on an Emulator/Simulator:**
  * **Android Emulator:** Make sure you have an Android Virtual Device running, then execute:
    ```bash
    npm run android
    ```
  * **iOS Simulator (macOS only):** Ensure Xcode command line tools and iOS Simulator are installed, then execute:
    ```bash
    npm run ios
    ```

---

## Project Structure & Key Files

* **`frontend/package.json`**: Manages all scripts and package dependencies.
* **`frontend/App.tsx`**: The main entry point wrapper.
* **`frontend/src/navigation/AppNavigator.tsx`**: Manages the screen navigation stack (Splash -> Quiz -> Results).
* **`frontend/src/context/QuizContext.tsx`**: Manages local quiz state (score, current question index).
* **`frontend/src/data/questions.ts`**: Contains the database of Software Engineering questions.
