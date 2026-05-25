import { NextRequest, NextResponse } from 'next/server';
import { calculateContributions } from '@/lib/calculations';

export async function POST(request: NextRequest) {
  try {
    const { cityId } = await request.json();

    if (!cityId) {
      return NextResponse.json({ error: 'City ID is required' }, { status: 400 });
    }

    await calculateContributions(cityId);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Calculate error:', error);
    return NextResponse.json({ error: 'Calculation failed' }, { status: 500 });
  }
}