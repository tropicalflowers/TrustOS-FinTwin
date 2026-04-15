# Firebase Authentication Setup

This guide will help you set up Firebase Authentication for the TrustOS FinTwin project.

## Prerequisites

1. A Google account
2. Node.js installed
3. A Firebase project

## Step 1: Create a Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter your project name (e.g., "trustos-fintwin")
4. Choose whether to enable Google Analytics (optional)
5. Click "Create project"

## Step 2: Enable Authentication

1. In your Firebase project console, go to "Authentication" in the left sidebar
2. Click on the "Get started" button
3. Go to the "Sign-in method" tab
4. Enable the sign-in providers you want (Email/Password is enabled by default)
5. Configure any additional settings as needed

## Step 3: Get Firebase Configuration

1. In your Firebase project console, click on the gear icon (Settings) → "Project settings"
2. Scroll down to "Your apps" section
3. Click on the web icon (`</>`) to add a web app
4. Enter an app nickname (e.g., "TrustOS FinTwin Web")
5. Check "Also set up Firebase Hosting" if you plan to use it
6. Click "Register app"
7. Copy the Firebase configuration object

## Step 4: Configure Environment Variables

1. Open the `.env.local` file in your project root
2. Replace the placeholder values with your actual Firebase config:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_actual_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_actual_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_actual_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_actual_app_id
```

## Step 5: Test the Setup

1. Start your development server: `npm run dev`
2. Try signing up for a new account at `/auth/signup`
3. Try signing in at `/auth/login`
4. Verify that authenticated users are redirected to `/dashboard`

## Firebase Security Rules

If you're using Firestore or other Firebase services, make sure to set up appropriate security rules. For authentication-only setup, no additional rules are needed.

## Troubleshooting

- **Build errors**: Make sure all environment variables are set correctly
- **Authentication not working**: Check that your Firebase project has Authentication enabled
- **CORS errors**: Ensure your domain is added to authorized domains in Firebase Console

## Next Steps

- Consider adding additional authentication providers (Google, GitHub, etc.)
- Set up Firebase Security Rules for database access
- Implement password reset functionality
- Add user profile management
