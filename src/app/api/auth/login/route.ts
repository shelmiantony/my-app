import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "@/src/app/models/User";
import { connectDB } from "@/src/app/lib/mongodb";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email ||
      !password
    ) {
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 },
      );
    }
    await connectDB();
    //check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { message: "Invalid email1 or password1" },
        { status: 401 },
      );
    }
    // compare entere password with hashed password

    const isPasswordValid = await bcrypt.compare(password, user.password);
    console.log("Password valid:", isPasswordValid);
    console.log("Stored value is string:", typeof user.password === "string");
    console.log(
      "Stored hash looks like bcrypt:",
      /^\$2[aby]\$\d{2}\$/.test(user.password),
    );
    if (!isPasswordValid) {
      return NextResponse.json({ message: "Invalid email or password" });
    }
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("JWT_SECRET is not configured");
    }

    // Generate JWT token

    const token = jwt.sign({ userId: user._id.toString() }, secret, {
      expiresIn: "1d",
    });
    const response = NextResponse.json(
      {
        success: true,
        message: "Login successful",
      },
      { status: 200 },
    );
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 40,
    });
    return response;
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
