import {
  Box,
  Button,
  CircularProgress,
  Typography,
  useTheme,
} from "@mui/material";
import React from "react";
import ErrorSvg from "./ErrorSvg/ErrorSvg";
import { RefreshOutlined } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { getErrorDetails } from "../../assets/Utils/Utils";

interface ErrorPageProps {
  error?: unknown;
  title?: string;
  message?: string;
  onRetry?: () => void;
}

const ErrorPage = ({ error, title, message, onRetry }: ErrorPageProps) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const errorDetails = getErrorDetails(error);
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "60vh",
        gap: 3,
        px: 2,
      }}
    >
      {/* Error svg  */}
      <ErrorSvg />
      {/* Error message and Title */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Typography
          color={"text.primary"}
          sx={{
            fontSize: {
              xs: "1.5rem",
              md: "2rem",
            },
            fontWeight: 700,
            textAlign: "center",
          }}
        >
          {title ?? errorDetails.title}
        </Typography>
        <Typography
          color={"text.secondary"}
          sx={{
            fontSize: {
              xs: "0.875rem",
              md: "1rem",
            },
            textAlign: "center",
            maxWidth: "400px",
          }}
        >
          {message ?? errorDetails.message}
        </Typography>
      </Box>

      {/* Action Buttons */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        {onRetry && errorDetails.canRetry && (
          <Button
            variant="contained"
            size="large"
            onClick={onRetry}
            startIcon={<RefreshOutlined />}
            sx={{
              bgcolor: theme.palette.roast.button,
              "&:hover": {
                bgcolor: theme.palette.roast.buttonHover,
              },
            }}
          >
            Try Again
          </Button>
        )}
        <Button
          variant="outlined"
          size="large"
          onClick={() => navigate("/")}
          color="inherit"
        >
          Back to Home
        </Button>
      </Box>
    </Box>
  );
};

export default ErrorPage;
