import { useEffect } from "react";
import { refresh } from "../assets/Api/apiUtils";
import { useRoastlyStore } from "../app/roastlyStore";

export const AuthInitializer = () => {
  const setAuth = useRoastlyStore((state) => state.setAuth);
  const setIsInitializing = useRoastlyStore((state) => state.setIsInitializing);
  useEffect(() => {
    (async () => {
      try {
        const refreshApi = await refresh();
        const { userData, accessToken } = refreshApi;
        setAuth(userData, accessToken);
      } finally {
        setIsInitializing(false);
      }
    })();
  }, [setAuth, setIsInitializing]);

  return null;
};
