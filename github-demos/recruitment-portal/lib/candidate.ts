import mongoose, {Schema} from "mongoose";
const schema=new Schema({name:{type:String,required:true,trim:true},email:{type:String,required:true,lowercase:true,trim:true},role:{type:String,required:true,trim:true},status:{type:String,enum:["Applied","Screening","Interview","Offered","Rejected"],default:"Applied"},createdAt:{type:Date,default:Date.now}});
export const Candidate=mongoose.models.Candidate || mongoose.model("Candidate",schema);
