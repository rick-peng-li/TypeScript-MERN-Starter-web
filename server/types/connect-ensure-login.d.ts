declare module 'connect-ensure-login' {
    export function ensureLoggedIn(options?: string | { redirectTo?: string }): (req: any, res: any, next: any) => void;
    export function ensureLoggedOut(options?: string | { redirectTo?: string }): (req: any, res: any, next: any) => void;
}