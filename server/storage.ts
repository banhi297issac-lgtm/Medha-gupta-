import { inquiries, newsletter, type Inquiry, type InsertInquiry, type Newsletter, type InsertNewsletter } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  subscribeNewsletter(email: string): Promise<Newsletter>;
  getNewsletterByEmail(email: string): Promise<Newsletter | undefined>;
}

export class DatabaseStorage implements IStorage {
  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    const [inquiry] = await db.insert(inquiries).values(insertInquiry).returning();
    return inquiry;
  }

  async subscribeNewsletter(email: string): Promise<Newsletter> {
    const [subscriber] = await db.insert(newsletter).values({ email }).returning();
    return subscriber;
  }

  async getNewsletterByEmail(email: string): Promise<Newsletter | undefined> {
    const [subscriber] = await db.select().from(newsletter).where(eq(newsletter.email, email));
    return subscriber;
  }
}

export const storage = new DatabaseStorage();
