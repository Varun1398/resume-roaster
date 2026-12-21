import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import { signup, type SignupReqData, type SignUpResponse } from '../Api/apiUtils';
import type { AxiosError } from 'axios';
import { useRoastlyStore } from '../../app/roastlyStore';

export const useSignup = () => {
    const queryClient = useQueryClient();
    const setAuth = useRoastlyStore((state) => state.setAuth)
    const mutation = useMutation<SignUpResponse, AxiosError<{ detail: string }>, SignupReqData>({
        mutationFn: signup,
        onError: (err) => {
            console.error("Error", err);
        },
        onSuccess: (signUpRes: SignUpResponse) => {
            const { userData, accessToken } = signUpRes
            setAuth(userData, accessToken)
        }
    })

    return {
        ...mutation
    }
}
