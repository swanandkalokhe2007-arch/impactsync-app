import { NextResponse } from 'next/server';
import { seedDemoData } from '@/lib/seed';

export async function GET() {
  try {
    await seedDemoData();
    return NextResponse.json({ message: 'Demo data seeded successfully' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to seed demo data' }, { status: 500 });
  }
}
