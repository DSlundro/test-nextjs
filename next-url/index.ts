import {cookies} from "next/headers";
import {Settings} from "./settings";

export async function setNextUrl(url?: string) {
    "use server";
    const cookieStore = await cookies()
    if (url) {
        cookieStore.set("next_url", url, {
            httpOnly: true,
            secure: true,
        });
    }
}

export async function getNextUrl(reset = true): Promise<string | null> {
    "use server";
    const cookieStore = await cookies()
    const next = cookieStore.get("next_url")?.value ?? null;
    if (next && reset) {
        cookieStore.delete("next_url");
    }
    if (next) {
        const url = new URL(next);
        const allowedOrigins = [Settings.baseUrl, Settings.apiUrl]
        if (!allowedOrigins.includes(url.origin)) {
            return null;
        }
    }
    return next;
}