import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { name, email, phone, date, time, guests } = await req.json();

    if (!name || !email || !phone || !date || !time || !guests)
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });

    console.log("Reservation details:",name, email, phone, date, time, guests);
    const today = new Date();
    const selected = new Date(date);
    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 15);

    if (selected < today || selected > maxDate)
      return NextResponse.json({ error: "Invalid date selection." }, { status: 400 });

    const validSlots = [
      "12:00 PM", "1:00 PM", "2:00 PM", "7:00 PM",
      "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"
    ];
    if (!validSlots.includes(time))
      return NextResponse.json({ error: "Invalid time slot." }, { status: 400 });

    const reservation = await prisma.reservation.create({
      data: { name, email, phone, date, time, guests: Number(guests) },
    });

    return NextResponse.json({ success: true, message: "Reservation confirmed!", reservation });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}