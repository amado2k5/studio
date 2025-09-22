# BoozBaalChat

This is an instant, shareable chat room application built with Next.js and Firebase.

## Getting Started

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Set up your Firebase project:
    - Create a new project in the [Firebase Console](https://console.firebase.google.com/).
    - In your project, create a new Web App.
    - Copy the `firebaseConfig` object values.
    - Create a new file named `.env.local` in the root of this project by copying `.env.local.example`.
    - Paste your Firebase config values into `.env.local`.
    - Go to the "Firestore Database" section in the Firebase console, create a database, and start in "test mode" for initial development (this allows open read/write access). For production, you must configure security rules.

3.  Run the development server:
    ```bash
    npm run dev
    ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result. You will be redirected to a unique chat room.
