import { Visibility, VisibilityOff } from "@mui/icons-material";
import { IconButton, InputAdornment, Stack, TextField } from "@mui/material";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import type { useLoginHook } from "../../assets/Hooks/useLogin";

interface LoginFormData {
  email: string;
  password: string;
}
interface LoginFormProps{
  userLogin: ReturnType<typeof useLoginHook>
}

const LoginForm = ({userLogin}: LoginFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();


  const onSubmit = (data: LoginFormData) => {
    return userLogin.mutateAsync(data)
  };
  const [showPassword, setShowPassword] = useState<boolean>(true)

  return (
    <form id="login-form" onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2.5}>
        <TextField
          fullWidth
          label="Email address"
          placeholder="Enter your email address"
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email address",
            },
          })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        <TextField
          fullWidth
          label="Password"
          placeholder="Enter your password"
          type="password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            },
          })}
          error={!!errors.password}
          helperText={errors.password?.message}
        />
      </Stack>
    </form>
  );
};

export default LoginForm;
