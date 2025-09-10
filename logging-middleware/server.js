import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import logger from './middleware/logger.js';
import tokenValidator from './middleware/tokenValidator.js';


const app = express();


dotenv.config();

app.use(logger);


app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

app.get('/', (req, res) => {
  res.send('Logging middleware is active');
});

app.post('/shorten', (req, res) => {
  res.json({
    message: 'URL shorten request received',
    body: req.body
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Logging middleware server running on ${PORT}`));
