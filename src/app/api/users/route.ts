import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT id, name, email, role, created_at FROM users');
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: 'Database error', details: error.message }, { status: 500 });
  }
} 