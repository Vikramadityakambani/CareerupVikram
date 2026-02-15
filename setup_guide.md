# Job Portal Setup Guide

## 1. MongoDB Setup

You need MongoDB installed and running for the backend to work.

### Method A: Local MongoDB (Recommended)
1.  **Download**: Go to [MongoDB Community Server Download](https://www.mongodb.com/try/download/community).
2.  **Install**: Run the installer.
    *   **Important**: In the setup wizard, select "Run MongoDB as a Service".
    *   **Important**: Check "Install MongoDB Compass" (a GUI to view your database).
3.  **Verify**: Open Task Manager and check if `MongoDB Server` service is running.

### Method B: MongoDB Atlas (Cloud)
1.  Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2.  Create a Cluster.
3.  Get your Connection String (e.g., `mongodb+srv://<username>:<password>@cluster0.mongodb.net/...`).
4.  Update the `MONGO_URI` in `server.js` or create a `.env` file with `MONGO_URI=your_connection_string`.

## 2. Install Dependencies

I have included a `package.json` file. You need to install the libraries.

1.  Open your terminal/command prompt in the `Job portal` folder.
2.  Run:
    ```bash
    npm install
    ```

## 3. Run the Application

### Start the Backend Server
This runs the Node.js/Express server which connects to MongoDB and serves your website.

1.  In the terminal, run:
    ```bash
    npm start
    ```
    *   You should see: `Server running on port 5000` and `MongoDB Connected`.

### Access the Website
*   Open your browser and go to: [http://localhost:5000](http://localhost:5000)

## 4. Verification
1.  Go to **Login** page.
2.  Click "Create one" to toggle to Register mode.
3.  Enter an email and password and click "Sign Up".
4.  You should get a success alert.
5.  Then Login with the same credentials.
