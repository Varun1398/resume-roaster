import { InputRounded, PersonAddAlt1Rounded } from "@mui/icons-material";
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import React, { useMemo, useState } from "react";
import LoginForm from "../Forms/LoginForm";
import SignupForm from "../Forms/SignupForm";
import { useLoginHook } from "../../assets/Hooks/useLogin";
import { useSignup } from "../../assets/Hooks/useSignup";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  initialTab?: "login" | "signup";
}

const AuthModal = ({ open, onClose, initialTab = "login" }: AuthModalProps) => {
  const [selected, setSelected] = useState<string>(initialTab);
  const userLogin = useLoginHook();
  const userSignup = useSignup();

  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newSelected: string,
  ) => {
    if (newSelected !== null) {
      setSelected(newSelected);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
            backgroundColor: (theme) => `${theme.palette.background.paper}`,
            color: (theme) => `${theme.palette.background.default}`,
            border: (theme) => `1px solid ${theme.palette.roast.border}`,
            backgroundImage: (theme) => theme.palette.roast.surfaceGradient,
            boxShadow: 8,
            overflow: "hidden",
          },
        },
      }}
    >
      <ToggleButtonGroup
        exclusive
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 2,
          border: "none",
          px: 3,
          pt: 3,
          "& .MuiToggleButtonGroup-grouped": {
            border: "none",
            borderRadius: 2,
          },
        }}
        value={selected}
        onChange={handleChange}
      >
        <ToggleButton
          size="small"
          value={"login"}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
            px: 2,
            py: 1,
            textTransform: "none",
            borderRadius: 2,
          }}
        >
          <InputRounded sx={{ fontSize: 16 }} />
          Login
        </ToggleButton>
        <ToggleButton
          size="small"
          value={"signup"}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
            px: 2,
            py: 1,
            textTransform: "none",
            borderRadius: 2,
          }}
        >
          <PersonAddAlt1Rounded sx={{ fontSize: 16 }} />
          Signup
        </ToggleButton>
      </ToggleButtonGroup>
      <DialogContent
        sx={{
          px: 3,
          pt: 3,
          pb: 3,
        }}
      >
        {/* Your login/signup form will go here */}
        {selected === "login" ? (
          <LoginForm userLogin={userLogin} />
        ) : (
          <SignupForm userSignup={userSignup} />
        )}
      </DialogContent>
      <DialogActions
        sx={{
          px: 3,
          pb: 3,
        }}
      >
        <Button
          type="submit"
          fullWidth
          variant="contained"
          form={selected === "login" ? "login-form" : "signup-form"}
          disabled={
            selected === "login" ? userLogin.isPending : userSignup.isPending
          }
          sx={{
            py: 1.4,
            borderRadius: 2,
            fontWeight: 600,
            backgroundColor: (theme) => theme.palette.roast.button,
            color: (theme) => theme.palette.roast.buttonText,
            "&:hover": {
              backgroundColor: (theme) => theme.palette.roast.buttonHover,
            },
          }}
        >
          {selected === "login" ? (
            userLogin.isPending ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              "Login"
            )
          ) : userSignup.isPending ? (
            <CircularProgress size={22} color="inherit" />
          ) : (
            "Signup"
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AuthModal;
