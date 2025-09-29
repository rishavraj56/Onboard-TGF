import { NextResponse } from 'next/server';

// This is our handler for POST requests to /api/auth/register
export async function POST(request) {
  try {
    // 1. Extract the body of the request
    const body = await request.json();
    const { username, email, password, domain } = body;

    // 2. Basic Validation: Check if all required fields are present
    if (!username || !email || !password || !domain) {
      return NextResponse.json(
        { message: 'Missing required fields.' },
        { status: 400 } // Bad Request
      );
    }

    // --- DATABASE SIMULATION ---
    // In a real app, you would do the following:
    // a. Check if a user with that email or username already exists in the database.
    // b. Hash the password using a library like bcrypt.
    // c. Insert the new user record into your database.

    console.log('--- New User Registration ---');
    console.log('Username:', username);
    console.log('Email:', email);
    console.log('Domain:', domain);
    console.log('Password would be hashed and not logged!');
    
    // Simulate a check for an existing user
    if (email === "existinguser@example.com") {
        return NextResponse.json(
            { message: 'User with this email already exists.' },
            { status: 409 } // Conflict
        );
    }

    // 3. If everything is okay, return a success response
    // We are returning the "created" user data (minus the password)
    return NextResponse.json(
      {
        user: {
          username: username,
          email: email,
          domain: domain,
        },
        message: 'User registered successfully!',
      },
      { status: 201 } // Created
    );

  } catch (error) {
    // 4. Handle any other errors
    console.error(error);
    return NextResponse.json(
      { message: 'An internal server error occurred.' },
      { status: 500 }
    );
  }
}