// app/sign-up/page.tsx (Next.js App Router)
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-4 text-center text-2xl font-bold text-gray-900">
          Create an Account
        </h1>
        <p className="mb-6 text-center text-sm text-gray-600">
          Join us and get started
        </p>

        {/* Clerk Auth Component */}
        <SignUp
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
