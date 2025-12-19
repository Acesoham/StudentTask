import connectDB from '@/config/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // This will automatically use the connection from db.js
    const db = (await connectDB).connection;
    
    // Test the connection by listing all collections
    const collections = await db.listCollections().toArray();
    
    return NextResponse.json({
      status: 'success',
      message: 'Successfully connected to MongoDB',
      database: db.databaseName,
      collections: collections.map(c => c.name)
    });
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: error.message },
      { status: 500 }
    );
  }
}
