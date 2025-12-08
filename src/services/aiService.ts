

export const proccesAudioChunk = async (audioBlob: Buffer): Promise<string> => {
  // giả lập gọi API 
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("văn bản demo từ AI ...");
    }, 5000);
  })
}

interface MeetingSummary {
  summary: string;
  actionItems: string[];
}

export const summarizeMeeting = async (fullStranscript: string): Promise<MeetingSummary> => {
  
  return {
    summary: 'Đây là bản tóm tắt cuộc họp demo từ AI.',
    actionItems: [
      'Hành động 1 từ AI',
      'Hành động 2 từ AI'
    ]
  }
}