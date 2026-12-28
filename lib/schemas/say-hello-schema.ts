import * as z from 'zod';

export const sayHelloSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Name must be at least 3 characters in length.')
    .max(50, 'Name must not exceed 50 characters in length.'),
  gamerName: z
    .string()
    .trim()
    .min(3, 'Gamer name must be at least 3 characters in length.')
    .max(50, 'Gamer name must not exceed 50 characters in length.'),
  email: z.email('Please enter a valid email address.'),
  message: z.string('Message is required.'),
});
