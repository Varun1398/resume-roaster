import { Box, Skeleton } from "@mui/material";

// Mirrors the loaded layout (three overlapping avatars + label) to avoid a jump.
const SocialProofSkeleton = () => (
  <Box display="flex" justifyContent="center" alignItems="center" gap={1.5}>
    <Box display="flex">
      {[0, 1, 2].map((key) => (
        <Skeleton
          key={key}
          variant="circular"
          width={40}
          height={40}
          sx={{ ml: key === 0 ? 0 : -1 }}
        />
      ))}
    </Box>
    <Skeleton variant="text" width={140} height={24} />
  </Box>
);

export default SocialProofSkeleton;
