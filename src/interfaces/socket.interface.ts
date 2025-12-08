export interface AudioStreamPayload {
  roomId: string;
  audioBlob: Buffer; // du lieu nhi phan
  speakerId: string;
}

export interface TranScriptResponse {
  speakerId: string;
  text: string;
  timestamp: Date;
}