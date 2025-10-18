### 🚀 Project Startup Guide (File Explorer Dashboard)

This document provides simple instructions to get the React File Explorer Dashboard running on your local machine.

The application uses two separate servers that must be run simultaneously:

JSON Server: The mock API backend to serve file data.

React Development Server: The frontend application.

Prerequisites

Ensure you have Node.js and npm installed on your system.

### Step 1: Install Dependencies

Open your terminal in the project's root directory and install all required Node packages, including the necessary package for PDF handling (pdfjs-dist).

npm install


### Step 2: Start the Mock API (Backend)

The dashboard uses a mock API running on port 3004 to fetch file lists. You must run this in a separate terminal window.

Open a new terminal.

Run the JSON Server command:

npx json-server --watch db.json --port 3004


Success Check: The terminal should confirm that the server is running and watching db.json.

### Step 3: Start the React Application (Frontend)

Now that the backend API is running, start the main React application in your first terminal window (or a third one, if you prefer).

Navigate back to the project root directory.

Start the React development server:

npm start


Success Check: Your browser should automatically open the application at http://localhost:3000.

🎉 Done!

The Dashboard should now be fully operational, displaying the file list and allowing you to navigate to the detailed split-view.

Remember that both terminal windows must remain open for the application to function correctly.