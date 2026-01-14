import { useState } from 'react';
import './App.css'

function App() {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [generatedImage, setGeneratedImage] = useState<File | null>(null);    

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setOriginalImage(file);
    }
  };
  const handleGenerate = () => {
    if (originalImage && prompt) {
      setGeneratedImage(originalImage);
    }
  };
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4 w-full max-w-2xl mx-auto">
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <input 
          type="file" accept="image/*" 
          className="border border-gray-300 rounded-md p-2 w-full" 
          onChange={handleImageChange}
        />
        <textarea
          className="border border-gray-300 rounded-md p-2 w-full"
          placeholder="Enter your prompt"
          onChange={(e) => setPrompt(e.target.value)}
        ></textarea>
        <button
        className="bg-blue-500 text-white rounded-md p-2"
        onClick={handleGenerate}
        >Generate</button>
      </div>
      <div></div>
    </div>
  )
}

export default App
