"use client";
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, message, type, projectType } = body;

    // 1. Validation check
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // 2. Logging for Debugging (Terminal mein nazar aayega)
    console.log(`📩 New VIP Inquiry from ${name}:`, { type, projectType, message });

    // 3. EmailJS ya Direct Email Logic yahan integrate hoti hai
    // Filhal hum success response bhej rahe hain
    
    return NextResponse.json(
      { message: "Transmission Successful", id: Date.now() },
      { status: 200 }
    );

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}