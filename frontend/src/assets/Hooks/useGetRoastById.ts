import { useQuery } from "@tanstack/react-query";
import { getRoastById } from "../Api/apiUtils";
import { isAxiosError } from "axios";

export const useGetRoastById = (roastId: string | undefined) => {
  return useQuery({
    queryKey: ["roast", roastId],
    queryFn: () => {
      if (!roastId) {
        throw new Error("Roast ID is missing")
      }
      return getRoastById(roastId)
    },
    enabled: !!roastId,
    refetchOnMount: false,
    staleTime: 1000 * 60,
    retry: (failureCount, error) => {
      if (isAxiosError(error)) {
        const status = error.response?.status
        if (status && status >= 400 && status <= 499) {
          return false
        }
      }
      return failureCount < 1;
    },
  });
};
