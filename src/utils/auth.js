import { useEffect, useState } from "react";
import { getCurrentUser, signIn, signOut } from "aws-amplify/auth";
import { Hub } from "aws-amplify/utils";

// Returns undefined while the session is being checked, then true or false.
export function useIsSignedIn() {
  const [isSignedIn, setIsSignedIn] = useState();

  useEffect(() => {
    let active = true;
    const check = () =>
      getCurrentUser().then(
        () => active && setIsSignedIn(true),
        () => active && setIsSignedIn(false)
      );

    check();
    const stopListening = Hub.listen("auth", check);
    return () => {
      active = false;
      stopListening();
    };
  }, []);

  return isSignedIn;
}

// Amplify 6 refuses to sign in over an existing session, so end that one first.
export async function signInUser(username, password) {
  try {
    return await signIn({ username, password });
  } catch (error) {
    if (error.name !== "UserAlreadyAuthenticatedException") throw error;
    await signOut();
    return signIn({ username, password });
  }
}
