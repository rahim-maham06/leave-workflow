import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import leaveRoutes from './routes/leave';

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/leave', leaveRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Leave workflow backend running on port ${PORT}`);
});

export default app;
