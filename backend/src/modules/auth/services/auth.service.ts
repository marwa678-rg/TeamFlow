import User from "../../user/user.model.js";
import bcrypt from "bcrypt";
import { compareOtp, generateOtp, hashOtp } from "./otp.service.js";
import { sendMail } from "./email.service.js";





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
    throw new Error("User already exists");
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
  throw new Error("User not found");
}

//check user is alreadyVerified
if(user.isVerified){
  throw new Error("User is already verified");
}


if (!user.otpHash || !user.otpExpiresAt) {

  throw new Error("OTP not found. Please request a new one");
}


  
//check if otp is expired
if( user.otpExpiresAt <= new Date()){
  throw new Error("OTP has Expired . Please request a new one");
}

//compare otp
const isOtpValid =  await compareOtp(otp,user.otpHash);

  if (!isOtpValid) {
    user.otpAttempts = (user.otpAttempts || 0) + 1;
    throw new Error("Invalid OTP");
  }

//Update user
user.isVerified = true;
user.otpHash =undefined;
user.otpExpiresAt = undefined;
await user.save();







}




