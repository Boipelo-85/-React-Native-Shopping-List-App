# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

## Shopping list

New users start at registration. A registered profile, named lists, and shopping items are saved locally and restored when the app opens. Redux keeps lists and items in records keyed by ID. Older saved items are migrated into a Groceries list or grouped by their former category.

- Create named lists from the Lists tab. Lists such as Groceries act as the item groups.
- Add items to a selected list, or create a new list while adding an item. Each item has a name, description, and quantity.
- Search matches list names, item names, and descriptions.
- Check an item to mark it purchased. Purchased items are dimmed and struck through, and their three-dot menu offers Edit and Remove.
- Edit opens a prefilled form. Remove asks for confirmation. Successful changes show a toast.
- A new account sees an empty state until the first list is added.

Manual check: add a named item and confirm the form clears; try adding an empty name; check an item and confirm the ellipsis appears; uncheck it and confirm the ellipsis disappears; edit its name/quantity; remove it and cancel once, then confirm removal; restart the app and confirm remaining items are restored.

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
