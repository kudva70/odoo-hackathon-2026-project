import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { api } from "../services/api";

export function useCurrentUser() {
  const { session } = useAuth();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const supabaseUserId = session?.user?.id;

    if (!supabaseUserId) {
      setLoading(false);
      return;
    }

    async function loadUser() {
      setLoading(true);
      setError("");

      try {
        const data = await api.employee.getBySupabaseId(supabaseUserId);
        if (!cancelled) setUser(data);
      } catch (err) {
        if (!cancelled) {
          setError(
            "We couldn't find your employee record yet. If you just signed up, try refreshing in a moment."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadUser();
    return () => {
      cancelled = true;
    };
  }, [session?.user?.id]);

  return { user, loading, error };
}