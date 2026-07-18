import AuthCode from "./AuthCode";
import mongoose, { Schema } from "mongoose";

export const authCodeSchema: Schema<AuthCode> = new mongoose.Schema({
    code: { type: String, unique: true},
    clientId: String,
    userId: String,
    userName: String,
    redirectUri: String,
});

const AuthCodeCollection = mongoose.model<AuthCode>("AuthCode", authCodeSchema);
export default AuthCodeCollection;