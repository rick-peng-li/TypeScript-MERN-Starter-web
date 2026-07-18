import OAuth2Strategy from "passport-oauth2";
import AccessTokenCollection from "../models/OAuth/AccessTokenCollection";
import UserCollection from "../models/User/UserCollection";
import User from "../../client/core/src/models/User";

OAuth2Strategy.prototype.userProfile = async (token: string, done: (err?: Error | null, profile?: User) => void) => {
    try {
        const accessToken = await AccessTokenCollection.findOne({ token: token });
        if (!accessToken) {
            return done(new Error("Access token not found"));
        }
        const user = await UserCollection.findById(accessToken.userId);
        if (!user) {
            return done(new Error("User not found"));
        }
        done(undefined, user);
    } catch (error) {
        done(error as Error);
    }
};

export default OAuth2Strategy;