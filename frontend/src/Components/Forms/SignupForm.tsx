import { Stack, TextField } from "@mui/material";
import React from "react";
import { useForm } from "react-hook-form";
import { useSignup } from "../../assets/Hooks/useSignup";
import type { SignupReqData } from "../../assets/Api/apiUtils";

interface SignupFormProps{
  userSignup: ReturnType<typeof useSignup>
}


const SignupForm = ({userSignup}: SignupFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupReqData>();
  const onSubmit = (data: SignupReqData) => {
    return userSignup.mutateAsync(data)
  };
  return (
    <form id="signup-form" onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2.5}>
        <TextField
          fullWidth
          label="Username"
          placeholder="Enter your name"
          type="text"
          {...register("name", {
            required: "Username is required",
          })}
          error={!!errors.name}
          helperText={errors.name?.message}
        />
        <TextField
          fullWidth
          label="Email"
          placeholder="Enter your Email"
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
          placeholder="Enter your Password"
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

export default SignupForm;
