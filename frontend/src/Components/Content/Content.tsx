import { Avatar, Box, Button, Container, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { CloudUpload } from "@mui/icons-material";
import HeroSection from "./HeroSection/HeroSection";
import Upload from "./HeroSection/Buttons/Upload";
import SocialProof from "./HeroSection/SocialProof/SocialProof";
import Steps from "./MiddleSection/Steps";
import useUploadResume from "../../assets/Hooks/useUploadResume";
import { useRoastlyStore } from "../../app/roastlyStore";
import AuthModal from "../AuthModal/AuthModal";
const Content = () => {
  const uploadMutation = useUploadResume();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const isAuthenticated = useRoastlyStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) {
      setIsAuthModalOpen(false);
    }
    if (isAuthenticated && selectedFile) {
      const formData = new FormData();
      formData.append("file", selectedFile);
      uploadMutation.mutate(formData);
      setSelectedFile(null);
    }
  }, [isAuthenticated, selectedFile]);

  const handleSelectedFile = (file: File) => {
    setSelectedFile(file);
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "55vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container maxWidth="md">
        <Box textAlign="center">
          {/* HeroSection */}
          <HeroSection />

          {/* Dropzone section */}
          <Upload
            showLoader={uploadMutation.isPending}
            showSnackBar={uploadMutation.openSnackBar}
            onClose={uploadMutation.closeSnackBar}
            errorMsg={
              uploadMutation.error?.response?.data?.detail ??
              "Upload failed. Please try again."
            }
            onUploadRequest={handleSelectedFile}
          />

          {/* Social Proof */}
          <SocialProof />
        </Box>
        {/* Auth Modal */}
        <AuthModal
          open={isAuthModalOpen}
          onClose={() => {
            setIsAuthModalOpen(false);
            // Don't upload this file on a later login from the navbar.
            setSelectedFile(null);
          }}
        />
      </Container>
    </Box>
  );
};

export default Content;
