/** Shared rules for the apply form, used by both the browser and the server. */

export const contactMethods = ["whatsapp", "instagram", "email", "phone / sms", "snapchat", "discord", "other"] as const;
export const devices = ["laptop or computer", "chromebook", "tablet", "just a phone", "nothing yet"] as const;
export const aiExperience = ["barely used it", "homework answers mostly", "i've made a few things"] as const;
export const grades = ["grade 6", "grade 7", "grade 8", "grade 9", "grade 10", "grade 11", "grade 12", "other"] as const;

export type Application = {
  name: string;
  grade: (typeof grades)[number];
  age: number;
  contact_method: (typeof contactMethods)[number];
  contact_handle: string;
  /** device they can build on at home; stored in the `laptop` column */
  laptop: (typeof devices)[number];
  ai_experience: (typeof aiExperience)[number];
  idea: string;
  notes: string;
};

export type FieldErrors = Partial<Record<keyof Application, string>>;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneOf = <T extends readonly string[]>(list: T, v: unknown): v is T[number] =>
  typeof v === "string" && (list as readonly string[]).includes(v);

export function validateApplication(input: Record<string, unknown>):
  | { ok: true; data: Application }
  | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};

  const name = clean(input.name, 80);
  if (name.length < 2) errors.name = "what should we call you?";

  const grade = input.grade;
  if (!oneOf(grades, grade)) errors.grade = "pick your grade";

  const age = Number(input.age);
  if (!Number.isInteger(age) || age < 8 || age > 25) errors.age = "enter your age (a number)";

  const contact_method = input.contact_method;
  if (!oneOf(contactMethods, contact_method)) errors.contact_method = "how should i reach you?";

  const contact_handle = clean(input.contact_handle, 120);
  if (contact_handle.length < 3) errors.contact_handle = "add your number, @handle or email";

  const laptop = input.laptop;
  if (!oneOf(devices, laptop)) errors.laptop = "pick one, any answer is fine";

  const ai_experience = input.ai_experience;
  if (!oneOf(aiExperience, ai_experience)) errors.ai_experience = "pick one, no wrong answers";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      grade: grade as Application["grade"],
      age,
      contact_method: contact_method as Application["contact_method"],
      contact_handle,
      laptop: laptop as Application["laptop"],
      ai_experience: ai_experience as Application["ai_experience"],
      idea: clean(input.idea, 400),
      notes: clean(input.notes, 600),
    },
  };
}
