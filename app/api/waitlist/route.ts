import { NextRequest, NextResponse } from "next/server";

const WAITLIST_WEBHOOK_URL = process.env.WAITLIST_WEBHOOK_URL;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, name } = body;

    // Validate email
    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    if (!WAITLIST_WEBHOOK_URL) {
      return NextResponse.json(
        { error: "Waitlist endpoint not configured on server" },
        { status: 503 }
      );
    }

    const entry = {
      email: email.toLowerCase(),
      name: typeof name === "string" ? name.trim() || undefined : undefined,
      source: "aksharcareers-landing",
      timestamp: new Date().toISOString(),
    };

    const upstreamResponse = await fetch(WAITLIST_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(entry),
      cache: "no-store",
    });

    if (!upstreamResponse.ok) {
      const upstreamBody = await upstreamResponse.text();
      console.error("Waitlist webhook rejected request:", upstreamBody);
      return NextResponse.json(
        { error: "Unable to save your request right now. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { message: "Successfully joined waitlist" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error processing waitlist entry:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
