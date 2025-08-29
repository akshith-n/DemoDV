import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  email: string;
  password: string;
  // Add other user fields as necessary
}

const UserSchema: Schema = new Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  // Add other user fields as necessary
});

export const User = mongoose.model<IUser>('User', UserSchema);