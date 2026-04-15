import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { IssueReportInsert } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const payload: IssueReportInsert = {
      name: body.name?.trim() || "",
      contact: body.contact?.trim() || "",
      chapter: body.chapter?.trim() || "",
      message: body.message?.trim() || "",
    };

    if (
      !payload.name ||
      !payload.contact ||
      !payload.chapter ||
      !payload.message
    ) {
      return NextResponse.json(
        { error: "กรุณากรอกข้อมูลให้ครบถ้วน" },
        { status: 400 }
      );
    }

    const supabase = getSupabaseServerClient();

    const { data, error } = await supabase
      .from("issue_reports")
      .insert(payload)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch {
    return NextResponse.json({ error: "เกิดข้อผิดพลาด" }, { status: 500 });
  }
}