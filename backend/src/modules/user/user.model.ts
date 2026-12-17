import mongoose, {Schema} from "mongoose";


//user Role
export type UserRole ="admin"| "projectManager"|"developer";


//user Interface
export interface IUser {
  name:string;
  email:string;
  password:string;
  role:UserRole;
  isVerified:boolean;
  otpHash?:string | undefined;
  otpExpiresAt?:Date | undefined;
  otpAttempts?:number | undefined;
}

//User Schema
export const userSchema = new Schema<IUser>({
  name:{type:String,required:true,trim:true},
  email:{type:String, required:true,trim:true,lowercase:true,unique:true},
  password:{type:String,required:true,minlength:8},
  role:{type:String,enum:["admin","projectManager","developer"],
    default:"developer",
  },
  isVerified:{type:Boolean,default:false},
  otpHash:{type:String,select:false},
  otpExpiresAt:{type:Date,select:false},
 otpAttempts:{type:Number,default:0,min:0},


},{timestamps:true,});



//User Model
const User = mongoose.model<IUser>("User",userSchema);

export default User;