import { isAxiosError } from "axios";

interface ErrorDetails {
    title: string
    message: string
    canRetry: boolean
}
const defaultErrorDetails: ErrorDetails = {
    title: "Well, this is awkward.",
    message: "Something went wrong while processing your request.",
    canRetry: true,
};

const httpErrorMap: Partial<Record<number, ErrorDetails>> = {
    400: {
        title: "Invalid request",
        message: "We couldn't process your request.",
        canRetry: false,
    },
    401: {
        title: "Authentication required",
        message: "Please log in to continue.",
        canRetry: false,
    },
    403: {
        title: "Access denied",
        message: "You don't have permission to access this resource.",
        canRetry: false,
    },
    404: {
        title: "Resource not found",
        message: "The resource you're looking for may have been removed or no longer exists.",
        canRetry: false,
    },
}

export const getErrorDetails = (error: unknown): ErrorDetails => {
    if (isAxiosError(error)) {
        if (error.code === "ERR_NETWORK") {
            return {
                title: "Unable to connect",
                message: "We couldn't connect to our servers. Please try again.",
                canRetry: true,
            };
        }
        const status = error.response?.status
        if (status !== undefined) {
            const errorDetails = httpErrorMap[status]
            if (errorDetails) {
                return errorDetails
            }
            if (status >= 400 && status <= 499) {
                return {
                    title: "Unable to complete request",
                    message: "We couldn't process your request.",
                    canRetry: false,
                };
            }
            if (status >= 500 && status <= 599) {
                return {
                    title: "Server temporarily unavailable",
                    message: "Something went wrong on our end. Please try again.",
                    canRetry: true,
                }
            }
        }
    }
    return defaultErrorDetails
}