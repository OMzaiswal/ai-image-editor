import { useEffect, useRef, useState } from 'react';
import './App.css'
import axios from 'axios';

const baseUrl = import.meta.env.VITE_API_BASE_URL

function App() {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [generatedImage, setGeneratedImage] = useState<File | null>(null);  
  const [loading, setLoading] = useState(false);

  const imageRef = useRef<HTMLInputElement | null>(null);  

  useEffect(() => {
    if (!originalImage) {
      setPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(originalImage);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [originalImage]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setOriginalImage(file);
    }
  };
  const handleGenerate = async () => {
    try {
      setLoading(true);
      setGeneratedImage(null);
      if (!originalImage || !prompt) {
        alert('Image and Propmt are required')
        return;
      }
      const formData = new FormData();
      formData.append('image', originalImage);
      formData.append('prompt', prompt)
      const resp = await axios.post(baseUrl, 
        formData,
        { headers: { "Content-Type": 'multipart/form-data' }}
      )
      if (resp.data.editedImage) {
        setGeneratedImage(resp.data.editedImage);
      }
      
    } catch (err: any) {

    } finally {
      setLoading(false)
    }
  };
  return (
    <div className="flex flex-col items-center justify-center w-full gap-8 mx-auto">
      <h1 className="text-2xl font-bold">AI Image Generator</h1>
      <div className="flex flex-col items-center justify-center gap-4 w-full max-w-md mx-auto">
        <input 
          ref={imageRef}
          type="file" accept="image/*" 
          className="border border-gray-300 rounded-md p-2 w-full" 
          onChange={handleImageChange}
        />
        <textarea
          rows={4}
          maxLength={100}
          className="border border-gray-300 rounded-md p-2 w-full"
          placeholder="Enter your prompt"
          onChange={(e) => setPrompt(e.target.value)}
        ></textarea>
        <button
        className={` text-white rounded-md px-4 py-2 ${loading ? 'bg-blue-400 cursor-not-allowed opacity-80' : 'bg-blue-500 hover:bg-blue-700'}`}
        onClick={handleGenerate}
        disabled={loading}
        >
          { loading ? 
            <p>Generating...</p> 
            : 
            <p>Generate</p>
          }
        </button>
        { loading && <i className='text-lg text-gray-600'>Please wait... It would take some time to generate your desired image.</i> }
      </div>
      <div className="flex items-center justify-center gap-8 w-full">
        <div>
          {previewUrl && <div className='flex flex-col justify-center items-center gap-2'> 
            <div className='flex justify-center items-center gap-4'>
              <p className="text-lg font-bold">Original Image</p>
              <button 
                className="text-red-500 rounded-md p-2 border border-gray-300 hover:bg-red-100 hover:text-red-600"
                onClick={() => {
                  setPreviewUrl(null);
                  setGeneratedImage(null);
                  setOriginalImage(null);
                  if (imageRef.current) {
                    imageRef.current.value = '';
                  }
                }}
              >Remove Image</button>
            </div>
            <img src={previewUrl} className="h-full w-full max-w-3xl rounded-xl shadow-md" /> 
          </div>}
        </div>
        <div>
          {generatedImage && <p className="text-lg font-bold">Generated Image</p>}
          {generatedImage && <img src={`data:image/*;base64,${generatedImage}`} className="h-1/2 w-full rounded-xl shadow-md" />}
        </div> 
      </div>
    </div>
  )
}

export default App
