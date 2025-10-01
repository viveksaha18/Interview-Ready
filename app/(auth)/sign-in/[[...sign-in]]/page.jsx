// app/sign-in/page.tsx (Next.js App Router)
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-4 text-center text-2xl font-bold text-gray-900">
          Welcome Back
        </h1>
        <p className="mb-6 text-center text-sm text-gray-600">
          Sign in to your account
        </p>

        {/* Clerk Auth Component */}
        <SignIn
          appearance={{
            elements: {
              formButtonPrimary: "bg-indigo-600 hover:bg-indigo-700",
              card: "shadow-none border border-gray-200 rounded-lg",
            },
          }}
        />
      </div>
    </div>
  );
}
