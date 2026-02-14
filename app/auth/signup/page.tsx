import { SignupForm } from '@/components/auth/signup-form';

export default function SignupPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-red-50 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Valentine</h1>
          <p className="text-muted-foreground">Create your account to start celebrating love</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <SignupForm />
        </div>
      </div>
    </main>
  );
}
