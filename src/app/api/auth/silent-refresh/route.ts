// src/app/api/auth/silent-refresh/route.ts

// import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { refreshAccessToken } from '@/lib/api-client'; 

export async function GET() {
  try {
    const success = await refreshAccessToken();

    if (success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json({ success: false, reason: 'Refresh failed' }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ success: false, reason: 'Unexpected error' }, { status: 500 });
  }
}
