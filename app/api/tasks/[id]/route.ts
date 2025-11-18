import { NextRequest, NextResponse } from 'next/server';

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { status } = await request.json();

    // In a real app, you would update the database here
    // For now, we'll just return a success response

    return NextResponse.json({
      id: params.id,
      status,
      message: 'Task updated successfully',
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update task' }, { status: 500 });
  }
}
