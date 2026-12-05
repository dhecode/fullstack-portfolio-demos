import mongoose from "mongoose";
const uri=process.env.MONGODB_URI;
export async function connectDB(){if(!uri)throw new Error("MONGODB_URI is missing");if(mongoose.connection.readyState===1)return mongoose;if(mongoose.connection.readyState===2)return mongoose.connection.asPromise();await mongoose.connect(uri);return mongoose;}
