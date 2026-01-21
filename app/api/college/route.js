// app/api/colleges/route.js
import College from "@/models/college.model";
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";

// POST: Create a new college
export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const college = await College.create(body);

    return NextResponse.json(
      {
        message: "College created successfully",
        data: college,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// GET: Fetch all colleges
export async function GET() {
  try {
    await connectDB();

    const colleges = await College.find({})

    return NextResponse.json(colleges);
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
