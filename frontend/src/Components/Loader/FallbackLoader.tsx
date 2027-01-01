import { Box, CircularProgress } from "@mui/material";
import React from "react";
import { keyframes } from "@mui/material/styles";

const logoFill = keyframes`
    0% {
    clip-path: inset(0 0 100% 0);
  }
  80% {
    clip-path: inset(0 0 0% 0);
  }
  100% {
    clip-path: inset(0 0 0% 0);
  }
`;

const FallbackLoader = () => {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
    >
      <Box
        sx={{
          position: "relative",
          width: 64,
          height: 64,
        }}
      >
        <Box
          component="img"
          src="/roastly.svg"
          sx={{
            width: "100%",
            height: "100%",
            opacity: 0.15,
          }}
        />
        <Box
          component="img"
          src="/roastly.svg"
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            animation: `${logoFill} 1.5s ease-in-out infinite`,
          }}
        />
      </Box>
    </Box>
  );
};

export default FallbackLoader;
