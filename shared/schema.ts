import { z } from "zod";

// Species schema
export const speciesSchema = z.object({
  id: z.string(),
  name: z.string(),
  species: z.string(),
  movement: z.number(),
  fate: z.string(),
  traits: z.array(z.string()),
  optionalTraits: z.array(z.string()).optional(),
  characteristics: z.object({
    WS: z.string(),
    BS: z.string(),
    S: z.string(),
    T: z.string(),
    I: z.string(),
    Ag: z.string(),
    Dex: z.string(),
    Int: z.string(),
    WP: z.string(),
    Fel: z.string(),
  }),
  description: z.string(),
});

export type Species = z.infer<typeof speciesSchema>;

// Career schema
export const careerSchema = z.object({
  id: z.string(),
  name: z.string(),
  class: z.string(),
  careerPath: z.string(),
  tier: z.number(),
  description: z.string(),
  advances: z.object({
    WS: z.number(),
    BS: z.number(),
    S: z.number(),
    T: z.number(),
    I: z.number(),
    Ag: z.number(),
    Dex: z.number(),
    Int: z.number(),
    WP: z.number(),
    Fel: z.number(),
  }),
  skills: z.array(z.string()),
  talents: z.array(z.string()),
  availableSpecies: z.array(z.string()),
  trappings: z.array(z.string()).optional(),
});

export type Career = z.infer<typeof careerSchema>;

// Talent schema
export const talentSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  maxLevel: z.number(),
  category: z.string(),
  isCareerTalent: z.boolean().optional(),
});

export type Talent = z.infer<typeof talentSchema>;

// Custom talent schema
export const customTalentSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  isCustom: z.boolean().default(true),
});

export type CustomTalent = z.infer<typeof customTalentSchema>;

// Trait interface for displaying trait information with descriptions
export interface TraitInfo {
  name: string;
  description: string;
}

// Generated NPC schema
export const npcSchema = z.object({
  id: z.string(),
  name: z.string(),
  species: z.string(),
  careers: z.array(z.string()), // Changed to array to support multiple careers
  characteristics: z.object({
    WS: z.number(),
    BS: z.number(),
    S: z.number(),
    T: z.number(),
    I: z.number(),
    Ag: z.number(),
    Dex: z.number(),
    Int: z.number(),
    WP: z.number(),
    Fel: z.number(),
  }),
  wounds: z.number(),
  movement: z.number(),
  fate: z.number(),
  resilience: z.number(),
  resolve: z.number(),
  skills: z.record(z.number()),
  talents: z.array(z.string()),
  customTalents: z.array(customTalentSchema).optional(),
  weapons: z.array(z.string()).optional(),
});

export type NPC = z.infer<typeof npcSchema>;

export const createNPCSchema = z.object({
  speciesId: z.string(),
  careerIds: z.array(z.string()).optional(), // Made optional to allow careerless NPCs
  selectedTalents: z.array(z.string()).optional(),
  customTalents: z.array(customTalentSchema).optional(),
  name: z.string().optional(),
  weapons: z.array(z.string()).optional(),
  traitChoices: z.record(z.string()).optional(), // For "or" trait selections
  selectedOptionalTraits: z.array(z.string()).optional(), // For optional trait selections
  customTraits: z.array(z.string()).optional(), // For custom user-added traits
});

export type CreateNPC = z.infer<typeof createNPCSchema>;
