import User from "../../user/user.model.js";
import bcrypt from "bcrypt";
import { compareOtp, generateOtp, hashOtp } from "./otp.service.js";
import { sendMail } from "./email.service.js";
import AppError from "../../../utils/AppError.js";





//Register Input
export interface RegisterInput {
  name:string;
  email:string;
  password:string;
}
//_________________________ Register User________________________ //

  export async function registerUser(input:RegisterInput):Promise<void>{
// destructure input
  const {name,email,password}=input;

// check if user already exists
  const existingUser = await User.findOne({email});
  if(existingUser){
    throw new AppError("User already exists", 409);
  }
//hash password
const hashedPassword = await bcrypt.hash(password, 12);
//generate otp
 const {otp,otpExpiresAt} =  generateOtp();
 //Hash Otp
const hashedOtp = await hashOtp(otp);

  //create new user
  const newUser = new User({
    name, 
    email,
    password:hashedPassword,
    isVerified:false,
    otpHash:hashedOtp,
    otpExpiresAt,
    otpAttempts:0,

  })

  await newUser.save();

// send verification email
await sendMail(
  email,
  "TeamFlow - Email Verification",
  `Your OTP is: ${otp}`
);
}
  

//_________________________ Verify User ________________________ //

export async function verifyOtp (email:string, otp:string): Promise<void>{
//Find user by email
const user = await User.findOne({email})
.select("+otpHash +otpExpiresAt");


if(! user){
  throw new AppError("User not found", 404);
}

//check user is alreadyVerified
if(user.isVerified){
  throw new AppError("User is already verified", 409);
}


if (!user.otpHash || !user.otpExpiresAt) {

  throw new AppError("OTP not found. Please request a new one", 400);
}


  
//check if otp is expired
if( user.otpExpiresAt <= new Date()){
  throw new AppError("OTP has Expired . Please request a new one", 400);
}

//compare otp
const isOtpValid =  await compareOtp(otp,user.otpHash);
if (!isOtpValid) {
  user.otpAttempts += 1;

  if (user.otpAttempts >= 3) {
    user.otpHash = undefined;
    user.otpExpiresAt = undefined;

    await user.save();

    throw new AppError(
      "Maximum OTP attempts reached. Please request a new OTP",
      400
    );
  }

  await user.save();

  throw new AppError("Invalid OTP", 400);
}
 



//Update user
user.isVerified = true;
user.otpHash =undefined;
user.otpExpiresAt = undefined;
user.otpAttempts=0;


await user.save();







}




