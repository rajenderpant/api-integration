import { NextRequest, NextResponse } from 'next/server';

interface RegisterData {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: RegisterData = await request.json();
    
    // Validate required fields
    if (!body.username || !body.email || !body.password || !body.firstName || !body.lastName) {
      return NextResponse.json(
        { success: false, message: 'All fields are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, message: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate password length
    if (body.password.length < 6) {
      return NextResponse.json(
        { success: false, message: 'Password must be at least 6 characters' },
        { status: 400 }
      );
    }

    // Validate username length
    if (body.username.length < 3) {
      return NextResponse.json(
        { success: false, message: 'Username must be at least 3 characters' },
        { status: 400 }
      );
    }

    // Here you would typically:
    // 1. Check if username/email already exists in database
    // 2. Hash the password
    // 3. Save user data to database
    // 4. Generate JWT token or session
    
    // For demo purposes, we'll simulate a successful registration
    // In a real app, you'd connect to your database here
    
    // Simulate database check (replace with actual database query)
    const existingUser = false; // This would be a database query
    
    if (existingUser) {
      return NextResponse.json(
        { success: false, message: 'Username or email already exists' },
        { status: 409 }
      );
    }

    // Simulate password hashing (replace with bcrypt or similar)
    const hashedPassword = `hashed_${body.password}`;
    
    // Simulate saving to database (replace with actual database operation)
    const userData = {
      id: Date.now().toString(),
      username: body.username,
      email: body.email,
      firstName: body.firstName,
      lastName: body.lastName,
      createdAt: new Date().toISOString(),
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: userData,
        token: 'demo_jwt_token_' + Date.now() // Replace with actual JWT generation
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

