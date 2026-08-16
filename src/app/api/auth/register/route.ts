import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';

const users: Map<string, any> = new Map();

export async function POST(request: NextRequest) {
  try {
    const { username, email, password } = await request.json();

    if (!username || !email || !password) {
      return NextResponse.json(
        { error: 'جميع الحقول مطلوبة' },
        { status: 400 }
      );
    }

    const existingUser = Array.from(users.values()).find(u => u.email === email);
    if (existingUser) {
      return NextResponse.json(
        { error: 'البريد الإلكتروني مستخدم بالفعل' },
        { status: 400 }
      );
    }

    const userId = uuidv4();
    const newUser = {
      id: userId,
      username,
      email,
      password,
      createdAt: new Date().toISOString(),
    };

    users.set(userId, newUser);

    const token = Buffer.from(`${userId}:${Date.now()}`).toString('base64');

    return NextResponse.json({
      user: {
        id: userId,
        username,
        email,
        createdAt: newUser.createdAt,
      },
      token,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'خطأ في الخادم' },
      { status: 500 }
    );
  }
}
