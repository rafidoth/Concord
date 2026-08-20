import { Auth0Client } from "@auth0/nextjs-auth0/server";

export const auth0 = new Auth0Client({
  authorizationParameters: {
    // The scope determines what information you request from Auth0.
    // 'offline_access' is required to get a Refresh Token!
    scope: "openid profile email offline_access",
    // The audience is required to get an Access Token in JWT format
    audience: process.env.AUTH0_AUDIENCE
  }
});
