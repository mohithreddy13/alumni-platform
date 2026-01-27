import NextAuth, { NextAuthOptions } from "next-auth";
import LinkedInProvider from "next-auth/providers/linkedin";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export const authOptions: NextAuthOptions = {
    providers: [
        // LinkedIn OAuth Provider
        LinkedInProvider({
            clientId: process.env.LINKEDIN_CLIENT_ID || "",
            clientSecret: process.env.LINKEDIN_CLIENT_SECRET || "",
            authorization: {
                params: { scope: "openid profile email" }
            }
        }),

        // Google OAuth Provider (bonus - commonly requested)
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        }),

        // Email/Password Provider (existing flow)
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Please enter email and password");
                }

                await connectDB();

                const user = await User.findOne({ email: credentials.email });

                if (!user) {
                    throw new Error("No user found with this email");
                }

                const isPasswordValid = await bcrypt.compare(
                    credentials.password,
                    user.password
                );

                if (!isPasswordValid) {
                    throw new Error("Invalid password");
                }

                return {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    role: user.role,
                };
            }
        })
    ],

    callbacks: {
        async signIn({ user, account, profile }) {
            // Handle OAuth sign-in (LinkedIn/Google)
            if (account?.provider === "linkedin" || account?.provider === "google") {
                await connectDB();

                // Check if user exists
                let existingUser = await User.findOne({ email: user.email });

                if (!existingUser) {
                    // Create new user from OAuth
                    const newUserData = {
                        name: user.name || 'OAuth User',
                        email: user.email || '',
                        password: await bcrypt.hash(Math.random().toString(36), 10), // Random password for OAuth users
                        role: "alumni" as const, // Default role for OAuth users
                        provider: account.provider,
                        skills: [] as string[],
                        interests: [] as string[],
                        availableForMentorship: false
                    };
                    existingUser = await User.create(newUserData);
                }

                return true;
            }
            return true;
        },

        async jwt({ token, user, account }) {
            if (user) {
                token.id = user.id;
                token.role = (user as { role?: string }).role || "alumni";
            }
            if (account) {
                token.provider = account.provider;
            }
            return token;
        },

        async session({ session, token }) {
            if (session.user) {
                (session.user as { id?: string }).id = token.id as string;
                (session.user as { role?: string }).role = token.role as string;
                (session.user as { provider?: string }).provider = token.provider as string;
            }
            return session;
        }
    },

    pages: {
        signIn: "/login",
        error: "/login",
    },

    session: {
        strategy: "jwt",
    },

    secret: process.env.NEXTAUTH_SECRET || "your-secret-key-change-in-production",
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
