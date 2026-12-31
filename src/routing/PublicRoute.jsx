import React from "react";
import { Route, Redirect } from "react-router-dom";
import { useIsSignedIn } from "../utils/auth";

const PrivateRoute = ({ component: Component, ...rest }) => {
  const isSignedIn = useIsSignedIn();

  // Wait for the session check before deciding where to send the user
  if (isSignedIn === undefined) return null;

  return (
    // Show the component only when the user is logged in
    // Otherwise, redirect the user to /signin page
    <Route
      {...rest}
      render={(props) =>
        isSignedIn ? <Component {...props} /> : <Redirect to="/login" />
      }
    />
  );
};

export default PrivateRoute;
