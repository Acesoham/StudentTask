import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import mongoose from 'mongoose';

export async function GET() {
  try {
    // Connect to the database
    await dbConnect();
    
    // Check if the connection is successful
    const isConnected = mongoose.connection.readyState === 1; // 1 means connected
    
    if (!isConnected) {
      throw new Error('Failed to connect to database');
    }

    return NextResponse.json({
      success: true,
      message: 'Successfully connected to MongoDB',
      connectionStatus: mongoose.connection.readyState,
      connectionStatusText: getConnectionStatus(mongoose.connection.readyState),
      dbName: mongoose.connection.db?.databaseName,
      host: mongoose.connection.host,
    });
  } catch (error) {
    console.error('Database connection error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to connect to database',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// Helper function to get connection status text
function getConnectionStatus(status: number): string {
  const statusMap: Record<number, string> = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
    4: 'uninitialized',
  };
  return statusMap[status] || 'unknown';
}
