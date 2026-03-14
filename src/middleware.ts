import { defineMiddleware } from "astro:middleware";
import { verifySession, refreshSession } from "./lib/auth";

export const onRequest = defineMiddleware(async (context, next) => {
    const cookies = context.request.headers.get('cookie') || '';
    const sessionId = context.cookies.get("sessionId")?.value;
    const refreshToken = context.cookies.get("refreshToken")?.value;

    console.log({ sessionId, refreshToken })

    const isLogged = () => {
        return context.locals.user !== null;
    };

    const hasSession = () => {
        return !!(sessionId && refreshToken);
    }

    const getUserData = () => {
        if (!context.locals.user) {
            return null;
        }
        return context.locals.user;
    };

    context.locals.isLogged = isLogged;
    context.locals.getUser = getUserData;
    context.locals.hasSession = hasSession;

    if (!cookies) {
        context.locals.user = null;
        return next();
    }

    try {
        const verifyResponse = await verifySession(cookies);

        if (!verifyResponse.ok) {
            console.log("Sesión inválida");
            context.locals.user = null;
            return next();
        }

        const userData = await verifyResponse.json();
        console.log(userData)

        context.locals.user = {
            id: userData.id,
            username: userData.username,
            avatar: userData.avatar,
            role_id: userData.role_id,
            role: userData.role,
            providers: userData.providers || []
        };

    } catch (error) {
        console.error("Error en verificación de sesión:", error);
        context.locals.user = null;
    }

    return next();
});