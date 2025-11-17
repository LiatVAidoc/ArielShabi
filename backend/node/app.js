import express from 'express';
import cors from 'cors';
import router from './routes/index.js';
import logger from "./services/logger.js";
import config from "./config.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
    res.json({message: 'The server is running'});
});

app.use('/api', router);

app.listen(config.PORT, () => {
    logger.info('Server is running on port', config.PORT);
}); 