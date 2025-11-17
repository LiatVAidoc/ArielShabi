import express from 'express';
import cors from 'cors';
import router from './routes/index.js';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ message: 'The server is running' });
});

app.use('/api',router);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
}); 