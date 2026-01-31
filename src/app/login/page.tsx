
"use client";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Login</h1>
      <button onClick={() => signIn("google")} style={{
        padding: "10px 20px",
        background: "blue",
        color: "white",
        borderRadius: 5
      }}>
        Login with Google
      </button>
    </div>
  );
}
