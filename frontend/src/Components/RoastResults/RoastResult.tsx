import React from "react";
import RoastHeader from "./RoastHeader/RoastHeader";
import { Container, Skeleton, Typography } from "@mui/material";
import RoastScore from "./RoastScore/RoastScore";
import RoastHighlight from "./RoastHighlight/RoastHighlight";
import RoastCategories from "./RoastCategories/RoastCategories";
import RoastShare from "./RoastShare/RoastShare";
import { Navigate, useParams } from "react-router-dom";
import { useGetRoastById } from "../../assets/Hooks/useGetRoastById";
import RoastResultSkeleton from "./Skeleton/RoastResultSkeleton";
import ErrorPage from "../Error/ErrorPage";

const RoastResult = () => {
  const { roastId } = useParams();
  const { data, isLoading, isError, refetch, error } = useGetRoastById(roastId);
  const roast = data?.data?.roast;
  if (isLoading) {
    return <RoastResultSkeleton />;
  }
  if (isError) {
    return <ErrorPage error={error} onRetry={() => refetch()}/>;
  }
  if (!roast) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h5" fontWeight={600}>
          No Roast Found
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 2 }}>
          We couldn't find a roast associated with this ID.
        </Typography>
      </Container>
    );
  }
  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <RoastHeader name={roast.name} jobTitle={roast.jobTitle} />
      <RoastScore score={roast.roastScore} careerStatus={roast.careerStatus} />
      <RoastHighlight roastHighlight={roast.summary} />
      {roast?.categories.map((category, index) => (
        <RoastCategories
          key={index}
          category={category}
          lastCategory={index === roast.categories.length - 1}
        />
      ))}
      <RoastShare />
    </Container>
  );
};

export default RoastResult;
