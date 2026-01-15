import express from 'express';
import multer from 'multer';
import OpenAI, { toFile } from 'openai';
import "dotenv/config";
import cors from 'cors';


const app = express();
const port = process.env.PORT || 3000;
const FRONTEND_URL = process.env.CLIENT_URL

app.use(express.json());
app.use(cors({
    origin: FRONTEND_URL,
    credentials: true
}))

const upload = multer({
    storage: multer.memoryStorage()
})

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
})

app.post('/', upload.single('image'), async (req, res) => {
    try {
        const image = req.file
        const prompt = req.body.prompt;

        if(!image || !prompt) {
            res.status(404).json({ message: 'Image and Prompt are required'});
            return;
        }

        const resopnse = await openai.images.edit({
            model: 'gpt-image-1-mini',
            image: await toFile(image.buffer, 'input.png', { type: image.mimetype }),
            prompt,
            size: "1024x1024"
        })
        if (resopnse.data && resopnse.data[0]) {
            res.json({ 
                editedImage: resopnse.data[0].b64_json
            })
            return;
        }
    } catch (err: any) {
        console.log('Error is this: ',err);
        res.status(500).json({error: 'Image edit failed'});
        return;
    }
})

app.listen(port, () => {
    console.log(`App is listening on Port: ${port}`);
})