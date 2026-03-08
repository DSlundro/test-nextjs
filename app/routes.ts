
import {setNextUrl} from "@/next-url";

export async function GET(request: Request) {
    const url = new URL(request.url);
    const nextUrl = url.searchParams.get("nextUrl");


        await setNextUrl(nextUrl ?? '')
}