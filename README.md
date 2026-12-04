# React Native Shopping List App

A mobile-first shopping list app built with Expo, React Native, TypeScript, Expo Router, and Redux Toolkit. It supports Android, iOS, and web. User and shopping data are stored locally on the device with AsyncStorage.

## Contents

- [Features](#features)
- [Requirements](#requirements)
- [Get started](#get-started)
- [Run the app](#run-the-app)
- [Google sign-in setup](#google-sign-in-setup)
- [Using the app](#using-the-app)
- [Project structure](#project-structure)
- [Data and authentication notes](#data-and-authentication-notes)
- [Development commands](#development-commands)

## Features

- Create and manage multiple named shopping lists.
- Add items with a name, description, and quantity; edit, remove, and mark items as purchased.
- Search across list names, item names, and descriptions.
- Save shopping lists and the current user locally, then restore them on the next launch.
- Register a local profile with a name, surname, email, and password.
- Sign in with Google when OAuth client IDs are configured.
- Edit profile name and surname, view the read-only email, change an available password, and log out.
- Show the user's name and surname in the Home greeting.

## Requirements

- Node.js compatible with the installed Expo SDK.
- npm (the repository includes `package-lock.json`).
- Android Studio/emulator, Xcode/iOS simulator on macOS, or a mobile device for native development. Web can run in a supported browser.

## Get started

1. Clone the repository and enter the project directory.

   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. Install the locked dependencies.

   ```bash
   npm ci
   ```

3. (Optional) Configure Google sign-in by following [Google sign-in setup](#google-sign-in-setup).

4. Start the development server.

   ```bash
   npx expo start
   ```

Use the Expo CLI prompts to open the app in a simulator, on a connected device, or in a browser. For platform-specific runs, use `npm run android`, `npm run ios` (macOS required), or `npm run web`.

## Run the app

| Command            | Purpose                                     |
| ------------------ | ------------------------------------------- |
| `npm start`        | Start the Expo development server.          |
| `npm run android`  | Start Expo and open the Android target.     |
| `npm run ios`      | Start Expo and open the iOS target (macOS). |
| `npm run web`      | Start the web target.                       |
| `npx tsc --noEmit` | Check TypeScript types.                     |
| `npm run lint`     | Run Expo linting.                           |

## Google sign-in setup

Google sign-in is optional. Without OAuth client IDs, local profile registration is still available.

1. Create OAuth client IDs in Google Cloud for the platforms you intend to use.
2. Copy `.env.example` to `.env`.
3. Set the matching values in `.env`:

   ```dotenv
   EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=your-web-client-id.apps.googleusercontent.com
   EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=your-ios-client-id.apps.googleusercontent.com
   EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=your-android-client-id.apps.googleusercontent.com
   ```

4. Restart the Expo development server after changing environment variables.

These client IDs are public identifiers used by the app. Never put a Google client secret in an `EXPO_PUBLIC_` variable. `.env` is excluded from Git; share `.env.example` with the required variable names instead of committing local credentials.

## Using the app

### Create an account

On first launch, the app directs you to Log in. Choose the registration link to create a local account with your name, surname, email, and password. Google sign-in is also available when configured. The app then opens the Home screen.

### Manage lists and items

- Use the **Lists** tab to create, open, and manage named shopping lists.
- Add items to a list with a name, optional description, and quantity. You can also create a list while adding an item.
- Use search to find lists or items by name or description.
- Mark an item as purchased by checking it. Purchased items are visually dimmed and struck through.
- Open an item's menu to edit or remove it. Removal asks for confirmation.
- Removing a list asks for confirmation and removes the list together with all of its items.

### Manage your profile

Open the **Profile** tab to view your name, surname, and email. Expand **Personal details** to edit your name or surname; email is read-only. Expand **Change Password** to update the password for an account that has a locally saved password credential. Use **Log out** to clear the current local session.

## Project structure

```text
.
├── assets/                     # App icons, splash screen, and other image assets
├── scripts/                    # Project maintenance scripts
├── src/
│   ├── app/                    # Expo Router routes and layouts
│   │   ├── (tabs)/             # Home, Lists, and Profile tab routes
│   │   ├── _layout.tsx         # App providers, loading, and route gates
│   │   ├── login.tsx           # Login route
│   │   └── register.tsx        # Registration route
│   ├── components/             # Reusable UI and form components
│   ├── constants/              # Theme and AsyncStorage keys
│   ├── hooks/                  # Typed Redux and theme hooks
│   ├── screens/                # Screen implementations used by routes
│   │   └── auth/               # Login and registration screens
│   ├── services/               # AsyncStorage, authentication, and password helpers
│   ├── store/                  # Redux store, slices, and persistence middleware
│   ├── types/                  # User, list, and item TypeScript types
│   ├── utils/                  # Shared validation helpers
│   └── global.css               # Global web styles
├── tests/                      # Redux slice tests
├── .env.example                # Google OAuth environment variable template
├── app.json                    # Expo app configuration
├── package.json                # Dependencies and npm scripts
└── tsconfig.json               # TypeScript configuration
```

Routes live in `src/app/`; reusable UI and screen implementations live outside the route directory. The main shopping interface is implemented in `src/screens/HomeScreen.tsx` and is reused for the Home and Lists tabs.

## Data and authentication notes

- AsyncStorage is local to the app installation. This project does not currently sync profiles or shopping lists to a server or across devices.
- Local email/password registration stores a random salt and a SHA-256 password hash using Expo Crypto. This is a client-side demo credential store, not production-grade authentication; a production service should verify credentials server-side using a password-specific key derivation function.
- Email/password login currently displays that sign-in is not connected. Google sign-in is the available sign-in flow when configured. Password changes require a saved local password credential, so they are unavailable for Google-only profiles and older profiles created before password hashes were stored.
- Existing shopping items saved under the legacy storage key are migrated to the current user's data on load. Items without a list are grouped by their previous category or placed in a **Groceries** list.
- Logging out removes the saved current-user session. Shopping data is retained locally under that user's ID and can be restored if that same user signs in again through a supported flow.

## Development commands

```bash
npm ci
npx expo start
npx tsc --noEmit
npm run lint
```

## Author

- **Name:** Boipelo Harry Motileng
- **GitHub:** [github.com/boipelo](https://github.com/Boipelo-85)
- **LinkedIn:** [linkedin.com/in/boipelo](https://www.linkedin.com/in/boipelo-motileng)
