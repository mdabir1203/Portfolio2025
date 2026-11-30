import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";
import { z } from "zod";

const safeText = /^[^\u0000-\u001F\u007F]*$/u;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name too long")
    .regex(safeText, "Name contains unsupported characters"),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .max(320, "Email too long"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message too long")
    .regex(/^[^\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]*$/u, "Message contains unsupported characters"),
});

export const submitContact = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is not configured");
      throw new Error("Contact service unavailable");
    }

    const resend = new Resend(apiKey);

    try {
      const { data: resData, error } = await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: ["abir.abbas@proton.me"],
        subject: `New Contact from ${data.name}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`,
        replyTo: data.email,
      });

      if (error) {
        console.error("Resend error:", error);
        throw new Error("Failed to send email");
      }

      return { success: true, id: resData?.id };
    } catch (err) {
      console.error("Server function error:", err);
      throw new Error("Internal server error");
    }
  });
