// one helper, so each endpoint stays short and we don't repeat the same JSON shape
const post = (tag, summary, example, responses) => ({
  post: {
    tags: [tag],
    summary,
    requestBody: {
      required: true,
      content: { "application/json": { schema: { type: "object" }, example } },
    },
    responses: Object.fromEntries(
      Object.entries(responses).map(([code, description]) => [
        code,
        { description },
      ]),
    ),
  },
});

export default {
  openapi: "3.0.3",
  info: {
    title: "EventFlow API",
    version: "1.0.0",
    description: "Backend API for the EventFlow event management platform.",
  },
  paths: {
    "/api/health": {
      get: {
        tags: ["System"],
        summary: "Check the API is running",
        responses: { 200: { description: "API is up" } },
      },
    },
    "/api/auth/register": post(
      "Auth",
      "Create a participant or organizer account",
      {
        name: "Ram Yadav",
        email: "ram@gmail.com",
        password: "test12345",
        role: "organizer",
        organizationName: "Herald College",
      },
      {
        201: "Account created and welcome email sent",
        400: "Missing or invalid details",
        409: "Email already registered",
      },
    ),
    "/api/auth/login": post(
      "Auth",
      "Log in and get a token",
      { email: "ram@gmail.com", password: "test12345", remember: false },
      {
        200: "Returns token and user",
        400: "Email and password required",
        401: "Wrong email or password",
        403: "Account disabled",
      },
    ),
    "/api/auth/google": post(
      "Auth",
      "Sign in or sign up with Google",
      { credential: "ID token from the Google button", role: "participant" },
      {
        200: "Returns token and user",
        401: "Google sign-in failed",
        403: "Account disabled",
      },
    ),
    "/api/auth/forgot-password": post(
      "Password",
      "Step 1: email a 6-digit code",
      { email: "ram@gmail.com" },
      { 200: "Code sent if the email is registered", 400: "Email required" },
    ),
    "/api/auth/verify-code": post(
      "Password",
      "Step 2: check the code",
      { email: "ram@gmail.com", code: "123456" },
      { 200: "Code is correct", 400: "Wrong or expired code" },
    ),
    "/api/auth/reset-password": post(
      "Password",
      "Step 3: set a new password",
      { email: "ram@gmail.com", code: "123456", password: "newpass123" },
      { 200: "Password changed", 400: "Wrong code or password too short" },
    ),
  },
};
