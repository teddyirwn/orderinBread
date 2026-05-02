import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  console.log("Received data:", body);
  await fetch(
    "https://script.google.com/macros/s/AKfycbyvPhWl1OLPc7FZYaB4uBJSBXXXQ4H4qNjzkWXee7eFH8ILokJrt86zvAUErwuN2Y7yaA/exec",
    {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
      },
      body: JSON.stringify(body),
    },
  );

  return NextResponse.json({
    message: "Data sent to Google Sheets successfully",
    status: 200,
  });
}
