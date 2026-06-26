"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

type RegisterProps = {
  initialTab?: "tourist" | "police";
};

export default function Register({ initialTab = "tourist" }: RegisterProps) {
  const [activeTab, setActiveTab] = useState<"tourist" | "police">(initialTab);
  const [formData, setFormData] = useState({
    name: "",
    region: "",
    phn_no: "",
    email: "",
    dob: "",
    gender: "",
    aadhar_no: "",
    password: "",
    tourist_id: "",
  });
  const [policeFormData, setPoliceFormData] = useState({
    name: "",
    region: "",
    phn_no: "",
    password: "",
  });
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePoliceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPoliceFormData({ ...policeFormData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const endpoint = activeTab === "tourist" ? "/api/tourist/register" : "/api/police/register";
    const body = activeTab === "tourist" ? formData : policeFormData;

    try {
      const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const contentType = res.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await res.json()
        : await res.text();

      if (!res.ok) {
        const message = typeof data === "object" ? data.message || JSON.stringify(data) : data;
        throw new Error(message || "Failed to register");
      }

      console.log("Registration successful:", data);
      router.push(activeTab === "tourist" ? "/department/dashboard" : "/police/dashboard");
    } catch (err) {
      console.error("Error:", err);
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    }
  };

  return (
    <div className="min-h-screen text-white flex flex-col">
      <Navbar />

      <div className="flex flex-col items-center justify-center flex-1 py-10">
        <h1 className="text-4xl font-bold mb-8">Register to Portal.</h1>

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
        <div className="p-8 rounded shadow-md w-full max-w-md bg-black bg-opacity-10">
          {error ? (
            <div className="mb-4 rounded border border-red-500 bg-red-100 px-4 py-3 text-red-700">
              {error}
            </div>
          ) : null}

          {activeTab === "tourist" ? (
            <form className="flex flex-col space-y-4" onSubmit={onSubmit}>
              <label className="flex flex-col">
                Name
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              <label className="flex flex-col">
                Region
                <input
                  type="text"
                  name="region"
                  required
                  value={formData.region}
                  onChange={handleChange}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              <label className="flex flex-col">
                Phone No
                <input
                  type="tel"
                  name="phn_no"
                  required
                  value={formData.phn_no}
                  onChange={handleChange}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              <label className="flex flex-col">
                Email
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              <label className="flex flex-col">
                Date of Birth
                <input
                  type="date"
                  name="dob"
                  required
                  value={formData.dob}
                  onChange={handleChange}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              <label className="flex flex-col">
                Gender
                <input
                  type="text"
                  name="gender"
                  required
                  value={formData.gender}
                  onChange={handleChange}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              <label className="flex flex-col">
                Aadhar No
                <input
                  type="text"
                  name="aadhar_no"
                  required
                  value={formData.aadhar_no}
                  onChange={handleChange}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              <label className="flex flex-col">
                Tourist ID
                <input
                  type="text"
                  name="tourist_id"
                  value={formData.tourist_id}
                  onChange={handleChange}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              <label className="flex flex-col">
                Password
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              <button type="submit" className="bg-white text-black px-6 py-2 rounded mt-4">
                Register as Tourist
              </button>
            </form>
          ) : (
            <form className="flex flex-col space-y-4" onSubmit={onSubmit}>
              <label className="flex flex-col">
                Name
                <input
                  type="text"
                  name="name"
                  required
                  value={policeFormData.name}
                  onChange={handlePoliceChange}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              <label className="flex flex-col">
                Region
                <input
                  type="text"
                  name="region"
                  required
                  value={policeFormData.region}
                  onChange={handlePoliceChange}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              <label className="flex flex-col">
                Phone No
                <input
                  type="tel"
                  name="phn_no"
                  required
                  value={policeFormData.phn_no}
                  onChange={handlePoliceChange}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              <label className="flex flex-col">
                Password
                <input
                  type="password"
                  name="password"
                  required
                  value={policeFormData.password}
                  onChange={handlePoliceChange}
                  className="p-2 rounded text-white border border-white opacity-50"
                />
              </label>

              <button type="submit" className="bg-white text-black px-6 py-2 rounded mt-4">
                Register as Police
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
