# /home/sinu19/Downloads/RinaTelegramBot/RinaTelegramBot/.envRina19 – AI-Powered GBV Awareness Telegram Bot

Rina19 is an AI-powered Telegram chatbot designed to raise awareness about Gender-Based Violence (GBV). It provides accessible educational information, general safety guidance, and AI-powered answers to users' questions.

Powered by Google's Gemini AI, Rina19 offers a conversational experience where users can explore GBV-related topics and ask follow-up questions naturally.

## Features

- **What is GBV?** – Learn about Gender-Based Violence and its different forms.
- **How to Find Help** – Get general guidance about finding support.
- **Personal Safety** – Learn about personal and digital safety.
- **Get Advice** – Ask questions and receive AI-generated guidance.
- **Read Other People's Stories** – Explore educational stories for awareness.
- **AI-Powered Conversations** – Ask follow-up questions naturally.

## Technologies Used

- Node.js
- TypeScript
- grammY – Telegram Bot Framework
- Google Gemini API
- dotenv – Environment variable management

## Getting Started

### Prerequisites

Before running the project, make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sinaf1997/rina19.tg-bot.git
```

### 2. Navigate to the Project

```bash
cd rina19.tg-bot
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

The project includes a `.env.example` file containing the required environment variable names.

Create your local `.env` file:

```bash
cp .env.example .env
```

Open `.env` and add your own API credentials:

```env
BOT_TOKEN=your_telegram_bot_token
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder values with your actual credentials.

**Important:**

- Never upload your `.env` file to GitHub.
- Keep your Telegram bot token and Gemini API key private.
- Use `.env.example` as a template when setting up the project.

## Running the Project

### Development Mode

To run the bot during development:

```bash
npm install
npm run dev
```

### Production Mode

Build the project:

```bash
npm run build
```

Start the production application:

```bash
npm start
```

## Project Structure

```text
rina19.tg-bot/
├── src/
│   └── bot.ts
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Project Status

Rina19 is currently under development. The Telegram bot is an initial component of a larger GBV awareness and support platform. Website integration and additional features are planned for future development.

## Safety Notice

Rina19 provides AI-generated educational information and general guidance. Its responses may not always be accurate and should not replace professional advice or qualified support services. It is not an emergency response service.

## Author

Developed by Sinaf Mekonnen.

---

**Rina19 – Raising Awareness, Sharing Knowledge, and Encouraging Safer Communities.**
