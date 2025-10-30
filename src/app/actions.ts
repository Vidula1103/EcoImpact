'use server';

import { faqChatbot } from '@/ai/flows/faq-chatbot';

export async function askQuestion(question: string): Promise<{ answer: string }> {
  if (!question) {
    return { answer: "Please provide a question." };
  }
  try {
    // In a real app, you might want to add input validation here.
    const result = await faqChatbot({ question });
    return result;
  } catch (error) {
    console.error("Error calling faqChatbot flow:", error);
    return { answer: "Sorry, I'm having trouble connecting to my brain right now. Please try again later." };
  }
}
