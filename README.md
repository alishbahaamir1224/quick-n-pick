# Quick Bite - Mobile App (React Native + Expo + Firebase Firestore)

## 1. Firebase setup
1. Open `src/firebaseConfig.js` and paste `apiKey`, `messagingSenderId`, `appId`
   (Firebase Console > Project settings > Your apps > Web app).
2. Console > Build > Authentication > Get started > enable **Email/Password**.
3. Console > Build > Firestore Database > Create database.
4. Firestore > Rules: paste `firestore.rules` and Publish.

`src/firebaseConfig.js` contains the Firebase Web SDK config, Firestore, Auth,
and web-only Analytics setup. Do not paste JavaScript config into
`firestore.rules`; that file accepts security rules only.

## 2. Run
```
npm install
npx expo install --fix
npx expo start
```
Scan the QR code with the Expo Go app (phone and laptop on the same Wi-Fi).
`npx expo install --fix` makes all package versions match your Expo version.

## Screens
Home, Products -> Item Details, Cart, Login / Sign Up, Contact (bottom tabs + stack navigation).

## Firestore data
- `contactMessages`: name, email, message, createdAt (Contact screen)
- `users/{uid}`: name, email, createdAt (Login / Sign Up screen)
Passwords are handled by Firebase Authentication, not stored in Firestore.

## Contact form code
- Form screen: `src/screens/ContactScreen.jsx`
- Firebase write function: `src/services/contactService.js`
- Firebase config: `src/firebaseConfig.js`
- Security rules: `firestore.rules`

After publishing `firestore.rules`, open the app's Contact tab, submit the form,
then check Firebase Console > Firestore Database > Data > `contactMessages`.
# quick-n-pick
