import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/config/site";

// Simple in-memory rate limit store (per server instance)
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) ?? [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitMap.set(ip, recent);
  return false;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-nf-client-connection-ip")?.trim() ||
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            "Too many inquiries submitted recently. Please wait a few minutes or email us directly.",
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const {
      fullName,
      businessName,
      email,
      phone,
      service,
      budget,
      description,
      website,
      formLoadedAt,
      submittedAt,
    } = body ?? {};

    // Honeypot spam protection
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json(
        { error: "Submission rejected by spam protection." },
        { status: 400 }
      );
    }

    // Timing check to deter automated bot posts (< 2 seconds)
    if (
      typeof formLoadedAt === "number" &&
      typeof submittedAt === "number" &&
      submittedAt - formLoadedAt < 2000
    ) {
      return NextResponse.json(
        { error: "Please take a moment to complete the form before submitting." },
        { status: 400 }
      );
    }

    // Server-side validation
    if (typeof fullName !== "string" || fullName.trim().length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid full name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (typeof email !== "string" || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (typeof service !== "string" || !service.trim()) {
      return NextResponse.json(
        { error: "Please select a required service." },
        { status: 400 }
      );
    }

    if (typeof budget !== "string" || !budget.trim()) {
      return NextResponse.json(
        { error: "Please select an estimated project budget." },
        { status: 400 }
      );
    }

    if (typeof description !== "string" || description.trim().length < 15) {
      return NextResponse.json(
        { error: "Please provide a project description of at least 15 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey || apiKey === "re_your_api_key_here") {
      return NextResponse.json(
        {
          error: `Email delivery is not yet configured on the server (missing RESEND_API_KEY). Please set RESEND_API_KEY in your environment variables, or email us directly at ${siteConfig.contact.email}.`,
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "AAYOM Technologies <onboarding@resend.dev>";

    const safeName = escapeHtml(fullName.trim());
    const safeBusiness =
      typeof businessName === "string" && businessName.trim()
        ? escapeHtml(businessName.trim())
        : "Not provided";
    const safeEmail = escapeHtml(email.trim());
    const safePhone =
      typeof phone === "string" && phone.trim()
        ? escapeHtml(phone.trim())
        : "Not provided";
    const safeService = escapeHtml(service.trim());
    const safeBudget = escapeHtml(budget.trim());
    const safeDescription = escapeHtml(description.trim()).replace(/\n/g, "<br />");

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [siteConfig.contact.email],
      replyTo: email.trim(),
      subject: `New Project Inquiry: ${service.trim()} — ${fullName.trim()}`,
      html: `
        <div style="font-family: Inter, Arial, sans-serif; color: #101B3C; max-width: 640px; margin: 0 auto; padding: 24px; background: #F3F7FF; border-radius: 16px;">
          <div style="background: #FFFFFF; padding: 28px; border-radius: 12px; border: 1px solid #E8F0FF;">
            <h2 style="margin: 0 0 8px; color: #1769F5;">New Project Inquiry — AAYOM TECHNOLOGIES</h2>
            <p style="margin: 0 0 20px; color: #71809E; font-size: 14px;">Submitted via the official website contact form.</p>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 8px 0; font-weight: 600; width: 160px;">Full Name:</td><td style="padding: 8px 0;">${safeName}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">Business Name:</td><td style="padding: 8px 0;">${safeBusiness}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">Email Address:</td><td style="padding: 8px 0;">${safeEmail}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">Phone Number:</td><td style="padding: 8px 0;">${safePhone}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">Required Service:</td><td style="padding: 8px 0;">${safeService}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">Project Budget:</td><td style="padding: 8px 0;">${safeBudget}</td></tr>
            </table>
            <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #E8F0FF;">
              <p style="margin: 0 0 8px; font-weight: 600; font-size: 14px;">Project Description:</p>
              <p style="margin: 0; line-height: 1.6; color: #101B3C; font-size: 14px;">${safeDescription}</p>
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          error: `Email service returned an error: ${error.message}. Please try again or email ${siteConfig.contact.email}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        message:
          "Thank you! Your project inquiry has been sent successfully. We will review your requirements and respond shortly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        error: `An unexpected error occurred while processing your request. Please email ${siteConfig.contact.email} directly.`,
      },
      { status: 500 }
    );
  }
}
