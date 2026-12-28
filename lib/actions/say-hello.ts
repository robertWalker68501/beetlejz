'use server';

import prisma from '@/lib/prisma';
import { sayHelloSchema } from '@/lib/schemas/say-hello-schema';
import { sendSayHelloEmail } from '@/lib/send-say-hello-email';
import { revalidatePath } from 'next/cache';
import type { z } from 'zod';

export type SayHelloResult =
  | { success: true }
  | { success: false; error: string };

export async function submitSayHello(
  data: z.infer<typeof sayHelloSchema>
): Promise<SayHelloResult> {
  const parsed = sayHelloSchema.safeParse(data);

  if (!parsed.success) {
    return {
      success: false,
      error: 'Please check the form and try again.',
    };
  }

  try {
    await prisma.helloMessage.create({
      data: parsed.data,
    });

    revalidatePath('/');

    await sendSayHelloEmail(parsed.data);

    return { success: true };
  } catch (error) {
    console.error('Failed to submit say hello form', error);
    return {
      success: false,
      error: 'Something went wrong. Please try again.',
    };
  }
}
