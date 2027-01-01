import { useEffect } from "react";
import { refresh } from "../assets/Api/apiUtils";
import { useRoastlyStore } from "../app/roastlyStore";
import { isAxiosError } from "axios";

export const AuthInitializer = () => {
  const setAuth = useRoastlyStore((state) => state.setAuth);
  const setIsInitializing = useRoastlyStore((state) => state.setIsInitializing);
  useEffect(() => {
    (async () => {
      try {
        const refreshApi = await refresh();
        const { userData, accessToken } = refreshApi;
        setAuth(userData, accessToken);
      } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
          return;
        }

        console.error("Session initialization failed:", error);
      } finally {
        setIsInitializing(false);
      }
    })();
  }, [setAuth, setIsInitializing]);

  return null;
};
