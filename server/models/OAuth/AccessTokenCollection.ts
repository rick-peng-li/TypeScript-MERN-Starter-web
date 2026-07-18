import AccessToken from "./AccessToken";
import mongoose, { Schema } from "mongoose";

export const accessTokenSchema: Schema<AccessToken> = new mongoose.Schema({
    token: { type: String, unique: true},
    clientId: String,
    userId: String,
});

const AccessTokenCollection = mongoose.model<AccessToken>("AccessToken", accessTokenSchema);
export default AccessTokenCollection;