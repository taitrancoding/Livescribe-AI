import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri){
    console.error('ket noi mongodb that bai !');
    process.exit(1);
  }

  try{
    await mongoose.connect(mongoUri);
    console.log('ket noi mongodb thanh cong !');
  }catch (error) {
    console.error('ket noi mongodb that bai !', error);
    process.exit(1);
  }
};

export default connectDB;