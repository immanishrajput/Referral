"use client";
import { useState, useEffect } from "react";
import "./globals.css";

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    store_name: "",
    referral_code: "",
  });
  const [isReferralFromQuery, setIsReferralFromQuery] = useState(false);
  const [error, setError] = useState(""); 
  const [success, setSuccess] = useState(""); 

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const referral = params.get("refer");
    if (referral) {
      setFormData((prev) => ({ ...prev, referral_code: referral }));
      setIsReferralFromQuery(true);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "referral_code" && isReferralFromQuery) return;

    setFormData({
      ...formData,
      [name]: value,
    });
    setError(""); 
    setSuccess(""); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("user_token");
      const res = await fetch("https://partnerback.kdscrm.com/api/refral", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess("✅ Partner registered successfully!");
        setFormData({
          name: "",
          phone: "",
          email: "",
          store_name: "",
          referral_code: isReferralFromQuery ? formData.referral_code : "",
        });
        localStorage.setItem("newPartnerAdded", "true");
      } else {
        setError(data.message || "❌ Registration failed");
      }
    } catch (err) {
      setError("❌ Network error, please try again");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-500">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-2xl text-center font-bold text-gray-900 mt-1">
          Welcome back
        </h1>
        <h2 className="text-gray-500 text-center text-sm">
          Please enter your details
        </h2>

        <form
          className="mt-6 space-y-4"
          autoComplete="off"
          onSubmit={handleSubmit}
        >
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full px-4 py-2 border border-gray-500 text-black rounded-lg"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className="w-full px-4 py-2 border border-gray-500 text-black rounded-lg"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-500 text-black rounded-lg"
            />
          </div>

          {/* Organisation */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Organisation Name
            </label>
            <input
              type="text"
              name="store_name"
              value={formData.store_name}
              onChange={handleChange}
              placeholder="Enter your organisation name"
              className="w-full px-4 py-2 border border-gray-500 text-black rounded-lg"
            />
          </div>

          {/* Referral */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Referral Code
            </label>
            <input
              type="text"
              name="referral_code"
              value={formData.referral_code}
              onChange={handleChange}
              placeholder="Enter referral code"
              className={`w-full px-4 py-2 border text-black rounded-lg ${
                error ? "border-red-500" : "border-gray-500"
              } ${isReferralFromQuery ? "bg-gray-200 cursor-not-allowed" : ""}`}
              readOnly={isReferralFromQuery}
            />
            {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
          </div>

          {/* Success message */}
          {success && (
            <p className="text-green-600 text-sm text-center">{success}</p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
