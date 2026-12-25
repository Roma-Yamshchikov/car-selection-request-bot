# 🚗 Car Selection Request Bot

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![grammY](https://img.shields.io/badge/grammY-229ED9?style=for-the-badge&logo=telegram&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black)
![Status](https://img.shields.io/badge/status-work%20in%20progress-orange?style=for-the-badge)

Telegram bot that collects client requests for used car selection and pre-purchase inspection.

> 🛠 **Work in progress.** This is the first stage of the project. Database storage and an admin panel are coming next.

<p align="center">
  <img src="screenshots/bot-car-logo.webp" alt="Bot welcome screen" width="320">
</p>

## Why

For 3 years I helped people choose and check used cars before buying. Every request started with the same long phone call: budget, preferred brands, how urgent it is. This bot takes over that first step, so the call starts with a ready request.

## Features

### ✅ Done

- Welcome message with service selection buttons
- Step-by-step questionnaire with a progress barм
- Phone sharing via Telegram button with ownership check
- Name and email validation
- Budget selection with inline buttons
- Global error handler

### 🔜 Next

- Save requests to PostgreSQL (Sequelize)
- Notification to the admin about a new request
- Request summary with confirm / edit buttons
- "Car inspection" flow
- Admin panel in React to manage requests

## Tech stack

- Node.js
- TypeScript
- [grammY](https://grammy.dev/) — Telegram Bot framework
- ESLint, Prettier

## Getting started

1. Create a bot with [@BotFather](https://t.me/BotFather) and copy its token.
2. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/Roma-Yamshchikov/car-selection-request-bot.git
   cd car-selection-request-bot
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```
   BOT_TOKEN=your_telegram_bot_token
   ```
4. Run the bot in development mode:
   ```bash
   npm run dev
   ```

## Scripts

| Command         | Description                                        |
| --------------- | -------------------------------------------------- |
| `npm run dev`   | Run the bot with auto-restart on file changes      |
| `npm run build` | Compile TypeScript to `dist`                       |
| `npm start`     | Run the compiled bot                               |
| `npm run lint`  | Format code with Prettier and check it with ESLint |

## Project structure

```
src/
├── index.ts          # bot setup and handlers
├── keyboards.ts      # inline and reply keyboards
├── ui.ts             # message formatting (progress bar)
├── types/            # TypeScript types
└── validators/       # input validation (name, email)
```

## Author

**Roman Yamshchykov** — Full Stack Developer
[LinkedIn](https://www.linkedin.com/in/roman-yamshchykov/)
