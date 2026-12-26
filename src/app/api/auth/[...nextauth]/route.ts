import NextAuth from "next-auth";
import { authOptions, studyIsSetUp } from "@/lib/studyAuth";

const handler = studyIsSetUp ? NextAuth(authOptions) : () => new Response(null, { status: 404 });

export { handler as GET, handler as POST };
