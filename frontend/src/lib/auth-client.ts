import { createAuthClient } from "better-auth/svelte"
import { BACKEND_URL } from "$env/dynamic/public";

export const authClient = createAuthClient({
    baseURL: BACKEND_URL
})