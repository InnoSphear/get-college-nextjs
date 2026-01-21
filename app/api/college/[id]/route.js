// app/api/colleges/[id]/route.js
import connectDB from "@/lib/db";
import College from "@/models/college.model";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  try {
    // Await params in Next.js 15
    const { id } = await params;
    
    console.log("API Route: Fetching college with ID:", id);
    
    await connectDB();
    
    // Check if ID is valid
    if (!id || id.length !== 24) {
      return NextResponse.json(
        { error: "Invalid college ID format" }, 
        { status: 400 }
      );
    }
    
    const college = await College.findById(id);
    
    console.log("College found:", college ? "Yes" : "No");
    
    if (!college) {
      return NextResponse.json(
        { error: "College not found in database" }, 
        { status: 404 }
      );
    }
    
    return NextResponse.json(college);
    
  } catch (error) {
    console.error("API Error details:", error);
    return NextResponse.json(
      { error: "Server error", details: error.message }, 
      { status: 500 }
    );
  }
}