import oauth2orize, {
    OAuth2Server,
    SerializeClientDoneFunction,
    DeserializeClientDoneFunction,
    ExchangeDoneFunction
} from "oauth2orize";
import "./passport-provider";
import Client from "../models/OAuth/Client";
import ClientCollection from "../models/OAuth/ClientCollection";
import AuthCode from "../models/OAuth/AuthCode";
import AuthCodeCollection from "../models/OAuth/AuthCodeCollection";
import AccessToken from "../models/OAuth/AccessToken";
import AccessTokenCollection from "../models/OAuth/AccessTokenCollection";
import UserDocument from "../models/User/UserDocument";
import * as random from "../util/random";
import UserCollection from "../models/User/UserCollection";

const server: OAuth2Server = oauth2orize.createServer();

const issueToken = async (clientId: string, userId: string): Promise<string> => {
    console.log("[issue token]");
    const token = random.getUid(256);
    const accessToken: AccessToken = new AccessTokenCollection({
        token: token,
        clientId: clientId,
        userId: userId
    });
    const savedToken = await accessToken.save();
    return savedToken.token;
};

server.serializeClient(
    (client: Client, done: SerializeClientDoneFunction) => done(null, client.id)
);

server.deserializeClient((id: string, done: DeserializeClientDoneFunction) => {
    done(null, ClientCollection.find((client: Client) => client.id === id));
});

server.grant(oauth2orize.grant.code(
    async (client: Client, redirectUri: string, user: UserDocument, res: any, issued: (err: Error | null, code?: string) => void) => {
        console.log("[oauth2orize.grant.code]");
        try {
            const code = random.getUid(16);
            const authCode: AuthCode = new AuthCodeCollection({
                code: code,
                clientId: client.id,
                userId: user.id,
                userName: user.name,
                redirectUri: redirectUri
            });
            const savedAuthCode = await authCode.save();
            return issued(null, savedAuthCode.code);
        } catch (error) {
            return issued(error as Error, undefined);
        }
    })
);

server.grant(oauth2orize.grant.token(
    async (client: Client, user: UserDocument, res: any, done: (err: Error | null, token?: string, params?: any) => void) => {
        console.log("[oauth2orize.grant.token]");
        try {
            const token = await issueToken(client.id, user.id);
            return done(null, token);
        } catch (error) {
            return done(error as Error);
        }
    })
);

server.exchange(oauth2orize.exchange.code(
    async (client: Client, code: string, redirectUri: string, done: ExchangeDoneFunction) => {
        console.log("[oauth2orize.exchange.code]");
        try {
            const authCode = await AuthCodeCollection.findOne({ code: code });
            if (!authCode) {
                return done(null, false);
            }
            if (client.id !== authCode.clientId) {
                return done(null, false);
            }
            if (redirectUri !== authCode.redirectUri) {
                return done(null, false);
            }
            const token = await issueToken(client.id, authCode.userId);
            return done(null, token);
        } catch (error) {
            return done(error as Error);
        }
    })
);

server.exchange(oauth2orize.exchange.password(
    async (client: Client, email: string, password: string, scope: string[], done: ExchangeDoneFunction) => {
        console.log("[oauth2orize.exchange.password]");
        const foundClient: Client | undefined = ClientCollection.find(
            (value: Client) => client.id === value.id
        );
        if (!foundClient || foundClient.secret !== client.secret) {
            return done(null, false);
        }
        try {
            const user = await UserCollection.findOne({ email: email.toLowerCase() });
            if (!user) {
                return done(null, false);
            }
            user.comparePassword(password, (err: Error, isMatch: boolean) => {
                if (err) {
                    return done(err);
                }
                if (!isMatch) {
                    return done(null, false);
                }
                issueToken(client.id, user.id)
                    .then(token => done(null, token))
                    .catch(err => done(err));
            });
        } catch (error) {
            return done(error as Error);
        }
    }
));

server.exchange(oauth2orize.exchange.clientCredentials(
    async (client: Client, scope: string[], done: ExchangeDoneFunction) => {
        console.log("[oauth2orize.exchange.clientCredentials]");
        const foundClient: Client | undefined = ClientCollection.find(
            (value: Client) => client.id === value.id
        );
        if (!foundClient || foundClient.secret !== client.secret) {
            return done(null, false);
        }
        try {
            const token = await issueToken(client.id, "");
            return done(null, token);
        } catch (error) {
            return done(error as Error);
        }
    })
);

export default server;