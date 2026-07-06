import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { withAuth } from '@/lib/auth/middleware';

interface Params {
  params: Promise<{ conversationId: string }>;
}

// GET /api/messages/[conversationId] — Get all messages in a conversation
export const GET = withAuth(async (request: NextRequest, user, { params }: Params) => {
  try {
    const { conversationId } = await params;

    // Verify participant membership
    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId },
    });

    if (!conversation) {
      return NextResponse.json({ error: 'Conversation not found' }, { status: 404 });
    }

    if (!conversation.participantIds.includes(user.userId)) {
      return NextResponse.json({ error: 'Unauthorized access to this conversation' }, { status: 403 });
    }

    // Fetch messages
    const messages = await prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'asc' },
    });

    // Mark unread messages sent by other participants as read
    await prisma.message.updateMany({
      where: {
        conversationId,
        senderId: { not: user.userId },
        isRead: false,
      },
      data: {
        isRead: true,
        readAt: new Date(),
      },
    });

    return NextResponse.json({ messages });
  } catch (error) {
    console.error('Fetch conversation messages error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
});
