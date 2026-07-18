import mongoose, { Schema } from "mongoose";
import NotificationDocument from "./NotificationDocument";

export const notificationSchema: Schema<NotificationDocument> = new mongoose.Schema({
    owner: String,
    acknowledged: Boolean,
    subject: String,
    event: String,
    objectType: String,
    object: String,
    link: String,
    objectText: String
}, { timestamps: true });

const NotificationCollection = mongoose.model<NotificationDocument>("Notification", notificationSchema);
export default NotificationCollection;