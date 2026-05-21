import mongoose, { HydratedDocument, Schema, Types } from "mongoose";
import bcrypt from 'bcryptjs'

export interface IUser extends Document {
  _id: Types.ObjectId,
  name: string, 
  email: string,
  password: string,
  dob: Date
}


const UserSchema = new Schema<IUser>({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true,
    select: false
  },
  dob: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
})

UserSchema.pre("save", async function (this: HydratedDocument<IUser>) {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});

const User = mongoose.model<IUser>("User", UserSchema);
export default User;