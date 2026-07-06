import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { withAuth } from '@/lib/auth/middleware';
import { sendMessageSchema } from '@/lib/validators';

// GET /api/messages — Get all conversations for the logged-in user
export const GET = withAuth(async (request: NextRequest, user) => {
  try {
    const conversations = await prisma.conversation.findMany({
      where: {
        participantIds: {
          has: user.userId,
        },
      },
      include: {
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
      orderBy: { lastMessageAt: 'desc' },
    });

    // Hydrate participant details
    const conversationsWithDetails = await Promise.all(
      conversations.map(async (conv) => {
        const otherParticipantIds = conv.participantIds.filter((id) => id !== user.userId);
        
        // Fetch participant names
        const otherUsers = await prisma.user.findMany({
          where: { id: { in: otherParticipantIds } },
          select: { id: true, firstName: true, lastName: true, role: true, avatarUrl: true },
        });

        const lastMsg = conv.messages[0] || null;

        return {
          id: conv.id,
          title: conv.title || otherUsers.map((u) => `${u.firstName} ${u.lastName}`).join(', '),
          otherParticipants: otherUsers.map((u) => ({
            id: u.id,
            name: `${u.firstName} ${u.lastName}`,
            role: u.role,
            avatarUrl: u.avatarUrl,
          })),
          lastMessage: lastMsg
            ? {
                content: lastMsg.content,
                senderId: lastMsg.senderId,
                createdAt: lastMsg.createdAt,
                isRead: lastMsg.isRead,
              }
            : null,
          lastMessageAt: conv.lastMessageAt,
        };
      })
    );

    return NextResponse.json({ conversations: conversationsWithDetails });
  } catch (error) {
    console.error('List conversations error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
});

// POST /api/messages — Send a new message / create conversation
export const POST = withAuth(async (request: NextRequest, user) => {
  try {
    const body = await request.json();
    const result = sendMessageSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid message parameters', details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { conversationId, recipientId, content } = result.data;

    let targetConversationId = conversationId;

    // If no conversationId is supplied, check if conversation already exists or create new
    if (!targetConversationId && recipientId) {
      // Prevent messaging oneself
      if (recipientId === user.userId) {
        return NextResponse.json({ error: 'You cannot message yourself' }, { status: 400 });
      }

      // Check if conversation already exists between these two participants
      const existingConv = await prisma.conversation.findFirst({
        where: {
          AND: [
            { participantIds: { has: user.userId } },
            { participantIds: { has: recipientId } },
          ],
        },
      });

      if (existingConv) {
        targetConversationId = existingConv.id;
      } else {
        // Create new conversation
        const newConv = await prisma.conversation.create({
          data: {
            participantIds: [user.userId, recipientId],
            lastMessageAt: new Date(),
          },
        });
        targetConversationId = newConv.id;
      }
    }

    if (!targetConversationId) {
      return NextResponse.json({ error: 'Conversation ID or Receiver ID is required' }, { status: 400 });
    }

    // Save message to DB
    const message = await prisma.message.create({
      data: {
        conversationId: targetConversationId,
        senderId: user.userId,
        content,
      },
    });

    // Update conversation lastMessageAt flag
    await prisma.conversation.update({
      where: { id: targetConversationId },
      data: { lastMessageAt: new Date() },
    });

    return NextResponse.json({
      message: 'Message sent successfully',
      data: message,
    });
  } catch (error) {
    console.error('Send message error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
});
