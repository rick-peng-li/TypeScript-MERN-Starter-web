import mongoose, { Schema } from "mongoose";
import CommentDocument from "./CommentDocument";

export const commentSchema: Schema<CommentDocument> = new mongoose.Schema({
    author: String,
    targetType: String,
    targetId: String,
    parent: String,
    content: String,
    likes: [String],
    commentsCount: Number,
    lastCommentedAt: String,
    lastCommentedBy: String,
}, { timestamps: true });

const CommentCollection = mongoose.model<CommentDocument>("Comment", commentSchema);
export default CommentCollection;