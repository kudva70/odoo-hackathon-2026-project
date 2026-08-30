import { supabase } from "./supabase";

const API_BASE_URL = "http://localhost:5000/api";

export async function signUp(name, email, password, role) {
    const normalizedRole = role.toUpperCase();

    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                role: normalizedRole,
                name
            }
        }
    });

    if (error) {
        throw error;
    }

    // Mirror the new user into MySQL so attendance/leave/payroll can be
    // linked to them. If this fails, the Supabase account still exists —
    // we surface the error so the UI can tell the user something went wrong,
    // but we don't roll back the Supabase signup itself.
    const supabaseUserId = data.user?.id;

    if (supabaseUserId) {
        const syncResponse = await fetch(`${API_BASE_URL}/employee/sync`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                supabase_user_id: supabaseUserId,
                name,
                email,
                role: normalizedRole
            })
        });

        const syncBody = await syncResponse.json().catch(() => null);

        if (!syncResponse.ok || !syncBody?.success) {
            throw new Error(
                syncBody?.message ||
                "Account created, but we couldn't finish setting up your profile. Please contact support."
            );
        }
    }

    return data;
}

export async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        throw error;
    }

    return data;
}