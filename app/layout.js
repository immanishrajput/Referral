"use client";
import React from "react";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-gray-500">
        <main className="max-w-7xl mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
