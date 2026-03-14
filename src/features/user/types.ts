export type User = {
    id: string;
    username: string;
    avatar: string;
    role_id: number;
    role: string;
    providers: string[];
} | null;