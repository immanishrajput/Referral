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
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const referral = params.get("refer");
    if (referral) {
      setFormData((prev) => ({ ...prev, referral_code: referral }));
      setIsReferralFromQuery(true);
    }
  }, []);

  // ✅ Regex rules
  const nameRegex = /^[A-Za-z\s]*$/; // only alphabets + space
  const phoneRegex = /^[0-9]{0,10}$/; // max 10 digits
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // ✅ OnChange with live validation
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "referral_code" && isReferralFromQuery) return;

    let newValue = value;
    let fieldError = "";

    if (name === "name") {
      if (!nameRegex.test(value)) {
        fieldError = "Only alphabets allowed";
      }
    }

    if (name === "phone") {
      if (!phoneRegex.test(value)) {
        fieldError = "Phone must be 10 digits";
      }
      // remove non-numeric chars
      newValue = value.replace(/\D/g, "").slice(0, 10);
    }

    if (name === "email") {
      if (value && !emailRegex.test(value)) {
        fieldError = "Invalid email address";
      }
    }

    setFormData({
      ...formData,
      [name]: newValue,
    });

    setErrors({
      ...errors,
      [name]: fieldError,
    });
    setSuccess("");
  };

  // ✅ Submit validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    else if (!nameRegex.test(formData.name))
      newErrors.name = "Full name should only contain alphabets";

    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[0-9]{10}$/.test(formData.phone))
      newErrors.phone = "Phone number must be exactly 10 digits";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!emailRegex.test(formData.email))
      newErrors.email = "Please enter a valid email address";

    if (!formData.store_name.trim())
      newErrors.store_name = "Organisation name is required";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccess("");

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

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
        setErrors({ general: data.message || "❌ Registration failed" });
      }
    } catch (err) {
      setErrors({ general: "❌ Network error, please try again" });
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
              className={`w-full px-4 py-2 border rounded-lg ${errors.name ? "border-red-500" : "border-gray-500"
                }`}
            />
            {errors.name && (
              <p className="text-red-600 text-sm mt-1">{errors.name}</p>
            )}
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
              className={`w-full px-4 py-2 border rounded-lg ${errors.phone ? "border-red-500" : "border-gray-500"
                }`}
            />
            {errors.phone && (
              <p className="text-red-600 text-sm mt-1">{errors.phone}</p>
            )}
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
              className={`w-full px-4 py-2 border rounded-lg ${errors.email ? "border-red-500" : "border-gray-500"
                }`}
            />
            {errors.email && (
              <p className="text-red-600 text-sm mt-1">{errors.email}</p>
            )}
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
              className={`w-full px-4 py-2 border rounded-lg ${errors.store_name ? "border-red-500" : "border-gray-500"
                }`}
            />
            {errors.store_name && (
              <p className="text-red-600 text-sm mt-1">{errors.store_name}</p>
            )}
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
              className={`w-full px-4 py-2 border rounded-lg border-gray-500 ${isReferralFromQuery ? "bg-gray-200 cursor-not-allowed" : ""
                }`}
              readOnly={isReferralFromQuery}
            />
          </div>

          {/* General Error & Success messages */}
          {errors.general && (
            <p className="text-red-600 text-sm text-center">{errors.general}</p>
          )}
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
