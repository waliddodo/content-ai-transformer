import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, platforms, transformations, exportHistory, templates, teams, teamMembers, sharedContent, comments, notifications, publishedContent, InsertTransformation, InsertExportHistory, InsertTemplate, InsertTeam, InsertTeamMember, InsertSharedContent, InsertComment, InsertNotification, InsertPublishedContent } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Platforms queries
export async function getPlatforms() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(platforms);
}

export async function getPlatformByName(name: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(platforms).where(eq(platforms.name, name)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Transformations queries
export async function createTransformation(transformation: InsertTransformation) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.insert(transformations).values(transformation);
  // Get the inserted record to return the ID
  const inserted = await db.select().from(transformations).where(eq(transformations.userId, transformation.userId)).orderBy((t) => t.id).limit(1);
  return inserted.length > 0 ? inserted[0] : undefined;
}

export async function getUserTransformations(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(transformations).where(eq(transformations.userId, userId));
}

export async function updateTransformation(id: number, updates: Partial<InsertTransformation>) {
  const db = await getDb();
  if (!db) return undefined;
  return db.update(transformations).set(updates).where(eq(transformations.id, id));
}

export async function getTransformationById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(transformations).where(eq(transformations.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Export history queries
export async function recordExport(exportRecord: InsertExportHistory) {
  const db = await getDb();
  if (!db) return undefined;
  return db.insert(exportHistory).values(exportRecord);
}

// Templates queries
export async function createTemplate(template: InsertTemplate) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.insert(templates).values(template);
  const inserted = await db.select().from(templates).where(eq(templates.userId, template.userId)).orderBy((t) => t.id).limit(1);
  return inserted.length > 0 ? inserted[0] : undefined;
}

export async function getUserTemplates(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(templates).where(eq(templates.userId, userId));
}

export async function getTemplateById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(templates).where(eq(templates.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateTemplate(id: number, updates: Partial<InsertTemplate>) {
  const db = await getDb();
  if (!db) return undefined;
  return db.update(templates).set(updates).where(eq(templates.id, id));
}

export async function deleteTemplate(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  return db.delete(templates).where(eq(templates.id, id));
}

export async function toggleTemplateFavorite(id: number, isFavorite: number) {
  const db = await getDb();
  if (!db) return undefined;
  return db.update(templates).set({ isFavorite }).where(eq(templates.id, id));
}

export async function incrementTemplateUsage(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const template = await getTemplateById(id);
  if (!template) return undefined;
  return db.update(templates).set({ usageCount: (template.usageCount || 0) + 1 }).where(eq(templates.id, id));
}

// Collaboration Functions
export async function createTeam(team: InsertTeam) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.insert(teams).values(team);
  const inserted = await db.select().from(teams).where(eq(teams.ownerId, team.ownerId)).orderBy((t) => t.id).limit(1);
  return inserted.length > 0 ? inserted[0] : undefined;
}

export async function addTeamMember(member: InsertTeamMember) {
  const db = await getDb();
  if (!db) return undefined;
  return db.insert(teamMembers).values(member);
}

export async function shareContent(share: InsertSharedContent) {
  const db = await getDb();
  if (!db) return undefined;
  return db.insert(sharedContent).values(share);
}

export async function addComment(comment: InsertComment) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.insert(comments).values(comment);
  const inserted = await db.select().from(comments).where(eq(comments.userId, comment.userId)).orderBy((c) => c.id).limit(1);
  return inserted.length > 0 ? inserted[0] : undefined;
}

export async function createNotification(notification: InsertNotification) {
  const db = await getDb();
  if (!db) return undefined;
  return db.insert(notifications).values(notification);
}

export async function getTeamsByUser(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(teams).where(eq(teams.ownerId, userId));
}

export async function getTeamMembers(teamId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(teamMembers).where(eq(teamMembers.teamId, teamId));
}

export async function getSharedContent(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(sharedContent).where(eq(sharedContent.sharedWith, userId));
}

export async function getContentComments(contentType: string, contentId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(comments).where(
    and(eq(comments.contentType, contentType as any), eq(comments.contentId, contentId))
  );
}

export async function getUserNotifications(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(notifications).where(eq(notifications.userId, userId));
}


// Published Content Functions
export async function scheduleContent(content: InsertPublishedContent) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.insert(publishedContent).values(content);
  return result;
}

export async function getUserScheduledContent(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(publishedContent).where(eq(publishedContent.userId, userId));
}

export async function getScheduledContentById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(publishedContent).where(eq(publishedContent.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateScheduledContent(id: number, updates: Partial<InsertPublishedContent>) {
  const db = await getDb();
  if (!db) return undefined;
  return db.update(publishedContent).set(updates).where(eq(publishedContent.id, id));
}

export async function deleteScheduledContent(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  return db.delete(publishedContent).where(eq(publishedContent.id, id));
}
