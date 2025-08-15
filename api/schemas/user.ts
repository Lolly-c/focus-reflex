import { z } from 'zod';

export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  username: z.string().nullable(),
  avatarUrl: z.string().url().nullable(),
});

export type UserData = z.infer<typeof userSchema>;
