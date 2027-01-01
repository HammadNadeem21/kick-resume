// import type { NextAuthOptions } from "next-auth";
// import GoogleProvider from "next-auth/providers/google";

// import CredentialsProvider from "next-auth/providers/credentials";

// export const options: NextAuthOptions = {
//   providers: [
//     CredentialsProvider({
//       name: "Credentials",
//       credentials: {
//         username: {
//           label: "Email",
//           type: "email",
//           placeholder: "Your email",
//         },
//         password: {
//           label: "Password",
//           type: "password",
//           placeholder: "Your password",
//         },
//       },
//       async authorize(credentials) {
//         //  Email format validation
//         const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
//         if (!emailRegex.test(credentials?.username || "")) {
//           throw new Error("Only Gmail addresses are allowed.");
//         }

//         //  Hardcoded user for testing
//         const user = { id: "42", email: "hammad@gmail.com", password: "1234" };

//         if (
//           credentials?.username === user.email &&
//           credentials?.password === user.password
//         ) {
//           return user;
//         } else {
//           throw new Error("Invalid credentials.");
//         }
//       },
//     }),

//     GoogleProvider({
//       clientId: process.env.GOOGLE_CLIENT_ID as string,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
//     }),
//   ],
// };

import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectToDatabase } from "@/lib/mongodb";
import User from "../../../../../models/user";
import bcrypt from "bcryptjs";

import { Session } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      name?: string | null;
      email?: string | null;
      image?: string | null;
      _id?: string;
    };
  }
}

export const options: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "Your email",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "Your password",
        },
      },
      async authorize(credentials) {
        const email = credentials?.email;
        const password = credentials?.password;

        if (!email || !password) {
          throw new Error("Email and Password required");
        }

        // ✅ Gmail-only validation
        const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
        if (!emailRegex.test(email)) {
          throw new Error("Only Gmail addresses are allowed.");
        }

        // ✅ Connect to DB
        await connectToDatabase();

        // ✅ Check if user exists
        const user = await User.findOne({ email });

        if (!user) {
          // ❌ If user doesn't exist, throw error (No auto-signup)
          throw new Error("No account found with this email. Please sign up first.");
        }

        // ✅ Check password
        const isValid = await bcrypt.compare(password, user.password);

        if (!isValid) {
          throw new Error("Invalid password.");
        }

        return { id: user._id.toString(), email: user.email };
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      httpOptions: {
        timeout: 10000,
      }
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        const { email, name } = user;
        await connectToDatabase();

        let existingUser = await User.findOne({ email });

        if (!existingUser) {
          // ✅ Create new user with 25 credits
          existingUser = await User.create({
            email,
            name,
            credits: 25,
          });
        }

        // ✅ Store MongoDB user ID in user object
        user.id = existingUser._id.toString();
      }

      return true;
    },

    async jwt({ token, user }) {
      // ✅ Set _id in token (from Google or Credentials)
      if (user) {
        token._id = user.id;
      }
      return token;
    },

    async session({ session, token }) {
      // ✅ Attach MongoDB _id to session
      if (token && session.user) {
        session.user._id = token._id as string;
      }
      return session;
    },
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/auth/login",
    error: "/auth/login"
  }
};
