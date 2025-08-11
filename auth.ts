import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { mock } from "node:test";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      // e.g. domain, username, password, 2FA token, etc.
      credentials: {
        email: {
          type: "email",
          label: "Email",
          placeholder: "",
        },
        password: {
          type: "password",
          label: "Password",
          placeholder: "",
        },
      },
      authorize: async (credentials) => {
        let user = null;

        const mockUser = {
          id: "1",
          name: "inan",
          email: "aa@aa.aa",
        };

        if (credentials.email === mockUser.email) {
          user = mockUser;
        }

        // // logic to salt and hash password
        // const pwHash = saltAndHashPassword(credentials.password);

        // // logic to verify if the user exists
        // user = await getUserFromDb(credentials.email, pwHash);

        if (!user) {
          // No user found, so this is their first attempt to login
          // Optionally, this is also the place you could do a user registration
          throw new Error("Invalid credentials.");
        }

        // return user object with their profile data
        return user;
      },
    }),
  ],
});
