import bcrypt from "bcryptjs";
import mongoose, { Schema } from "mongoose";
import UserDocument, { ComparePasswordFunction } from "./UserDocument";
import storage, { CONTAINER_AVATAR } from "../../repository/storage";
import { getBlobNameFromUrl } from "../../repository/utils";

export const userSchema: Schema<UserDocument> = new mongoose.Schema({
    email: { type: String, unique: true },
    password: String,
    name: { type: String, unique: true },
    gender: String,
    address: String,
    website: String,
    avatarUrl: String,
    preferences: {
        type: Map,
        of: String
    },
    OTP: String,
    otpExpireTime: Date,
    invitationCode: String
}, { timestamps: true });

userSchema.pre("save", async function save() {
    const user: any = this;
    
    if (user && user.email) {
        user.email = user.email.toLowerCase();
    }
    
    if (user && user.avatarUrl) {
        const sasAvatarUrl: string = user.avatarUrl;
        user.avatarUrl = sasAvatarUrl.substring(0, sasAvatarUrl.indexOf("?"));
    }
    
    if (!user.isModified("password")) {
        return;
    }
    
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password as string, salt);
});

export const postFind = (user: UserDocument, next?: any) => {
    if (user && user.avatarUrl) {
        const avatarFilename: string = getBlobNameFromUrl(user.avatarUrl);
        user.avatarUrl = `${user.avatarUrl}?${storage.generateSigningUrlParams(CONTAINER_AVATAR, avatarFilename)}`;
    }
    if (next) {
        next();
    }
};

userSchema.post("findOne", postFind);

const comparePassword = async function (this: UserDocument, candidatePassword: string, cb: (err: any, isMatch?: boolean) => void) {
    try {
        const isMatch = await bcrypt.compare(candidatePassword, this.password || "");
        cb(null, isMatch);
    } catch (err) {
        cb(err);
    }
};

userSchema.methods.comparePassword = comparePassword;

const UserCollection = mongoose.model<UserDocument>("User", userSchema);

export default UserCollection;