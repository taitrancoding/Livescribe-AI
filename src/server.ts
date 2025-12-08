import dotenv from 'dotenv';
import http from 'http';
import app from './app';
import socketService from './services/socketService';
import connectDB from './config/db'


dotenv.config();

const PORT: number = parseInt(process.env.PORT as string, 10) || 3000;

//kết nối db
connectDB();

// tạo server http
const server = http.createServer(app);

// khởi tạo socket service
socketService(server);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})
