import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { getCurrentUser } from "aws-amplify/auth";
import App from "./App";

vi.mock("aws-amplify/auth", () => ({
  getCurrentUser: vi.fn(),
  signIn: vi.fn(),
  signOut: vi.fn(),
  signUp: vi.fn(),
  confirmSignUp: vi.fn(),
}));

function openPage(path) {
  window.history.pushState({}, "", path);
  render(<App />);
}

test("shows the sign up form to a visitor", async () => {
  getCurrentUser.mockRejectedValue(new Error("not signed in"));
  openPage("/");
  expect(screen.getByRole("heading", { name: "Sign Up" })).toBeInTheDocument();
  expect(await screen.findByText("Log In")).toBeInTheDocument();
});

test("sends a visitor from /home to /login", async () => {
  getCurrentUser.mockRejectedValue(new Error("not signed in"));
  openPage("/home");
  await waitFor(() => expect(window.location.pathname).toBe("/login"));
});

test("shows the cards to a signed-in user", async () => {
  getCurrentUser.mockResolvedValue({ username: "monkey" });
  openPage("/home");
  expect(
    await screen.findByText("What is the funniest moment you can think of?")
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/home");
  expect(screen.getByText("Sign Out")).toBeInTheDocument();
});
