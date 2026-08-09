# Todo List: Expo Mobile App (React Native)

This is a comprehensive task list for building the frontend of the Software Engineering MCQ application using Expo.

---

## Milestone 1: Project Setup & Core Configuration
- [ ] **Initialize Expo Application**
  - Run `npx create-expo-app@latest frontend --template blank-typescript`
- [ ] **Install Navigation Libraries**
  - Install React Navigation: `@react-navigation/native` & `@react-navigation/native-stack`
  - Install dependencies: `react-native-screens`, `react-native-safe-area-context`
- [ ] **Install Utility Libraries**
  - Install state management/data fetching: `@tanstack/react-query` (or Axios)
  - Install storage: `expo-secure-store` for holding JWT auth tokens
- [ ] **Configure CSS / Tailwind (Optional but Recommended)**
  - Setup styling (e.g., NativeWind/TailwindCSS for rapid UI layout)
- [ ] **Create Folder Structure**
  - `/src/components` (Reusable UI components like buttons, cards, skeletons)
  - `/src/screens` (Auth, Dashboard, Quiz, Profile, Results)
  - `/src/navigation` (Auth and Main app routers)
  - `/src/services` (API communication methods)
  - `/src/context` (Auth Context for global state)
  - `/src/hooks` (Custom state hooks)

---

## Milestone 2: Navigation & Authentication
- [ ] **Setup Context Provider**
  - Create `AuthContext.tsx` to manage login status, store/retrieve JWT using `expo-secure-store`, and expose a `logout` function.
- [ ] **Configure Navigation Routes**
  - Build `AuthNavigator.tsx` for unauthorized users (Login, Register).
  - Build `AppNavigator.tsx` for logged-in users (Tab navigation with Dashboard, History, Profile).
  - Create the root container `App.tsx` that switches nav stack based on auth state.
- [ ] **Design Auth UI Screens**
  - [ ] **Login Screen:** Email/Password inputs, Form validation, link to Registration.
  - [ ] **Register Screen:** Username, Email, Password, Password confirmation, Form validation.

---

## Milestone 3: Dashboard & Category Browsing
- [ ] **Design Dashboard Screen**
  - Displays a header card with user stats (e.g., "Quizzes taken: 5 | Avg Score: 85%").
  - Fetch and display the list of software engineering categories (e.g., Java Core, Spring Boot, Databases, Design Patterns) in a grid or scroll list.
- [ ] **Create Category Card Component**
  - Custom card showing the category title, descriptions, difficulty indicator, and a "Start Quiz" button.

---

## Milestone 4: Quiz Session Interface
- [ ] **Design Quiz Screen Container**
  - Question header showing progress (e.g., "Question 4 of 10") and a simple count-down timer.
- [ ] **Create Code Snippet Component**
  - A formatted component to display code blocks within question texts (using a fixed-width font like Courier, or a package like `react-native-syntax-highlighter`).
- [ ] **Design Question and Choice Cards**
  - Choice selector buttons with visual active states (e.g., highlights selected option in blue).
- [ ] **Implement Quiz Logic**
  - Store user's selected responses in state.
  - Handle "Next Question" transitions.
  - Handle "Submit Quiz" action that sends responses to backend API.

---

## Milestone 5: Summary & Results
- [ ] **Design Quiz Results Screen**
  - Display user's final score (e.g., "You scored 8/10!").
  - Show visual stats (e.g., circular percentage chart or colored progress bar).
  - Review section: List of quiz questions showing the correct answer vs the user's selected choice.
  - Action buttons: "Try Again", "Back to Dashboard".

---

## Milestone 6: API Client & Backend Connection
- [ ] **Setup Axios / Fetch client**
  - Create `apiClient.ts` with a base URL matching your local Spring Boot IP address.
  - Add an interceptor to automatically add the JWT token to requests headers if it exists in secure storage.
- [ ] **Implement API Services**
  - `authService.ts`: `login()`, `register()`, `getProfile()`.
  - `quizService.ts`: `getCategories()`, `getQuizQuestions()`, `submitQuiz()`.
- [ ] **Handle API States**
  - Add loading skeletons, error toasts, and disconnected screen handling.
