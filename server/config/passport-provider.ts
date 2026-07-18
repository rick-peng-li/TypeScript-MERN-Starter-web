import passport from "passport";
import UserDocument from "../models/User/UserDocument";
import UserCollection from "../models/User/UserCollection";
import { Strategy as LocalStrategy } from "passport-local";
import { BasicStrategy } from "passport-http";
import { Strategy as ClientPasswordStrategy } from "passport-oauth2-client-password";
import { Strategy as BearerStrategy, IVerifyOptions } from "passport-http-bearer";
import ClientCollection from "../models/OAuth/ClientCollection";
import Client from "../models/OAuth/Client";
import AccessTokenCollection from "../models/OAuth/AccessTokenCollection";

passport.serializeUser((user: any, done) => {
    done(undefined, user.id);
});

passport.deserializeUser(async (id: any, done) => {
    try {
        const user = await UserCollection.findById(id);
        done(null, user);
    } catch (error) {
        done(error as Error);
    }
});

passport.use(new LocalStrategy({ usernameField: "email" }, async (email, password, done) => {
    console.log("[LocalStrategy] applied, email: " + email + " and password: " + password);
    try {
        const user = await UserCollection.findOne({ email: email.toLowerCase() });
        if (!user) {
            return done({ message: "toast.user.email_not_found" }, false);
        }
        user.comparePassword(password, (err: Error, isMatch: boolean) => {
            if (err) {
                return done(err);
            }
            if (isMatch) {
                return done(undefined, user);
            }
            return done({ message: "toast.user.password_error" }, false);
        });
    } catch (error) {
        return done(error as Error);
    }
}));

function verifyClient(clientId: string, clientSecret: string, done: (error: Error | undefined, user?: any) => void) {
    console.log("[ClientPasswordStrategy] applied, clientId: " + clientId + " and clientSecret: " + clientSecret);
    const client: Client | undefined = ClientCollection.find((value: Client) => value.id === clientId);
    if (!client || client.secret !== clientSecret) {
        return done(undefined, false);
    }
    return done(undefined, client);
}

passport.use(new BasicStrategy(verifyClient));

passport.use(new ClientPasswordStrategy(verifyClient));

passport.use(new BearerStrategy(
    async (accessToken: string, done) => {
        console.log("[BearerStrategy] applied, accessToken: " + accessToken);
        try {
            const token = await AccessTokenCollection.findOne({ token: accessToken });
            if (!token) return done(undefined, false);
            if (token.userId) {
                const user = await UserCollection.findById(token.userId);
                if (!user) return done(undefined, false);
                done(undefined, user, { scope: "all", message: "success" } as IVerifyOptions);
            } else {
                const client: Client | undefined = ClientCollection.find((value: Client) => value.id === token.clientId);
                if (!client) return done(undefined, false);
                done(undefined, client, { scope: "all", message: "success" } as IVerifyOptions);
            }
        } catch (error) {
            done(error as Error);
        }
    }
));