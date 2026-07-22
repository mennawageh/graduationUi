import { z } from "zod";

export const formSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email"),
  companyName: z.string().min(2, "Company name is required"),
  companyLink: z.string().url("Must be a valid URL").refine(
    (url) =>
      /^https?:\/\/(www\.)?linkedin\.com\/(in|company)\/.+/i.test(url),
    {
      message: "Please enter a valid LinkedIn profile or company URL",
    }
  ),
  phoneNumber: z.string().min(10, "Phone number is too short"),
});

export type FormData = z.infer<typeof formSchema>;