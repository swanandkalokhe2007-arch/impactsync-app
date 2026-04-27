import { NextResponse } from "next/server";
import { Volunteer } from "@/models/mock";

export async function GET() {
  try {
    const volunteers = await Volunteer.find({});
    return NextResponse.json(volunteers);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch volunteers" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Check if volunteer exists by phone
    let volunteer = await Volunteer.findOne({ phone: body.phone });
    if (!volunteer) {
      volunteer = await Volunteer.create(body);
    } else {
      // Update existing volunteer details
      volunteer = await Volunteer.findByIdAndUpdate(volunteer._id, body);
    }
    return NextResponse.json(volunteer);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to register volunteer" },
      { status: 500 },
    );
  }
}
