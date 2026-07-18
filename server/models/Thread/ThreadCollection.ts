import mongoose, { Schema } from "mongoose";
import ThreadDocument from "./ThreadDocument";

export const threadSchema: Schema<ThreadDocument> = new mongoose.Schema({
    author: String,
    title: String,
    content: String,
    likes: [String],
    commentsCount: Number,
    lastCommentedAt: String,
    lastCommentedBy: String,
    removedEternally: Boolean,
}, { timestamps: true });

const ThreadCollection = mongoose.model<ThreadDocument>("Thread", threadSchema);
export default ThreadCollection;