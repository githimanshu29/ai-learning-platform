import { NextResponse } from 'next/server';
import { db } from '@/config/db';
import { chatHistoryTable } from '@/config/schema';
import { eq, and } from 'drizzle-orm';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { PromptTemplate } from '@langchain/core/prompts';

const llm = new ChatGoogleGenerativeAI({
    modelName: 'gemini-1.5-flash',
    apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY,
    maxOutputTokens: 1000,
});

const prompt = PromptTemplate.fromTemplate(`
You are an expert, encouraging AI learning companion for a premium online educational platform.
The user is currently studying the following topic: "{topic}"

Here is the conversation history:
{history}

User: {user_message}
AI: `);

export async function POST(req) {
    try {
        const { courseId, topic, message, userEmail } = await req.json();

        if (!courseId || !topic || !message || !userEmail) {
            return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
        }

        // 1. Fetch DB History
        let dbRecord = await db.select().from(chatHistoryTable)
            .where(and(eq(chatHistoryTable.courseId, courseId), eq(chatHistoryTable.topic, topic), eq(chatHistoryTable.userEmail, userEmail)));

        let previousMessages = [];
        if (dbRecord.length === 0) {
            // Create new record
            await db.insert(chatHistoryTable).values({
                courseId,
                topic,
                userEmail,
                messages: [],
            });
        } else {
            previousMessages = dbRecord[0].messages || [];
        }

        // 2. Format history for LangChain
        const formattedHistory = previousMessages.map(msg => `${msg.role === 'user' ? 'User' : 'AI'}: ${msg.content}`).join('\n');

        // 3. Chain & Invoke LangChain Gemini Model
        const chain = prompt.pipe(llm);
        const aiResponse = await chain.invoke({
            topic: topic,
            history: formattedHistory,
            user_message: message,
        });

        const aiText = aiResponse.content;

        // 4. Save new messages to History
        const updatedMessages = [
            ...previousMessages,
            { role: 'user', content: message },
            { role: 'assistant', content: aiText },
        ];

        await db.update(chatHistoryTable)
            .set({ messages: updatedMessages })
            .where(and(eq(chatHistoryTable.courseId, courseId), eq(chatHistoryTable.topic, topic), eq(chatHistoryTable.userEmail, userEmail)));

        return NextResponse.json({ success: true, aiResponse: aiText });
    } catch (error) {
        console.error('Chat API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error', details: error.message }, { status: 500 });
    }
}

export async function GET(req) {
    const { searchParams } = new URL(req.url);
    const courseId = searchParams.get('courseId');
    const topic = searchParams.get('topic');
    const userEmail = searchParams.get('userEmail');

    if (!courseId || !topic || !userEmail) {
        return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    try {
        const dbRecord = await db.select().from(chatHistoryTable)
            .where(and(eq(chatHistoryTable.courseId, courseId), eq(chatHistoryTable.topic, topic), eq(chatHistoryTable.userEmail, userEmail)));

        if (dbRecord.length > 0) {
            return NextResponse.json({ success: true, messages: dbRecord[0].messages });
        }
        return NextResponse.json({ success: true, messages: [] });
    } catch (error) {
        console.error('Fetch Chat API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
