# Myntra Bharat

A hackathon prototype for Tier 2/3 India shoppers combining a WhatsApp-native fashion discovery flow with a personalized web shelf.

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the environment template:
   ```bash
   copy .env.example .env.local
   ```
3. Fill in the required values in `.env.local`.
4. Run the app:
   ```bash
   npm run dev
   ```

## Demo flow

- Open the landing page to browse products by city.
- Use the search bar with Hinglish/English prompts.
- Send webhook payloads to `/api/whatsapp/webhook` to simulate the WhatsApp flow.
