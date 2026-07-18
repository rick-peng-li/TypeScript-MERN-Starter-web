import PostType from "../../client/core/src/models/PostType";
import { Model } from "mongoose";
import ArticleCollection from "./Article/ArticleCollection";
import CommentCollection from "./Comment/CommentCollection";
import ThreadCollection from "./Thread/ThreadCollection";
import ArticleDocument from "./Article/ArticleDocument";
import CommentDocument from "./Comment/CommentDocument";
import ThreadDocument from "./Thread/ThreadDocument";

type PostModel = 
    | Model<ArticleDocument>
    | Model<CommentDocument>
    | Model<ThreadDocument>;

export const getCollectionByPostType = (type: PostType): PostModel => {
    switch (type) {
        case PostType.ARTICLE:
            return ArticleCollection;
        case PostType.COMMENT:
            return CommentCollection;
        case PostType.THREAD:
            return ThreadCollection;
        default:
            throw new Error("Unknown PostType");
    }
};