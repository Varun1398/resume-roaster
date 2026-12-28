import { Box, Skeleton } from "@mui/material";

// Same box and rows as a loaded card: title + score, status, survival tip.
const RecentRoastSkeleton = () => (
  <Box
    sx={{
      border: (theme) => `1px solid ${theme.palette.roast.border}`,
      bgcolor: "background.paper",
      px: 3,
      py: 2,
      minHeight: 130,
      height: "100%",
    }}
  >
    <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2, mb: 1 }}>
      <Skeleton variant="text" width="60%" height={24} />
      <Skeleton variant="text" width={32} height={24} />
    </Box>
    <Skeleton variant="text" width="80%" height={24} />
    <Box sx={{ mt: 1.5 }}>
      <Skeleton variant="text" width="100%" height={19} />
      <Skeleton variant="text" width="45%" height={19} />
    </Box>
  </Box>
);

export default RecentRoastSkeleton;
