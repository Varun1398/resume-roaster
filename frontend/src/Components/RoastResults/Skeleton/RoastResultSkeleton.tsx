import { Box, Container, Skeleton, Stack, useTheme } from "@mui/material";

const RoastResultSkeleton = () => {
  const theme = useTheme();

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      {/* Header skeleton */}
      <Box sx={{ mb: 6 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Skeleton variant="rounded" width={40} height={40} />

          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" width="35%" height={30} />
            <Skeleton variant="text" width="25%" height={22} />
          </Box>
        </Stack>

        <Skeleton variant="rectangular" sx={{ mt: 3 }} height={1} />
      </Box>

      {/* Score skeleton */}
      <Box sx={{ textAlign: "center", py: 2 }}>
        <Skeleton variant="text" width={180} height={24} sx={{ mx: "auto" }} />

        <Skeleton
          variant="text"
          width={160}
          height={120}
          sx={{ mx: "auto", mt: 2 }}
        />

        <Skeleton variant="text" width={35} height={24} sx={{ mx: "auto" }} />

        <Skeleton variant="text" width={180} height={28} sx={{ mx: "auto" }} />

        <Skeleton
          variant="rectangular"
          width="75%"
          height={1}
          sx={{ mx: "auto", mt: 5 }}
        />
      </Box>

      {/* Highlight skeleton */}
      <Box sx={{ py: 4 }}>
        <Box
          sx={{
            maxWidth: "75%",
            mx: "auto",
            pl: 3,
            borderLeft: `4px solid ${theme.palette.divider}`,
          }}
        >
          <Skeleton variant="text" width="100%" height={24} />
          <Skeleton variant="text" width="95%" height={24} />
          <Skeleton variant="text" width="80%" height={24} />
          <Skeleton variant="text" width="65%" height={24} />
        </Box>

        <Skeleton
          variant="rectangular"
          width="75%"
          height={1}
          sx={{ mx: "auto", mt: 5 }}
        />
      </Box>

      {/* Categories skeleton */}
      {[1, 2, 3].map((item) => (
        <Box key={item} sx={{ py: 4 }}>
          <Box sx={{ maxWidth: "75%", pl: 3, mx: "auto" }}>
            {/* Skill name and score */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                gap: 2,
                alignItems: "center",
                mb: 2,
              }}
            >
              <Skeleton variant="text" width="40%" height={24} />
              <Skeleton variant="text" width="15%" height={24} />
            </Box>

            {/* Progress bar */}
            <Skeleton
              variant="rectangular"
              width="100%"
              height={3}
              sx={{ mb: 3 }}
            />

            {/* Roast description */}
            <Skeleton variant="text" width="100%" height={18} />
            <Skeleton variant="text" width="95%" height={18} />
            <Skeleton variant="text" width="85%" height={18} />
            <Skeleton variant="text" width="65%" height={18} />
          </Box>

          {/* Divider */}
          <Skeleton
            variant="rectangular"
            width="75%"
            height={1}
            sx={{ mx: "auto", mt: 5 }}
          />
        </Box>
      ))}

      {/* Share skeleton */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          textAlign: "center",
          py: 2,
        }}
      >
        <Box sx={{ maxWidth: "75%", pl: 3, mx: "auto" }}>
          {/* Roast Another button */}
          <Skeleton
            variant="rounded"
            width={200}
            height={50}
            sx={{ mx: "auto" }}
          />

          {/* Share Your Fate text */}
          <Skeleton
            variant="text"
            width={180}
            height={28}
            sx={{ mx: "auto", mt: 4, mb: 2 }}
          />

          {/* Social sharing buttons */}
          <Stack direction="row" gap={2} justifyContent="center">
            <Skeleton variant="rounded" width={130} height={42} />
            <Skeleton variant="rounded" width={150} height={42} />
          </Stack>
        </Box>
      </Box>
    </Container>
  );
};

export default RoastResultSkeleton;
