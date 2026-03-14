import { COMMENT_ROUTES } from "@/lib/api/comment";
import { buildUrl } from "@/lib/url";

export async function postToUnit(id: string, content: string) {
    const url = buildUrl(COMMENT_ROUTES.post.normal("unit", id));
    
    console.log({content})
    const response = await fetch(url, {
        body: JSON.stringify({ content: content }),
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        }
    });

    return response;
}