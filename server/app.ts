import express from "express";
import cors from "cors";
import compression from "compression";
import session from "express-session";
import lusca from "lusca";
import MongoStore from "connect-mongo";
import mongoose from "mongoose";
import passport from "passport";
import errorHandler from "errorhandler";
import { MONGODB_URI, SESSION_SECRET, SERVER_PORT, ORIGIN_URI } from "./util/secrets";
import { Response, Request, NextFunction } from "express";
import oauth2 from "./routes/oauth2";
import auth from "./routes/auth";
import article from "./routes/article";
import comment from "./routes/comment";
import image from "./routes/image";

import "./config/passport-consumer";
import avatar from "./routes/avatar";
import notification from "./routes/notification";
import thread from "./routes/thread";
import version from "./routes/version";
import { CORS_WHITELIST } from "../client/core/src/models/HostUrl";
const mongoUrl: string = MONGODB_URI as string;

mongoose.connect(mongoUrl)
    .then(() => {
        console.log("MongoDB is connected successfully.");
    })
    .catch((err: any) => {
        console.error("MongoDB connection error. Please make sure MongoDB is running. " + err);
        process.exit();
    });

const app = express();

app.set("server_port", SERVER_PORT);
app.set("origin_uri", ORIGIN_URI);

app.use(compression());
app.use(cors({
    origin: (requestOrigin: string | undefined, callback: (err: Error | null, allow?: boolean) => void): void => {
        if (requestOrigin && CORS_WHITELIST.indexOf(requestOrigin) === -1) {
            const message: string = "The CORS policy for this origin doesn't allow access from the particular origin.";
            return callback(new Error(message), false);
        } else {
            return callback(null, true);
        }
    },
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    resave: true,
    saveUninitialized: true,
    secret: SESSION_SECRET as string,
    store: MongoStore.create({
        mongoUrl: mongoUrl
    })
}));

app.use(passport.initialize());
app.use(passport.session());
app.use(lusca.xframe("SAMEORIGIN"));
app.use(lusca.xssProtection(true));
app.use(function (req: Request, res: Response, next: NextFunction) {
    console.log(`[${req.method} ${req.originalUrl}] is called, body is ${JSON.stringify(req.body)}`);
    next();
});
app.use((req: Request, res: Response, next: NextFunction) => {
    res.locals.user = req.user;
    next();
});

if (process.env.NODE_ENV === "development") {
    app.use(errorHandler());
}

if (process.env.NODE_ENV === "production") {
    app.use(
        express.static("./client/build", { maxAge: 31557600000 })
    );
    app.use((req: Request, res: Response, next: NextFunction) => {
        if (req.originalUrl.startsWith("/api") ||
            req.originalUrl.startsWith("/auth") ||
            req.originalUrl.startsWith("/oauth2")) {
            next();
        } else {
            const options = {
                root: "./client/build/",
                dotfiles: "deny" as const,
                headers: {
                    "x-timestamp": Date.now(),
                    "x-sent": true
                }
            };

            const fileName = "index.html";
            res.sendFile(fileName, options, function (err) {
                if (err) {
                    next(err);
                } else {
                    console.log("Sent:", fileName);
                }
            });
        }
    });
}

app.use("/auth", auth);
app.use("/oauth2", oauth2);
app.use("/api/version", version);
app.use("/api/article", article);
app.use("/api/avatar", avatar);
app.use("/api/comment", comment);
app.use("/api/notification", notification);
app.use("/api/image", image);
app.use("/api/thread", thread);

export default app;