# Smart City Dashboard

Welcome to the **Smart City Dashboard**! This is a modern, real-time web application built with React and Vite. It provides an interactive interface for citizens to view live city information and get answers from an AI chatbot.

## 🌟 Features

- **Live Data Updates**: Fetches live data including Weather, Currency Exchange Rates, Random Citizen Profiles, and City Facts using public APIs.
- **Glassmorphism UI**: A beautiful, modern interface with vibrant colors and smooth animations.
- **Smart AI Chatbot**: An integrated floating chatbot powered by Hugging Face AI. It understands the context of the dashboard and can answer your questions directly!
- **Auto-Refresh**: Cards can maintain synchronized live data giving you the freshest information available.
- **Responsive Design**: Looks great on both desktop and mobile devices.

## 🚀 Getting Started

If you want to run this project on your local computer, follow these simple steps:

### 1. Prerequisites
Make sure you have Node.js installed on your computer.

### 2. Install dependencies
Open your terminal inside the project folder and run:
```bash
npm install
```

### 3. Add Environment Variables
Create a file named `.env` in the root of your project directory and add your API keys. (If you're testing the chatbot, you'll need a Hugging Face API key).
```
VITE_HUGGINGFACE_API_KEY=your_api_key_here
```

### 4. Run the app
Start the development server with:
```bash
npm run dev
```

Your app will start in your default web browser, usually at `http://localhost:5173/`.

### 5. Build for Production
To build a production-ready version of the dashboard you can run:
```bash
npm run build
```
The output will be found in the `dist` folder.

## 🛠 Built With

- **React** (UI Framework)
- **Vite** (Build Tool)
- **Lucide Icons** (Icons)
- **Hugging Face Inference API** (AI component)
- **Vanilla CSS** (Styling)

---
*Created by jaiminbhatt-7*
