import { useState } from "react";
import { Button, Input } from "@/components/ui"; // Adjust the import based on your UI library
import { requestReset } from "@/backend/auth/forgot-password/controller"; // Adjust the import path as necessary

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await requestReset(email);
      if (response.success) {
        setMessage("Reset link sent to your email.");
      } else {
        setMessage("Error: " + response.message);
      }
    } catch (error) {
      setMessage("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Forgot Password</h1>
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="mb-4"
        />
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Sending..." : "Send Reset Link"}
        </Button>
      </form>
      {message && <p className="mt-4 text-center">{message}</p>}
    </div>
  );
}