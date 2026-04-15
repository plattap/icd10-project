import { NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase';
import { IssueReportInsert } from '@/lib/types';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as IssueReportInsert;

    if (!body.name || !body.contact || !body.chapter || !body.message) {
      return NextResponse.json(
        { error: 'กรอกข้อมูลไม่ครบถ้วน' },
        { status: 400 }
      );
    }

    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from('issue_reports')
      .insert([
        {
          name: body.name,
          contact: body.contact,
          chapter: body.chapter,
          message: body.message,
        },
      ])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unexpected error',
      },
      { status: 500 }
    );
  }
}
