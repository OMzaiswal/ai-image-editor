***AI Image Editor***

A simple full-stack AI-powered image editing application that allows users to modify images using natural language prompts.

**Live Demo**

🔗 https://ai.om108.work

Tech Stack

Frontend: React, TypeScript, Tailwind

Backend: Node.js, Express, TypeScript

AI: Image generation / editing model via API


**Running Locally**

*1. Clone the Repository*

```
git clone https://github.com/OMzaiswal/ai-image-editor.git
cd ai-image-editor
```

*2. Backend Setup*
```
cd backend
npm install
```

Create a .env file inside the backend/ directory:

```
AI_API_KEY=your_api_key_here
PORT=3000
```

Start the backend server:
```
npm run dev
```

The backend API will be available at:

http://localhost:3000

*3. Frontend Setup*
```
cd frontend
npm install
npm run dev
```

The frontend application will be available at:

http://localhost:5173

*How It Works*

- User uploads an image and enters a natural language prompt in the UI

- Frontend sends the image and prompt to the backend API

- Backend processes the request using the AI model

- The edited image is returned and displayed in the UI


**Author**

*Om Jaiswal*
