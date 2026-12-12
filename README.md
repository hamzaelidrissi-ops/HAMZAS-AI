# Hamza's AI — iPhone-ready starter

A black, white and gold installable web app (PWA) with a chat interface and a server-side OpenAI connection.

## Important
This is a working starter project, not yet a published App Store app. To make the AI replies work, deploy the project to a host that supports Node.js and add an OpenAI API key as a **server environment variable** named `OPENAI_API_KEY`. Never put the key in `public/` or in browser JavaScript.

## Run locally
1. Install Node.js 20 or newer.
2. In this folder run `npm install`.
3. Set `OPENAI_API_KEY` in your terminal environment.
4. Run `npm start`.
5. Open `http://localhost:3000`.

## Deploy
Deploy this folder to a Node.js host (for example, Render or Railway), set the start command to `npm start`, and add `OPENAI_API_KEY` in the host's environment-variable settings. Use HTTPS.

## Add to iPhone Home Screen
1. Open the deployed HTTPS website in Safari.
2. Tap Share.
3. Choose **Add to Home Screen**.
4. Name it **Hamza's AI**, then tap Add.

The app shell can be cached for repeat visits. Sending messages requires an internet connection and a configured server.
