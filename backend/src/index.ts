import express from 'express';
const port = 3000

const app = express();

app.post('/', (req, res) => {
    res.json({message: 'Post resopnse'})
})

app.listen(port, () => {
    console.log(`App is listening on Port: ${port}`);
})