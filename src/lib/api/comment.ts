const COMMENT_TO = ["equip", "unit", "user"] as const;
type CommentTo = typeof COMMENT_TO[number];

export const COMMENT_ROUTES = {
    get: (from: CommentTo, id: string) => `community/comment?from=${from}&id=${id}`
    ,
    post: {
        normal: (to: CommentTo, id: string) => `community/comment?to=${to}&id=${id}`,
        response: () => ``
    }
}