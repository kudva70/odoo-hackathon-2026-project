import { supabase } from "./supabase";

export async function signUp(email, password, role) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                role: role.toUpperCase()
            }
        }
    });

    if (error) {
        throw error;
    }

    return data;
}