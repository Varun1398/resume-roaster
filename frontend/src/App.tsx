import { lazy, Suspense, useState } from "react";
import { Routes, Route } from "react-router-dom";
import FallbackLoader from "./Components/Loader/FallbackLoader";
import Layout from "./Components/Layout/Layout";
const RoastResult = lazy(() => import("./Components/RoastResults/RoastResult"));
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import RoastHome from "./Components/RoastHome/RoastHome";
import ProfilePlaceholder from "./Components/Profile/ProfilePlaceholder";
import { AuthInitializer } from "./Components/AuthInitializer";
import { useRoastlyStore } from "./app/roastlyStore";

function AppContent() {
  const isInitializing = useRoastlyStore((state) => state.isInitializing);

  if (isInitializing) {
    return <FallbackLoader />;
  }
  return (
    <Suspense fallback={<FallbackLoader />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<RoastHome />} />
          <Route path="/roast/:roastId" element={<RoastResult />} />
          <Route path="/profile" element={<ProfilePlaceholder />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

function App() {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <AuthInitializer />
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;
