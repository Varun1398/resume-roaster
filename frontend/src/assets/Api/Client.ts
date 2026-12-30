import axios, { type AxiosInstance } from 'axios'
import { useRoastlyStore } from '../../app/roastlyStore'
import { logout, refresh } from './apiUtils'

let refreshPromise: Promise<any> | null = null
let logoutPromise: Promise<any> | null = null

// NestJS Client
export const apiClient: AxiosInstance = axios.create({
    baseURL: "http://localhost:3000/api/",
    headers: {
        "Content-Type": "application/json"
    },
    withCredentials: true

})

// Python Client
export const roastClient: AxiosInstance = axios.create({
    baseURL: "http://localhost:8000",
    headers: {
        "Content-Type": "application/json"
    },
    withCredentials: true

})
export const refreshClient: AxiosInstance = axios.create({
    baseURL: "http://localhost:3000/api/",
    withCredentials: true
})
apiClient.interceptors.request.use((config) => {
    const { accessToken } = useRoastlyStore.getState()

    if (accessToken) {
        config.headers.set("Authorization", `Bearer ${accessToken}`)
    }
    return config
})

apiClient.interceptors.response.use((response) => {
    return response
},
    async (error) => {
        if (error.response?.status === 401) {
            if (error.config._retry) {
                return Promise.reject(error)
            }
            try {
                error.config._retry = true
                if (!refreshPromise) {
                    refreshPromise = refresh().finally(() => {
                        refreshPromise = null
                    })
                }
                const refreshApi = await refreshPromise

                useRoastlyStore.getState().updateAccessToken(refreshApi.accessToken)
                if (refreshApi.accessToken) {
                    error.config.headers.set("Authorization", `Bearer ${refreshApi.accessToken}`)
                }
                return apiClient(error.config)
            } catch (refreshError) {
                try {
                    if (!logoutPromise) {
                        logoutPromise = logout().finally(() => {
                            logoutPromise = null
                        })
                    }
                    await logoutPromise
                } finally {
                    useRoastlyStore.getState().logout()
                }

                return Promise.reject(refreshError)
            }
        }
        return Promise.reject(error)
    }
)
