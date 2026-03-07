import { z } from 'zod'
import { validateIndianPhone } from './india-localization'

/**
 * Zod validation schemas
 */

export const jobBookmarkSchema = z.object({
  jobId: z.string().min(1),
})

export const applicationSchema = z.object({
  jobId: z.string().min(1),
  coverLetterId: z.string().optional(),
})

export const profileUpdateSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName: z.string().optional(),
  phone: z.string().refine(validateIndianPhone, {
    message: 'Invalid Indian phone number',
  }).optional().or(z.literal('')),
  location: z.string().optional(),
  linkedinUrl: z.string().url().optional().or(z.literal('')),
  headline: z.string().optional(),
  bio: z.string().optional(),
})

export const goalCreateSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.enum(['Learning', 'Career', 'Project', 'Skill']),
  deadline: z.string(),
  milestones: z.array(z.object({
    name: z.string().min(1),
    order: z.number().optional(),
  })).optional(),
})

export const goalUpdateSchema = goalCreateSchema.partial()

export const resumeCreateSchema = z.object({
  title: z.string().optional(),
  personalInfo: z.any(),
  experiences: z.any(),
  educations: z.any(),
  skills: z.array(z.string()),
})

export const coverLetterGenerateSchema = z.object({
  jobTitle: z.string().min(1),
  company: z.string().min(1),
  resumeId: z.string().optional(),
  tone: z.string().default('professional'),
})

export const quizSubmitSchema = z.object({
  answers: z.array(z.any()),
  audioUrl: z.string().url().optional(),
  transcription: z.string().optional(),
})

export const courseEnrollSchema = z.object({
  courseId: z.string().min(1),
  title: z.string().optional(),
  description: z.string().optional(),
  category: z.string().optional(),
})

export const mentorBookSessionSchema = z.object({
  mentorId: z.string().min(1),
  scheduledAt: z.string().datetime(),
  notes: z.string().optional(),
})

export const messageSchema = z.object({
  recipientId: z.string().optional(),
  content: z.string().min(1),
  type: z.enum(['text', 'system']).default('text'),
})

