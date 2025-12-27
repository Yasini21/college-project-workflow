import { SignedIn, SignedOut, useAuth } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";

const Protected = ({ children }) => {
  const { isLoaded } = useAuth();

  if (!isLoaded) {
    return null; // wait for Clerk
  }

  return (
    <>
      <SignedIn>{children}</SignedIn>
      <SignedOut>
        <Navigate to="/login" replace />
      </SignedOut>
    </>
  );
};

export default Protected;
