import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Link,
  Typography,
  useTheme,
} from "@mui/material";
import React, { useState } from "react";
import useFetchRoastCount from "../../../assets/Hooks/useFetchRoastCount";
import RecentRoastSkeleton from "../Skeleton/RecentRoastSkeleton";
import { useNavigate } from "react-router-dom";

interface SurvivalTipProps{
  text: string
}

const TIP_PREVIEW_LENGTH = 70;

const SurvivalTip = ({ text }: SurvivalTipProps) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > TIP_PREVIEW_LENGTH;
  const visibleText =
    isLong && !expanded
      ? `${text.slice(0, TIP_PREVIEW_LENGTH).trimEnd()}…`
      : text;

  return (
    <Typography
      variant="body2"
      color="text.secondary"
      sx={{ fontSize: "0.75rem", fontStyle: "italic", lineHeight: 1.6, mt: 1.5, opacity: 0.85 }}
    >
      &ldquo;{visibleText}&rdquo;
      {isLong && (
        <Link
          component="button"
          type="button"
          color="text.primary"
          aria-expanded={expanded}
          onClick={(event) => {
            event.stopPropagation(); // don't open the roast
            setExpanded(!expanded);
          }}
          sx={{ ml: 0.5, verticalAlign: "baseline", font: "inherit" }}
        >
          {expanded ? "Show less" : "Read more"}
        </Link>
      )}
    </Typography>
  );
};

export const RecentlyJudgedSection = () => {
  const theme = useTheme()
  const navigate = useNavigate();
  const { isLoading, isError, data, refetch } = useFetchRoastCount();
  const getScoreColor = (score: number) => {
    if (score >= 8) return "error.main";
    if (score >= 5) return "warning.main";
    return "success.main";
  };

  return (
    <Box sx={{ pt: 4 }}>
      {(isLoading || (data?.recentRoast?.length ?? 0) > 0) && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ textAlign: "center", mb: 3, letterSpacing: 1 }}
        >
          Recently Judged
        </Typography>
      )}
      {isLoading ? (
        <Grid container spacing={1.5}>
          {[0, 1, 2].map((key) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={key}>
              <RecentRoastSkeleton />
            </Grid>
          ))}
        </Grid>
      ) : isError && !data ? (
        <Alert
          severity="error"
          variant="outlined"
          action={
            <Button color="inherit" size="small" onClick={() => refetch()}>
              Retry
            </Button>
          }
        >
          Couldn't load recent roasts.
        </Alert>
      ) : (
        <Grid container spacing={1.5} justifyContent="center">
          {data?.recentRoast?.map((recent) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={recent.id} onClick={() => navigate(`/roast/${recent.id}`)}>
              <Box
                sx={{
                  border: `1px solid ${theme.palette.roast.border}`,
                  bgcolor: theme.palette.background.paper,
                  px: 3,
                  py: 2,
                  minHeight: 130,
                  height: "100%",
                  transition: "0.2s ease",
                  wordBreak: "break-word",
                  "&:hover": {
                    borderColor: theme.palette.roast.border,
                    transform: "translateY(-4px)",
                  },
                  justifyContent: "center",
                  cursor: "pointer"
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 2,
                    mb: 1,
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 600,
                      lineHeight: 1.4,
                      flex: 1,
                    }}
                  >
                    {recent.jobTitle}, {recent.experience} YOE
                  </Typography>

                  <Typography
                    sx={{
                      color: getScoreColor(Number(recent.roastScore)),
                      fontWeight: 700,
                      fontSize: "1.2rem",
                      flexShrink: 0,
                    }}
                  >
                    {Number(recent.roastScore).toFixed(1)}
                  </Typography>
                </Box>

                <Typography
                  sx={{
                    color: theme.palette.text.secondary,
                    fontStyle: "italic",
                    lineHeight: 1.6,
                  }}
                >
                  {recent.careerStatus}
                </Typography>

                {recent.survivalTip && <SurvivalTip text={recent.survivalTip} />}
              </Box>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};
