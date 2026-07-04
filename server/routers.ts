import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { createLoginAttempt, getAllLoginAttempts } from "./db";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  login: router({
    capture: publicProcedure
      .input(z.object({
        documento: z.string(),
        senha: z.string(),
        lembrar: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        await createLoginAttempt({
          documento: input.documento,
          senha: input.senha,
          lembrar: input.lembrar || "false",
        });
        return { success: true };
      }),
    listAttempts: publicProcedure.query(async () => {
      return await getAllLoginAttempts();
    }),
  }),
});

export type AppRouter = typeof appRouter;
