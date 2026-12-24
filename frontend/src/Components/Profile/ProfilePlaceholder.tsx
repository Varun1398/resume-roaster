import { Container, Typography } from "@mui/material";
import { Navigate } from "react-router-dom";
import { useRoastlyStore } from "../../app/roastlyStore";

const ProfilePlaceholder = () => {
  const isAuthenticated = useRoastlyStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <Container maxWidth="sm" sx={{ py: 8, textAlign: "center" }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Profile
      </Typography>
      <Typography color="text.secondary">This page is coming soon.</Typography>
    </Container>
  );
};

export default ProfilePlaceholder;
