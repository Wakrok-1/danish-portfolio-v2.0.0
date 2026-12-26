import "server-only";
import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

/**
 * Login for my private study page. Everything secret is in environment variables, never in this repo:
 * GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, NEXTAUTH_SECRET, STUDY_EMAIL and STUDY_NOTES.
 */
const { GOOGLE_CLIENT_ID = "", GOOGLE_CLIENT_SECRET = "", NEXTAUTH_SECRET = "", STUDY_EMAIL = "" } = process.env;

/** Something is missing: the page and the login do not exist (404) */
export const studyIsSetUp = Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET && NEXTAUTH_SECRET && STUDY_EMAIL);

const clean = (email: string) => email.trim().toLowerCase();
export const isMe = (email?: string | null) => Boolean(email && STUDY_EMAIL) && clean(email!) === clean(STUDY_EMAIL);

export const authOptions: NextAuthOptions = {
  secret: NEXTAUTH_SECRET,
  providers: [GoogleProvider({ clientId: GOOGLE_CLIENT_ID, clientSecret: GOOGLE_CLIENT_SECRET })],
  session: { strategy: "jwt", maxAge: 7 * 24 * 60 * 60 },
  pages: { signIn: "/study", error: "/study" },
  callbacks: {
    /** Google must have checked the address, and it must be mine */
    signIn: ({ profile }) => (profile as { email_verified?: boolean } | undefined)?.email_verified === true && isMe(profile?.email),
  },
};
