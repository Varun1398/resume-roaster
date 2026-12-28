import {
  LogoutRounded,
  PersonOutlineRounded,
  PersonRounded,
} from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Popover,
  Stack,
  Typography,
} from "@mui/material";
import type { Theme } from "@mui/material/styles";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthModal from "../../AuthModal/AuthModal";

interface AccountPopoverProps {
  isAuthenticated: boolean;
  name: string;
  email: string;
  onLogout: () => void;
}

type AuthTab = "login" | "signup";

const avatarSx = {
  fontWeight: 700,
  bgcolor: (theme: Theme) => theme.palette.roast.avatar,
  color: (theme: Theme) => theme.palette.roast.buttonText,
};

const itemSx = { px: 2, py: 0.5 };
// MUI reserves a wide icon column by default; keep the icon next to its label.
const itemIconSx = { minWidth: 0, mr: 1.25, color: "inherit" };

const AccountPopover = ({
  isAuthenticated,
  name,
  email,
  onLogout,
}: AccountPopoverProps) => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [authTab, setAuthTab] = useState<AuthTab | null>(null);
  const isOpen = anchorEl !== null;
  const initial = isAuthenticated ? name.charAt(0).toUpperCase() : "";

  // Close the modal once login or signup succeeds.
  useEffect(() => {
    if (isAuthenticated) setAuthTab(null);
  }, [isAuthenticated]);

  const closePopover = () => setAnchorEl(null);

  const openAuthModal = (tab: AuthTab) => {
    closePopover();
    setAuthTab(tab);
  };

  return (
    <>
      <IconButton
        aria-label={
          isAuthenticated ? `Account menu for ${name}` : "Account menu"
        }
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={isOpen ? "account-popover" : undefined}
        onClick={(event) => setAnchorEl(event.currentTarget)}
      >
        <Avatar sx={{ ...avatarSx, width: 32, height: 32, fontSize: 16 }}>
          {initial || <PersonRounded />}
        </Avatar>
      </IconButton>

      <Popover
        id="account-popover"
        open={isOpen}
        anchorEl={anchorEl}
        onClose={closePopover}
        // Keep the page scrollbar visible; locking it makes the layout shift.
        disableScrollLock
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: {
            role: "dialog",
            "aria-label": "Account",
            sx: {
              mt: 0.5, // sits close under the avatar
              boxShadow: "0 12px 32px rgba(0,0,0,0.28)",
              width: 240,
              borderRadius: 3,
              border: (theme) => `1px solid ${theme.palette.roast.border}`,
              backgroundImage: (theme) => theme.palette.roast.surfaceGradient,
            },
          },
        }}
      >
        {isAuthenticated ? (
          <>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 2 }}>
              <Avatar sx={avatarSx}>{initial}</Avatar>
              <Box sx={{ minWidth: 0 }}>
                <Typography noWrap sx={{ fontWeight: 600 }}>
                  {name}
                </Typography>
                <Typography noWrap variant="body2" color="text.secondary">
                  {email}
                </Typography>
              </Box>
            </Box>
            <Divider />
            <List dense sx={{ py: 0.5 }}>
              <ListItemButton
                sx={itemSx}
                onClick={() => {
                  closePopover();
                  navigate("/profile");
                }}
              >
                <ListItemIcon sx={itemIconSx}>
                  <PersonOutlineRounded fontSize="small" />
                </ListItemIcon>
                <ListItemText primary="Profile" />
              </ListItemButton>
              <ListItemButton
                sx={{ ...itemSx, color: "error.main" }}
                onClick={() => {
                  closePopover();
                  onLogout();
                }}
              >
                <ListItemIcon sx={itemIconSx}>
                  <LogoutRounded fontSize="small" />
                </ListItemIcon>
                <ListItemText primary="Logout" />
              </ListItemButton>
            </List>
          </>
        ) : (
          <Box sx={{ p: 2 }}>
            <Typography sx={{ fontWeight: 700 }}>
              Welcome to Roastly
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Log in to get your resume roasted.
            </Typography>
            <Stack spacing={1}>
              <Button
                variant="contained"
                onClick={() => openAuthModal("login")}
                sx={{
                  bgcolor: (theme) => theme.palette.roast.button,
                  color: (theme) => theme.palette.roast.buttonText,
                  "&:hover": {
                    bgcolor: (theme) => theme.palette.roast.buttonHover,
                  },
                }}
              >
                Login
              </Button>
              <Button
                variant="outlined"
                color="inherit"
                onClick={() => openAuthModal("signup")}
              >
                Sign up
              </Button>
            </Stack>
          </Box>
        )}
      </Popover>

      {/* Mounted only while open, so it always starts on the chosen tab. */}
      {authTab && !isAuthenticated && (
        <AuthModal open initialTab={authTab} onClose={() => setAuthTab(null)} />
      )}
    </>
  );
};

export default AccountPopover;
