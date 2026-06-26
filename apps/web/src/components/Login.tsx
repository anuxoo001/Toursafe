"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; // ✅ imported
import Navbar from "@/components/Navbar";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000";

export default function Login() {
  const [activeTab, setActiveTab] = useState<"tourist" | "police">("tourist");
  const [email, setEmail] = useState("");
  const [policeId, setPoliceId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter(); // ✅ initialize router here

  const sendJsonRequest = async (url: string, payload: object) => {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const contentType = res.headers.get("content-type") || "";
    const data = contentType.includes("application/json") ? await res.json() : await res.text();

    if (!res.ok) {
      const message = typeof data === "object" ? data.message || JSON.stringify(data) : data;
      throw new Error(message || "Request failed");
    }

    return data;
  };

  const handleTouristLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const data = await sendJsonRequest(`${API_BASE_URL}/api/tourist/login`, {
        email,
        password,
      });

      console.log("Login successful:", data);
      router.push("/department/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    }
  };

  const handlePoliceLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const data = await sendJsonRequest(`${API_BASE_URL}/api/police/login`, {
        policeId,
        password,
      });

      console.log("Police login successful:", data);
      router.push("/police/dashboard");
    } catch (err) {
      console.error("Police login error:", err);
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    }
  };

  return (
    <div className="min-h-screen text-white flex flex-col">
      <Navbar />

      <div className="flex flex-col items-center justify-center flex-1 py-10">
        <h1 className="text-4xl font-bold mb-8">Login to Portal.</h1>

        {/* Tabs */}
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => setActiveTab("tourist")}
            className={`px-6 py-2 rounded ${
              activeTab === "tourist" ? "bg-white text-black" : "bg-white-700"
            }`}
          >
            Tourist Department
          </button>
          <button
            onClick={() => setActiveTab("police")}
            className={`px-6 py-2 rounded ${
              activeTab === "police" ? "bg-white text-black" : "bg-white-700"
            }`}
          >
            Police Department
          </button>
        </div>

        {/* Form Container */}
        <div className="p-8 rounded shadow-md w-full max-w-md">
          {activeTab === "tourist" ? (
            <form className="flex flex-col space-y-4" onSubmit={handleTouristLogin}>
              <label className="flex flex-col">
                Email
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              <label className="flex flex-col">
                Password
                <input
                  type="password"
                  name="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              {error && <p className="text-red-400">{error}</p>}

              <button type="submit" className="bg-white text-black px-6 py-2 rounded mt-4">
                Login as Tourist
              </button>
            </form>
          ) : (
            <form className="flex flex-col space-y-4" onSubmit={handlePoliceLogin}>
              <label className="flex flex-col">
                Police ID
                <input
                  type="text"
                  name="policeId"
                  required
                  value={policeId}
                  onChange={(e) => setPoliceId(e.target.value)}
                  className="p-2 rounded text-white border border-white opacity-60"
                />
              </label>

              <label className="flex flex-col">
                Password
                <input
                  type="password"
                  name="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="p-2 rounded text-white border border-white opacity-60"
                />
              </label>

              {error && <p className="text-red-400">{error}</p>}

              <button type="submit" className="bg-white text-black px-6 py-2 rounded mt-4">
                Login as Police
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
