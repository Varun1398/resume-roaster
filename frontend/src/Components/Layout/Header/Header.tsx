import { DarkMode, LightMode } from "@mui/icons-material";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useRoastlyStore } from "../../../app/roastlyStore";
import { logout } from "../../../assets/Api/apiUtils";
import { useThemeMode } from "../../../assets/Context/ThemeContext";
import AccountPopover from "./AccountPopover";

const Header = () => {
  const { mode, toggleTheme } = useThemeMode();
  const isAuthenticated = useRoastlyStore((state) => state.isAuthenticated);
  const user = useRoastlyStore((state) => state.user);
  const clearAuth = useRoastlyStore((state) => state.logout);

  // Signup returns `name`, but login and refresh return `username`.
  const name =
    user?.name ?? (user as { username?: string } | null)?.username ?? "";

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      // e.g. no refresh cookie: still clear the local session.
      console.error("Logout failed", error);
    } finally {
      clearAuth();
    }
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      color="transparent"
      sx={{ borderBottom: 1, borderColor: "divider" }}
    >
      <Toolbar>
        <Box
          component={RouterLink}
          to="/"
          sx={{
            display: "flex",
            alignItems: "center",
            mr: "auto",
            color: "inherit",
            textDecoration: "none",
            borderRadius: 1,
            "&:focus-visible": { outline: "2px solid", outlineOffset: 4 },
          }}
        >
          <Avatar
            variant="rounded"
            aria-hidden
            sx={{
              width: 32,
              height: 32,
              bgcolor: "#111",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.12)",
              fontWeight: 700,
            }}
          >
            R
          </Avatar>
          <Typography variant="h6" sx={{ ml: 1, fontWeight: 700 }}>
            Roastly
          </Typography>
        </Box>
        <IconButton
          color="inherit"
          onClick={toggleTheme}
          aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} theme`}
        >
          {mode === "dark" ? <LightMode /> : <DarkMode />}
        </IconButton>
        <Button component={RouterLink} to="/" color="inherit">
          Home
        </Button>
        <AccountPopover
          isAuthenticated={isAuthenticated}
          name={name}
          email={user?.email ?? ""}
          onLogout={handleLogout}
        />
      </Toolbar>
    </AppBar>
  );
};

export default Header;
