import { DEFAULT_UNIT_MODE, DEFAULT_UNIT_SORT, UNIT_MODES, UNIT_SORT_OPTIONS } from "@/constants";
import type { AstroCookies } from "astro";
import { z } from "astro/zod";
import { defineAction } from "astro:actions";

export const server = {
    auth: {
        login: defineAction({
            accept: "form",
            input: z.object({
                email: z.string().email(),
                password: z.string().min(1),
                redirect: z.string().optional(),
            }),
            async handler(input) {
                try {
                    const response = await fetch(`${import.meta.env.PUBLIC_API_URL}/api/v1/auth/login`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(input),
                    });

                    const data = await response.json();

                    if (!response.ok) {
                        return {
                            success: false,
                            message: data.message || 'Login failed'
                        };
                    }

                    return {
                        success: true,
                        redirect: input.redirect || '/'
                    };
                } catch (error) {
                    return {
                        success: false,
                        message: 'An unexpected error occurred'
                    };
                }
            }
        })
    },
    preferences: {
        setSort: defineAction({
            input: z.object({ sort: z.enum(UNIT_SORT_OPTIONS) }),
            async handler(input, context) {
                const cookies = context.cookies;
                const preValue =
                    cookies.get("sort")?.value ?? DEFAULT_UNIT_SORT;

                console.log({ preValue, input })

                if (input.sort === preValue) {
                    return { changed: false };
                }

                cookies.set("sort", input.sort, {
                    maxAge: 60 * 60 * 24 * 365,
                    path: "/",
                    sameSite: "lax"
                });

                return { changed: true };
            }
        }),
        setMode: defineAction({
            input: z.object({ mode: z.enum(UNIT_MODES) }),
            async handler(input, context) {
                const cookies = context.cookies as AstroCookies;
                const preValue =
                    cookies.get("mode")?.value ?? DEFAULT_UNIT_MODE;

                if (input.mode === preValue) {
                    return { changed: false };
                }

                cookies.set("mode", input.mode, {
                    maxAge: 60 * 60 * 24 * 365,
                    path: "/",
                    sameSite: "lax"
                });

                return { changed: true };
            }
        }),
        hideNotLogged: defineAction({
            async handler(_, context) {
                const cookies = context.cookies as AstroCookies;
                const preValue =
                    cookies.get("hideNotLoggedMsg")?.boolean();

                cookies.set("hideNotLoggedMsg", String(!preValue), {
                    maxAge: 60 * 60 * 24 * 365,
                    path: "/",
                    sameSite: "lax"
                });

                return { changed: true };
            }
        })
    }
}