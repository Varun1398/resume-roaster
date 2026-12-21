import { useMutation } from "@tanstack/react-query"
import { login, me, type LoginReqData, type LoginResponse } from "../Api/apiUtils"
import type { AxiosError } from "axios"
import { useRoastlyStore } from "../../app/roastlyStore"

export const useLoginHook = () => {
    const setAuth = useRoastlyStore((state) => state.setAuth)
    const loginMutation = useMutation<LoginResponse, AxiosError<{ detail: string }>, LoginReqData>({
        mutationFn: login,
        onError: (err) => {
            console.error("Error", err);
        },
        onSuccess: (loginRes: LoginResponse) => {
            const { userData, accessToken } = loginRes
            setAuth(userData, accessToken)
        }
    })
    return loginMutation
}