import { NextRequest, NextResponse } from 'next/server';
import { insertCities, insertSalaries } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const { cities, salaries } = await request.json();

    if (!cities && !salaries) {
      return NextResponse.json({ error: 'No data provided' }, { status: 400 });
    }

    if (cities && cities.length > 0) {
      await insertCities(cities);
    }
    if (salaries && salaries.length > 0) {
      await insertSalaries(salaries);
    }

    return NextResponse.json({
      success: true,
      citiesCount: cities?.length || 0,
      salariesCount: salaries?.length || 0,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}