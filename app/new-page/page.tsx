// app/page.tsx (Server Component)
import { redirect } from "next/navigation";
import { setNextUrl } from "@/next-url";

async function goToNewPage() {
    "use server";

    // qui decidi quale URL salvare
    await setNextUrl("/");

    // poi navighi
    redirect("/");
}

export default function Home() {
    return (
        <form action={goToNewPage}>
            <button type="submit" className="text-[32px] text-semibold cursor-pointer">
                CLICK ME
            </button>
        </form>
    );
}
