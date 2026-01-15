# 📝 AI-Powered Article Summarizer

A full-stack MERN application that allows users to create, manage, and share articles. Features include **interactive AI summary generation** using Google Gemini, **PDF download** capability, and a fully responsive **light/dark themed** UI.

![Project Preview](https://via.placeholder.com/800x400?text=Article+Summarizer+Preview)

---

## ✨ Features

-   **🔐 Authentication**: Secure User Registration & Login (JWT-based).
-   **🤖 AI Integration**: Generate concise article summaries instantly using Google Gemini AI.
-   **📥 PDF Download**: Download articles as formatted PDF files with one click.
-   **🌗 Dark/Light Mode**: User-friendly theme toggle for comfortable reading.
-   **🔎 Search**: Real-time filtering of articles by title, content, or tags.
-   **📱 Responsive**: Optimized for Desktop, Tablet, and Mobile devices.
-   **✏️ Article Management**: Create, Read, Update, and Delete (CRUD) articles.

---

## 🛠️ Tech Stack

-   **Frontend**: React (Vite), React Router, Axios, CSS Variables (Theming), jsPDF.
-   **Backend**: Node.js, Express.js, Mongoose (MongoDB), Google Generative AI SDK, JSON Web Tokens (JWT).
-   **Database**: MongoDB (Atlas or Local).

---

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

-   **Node.js** (v14+ recommended)
-   **MongoDB** (running locally or a cloud connection string)
-   **Google Gemini API Key** (Get one here: [Google AI Studio](https://aistudio.google.com/))

### 1️⃣ Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Configure Environment Variables:
    Create a `.env` file in the `backend` directory and add the following:
    ```env
    PORT=5000
    MONGODB_URI=mongodb://127.0.0.1:27017/article-summary-app
    JWT_SECRET=your_super_secret_jwt_key
    CORS_ORIGIN=http://localhost:5173
    GEMINI_API_KEY=your_google_gemini_api_key
    ```
    > **Note**: Replace `your_google_gemini_api_key` with your actual key.

4.  Start the Server:
    ```bash
    npm start
    ```
    The server will run on `http://localhost:5000`.

### 2️⃣ Frontend Setup

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Configure Environment Variables:
    Create a `.env` file in the `frontend` directory (optional, defaults are set):
    ```env
    VITE_API_URL=http://localhost:5000/api
    ```

4.  Start the Development Server:
    ```bash
    npm run dev
    ```
    The app will run on `http://localhost:5173`.

---

## 📖 Usage Guide

1.  **Register/Login**: Create an account to start posting.
2.  **Create Article**:
    -   Click the floating "+" button.
    -   Enter Title and Content.
    -   Click **"Generate Summary"** to let AI write a summary for you.
    -   Review/Edit the summary and click **"Create Article"**.
3.  **Read & Download**:
    -   Browse articles on the home page.
    -   Use the Search bar to find specific topics.
    -   Click the **"⬇️"** button on any card to download it as a PDF.
4.  **Theme**: Toggle the Sun/Moon icon in the navbar to switch themes.

---

## 📂 Project Structure

```
root
├── backend/
│   ├── controllers/   # Logic for Auth and Articles
│   ├── middleware/    # Auth verification
│   ├── models/        # Mongoose Schemas (User, Article)
│   ├── routes/        # API Routes
│   └── server.js      # Entry point
│
└── frontend/
    ├── src/
    │   ├── api/       # Axios setup & Service calls
    │   ├── components/# Reusable UI components (Navbar, etc.)
    │   ├── context/   # Global State (Auth, Theme)
    │   ├── pages/     # Main Application Pages
    │   └── ...
    └── ...
```

---

## 🤝 Contributing

Feel free to fork this repository and submit pull requests for any improvements!

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
