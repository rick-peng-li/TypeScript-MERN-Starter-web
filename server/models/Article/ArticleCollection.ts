import mongoose, { Model, Schema } from "mongoose";
import ArticleDocument from "./ArticleDocument";

export const articleSchema: Schema<ArticleDocument> = new mongoose.Schema({
    author: String,
    title: String,
    content: String,
    likes: [String],
    commentsCount: Number,
    lastCommentedAt: String,
    lastCommentedBy: String,
}, { timestamps: true });

const ArticleCollection = mongoose.model<ArticleDocument>("Article", articleSchema);
export default ArticleCollection;