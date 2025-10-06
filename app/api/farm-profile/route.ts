import { NextRequest, NextResponse } from 'next/server';
import { saveFarmProfile, getFarmProfile } from '@/lib/farmProfileStore';
import { FarmProfile } from '@/lib/farmProfile';

export async function POST(req: NextRequest) {
  try {
    const profile: FarmProfile = await req.json();

    // Generate ID if not present
    if (!profile.id) {
      profile.id = `farm_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    const savedProfile = saveFarmProfile(profile);

    return NextResponse.json({
      success: true,
      profile: savedProfile,
    });
  } catch (error) {
    console.error('Farm profile save error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save farm profile' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Profile ID required' },
        { status: 400 }
      );
    }

    const profile = getFarmProfile(id);

    if (!profile) {
      return NextResponse.json(
        { success: false, error: 'Profile not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      profile,
    });
  } catch (error) {
    console.error('Farm profile fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch farm profile' },
      { status: 500 }
    );
  }
}
