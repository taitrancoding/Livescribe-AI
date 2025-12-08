import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';
import { proccesAudioChunk } from './aiService';
import { AudioStreamPayload } from '../interfaces/socket.interface';


const socketService =  (server: HttpServer) => {
  // khởi tạo socket.io server để test
  const io = new Server(server, {
    cors: {
      // cho phép mọi domain kết nối
      origin: '*',
      // đổi lại thành domain cụ thể trong production
      // origin: 'http://localhost:3000',
      methods: ['GET', 'POST'],
      
    }
  })
  const meetingNamespace = io.of('/meeting');

  meetingNamespace.on('connection', (socket: Socket)=> {
    console.log(`Socket User connected: ${socket.id}`);

    socket.on('join_room', (roomId : string) => {
      socket.join(roomId);
      console.log(`Socket User with ID: ${socket.id} joined room: ${roomId}`);
      //load lịch sử transcript

      // gửi event chào mừng đến client
      meetingNamespace.to(roomId).emit('user_joined', {
        userId: socket.id,
        roomId
      })
    })

    socket.on('audio_stream', async (data: AudioStreamPayload) => {
      // xử lý dữ liệu audio stream (chưa xử lý) !
      try{
        // gia lap xu ly AI
        const transcriptText = await proccesAudioChunk(data.audioBlob);
        
        // gửi lại transcript cho các client trong cùng phòng
        meetingNamespace.to(data.roomId).emit('new_transcript', {
          speakerId: data.speakerId,
          text: transcriptText,
          timestamp: new Date()
        })
      } catch (error) {
        console.log("Error processing audio ", error);
      }
    })

    socket.on('disconnect', () => {
      console.log('socket disconnected');
    })

  })
}

export default socketService;


