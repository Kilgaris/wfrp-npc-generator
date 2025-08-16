import { type Species, type Career, type Talent, type NPC, type CreateNPC, type CustomTalent } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getSpecies(): Promise<Species[]>;
  getCareers(): Promise<Career[]>;
  getTalents(): Promise<Talent[]>;
  generateNPC(data: CreateNPC): Promise<NPC>;
}

export class MemStorage implements IStorage {
  private species: Species[];
  private careers: Career[];
  private talents: Talent[];

  constructor() {
    this.species = [
      {
        id: "human",
        name: "Human (Base)",
        species: "human",
        movement: 4,
        fate: "2-3",
        traits: ["Versatile"],
        characteristics: {
          WS: "20+2d10",
          BS: "20+2d10", 
          S: "20+2d10",
          T: "20+2d10",
          I: "20+2d10",
          Ag: "20+2d10",
          Dex: "20+2d10",
          Int: "20+2d10",
          WP: "20+2d10",
          Fel: "20+2d10",
        },
        description: "Balanced across all characteristics with natural versatility",
      },
      {
        id: "dwarf",
        name: "Dwarf (Base)",
        species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "halfling",
        name: "Halfling",
        species: "halfling",
        movement: 3,
        fate: "2-3",
        traits: ["Small", "Stable"],
        characteristics: {
          WS: "10+2d10",
          BS: "30+2d10",
          S: "10+2d10",
          T: "20+2d10", 
          I: "20+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "30+2d10",
          Fel: "30+2d10",
        },
        description: "High Fellowship and Initiative with natural agility",
      },
      {
        id: "high-elf",
        name: "High Elf",
        species: "elf",
        movement: 5,
        fate: "1",
        traits: ["Acute Senses", "Second Sight"],
        characteristics: {
          WS: "30+2d10",
          BS: "30+2d10",
          S: "20+2d10",
          T: "20+2d10",
          I: "40+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "30+2d10",
          WP: "30+2d10",
          Fel: "20+2d10",
        },
        description: "High Intelligence and Dexterity with magical aptitude",
      },
      {
        id: "wood-elf",
        name: "Wood Elf",
        species: "elf",
        movement: 5,
        fate: "1",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "30+2d10",
          BS: "30+2d10",
          S: "20+2d10",
          T: "20+2d10",
          I: "40+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "30+2d10",
          WP: "30+2d10",
          Fel: "20+2d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "altdorfersouthhuman",
        name: "Altdorfer South Bank (Human)",
          species: "human",
        movement: 4,
        fate: "2-3",
        traits: ["Versatile"],
        characteristics: {
          WS: "20+2d10",
          BS: "20+2d10", 
          S: "20+2d10",
          T: "20+2d10",
          I: "20+2d10",
          Ag: "20+2d10",
          Dex: "20+2d10",
          Int: "20+2d10",
          WP: "20+2d10",
          Fel: "20+2d10",
        },
        description: "Balanced across all characteristics with natural versatility",
      },
      {
        id: "altdorfereasthuman",
        name: "Altdorfer Eastender (Human)",
          species: "human",
        movement: 4,
        fate: "2-3",
        traits: ["Versatile"],
        characteristics: {
          WS: "20+2d10",
          BS: "20+2d10", 
          S: "20+2d10",
          T: "20+2d10",
          I: "20+2d10",
          Ag: "20+2d10",
          Dex: "20+2d10",
          Int: "20+2d10",
          WP: "20+2d10",
          Fel: "20+2d10",
        },
        description: "Balanced across all characteristics with natural versatility",
      },
      {
        id: "aldorferdwarf",
        name: "Altdorfer (Dwarf)",
          species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "caledorhigh-elf",
        name: "Caledorian (High Elf)",
          species: "elf",
        movement: 5,
        fate: "1",
        traits: ["Acute Senses", "Second Sight"],
        characteristics: {
          WS: "30+2d10",
          BS: "30+2d10",
          S: "20+2d10",
          T: "20+2d10",
          I: "40+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "30+2d10",
          WP: "30+2d10",
          Fel: "20+2d10",
        },
        description: "High Intelligence and Dexterity with magical aptitude",
      },
      {
        id: "ellyrionhigh-elf",
        name: "Ellyrion (High Elf)",
          species: "elf",
        movement: 5,
        fate: "1",
        traits: ["Acute Senses", "Second Sight"],
        characteristics: {
          WS: "30+2d10",
          BS: "30+2d10",
          S: "20+2d10",
          T: "20+2d10",
          I: "40+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "30+2d10",
          WP: "30+2d10",
          Fel: "20+2d10",
        },
        description: "High Intelligence and Dexterity with magical aptitude",
      },
      {
        id: "avelornhigh-elf",
        name: "Avelornian (High Elf)",
          species: "elf",
        movement: 5,
        fate: "1",
        traits: ["Acute Senses", "Second Sight"],
        characteristics: {
          WS: "30+2d10",
          BS: "30+2d10",
          S: "20+2d10",
          T: "20+2d10",
          I: "40+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "30+2d10",
          WP: "30+2d10",
          Fel: "20+2d10",
        },
        description: "High Intelligence and Dexterity with magical aptitude",
      },
      {
        id: "sapheryhigh-elf",
        name: "Sapheryian (High Elf)",
          species: "elf",
        movement: 5,
        fate: "1",
        traits: ["Acute Senses", "Second Sight"],
        characteristics: {
          WS: "30+2d10",
          BS: "30+2d10",
          S: "20+2d10",
          T: "20+2d10",
          I: "40+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "30+2d10",
          WP: "30+2d10",
          Fel: "20+2d10",
        },
        description: "High Intelligence and Dexterity with magical aptitude",
      },
      {
        id: "eatinehigh-elf",
        name: "Eatinian (High Elf)",
          species: "elf",
        movement: 5,
        fate: "1",
        traits: ["Acute Senses", "Second Sight"],
        characteristics: {
          WS: "30+2d10",
          BS: "30+2d10",
          S: "20+2d10",
          T: "20+2d10",
          I: "40+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "30+2d10",
          WP: "30+2d10",
          Fel: "20+2d10",
        },
        description: "High Intelligence and Dexterity with magical aptitude",
      },
            {
        id: "cragforgedwarf",
        name: "Cragforge Clan (Dwarf)",
          species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "grumssondwarf",
        name: "Grumsson Clan (Dwarf)",
          species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "karaz-a-karakdwarf",
        name: "Karaz a Karak Dwarf",
          species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "barakvarrdwarf",
        name: "Barak Varr Dwarf",
          species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "karakazuldwarf",
        name: "Karak Azul Dwarf",
          species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "karakeightpeaks",
        name: "Karak Eight Peaks Dwarf",
          species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "karakkadrindwarf",
        name: "Karak Kadrin Dwarf",
          species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "zhufbardwarf",
        name: "Zhufbar Dwarf",
          species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "karazhirndwarf",
        name: "Karak Hirn Dwarf",
          species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "karakizordwarf",
        name: "Karak Izor Dwarf",
          species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "karaknorndwarf",
        name: "Karak Norn Dwarf",
          species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "norsedwarf",
        name: "Norse Dwarf",
          species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "imperrialdwarf",
        name: "Imperial Dwarf",
          species: "dwarf",
        movement: 3,
        fate: "1-2",
        traits: ["Magic Resistance", "Night Vision"],
        characteristics: {
          WS: "30+2d10",
          BS: "20+2d10",
          S: "20+2d10", 
          T: "30+2d10",
          I: "20+2d10",
          Ag: "10+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "40+2d10",
          Fel: "10+2d10",
        },
        description: "High Toughness and Willpower with crafting expertise",
      },
      {
        id: "eonirelf",
        name: "Eonir (Wood Elf)",
          species: "elf",
        movement: 5,
        fate: "1",
        traits: ["Acute Senses", "Second Sight"],
        characteristics: {
          WS: "30+2d10",
          BS: "30+2d10",
          S: "20+2d10",
          T: "20+2d10",
          I: "40+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "30+2d10",
          WP: "30+2d10",
          Fel: "20+2d10",
        },
        description: "High Intelligence and Dexterity with magical aptitude",
      },
      {
        id: "Combat Familiar",
        name: "Combat Familiar",
          species: "familiar",
        movement: 4,
        fate: "1",
        traits: ["Acute Senses", "Second Sight"],
        characteristics: {
          WS: "30+1d10",
          BS: "10+2d10",
          S: "30+1d10",
          T: "20+2d10",
          I: "20+2d10",
          Ag: "20+2d10",
          Dex: "20+2d10",
          Int: "10+2d10",
          WP: "10+2d10",
          Fel: "10+2d10",
        },
        description: "High Intelligence and Dexterity with magical aptitude",
      },
      {
        id: "Spell Familiar",
        name: "Spell Familiar",
          species: "familiar",
        movement: 4,
        fate: "1",
        traits: ["Acute Senses", "Second Sight"],
        characteristics: {
          WS: "10+2d10",
          BS: "10+2d10",
          S: "10+2d10",
          T: "10+2d10",
          I: "20+2d10",
          Ag: "20+2d10",
          Dex: "20+2d10",
          Int: "30+1d10",
          WP: "30+1d10",
          Fel: "10+2d10",
        },
        description: "High Intelligence and Dexterity with magical aptitude",
      },
      {
        id: "ashfieldhalfling",
        name: "Ashfield Halfling",
          species: "halfling",
        movement: 3,
        fate: "2-3",
        traits: ["Small", "Stable"],
        characteristics: {
          WS: "10+2d10",
          BS: "30+2d10",
          S: "10+2d10",
          T: "20+2d10", 
          I: "20+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "30+2d10",
          Fel: "30+2d10",
        },
        description: "High Fellowship and Initiative with natural agility",
      },
      {
        id: "brambledownhalfling",
        name: "Brambledown Halfling",
          species: "halfling",
        movement: 3,
        fate: "2-3",
        traits: ["Small", "Stable"],
        characteristics: {
          WS: "10+2d10",
          BS: "30+2d10",
          S: "10+2d10",
          T: "20+2d10", 
          I: "20+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "30+2d10",
          Fel: "30+2d10",
        },
        description: "High Fellowship and Initiative with natural agility",
      },
      {
        id: "brandysnaphalfling",
        name: "Brandysnap Halfling",
          species: "halfling",
        movement: 3,
        fate: "2-3",
        traits: ["Small", "Stable"],
        characteristics: {
          WS: "10+2d10",
          BS: "30+2d10",
          S: "10+2d10",
          T: "20+2d10", 
          I: "20+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "30+2d10",
          Fel: "30+2d10",
        },
        description: "High Fellowship and Initiative with natural agility",
      },
      {
        id: "hayfoothalfling",
        name: "Hayfoot Halfling",
          species: "halfling",
        movement: 3,
        fate: "2-3",
        traits: ["Small", "Stable"],
        characteristics: {
          WS: "10+2d10",
          BS: "30+2d10",
          S: "10+2d10",
          T: "20+2d10", 
          I: "20+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "30+2d10",
          Fel: "30+2d10",
        },
        description: "High Fellowship and Initiative with natural agility",
      },
      {
        id: "hollyfoothalfling",
        name: "Hollyfoot Halfling",
          species: "halfling",
        movement: 3,
        fate: "2-3",
        traits: ["Small", "Stable"],
        characteristics: {
          WS: "10+2d10",
          BS: "30+2d10",
          S: "10+2d10",
          T: "20+2d10", 
          I: "20+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "30+2d10",
          Fel: "30+2d10",
        },
        description: "High Fellowship and Initiative with natural agility",
      },
      {
        id: "hayfoot-hollyfoothalfling",
        name: "Hayfoot-Hollyfoot Halfling",
        species: "halfling",
        movement: 3,
        fate: "2-3",
        traits: ["Small", "Stable"],
        characteristics: {
          WS: "10+2d10",
          BS: "30+2d10",
          S: "10+2d10",
          T: "20+2d10", 
          I: "20+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "30+2d10",
          Fel: "30+2d10",
        },
        description: "High Fellowship and Initiative with natural agility",
      },
      {
        id: "lostpocketshalfling",
        name: "Lostpockets Halfling",
        species: "halfling",
        movement: 3,
        fate: "2-3",
        traits: ["Small", "Stable"],
        characteristics: {
          WS: "10+2d10",
          BS: "30+2d10",
          S: "10+2d10",
          T: "20+2d10", 
          I: "20+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "30+2d10",
          Fel: "30+2d10",
        },
        description: "High Fellowship and Initiative with natural agility",
      },
      {
        id: "lowhavenhalfling",
        name: "Lowhaven Halfling",
        species: "halfling",
        movement: 3,
        fate: "2-3",
        traits: ["Small", "Stable"],
        characteristics: {
          WS: "10+2d10",
          BS: "30+2d10",
          S: "10+2d10",
          T: "20+2d10", 
          I: "20+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "30+2d10",
          Fel: "30+2d10",
        },
        description: "High Fellowship and Initiative with natural agility",
      },
      {
        id: "rumsterhalfling",
        name: "Rumster Halfling",
        species: "halfling",
        movement: 3,
        fate: "2-3",
        traits: ["Small", "Stable"],
        characteristics: {
          WS: "10+2d10",
          BS: "30+2d10",
          S: "10+2d10",
          T: "20+2d10", 
          I: "20+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "30+2d10",
          Fel: "30+2d10",
        },
        description: "High Fellowship and Initiative with natural agility",
      },
      {
        id: "skelfsiderhalfling",
        name: "Skelfsider Halfling",
        species: "halfling",
        movement: 3,
        fate: "2-3",
        traits: ["Small", "Stable"],
        characteristics: {
          WS: "10+2d10",
          BS: "30+2d10",
          S: "10+2d10",
          T: "20+2d10", 
          I: "20+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "30+2d10",
          Fel: "30+2d10",
        },
        description: "High Fellowship and Initiative with natural agility",
      },
      {
        id: "thorncobblehalfling",
        name: "Thorncobble Halfling",
        species: "halfling",
        movement: 3,
        fate: "2-3",
        traits: ["Small", "Stable"],
        characteristics: {
          WS: "10+2d10",
          BS: "30+2d10",
          S: "10+2d10",
          T: "20+2d10", 
          I: "20+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "30+2d10",
          Fel: "30+2d10",
        },
        description: "High Fellowship and Initiative with natural agility",
      },
      {
        id: "tumbleberryhalfling",
        name: "Tumbleberry Halfling",
        species: "halfling",
        movement: 3,
        fate: "2-3",
        traits: ["Small", "Stable"],
        characteristics: {
          WS: "10+2d10",
          BS: "30+2d10",
          S: "10+2d10",
          T: "20+2d10", 
          I: "20+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "20+2d10",
          WP: "30+2d10",
          Fel: "30+2d10",
        },
        description: "High Fellowship and Initiative with natural agility",
      },
      {
        id: "middenheimerhuman",
        name: "Middenheimer (Human)",
        species: "human",
        movement: 4,
        fate: "2-3",
        traits: ["Versatile"],
        characteristics: {
          WS: "20+2d10",
          BS: "20+2d10", 
          S: "20+2d10",
          T: "20+2d10",
          I: "20+2d10",
          Ag: "20+2d10",
          Dex: "20+2d10",
          Int: "20+2d10",
          WP: "20+2d10",
          Fel: "20+2d10",
        },
        description: "Balanced across all characteristics with natural versatility",
      },
      {
        id: "middenlanderhuman",
        name: "Middenlander (Human)",
        species: "human",
        movement: 4,
        fate: "2-3",
        traits: ["Versatile"],
        characteristics: {
          WS: "20+2d10",
          BS: "20+2d10", 
          S: "20+2d10",
          T: "20+2d10",
          I: "20+2d10",
          Ag: "20+2d10",
          Dex: "20+2d10",
          Int: "20+2d10",
          WP: "20+2d10",
          Fel: "20+2d10",
        },
        description: "Balanced across all characteristics with natural versatility",
      },
      {
        id: "nordlanderhuman",
        name: "Nordlander (Human)",
        species: "human",
        movement: 4,
        fate: "2-3",
        traits: ["Versatile"],
        characteristics: {
          WS: "20+2d10",
          BS: "20+2d10", 
          S: "20+2d10",
          T: "20+2d10",
          I: "20+2d10",
          Ag: "20+2d10",
          Dex: "20+2d10",
          Int: "20+2d10",
          WP: "20+2d10",
          Fel: "20+2d10",
        },
        description: "Balanced across all characteristics with natural versatility",
      },
      {
        id: "bjornlinghuman",
        name: "Bjornling (Norse Human)",
          species: "human",
        movement: 4,
        fate: "2-3",
        traits: ["Versatile"],
        characteristics: {
          WS: "20+2d10",
          BS: "20+2d10", 
          S: "20+2d10",
          T: "20+2d10",
          I: "20+2d10",
          Ag: "20+2d10",
          Dex: "20+2d10",
          Int: "20+2d10",
          WP: "20+2d10",
          Fel: "20+2d10",
        },
        description: "Balanced across all characteristics with natural versatility",
      },
      {
        id: "sarlhuman",
        name: "Sarl (Norse Human)",
          species: "human",
        movement: 4,
        fate: "2-3",
        traits: ["Versatile"],
        characteristics: {
          WS: "20+2d10",
          BS: "20+2d10", 
          S: "20+2d10",
          T: "20+2d10",
          I: "20+2d10",
          Ag: "20+2d10",
          Dex: "20+2d10",
          Int: "20+2d10",
          WP: "20+2d10",
          Fel: "20+2d10",
        },
        description: "Balanced across all characteristics with natural versatility",
      },
      {
        id: "skaelinghuman",
        name: "Skaeling (Norse Human)",
          species: "human",
        movement: 4,
        fate: "2-3",
        traits: ["Versatile"],
        characteristics: {
          WS: "20+2d10",
          BS: "20+2d10", 
          S: "20+2d10",
          T: "20+2d10",
          I: "20+2d10",
          Ag: "20+2d10",
          Dex: "20+2d10",
          Int: "20+2d10",
          WP: "20+2d10",
          Fel: "20+2d10",
        },
        description: "Balanced across all characteristics with natural versatility",
      },
      {
        id: "gnome",
        name: "Gnome",
          species: "gnome",
        movement: 3,
        fate: "2",
        traits: ["Versatile"],
        characteristics: {
          WS: "20+2d10",
          BS: "10+2d10", 
          S: "10+2d10",
          T: "15+2d10",
          I: "30+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "30+2d10",
          WP: "40+2d10",
          Fel: "15+2d10",
        },
        description: "Balanced across all characteristics with natural versatility",
      },
      {
        id: "ogre",
        name: "Ogre",
          species: "ogre",
        movement: 6,
        fate: "0",
        traits: ["Versatile"],
        characteristics: {
          WS: "20+2d10",
          BS: "10+2d10", 
          S: "35+2d10",
          T: "35+2d10",
          I: "0+2d10",
          Ag: "15+2d10",
          Dex: "10+2d10",
          Int: "10+2d10",
          WP: "10+2d10",
          Fel: "10+2d10",
        },
        description: "Balanced across all characteristics with natural versatility",
      },
      {
        id: "salzenmunderhuman",
        name: "Salzenmunder (Human)",
          species: "human",
        movement: 4,
        fate: "2-3",
        traits: ["Versatile"],
        characteristics: {
          WS: "20+2d10",
          BS: "20+2d10", 
          S: "20+2d10",
          T: "20+2d10",
          I: "20+2d10",
          Ag: "20+2d10",
          Dex: "20+2d10",
          Int: "20+2d10",
          WP: "20+2d10",
          Fel: "20+2d10",
        },
        description: "Balanced across all characteristics with natural versatility",
      },
      {
        id: "tileanhuman",
        name: "Tilean (Human)",
          species: "human",
        movement: 4,
        fate: "2-3",
        traits: ["Versatile"],
        characteristics: {
          WS: "20+2d10",
          BS: "20+2d10", 
          S: "20+2d10",
          T: "20+2d10",
          I: "20+2d10",
          Ag: "20+2d10",
          Dex: "20+2d10",
          Int: "20+2d10",
          WP: "20+2d10",
          Fel: "20+2d10",
        },
        description: "Balanced across all characteristics with natural versatility",
      },
      {
        id: "seaelf",
        name: "Sea Elf", 
          species: "elf",
        movement: 5,
        fate: "1",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "30+2d10",
          BS: "30+2d10",
          S: "20+2d10",
          T: "20+2d10",
          I: "40+2d10",
          Ag: "30+2d10",
          Dex: "30+2d10",
          Int: "30+2d10",
          WP: "30+2d10",
          Fel: "20+2d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "skink",
        name: "Skink",
          species: "lizard",
        movement: 6,
        fate: "1",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "10+2d10",
          BS: "25+2d10",
          S: "20+2d10",
          T: "15+2d10",
          I: "30+2d10",
          Ag: "30+2d10",
          Dex: "20+2d10",
          Int: "20+2d10",
          WP: "15+2d10",
          Fel: "15+2d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "chameleonskink",
        name: "Chameleon Skink",
          species: "lizard",
        movement: 6,
        fate: "1",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "10+2d10",
          BS: "35+2d10",
          S: "20+2d10",
          T: "15+2d10",
          I: "30+2d10",
          Ag: "35+2d10",
          Dex: "20+2d10",
          Int: "20+2d10",
          WP: "15+2d10",
          Fel: "10+2d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "bear",
        name: "bear",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "boar",
        name: "boar",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "giantspider",
        name: "Giant Spider",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "dog",
        name: "Dog",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "giantrat",
        name: "Giant Rat",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "horse",
        name: "Horse",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "pigeon",
        name: "Pigeon",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "snake",
        name: "Snake",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "wolf",
        name: "Wolf",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "basilisk",
        name: "Basilisk",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "bogoctopus",
        name: "Bog Octopus",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "cavesquig",
        name: "Cave Squig",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "demigryph",
        name: "Demigryph",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "dragon",
        name: "Dragon (Base)",
          species: "monstrousrace",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "fenbeast",
        name: "Fenbeast",
          species: "monster",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "fimir",
        name: "Fimir",
          species: "monstrousrace",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "giant",
        name: "Giant",
          species: "monstrousrace",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "griffon",
        name: "Griffon",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "hippogryph",
        name: "Hippogryph",
          species: "beast",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "hydra",
        name: "Hydra",
          species: "monster",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "jabberslythe",
        name: "Jabberslythe",
          species: "monster",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "manticore",
        name: "Manticore",
          species: "monster",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "pegasi",
        name: "Pegasi",
          species: "monster",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "troll",
        name: "Troll",
          species: "monstrousrace",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "wyvern",
        name: "Wyvern",
          species: "monster",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "orc",
        name: "Orc",
          species: "greenskin",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "goblin",
        name: "Goblin",
          species: "greenskin",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "snotling",
        name: "Snotling",
          species: "greenskin",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "skeleton",
        name: "Skeleton",
          species: "undead",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "zombie",
        name: "Zombie",
          species: "undead",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "direwolf",
        name: "Dire Wolf",
          species: "undead",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "cryptghoul",
        name: "Crypt Ghoul",
          species: "undead",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "varghulf",
        name: "Varghulf",
          species: "undead",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "cairnwraith",
        name: "Cairn Wraiths",
          species: "undead",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "tombbanshee",
        name: "Tomb Banshee",
          species: "undead",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "vampire",
        name: "Vampire",
          species: "undead",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "ghost",
        name: "Ghost",
          species: "undead",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "gor",
        name: "Gor",
          species: "chaos",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "ungor",
        name: "Ungor",
          species: "chaos",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "minotaur",
        name: "Minotaur",
          species: "chaos",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "brayshaman",
        name: "Bray Shaman",
          species: "chaos",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "mutant",
        name: "Mutant",
          species: "chaos",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "cultist",
        name: "Cultist",
          species: "chaos",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "chaoswarrior",
        name: "Chaos Warrior",
          species: "chaos",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "bloodletter",
        name: "Bloodletter",
          species: "demon",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "daemonette",
        name: "Daemonette",
          species: "demon",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "daemonprince",
        name: "Daemon Prince",
          species: "demon",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "clanrat",
        name: "Clan Rat",
          species: "skaven",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "stormvermin",
        name: "Storm Vermin",
          species: "skaven",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
      {
        id: "ratogre",
        name: "Rat Ogre",
          species: "skaven",
        movement: 4,
        fate: "0",
        traits: ["Acute Senses", "Hardy"],
        characteristics: {
          WS: "35+0d10",
          BS: "0+0d10",
          S: "55+0d10",
          T: "45+0d10",
          I: "20+0d10",
          Ag: "25+0d10",
          Dex: "15+0d10",
          Int: "10+0d10",
          WP: "15+0d10",
          Fel: "0+0d10",
        },
        description: "High Ballistic Skill and Agility with woodland expertise",
      },
    ];

    ];

    this.careers = [
      // ACADEMICS CLASS CAREER PATHS:
      // - Apothecary
      // - Engineer  
      // - Lawyer
      // - Nun
      // - Physician
      // - Priest
      // - Scholar
      // - Wizard

      // BURGHERS CLASS CAREER PATHS:
      // - Agitator
      // - Artisan
      // - Beggar
      // - Investigator
      // - Merchant
      // - Rat Catcher
      // - Townsman
      // - Watchman

      // COURTIERS CLASS CAREER PATHS:
      // - Advisor
      // - Artist
      // - Duelist
      // - Envoy
      // - Noble
      // - Servant
      // - Spy
      // - Warden

      // PEASANTS CLASS CAREER PATHS:
      // - Bailiff
      // - Hedge Witch
      // - Herbalist
      // - Hunter
      // - Miner
      // - Mystic
      // - Scout
      // - Villager

      // RANGERS CLASS CAREER PATHS:
      // - Bounty Hunter
      // - Coachman
      // - Entertainer
      // - Flagellant
      // - Messenger
      // - Pedlar
      // - Road Warden
      // - Witch Hunter

      // RIVERFOLK CLASS CAREER PATHS:
      // - Boatman
      // - Huffer
      // - Riverwarden
      // - Riverwoman
      // - Seaman
      // - Smuggler
      // - Stevedore
      // - Wrecker

      // ROGUES CLASS CAREER PATHS:
      // - Bawd
      // - Charlatan
      // - Fence
      // - Grave Robber
      // - Outlaw
      // - Racketeer
      // - Thief
      // - Witch

      // WARRIORS CLASS CAREER PATHS:
      // - Cavalryman
      // - Guard
      // - Knight
      // - Pit Fighter
      // - Protagonist
      // - Slayer
      // - Soldier
      // - Warrior Priest

      // IMPLEMENTED ACADEMICS CLASS CAREER PATHS
      // Apothecary Career Path

      {
        id: "apothecary-apprentice",
        name: "Apothecary Apprentice",
        class: "Academic",
        careerPath: "Apothecary",
        tier: 1,
        description: "Novice apothecaries learning the basics of healing, chemistry, and plant lore.",
        advances: { WS: 0, BS: 0, S: 0, T: 5, I: 0, Ag: 0, Dex: 5, Int: 5, WP: 0, Fel: 0 },
        skills: [
          "Consume Alcohol",
          "Heal",
          "Language (Classical)",
          "Lore (Chemistry)",
          "Lore (Medicine)",
          "Lore (Plants)",
          "Trade (Apothecary)",
          "Trade (Poisoner)"
        ],
        talents: [
          "Concoct",
          "Craftsman (Apothecary)",
          "Etiquette (Scholar)",
          "Read/Write"
        ],
        availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        id: "apothecary",
        name: "Apothecary",
        class: "Academic",
        careerPath: "Apothecary",
        tier: 2,
        description: "Skilled apothecaries capable of creating remedies and managing poisons.",
        advances: { WS: 0, BS: 0, S: 0, T: 5, I: 0, Ag: 0, Dex: 5, Int: 5, WP: 0, Fel: 5 },
        skills: [
          "Charm",
          "Haggle",
          "Lore (Science)",
          "Gossip",
          "Language (Guilder)",
          "Perception"
        ],
        talents: [
          "Criminal",
          "Dealmaker",
          "Etiquette (Guilder)",
          "Pharmacist"
        ],
        availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        id: "master-apothecary",
        name: "Master Apothecary",
        class: "Academic",
        careerPath: "Apothecary",
        tier: 3,
        description: "Experienced masters of medicine and alchemy, trusted with complex concoctions and secret knowledge.",
        advances: { WS: 0, BS: 0, S: 0, T: 5, I: 5, Ag: 0, Dex: 5, Int: 5, WP: 0, Fel: 5 },
        skills: [
          "Intuition",
          "Leadership",
          "Research",
          "Secret Signs (Guilder)"
        ],
        talents: [
          "Bookish",
          "Master Tradesman (Apothecary)",
          "Resistance (Poison)",
          "Savvy"
        ],
        availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        id: "apothecary-general",
        name: "Apothecary-General",
        class: "Academic",
        careerPath: "Apothecary",
        tier: 4,
        description: "Renowned apothecaries who oversee the craft, advising governments and noble houses on remedies and poisons.",
        advances: { WS: 0, BS: 0, S: 0, T: 5, I: 5, Ag: 0, Dex: 5, Int: 5, WP: 5, Fel: 5 },
        skills: [
          "Intimidate",
          "Ride (Horse)"
        ],
        talents: [
          "Acute Sense (Taste)",
          "Coolheaded",
          "Master Tradesman (Poisoner)",
          "Savant (Apothecary)"
        ],
        availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        id: "student-engineer",
        name: "Student Engineer",
        class: "Academic",
        careerPath: "Engineer",
        tier: 1,
        description: "Novice engineers learning basic construction, mechanics, and ranged technologies.",
        advances: { WS: 0, BS: 5, S: 0, T: 0, I: 5, Ag: 5, Dex: 5, Int: 5, WP: 0, Fel: 0 },
        skills: [
          "Consume Alcohol",
          "Cool",
          "Endurance",
          "Language (Classical)",
          "Lore (Engineer)",
          "Perception",
          "Ranged (Blackpowder)",
          "Trade (Engineer)"
        ],
        talents: [
          "Artistic",
          "Gunner",
          "Read/Write",
          "Tinker"
        ],
        availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        id: "engineer",
        name: "Engineer",
        class: "Academic",
        careerPath: "Engineer",
        tier: 2,
        description: "Skilled engineers capable of navigating, driving, and managing complex technical projects.",
        advances: { WS: 0, BS: 5, S: 0, T: 0, I: 5, Ag: 5, Dex: 5, Int: 5, WP: 0, Fel: 0 },
        skills: [
          "Drive",
          "Dodge",
          "Navigation",
          "Ranged (Engineering)",
          "Research",
          "Language (Guilder)"
        ],
        talents: [
          "Craftsman (Engineer)",
          "Etiquette (Guilder)",
          "Marksman",
          "Orientation"
        ],
        availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        id: "master-engineer",
        name: "Master Engineer",
        class: "Academic",
        careerPath: "Engineer",
        tier: 3,
        description: "Experienced engineers leading projects, managing workshops, and mentoring apprentices.",
        advances: { WS: 0, BS: 5, S: 0, T: 5, I: 5, Ag: 5, Dex: 5, Int: 5, WP: 0, Fel: 0 },
        skills: [
          "Language (Khazalid)",
          "Leadership",
          "Ride (Horse)",
          "Secret Signs (Guilder)"
        ],
        talents: [
          "Etiquette (Scholar)",
          "Master Tradesman (Engineering)",
          "Sniper",
          "Super Numerate"
        ],
        availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        id: "chartered-engineer",
        name: "Chartered Engineer",
        class: "Academic",
        careerPath: "Engineer",
        tier: 4,
        description: "Renowned engineers with mastery over all technical disciplines, capable of overseeing large-scale projects.",
        advances: { WS: 0, BS: 5, S: 0, T: 5, I: 5, Ag: 5, Dex: 5, Int: 5, WP: 5, Fel: 0 },
        skills: [
          "Language (Any)",
          "Lore (Any)"
        ],
        talents: [
          "Magnum Opus",
          "Rapid Reload",
          "Savant (Engineering)",
          "Unshakeable"
        ],
        availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
      id: "student-lawyer",
      name: "Student Lawyer",
      class: "Academic",
      careerPath: "Lawyer",
      tier: 1,
      description: "Novice lawyers learning the basics of law, theology, and court procedures.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 5, Ag: 0, Dex: 5, Int: 5, WP: 0, Fel: 0 },
      skills: [
        "Consume Alcohol",
        "Endurance",
        "Haggle",
        "Language (Classical)",
        "Lore (Law)",
        "Lore (Theology)",
        "Perception",
        "Research"
      ],
      talents: [
        "Blather",
        "Etiquette (Scholar)",
        "Read/Write",
        "Speedreader"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "lawyer",
      name: "Lawyer",
      class: "Academic",
      careerPath: "Lawyer",
      tier: 2,
      description: "Practicing lawyers skilled in persuasion, negotiation, and the subtleties of court proceedings.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 5, Ag: 0, Dex: 5, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Bribery",
        "Charm",
        "Gossip",
        "Intuition",
        "Language (Guilder)",
        "Secret Signs (Guilder)"
      ],
      talents: [
        "Argumentative",
        "Criminal",
        "Etiquette (Guilder)",
        "Suave"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "barrister",
      name: "Barrister",
      class: "Academic",
      careerPath: "Lawyer",
      tier: 3,
      description: "Experienced barristers capable of influencing courts and managing complex legal cases.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 5, Ag: 0, Dex: 5, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Art (Writing)",
        "Entertain (Speeches)",
        "Intimidate",
        "Lore (Any)"
      ],
      talents: [
        "Bookish",
        "Cat-tongued",
        "Impassioned Zeal",
        "Savvy"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "judge",
      name: "Judge",
      class: "Academic",
      careerPath: "Lawyer",
      tier: 4,
      description: "Authority figures in the law, commanding respect and overseeing justice with mastery.",
      advances: { WS: 0, BS: 0, S: 0, T: 5, I: 5, Ag: 0, Dex: 5, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Cool",
        "Lore (Any)"
      ],
      talents: [
        "Commanding Presence",
        "Kingpin",
        "Savant (Law)",
        "Wealthy"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "novitiate",
      name: "Novitiate",
      class: "Academic",
      careerPath: "Religious",
      tier: 1,
      description: "New members of a religious order, learning theology, ritual, and basic care for the community.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 0, Ag: 0, Dex: 5, Int: 5, WP: 0, Fel: 5 },
      skills: [
        "Art (Calligraphy)",
        "Cool",
        "Endurance",
        "Entertain (Storyteller)",
        "Gossip",
        "Heal",
        "Lore (Theology)",
        "Pray"
      ],
      talents: [
        "Bless (Any)",
        "Stone Soup",
        "Panhandle",
        "Read/Write"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "nun",
      name: "Nun",
      class: "Academic",
      careerPath: "Religious",
      tier: 2,
      description: "Devoted members performing duties within the order and mastering specialized trades.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 0, Ag: 0, Dex: 5, Int: 5, WP: 0, Fel: 5 },
      skills: [
        "Charm",
        "Melee (Any)",
        "Research",
        "Trade (Brewer)",
        "Trade (Herbalist)",
        "Trade (Vintner)"
      ],
      talents: [
        "Etiquette (Cultists)",
        "Field Dressing",
        "Holy Visions",
        "Invoke (Any)"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "abbess",
      name: "Abbess",
      class: "Academic",
      careerPath: "Religious",
      tier: 3,
      description: "Leaders within the order, overseeing operations, politics, and the education of junior members.",
      advances: { WS: 0, BS: 0, S: 0, T: 5, I: 5, Ag: 0, Dex: 5, Int: 5, WP: 0, Fel: 5 },
      skills: [
        "Leadership",
        "Lore (Local)",
        "Lore (Politics)",
        "Perception"
      ],
      talents: [
        "Resistance (Any)",
        "Robust",
        "Savant (Theology)",
        "Stouthearted"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "prioress-general",
      name: "Prioress General",
      class: "Academic",
      careerPath: "Religious",
      tier: 4,
      description: "Supreme leaders of the order, guiding their members with authority and wisdom.",
      advances: { WS: 0, BS: 0, S: 0, T: 5, I: 5, Ag: 0, Dex: 5, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Language (Any)",
        "Lore (Any)"
      ],
      talents: [
        "Commanding Presence",
        "Iron Will",
        "Pure Soul",
        "Strong-minded"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "physicians-apprentice",
      name: "Physician's Apprentice",
      class: "Academic",
      careerPath: "Physician",
      tier: 1,
      description: "Beginners learning the basics of medicine, patient care, and anatomy under supervision.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 0, Ag: 0, Dex: 5, Int: 5, WP: 5, Fel: 0 },
      skills: [
        "Bribery",
        "Cool",
        "Drive",
        "Endurance",
        "Gossip",
        "Heal",
        "Perception",
        "Sleight of Hand"
      ],
      talents: [
        "Bookish",
        "Field Dressing",
        "Read/Write",
        "Strike to Stun"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "physician",
      name: "Physician",
      class: "Academic",
      careerPath: "Physician",
      tier: 2,
      description: "Trained medical professionals capable of diagnosing and treating illnesses, as well as performing basic surgeries.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 0, Ag: 0, Dex: 5, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Charm",
        "Haggle",
        "Language (Guilder)",
        "Lore (Anatomy)",
        "Lore (Medicine)",
        "Trade (Barber)"
      ],
      talents: [
        "Coolheaded",
        "Criminal",
        "Etiquette (Guilder)",
        "Surgery"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "doktor",
      name: "Doktor",
      class: "Academic",
      careerPath: "Physician",
      tier: 3,
      description: "Expert physicians with advanced knowledge in research, disease resistance, and surgical procedures.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 5, Ag: 0, Dex: 5, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Consume Alcohol",
        "Intimidate",
        "Leadership",
        "Research"
      ],
      talents: [
        "Etiquette (Scholars)",
        "Resistance (Disease)",
        "Savvy",
        "Strike to Injure"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "court-physician",
      name: "Court Physician",
      class: "Academic",
      careerPath: "Physician",
      tier: 4,
      description: "Elite physicians serving nobility, combining advanced medical expertise with diplomacy and courtly skills.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 5, Ag: 5, Dex: 5, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Lore (Noble)",
        "Perform (Dancing)"
      ],
      talents: [
        "Etiquette (Nobles)",
        "Nimble Fingered",
        "Savant (Medicine)",
        "Strong-minded"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "initiate",
      name: "Initiate",
      class: "Academic",
      careerPath: "Priest",
      tier: 1,
      description: "New members of the clergy, learning theology, ritual, and basic duties within the order.",
      advances: { WS: 0, BS: 0, S: 0, T: 5, I: 0, Ag: 5, Dex: 0, Int: 0, WP: 5, Fel: 0 },
      skills: [
        "Athletics",
        "Cool",
        "Endurance",
        "Intuition",
        "Lore (Theology)",
        "Perception",
        "Pray",
        "Research"
      ],
      talents: [
        "Bless (Any)",
        "Holy Visions",
        "Read/Write",
        "Suave"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "priest",
      name: "Priest",
      class: "Academic",
      careerPath: "Priest",
      tier: 2,
      description: "Clergy responsible for performing ceremonies, counseling the faithful, and basic leadership within the order.",
      advances: { WS: 0, BS: 0, S: 0, T: 5, I: 0, Ag: 5, Dex: 0, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Charm",
        "Entertain (Storytelling)",
        "Gossip",
        "Heal",
        "Intimidate",
        "Melee (Basic)"
      ],
      talents: [
        "Blather",
        "Bookish",
        "Etiquette (Cultists)",
        "Invoke (Any)"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "high-priest",
      name: "High Priest",
      class: "Academic",
      careerPath: "Priest",
      tier: 3,
      description: "Senior clergy overseeing major ceremonies, spiritual guidance, and administration of the order.",
      advances: { WS: 0, BS: 0, S: 0, T: 5, I: 0, Ag: 5, Dex: 0, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Art (Writing)",
        "Entertain (Speeches)",
        "Leadership",
        "Lore (Heraldry)"
      ],
      talents: [
        "Acute Sense (Any)",
        "Hatred (Any)",
        "Impassioned Zeal",
        "Strong-minded"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "lector",
      name: "Lector",
      class: "Academic",
      careerPath: "Priest",
      tier: 4,
      description: "Elite clergy combining religious scholarship with leadership and teaching roles, guiding other priests.",
      advances: { WS: 0, BS: 0, S: 0, T: 5, I: 5, Ag: 5, Dex: 0, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Language (Any)",
        "Lore (Politics)"
      ],
      talents: [
        "Master Orator",
        "Pure Soul",
        "Resistance (Any)",
        "Savant (Theology)"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "student",
      name: "Student",
      class: "Academic",
      careerPath: "Scholar",
      tier: 1,
      description: "New scholars learning theory, research methods, and basic knowledge across various disciplines.",
      advances: { WS: 0, BS: 0, S: 0, T: 5, I: 0, Ag: 0, Dex: 0, Int: 5, WP: 5, Fel: 0 },
      skills: [
        "Consume Alcohol",
        "Entertain (Storytelling)",
        "Gamble",
        "Gossip",
        "Haggle",
        "Language (Classical)",
        "Lore (Any)",
        "Research"
      ],
      talents: [
        "Carouser",
        "Read/Write",
        "Savvy",
        "Super Numerate"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "scholar",
      name: "Scholar",
      class: "Academic",
      careerPath: "Scholar",
      tier: 2,
      description: "Intermediate academics, developing deeper expertise and practical skills in their chosen fields.",
      advances: { WS: 0, BS: 0, S: 0, T: 5, I: 5, Ag: 0, Dex: 0, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Art (Writing)",
        "Intuition",
        "Language (Any)",
        "Lore (Any)",
        "Perception",
        "Trade (Any)"
      ],
      talents: [
        "Bookish",
        "Etiquette (Scholars)",
        "Speedreader",
        "Suave"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "fellow",
      name: "Fellow",
      class: "Academic",
      careerPath: "Scholar",
      tier: 3,
      description: "Senior academics with deep expertise in their chosen fields of study.",
      advances: { WS: 0, BS: 0, S: 0, T: 5, I: 5, Ag: 0, Dex: 0, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Entertain (Lecture)",
        "Intimidate",
        "Language (Any)",
        "Lore (Any)"
      ],
      talents: [
        "Linguistics",
        "Public Speaker",
        "Savant (Any)",
        "Tower of Memories"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "professor",
      name: "Professor",
      class: "Academic",
      careerPath: "Scholar",
      tier: 4,
      description: "Elite scholars and thought leaders, guiding research and teaching across the academy.",
      advances: { WS: 0, BS: 0, S: 0, T: 5, I: 5, Ag: 0, Dex: 5, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Entertain (Rhetoric)",
        "Lore (Any)"
      ],
      talents: [
        "Magnum Opus",
        "Master Orator",
        "Savant (Any)",
        "Sharp"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "wizard-apprentice",
      name: "Wizard's Apprentice",
      class: "Academic",
      careerPath: "Wizard",
      tier: 1,
      description: "Beginners in the arcane arts, learning to channel magical energies and understand basic spellcraft.",
      advances: { WS: 5, BS: 0, S: 0, T: 0, I: 0, Ag: 0, Dex: 0, Int: 5, WP: 5, Fel: 0 },
      skills: [
        "Channelling (Any Colour)",
        "Dodge",
        "Intuition",
        "Language (Magick)",
        "Lore (Magic)",
        "Melee (Basic)",
        "Melee (Polearm)",
        "Perception"
      ],
      talents: [
        "Aethyric Attunement",
        "Petty Magic",
        "Read/Write",
        "Second Sight"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "wizard",
      name: "Wizard",
      class: "Academic",
      careerPath: "Wizard",
      tier: 2,
      description: "Practiced spellcasters, able to manipulate magical forces and gain knowledge of advanced arcane lore.",
      advances: { WS: 5, BS: 0, S: 0, T: 0, I: 5, Ag: 0, Dex: 0, Int: 5, WP: 5, Fel: 0 },
      skills: [
        "Charm",
        "Cool",
        "Gossip",
        "Intimidate",
        "Language (Battle)",
        "Language (Any)"
      ],
      talents: [
        "Arcane Magic (Any Arcane Lore)",
        "Detect Artefact",
        "Fast Hands",
        "Sixth Sense"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "master-wizard",
      name: "Master Wizard",
      class: "Academic",
      careerPath: "Wizard",
      tier: 3,
      description: "Experienced magicians, commanding powerful spells and mentoring junior wizards.",
      advances: { WS: 5, BS: 0, S: 0, T: 0, I: 5, Ag: 5, Dex: 0, Int: 5, WP: 5, Fel: 0 },
      skills: [
        "Animal Care",
        "Evaluate",
        "Lore (Warfare)",
        "Ride (Horse)"
      ],
      talents: [
        "Dual Wielder",
        "Instinctive Diction",
        "Magical Sense",
        "Menacing"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "wizard-lord",
      name: "Wizard Lord",
      class: "Academic",
      careerPath: "Wizard",
      tier: 4,
      description: "Masters of the arcane, leading magical institutions and wielding spells of tremendous power.",
      advances: { WS: 5, BS: 0, S: 0, T: 0, I: 5, Ag: 5, Dex: 0, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Language (Any)",
        "Lore (Any)"
      ],
      talents: [
        "Combat Aware",
        "Frightening",
        "Iron Will",
        "War Wizard"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "pamphleteer",
      name: "Pamphleteer",
      class: "Burgher",
      careerPath: "Political",
      tier: 1,
      description: "An aspiring political agitator, skilled in writing, persuasion, and grassroots influence.",
      advances: { WS: 0, BS: 5, S: 0, T: 0, I: 0, Ag: 0, Dex: 0, Int: 5, WP: 0, Fel: 5 },
      skills: [
        "Art (Writing)",
        "Bribery",
        "Charm",
        "Consume Alcohol",
        "Gossip",
        "Haggle",
        "Lore (Politics)",
        "Trade (Printing)"
      ],
      talents: [
        "Blather",
        "Gregarious",
        "Panhandle",
        "Read/Write"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "agitator",
      name: "Agitator",
      class: "Burgher",
      careerPath: "Political",
      tier: 2,
      description: "Organizers and instigators, stirring public opinion and rallying supporters.",
      advances: { WS: 0, BS: 5, S: 0, T: 0, I: 0, Ag: 5, Dex: 0, Int: 5, WP: 0, Fel: 5 },
      skills: [
        "Cool",
        "Dodge",
        "Entertain (Storytelling)",
        "Gamble",
        "Intuition",
        "Leadership"
      ],
      talents: [
        "Alley Cat",
        "Argumentative",
        "Impassioned Zeal",
        "Public Speaker"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "rabble-rouser",
      name: "Rabble Rouser",
      class: "Burgher",
      careerPath: "Political",
      tier: 3,
      description: "Fiery public speakers and street leaders, skilled in intimidation and personal combat.",
      advances: { WS: 0, BS: 5, S: 0, T: 0, I: 0, Ag: 5, Dex: 0, Int: 5, WP: 0, Fel: 5 },
      skills: [
        "Athletics",
        "Intimidate",
        "Melee (Brawling)",
        "Perception"
      ],
      talents: [
        "Cat-tongued",
        "Dirty Fighting",
        "Flee!",
        "Step Aside"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "demagogue",
      name: "Demagogue",
      class: "Burgher",
      careerPath: "Political",
      tier: 4,
      description: "Influential political leaders and master orators, commanding respect and loyalty from the masses.",
      advances: { WS: 5, BS: 5, S: 0, T: 0, I: 5, Ag: 5, Dex: 0, Int: 5, WP: 0, Fel: 5 },
      skills: [
        "Lore (Heraldry)",
        "Ride (Horse)"
      ],
      talents: [
        "Etiquette (Any)",
        "Master Orator",
        "Schemer",
        "Suave"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "apprentice-artisan",
      name: "Apprentice Artisan",
      class: "Burgher",
      careerPath: "Craftsman",
      tier: 1,
      description: "An entry-level artisan, learning basic trades and honing practical skills in a workshop environment.",
      advances: { WS: 0, BS: 0, S: 5, T: 5, I: 0, Ag: 0, Dex: 5, Int: 0, WP: 0, Fel: 0 },
      skills: [
        "Athletics",
        "Cool",
        "Consume Alcohol",
        "Dodge",
        "Endurance",
        "Evaluate",
        "Stealth (Urban)",
        "Trade (Any)"
      ],
      talents: [
        "Artistic",
        "Craftsman (Any)",
        "Strong Back",
        "Very Strong"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "artisan",
      name: "Artisan",
      class: "Burgher",
      careerPath: "Craftsman",
      tier: 2,
      description: "Skilled tradesperson producing quality work, managing smaller projects and apprentices.",
      advances: { WS: 0, BS: 0, S: 5, T: 5, I: 0, Ag: 0, Dex: 5, Int: 0, WP: 5, Fel: 0 },
      skills: [
        "Charm",
        "Haggle",
        "Lore (Local)",
        "Gossip",
        "Language (Guilder)",
        "Perception"
      ],
      talents: [
        "Dealmaker",
        "Etiquette (Guilder)",
        "Nimble Fingered",
        "Sturdy"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "master-artisan",
      name: "Master Artisan",
      class: "Burgher",
      careerPath: "Craftsman",
      tier: 3,
      description: "Experienced master, capable of leading projects, teaching apprentices, and producing exceptional craftsmanship.",
      advances: { WS: 0, BS: 0, S: 5, T: 5, I: 0, Ag: 0, Dex: 5, Int: 0, WP: 5, Fel: 5 },
      skills: [
        "Intuition",
        "Leadership",
        "Research",
        "Secret Signs (Guilder)"
      ],
      talents: [
        "Acute Sense (Taste or Touch)",
        "Master Tradesman (Any)",
        "Read/Write",
        "Tinker"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "guildmaster",
      name: "Guildmaster",
      class: "Burgher",
      careerPath: "Craftsman",
      tier: 4,
      description: "Head of a guild, overseeing trade, apprentices, and maintaining influence in the artisan community.",
      advances: { WS: 0, BS: 0, S: 5, T: 5, I: 5, Ag: 0, Dex: 5, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Bribery",
        "Intimidate"
      ],
      talents: [
        "Briber",
        "Magnum Opus",
        "Public Speaker",
        "Schemer"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "pauper",
      name: "Pauper",
      class: "Burgher",
      careerPath: "Vagabond",
      tier: 1,
      description: "A destitute individual, surviving on the streets and learning basic urban skills for survival.",
      advances: { WS: 0, BS: 0, S: 0, T: 5, I: 0, Ag: 5, Dex: 0, Int: 0, WP: 0, Fel: 5 },
      skills: [
        "Athletics",
        "Charm",
        "Consume Alcohol",
        "Cool",
        "Dodge",
        "Endurance",
        "Intuition",
        "Stealth (Urban)"
      ],
      talents: [
        "Panhandle",
        "Resistance (Disease)",
        "Stone Soup",
        "Very Resilient"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "beggar",
      name: "Beggar",
      class: "Burgher",
      careerPath: "Vagabond",
      tier: 2,
      description: "Streetwise and resourceful, capable of surviving through cunning and minor tricks.",
      advances: { WS: 0, BS: 0, S: 0, T: 5, I: 0, Ag: 5, Dex: 0, Int: 0, WP: 5, Fel: 5 },
      skills: [
        "Entertain (Acting)",
        "Entertain (Any)",
        "Gossip",
        "Haggle",
        "Perception",
        "Sleight of Hand"
      ],
      talents: [
        "Alley Cat",
        "Beneath Notice",
        "Criminal",
        "Etiquette (Criminals)"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "master-beggar",
      name: "Master Beggar",
      class: "Burgher",
      careerPath: "Vagabond",
      tier: 3,
      description: "Leader among the street community, skilled in influence, organization, and urban survival.",
      advances: { WS: 0, BS: 0, S: 0, T: 5, I: 0, Ag: 5, Dex: 0, Int: 0, WP: 5, Fel: 5 },
      skills: [
        "Charm Animal",
        "Leadership",
        "Lore (Local)",
        "Secret Signs (Vagabond)"
      ],
      talents: [
        "Blather",
        "Dirty Fighting",
        "Hardy",
        "Step Aside"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "beggar-king",
      name: "Beggar King",
      class: "Burgher",
      careerPath: "Vagabond",
      tier: 4,
      description: "Ruler of the underworld of the streets, commanding beggars and outcasts with authority.",
      advances: { WS: 5, BS: 0, S: 0, T: 5, I: 0, Ag: 5, Dex: 0, Int: 0, WP: 5, Fel: 5 },
      skills: [
        "Bribery",
        "Intimidate"
      ],
      talents: [
        "Cat-tongued",
        "Fearless (Watchmen)",
        "Kingpin"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "sleuth",
      name: "Sleuth",
      class: "Burgher",
      careerPath: "Investigator",
      tier: 1,
      description: "A keen observer and tracker, trained to gather information and notice details in urban environments.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 5, Ag: 5, Dex: 0, Int: 5, WP: 0, Fel: 0 },
      skills: [
        "Charm",
        "Climb",
        "Cool",
        "Gossip",
        "Intuition",
        "Perception",
        "Stealth (Urban)",
        "Track"
      ],
      talents: [
        "Alley Cat",
        "Beneath Notice",
        "Read/Write",
        "Sharp"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "investigator",
      name: "Investigator",
      class: "Burgher",
      careerPath: "Investigator",
      tier: 2,
      description: "Experienced at uncovering secrets, picking locks, and handling the seedy underbelly of the city.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 5, Ag: 5, Dex: 0, Int: 5, WP: 0, Fel: 5 },
      skills: [
        "Consume Alcohol",
        "Dodge",
        "Lore (Law)",
        "Melee (Brawling)",
        "Pick Lock",
        "Sleight of Hand"
      ],
      talents: [
        "Etiquette (Any)",
        "Savvy",
        "Shadow",
        "Tenacious"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "master-investigator",
      name: "Master Investigator",
      class: "Burgher",
      careerPath: "Investigator",
      tier: 3,
      description: "A master of deduction and leadership, capable of leading operations and solving complex cases.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 5, Ag: 5, Dex: 0, Int: 5, WP: 0, Fel: 5 },
      skills: [
        "Bribery",
        "Evaluate",
        "Leadership",
        "Lore (Any)"
      ],
      talents: [
        "Bookish",
        "Break and Enter",
        "Sixth Sense",
        "Suave"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "detective",
      name: "Detective",
      class: "Burgher",
      careerPath: "Investigator",
      tier: 4,
      description: "Elite investigator, commanding networks and resources to solve the most challenging cases.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 5, Ag: 5, Dex: 5, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Intimidate",
        "Lore (Any)"
      ],
      talents: [
        "Acute Sense (Any)",
        "Savant (Any)",
        "Speedreader",
        "Tower of Memories"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "trader",
      name: "Trader",
      class: "Burgher",
      careerPath: "Merchant",
      tier: 1,
      description: "A novice trader, learning the art of commerce, animal care, and small-scale trade.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 0, Ag: 5, Dex: 0, Int: 0, WP: 5, Fel: 5 },
      skills: [
        "Animal Care",
        "Bribery",
        "Charm",
        "Consume Alcohol",
        "Drive",
        "Gamble",
        "Gossip",
        "Haggle"
      ],
      talents: [
        "Blather",
        "Dealmaker",
        "Read/Write",
        "Suave"
      ],
      trappings: [
        "Abacus",
        "Mule and Cart",
        "Canvas Tarpaulin",
        "3d10 Silver Shillings"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "merchant",
      name: "Merchant",
      class: "Burgher",
      careerPath: "Merchant",
      tier: 2,
      description: "A skilled merchant, trading goods, managing caravans, and navigating local markets.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 0, Ag: 5, Dex: 0, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Evaluate",
        "Intuition",
        "Language (Any)",
        "Language (Guilder)",
        "Lore (Local)",
        "Perception"
      ],
      talents: [
        "Briber",
        "Embezzle",
        "Etiquette (Guilder)",
        "Savvy"
      ],
      trappings: [
        "Riverboat or 2 Wagons",
        "Guild License",
        "20 GC"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "master-merchant",
      name: "Master Merchant",
      class: "Burgher",
      careerPath: "Merchant",
      tier: 3,
      description: "An accomplished merchant, adept at negotiation, secret dealings, and managing large enterprises.",
      advances: { WS: 0, BS: 0, S: 0, T: 0, I: 5, Ag: 5, Dex: 0, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Cool",
        "Language (Classical)",
        "Navigation",
        "Secret Signs (Guilder)"
      ],
      talents: [
        "Cat-tongued",
        "Etiquette (Any)",
        "Numismatics",
        "Sharp"
      ],
      trappings: [
        "Town House with Servants",
        "Warehouse",
        "100 GC"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "merchant-prince",
      name: "Merchant Prince",
      class: "Burgher",
      careerPath: "Merchant",
      tier: 4,
      description: "The pinnacle of mercantile power, controlling vast wealth, estates, and extensive trade networks.",
      advances: { WS: 5, BS: 0, S: 0, T: 0, I: 5, Ag: 5, Dex: 0, Int: 5, WP: 5, Fel: 5 },
      skills: [
        "Lore (Any)",
        "Intimidate"
      ],
      talents: [
        "Iron Will",
        "Luck",
        "Schemer",
        "Wealthy"
      ],
      trappings: [
        "2 Riverboats or 4 Wagons",
        "Large Town Estate",
        "2 Warehouses",
        "1000 GC",
        "Quality Clothing"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "rat-hunter",
      name: "Rat Hunter",
      class: "Burgher",
      careerPath: "Rat Catching",
      tier: 1,
      description: "A novice rat hunter, learning the basics of tracking and dispatching vermin with dog assistance.",
      advances: { WS: 5, BS: 5, WP: 5, T: 0, I: 0, S: 0, Ag: 0, Dex: 0, Int: 0, Fel: 0 },
      skills: [
        "Athletics",
        "Animal Training (Dog)",
        "Charm Animal",
        "Consume Alcohol",
        "Endurance",
        "Melee (Basic)",
        "Ranged (Sling)",
        "Stealth (Underground or Urban)"
      ],
      talents: [
        "Night Vision",
        "Resistance (Disease)",
        "Strike Mighty Blow",
        "Strike to Stun"
      ],
      trappings: [
        "Sling with Ammunition",
        "Sack",
        "Small but Vicious Dog"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "rat-catcher",
      name: "Rat Catcher",
      class: "Burgher",
      careerPath: "Rat Catching",
      tier: 2,
      description: "A competent rat catcher, skilled in tracking and disposing of pests with traps and poison.",
      advances: { WS: 5, BS: 5, WP: 5, T: 0, I: 5, S: 0, Ag: 0, Dex: 0, Int: 0, Fel: 0 },
      skills: [
        "Animal Care",
        "Gossip",
        "Haggle",
        "Lore (Poison)",
        "Perception",
        "Set Trap"
      ],
      talents: [
        "Enclosed Fighter",
        "Etiquette (Guilder)",
        "Fearless (Rats)",
        "Very Resilient"
      ],
      trappings: [
        "Animal Traps",
        "Pole for Dead Rats"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "sewer-jack",
      name: "Sewer Jack",
      class: "Burgher",
      careerPath: "Rat Catching",
      tier: 3,
      description: "A seasoned sewer operative, adept at moving through underground tunnels and dealing with aggressive vermin.",
      advances: { WS: 5, BS: 5, WP: 5, T: 5, I: 5, S: 0, Ag: 0, Dex: 0, Int: 0, Fel: 0 },
      skills: [
        "Climb",
        "Cool",
        "Dodge",
        "Ranged (Crossbow Pistol)"
      ],
      talents: [
        "Hardy",
        "Stout-hearted",
        "Strong Legs",
        "Tunnel Rat"
      ],
      trappings: [
        "Davrich Lantern",
        "Hand Weapon",
        "Leather Jack"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "exterminator",
      name: "Exterminator",
      class: "Burgher",
      careerPath: "Rat Catching",
      tier: 4,
      description: "A master rat exterminator, leading operations against Skaven infestations and coordinating assistants.",
      advances: { WS: 5, BS: 5, WP: 5, T: 5, I: 5, S: 5, Ag: 0, Dex: 0, Int: 0, Fel: 0 },
      skills: [
        "Leadership",
        "Track"
      ],
      talents: [
        "Fearless (Skaven)",
        "Menacing",
        "Robust",
        "Strong-minded"
      ],
      trappings: [
        "Assistant",
        "Large and Vicious Dog",
        "Sack of Poisoned Bait (10 doses of Heartkill)"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "clerk",
      name: "Clerk",
      class: "Burgher",
      careerPath: "Urban Burgher",
      tier: 1,
      description: "A low-ranking clerk, learning the ropes of town life and basic administrative duties.",
      advances: { Ag: 5, Int: 5, Fel: 5, I: 0, Dex: 0, WP: 0, WS: 0, BS: 0, S: 0, T: 0 },
      skills: [
        "Charm",
        "Climb",
        "Consume Alcohol",
        "Drive",
        "Dodge",
        "Gamble",
        "Gossip",
        "Haggle"
      ],
      talents: [
        "Alley Cat",
        "Beneath Notice",
        "Etiquette (Servants)",
        "Sturdy"
      ],
      trappings: [
        "Lodgings",
        "Sturdy Boots"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "townsman",
      name: "Townsman",
      class: "Burgher",
      careerPath: "Urban Burgher",
      tier: 2,
      description: "A respected townsman, skilled in local trade, social dealings, and managing a modest household.",
      advances: { Ag: 5, Int: 5, Fel: 5, I: 5, Dex: 5, WP: 0, WS: 0, BS: 0, S: 0, T: 0 },
      skills: [
        "Bribery",
        "Evaluate",
        "Intuition",
        "Lore (Local)",
        "Melee (Brawling)",
        "Play (Any)"
      ],
      talents: [
        "Dealmaker",
        "Embezzle",
        "Etiquette (Any)",
        "Gregarious"
      ],
      trappings: [
        "Modest Townhouse",
        "Servant",
        "Quill and Ink"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "town-councillor",
      name: "Town Councillor",
      class: "Burgher",
      careerPath: "Urban Burgher",
      tier: 3,
      description: "An influential town councillor, managing civic duties, local politics, and maintaining order.",
      advances: { Ag: 5, Int: 5, Fel: 5, I: 5, Dex: 5, WP: 0, WS: 0, BS: 0, S: 0, T: 0 },
      skills: [
        "Cool",
        "Lore (Law)",
        "Perception",
        "Research"
      ],
      talents: [
        "Briber",
        "Public Speaker",
        "Read/Write",
        "Supportive"
      ],
      trappings: [
        "Coach and Driver",
        "Townhouse"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "burgomeister",
      name: "Burgomeister",
      class: "Burgher",
      careerPath: "Urban Burgher",
      tier: 4,
      description: "The leader of the town, wielding political power, commanding respect, and overseeing civic governance.",
      advances: { Ag: 5, Int: 5, Fel: 5, I: 5, Dex: 5, WP: 5, WS: 0, BS: 0, S: 0, T: 0 },
      skills: [
        "Lore (Politics)",
        "Intimidate"
      ],
      talents: [
        "Commanding Presence",
        "Master Orator",
        "Schemer",
        "Suave"
      ],
      trappings: [
        "Chains of Office",
        "Coach and Footman",
        "Quality Clothing",
        "Large Townhouse with Gardens and Servants"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }

    {
      id: "watch-recruit",
      name: "Watch Recruit",
      class: "Burgher",
      careerPath: "Town Watch",
      tier: 1,
      description: "A new recruit, learning the basics of policing, patrolling, and handling criminals.",
      advances: { WS: 5, S: 5, Fel: 5, WP: 0, I: 0, Int: 0, Ag: 0, Dex: 0, T: 0, BS: 0 },
      skills: [
        "Athletics",
        "Climb",
        "Consume Alcohol",
        "Dodge",
        "Endurance",
        "Gamble",
        "Melee (Any)",
        "Perception"
      ],
      talents: [
        "Drilled",
        "Hardy",
        "Strike to Stun",
        "Tenacious"
      ],
      trappings: [
        "Hand Weapon",
        "Leather Jack",
        "Uniform"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "watchman",
      name: "Watchman",
      class: "Burgher",
      careerPath: "Town Watch",
      tier: 2,
      description: "A trained watchman, skilled in observation, law enforcement, and handling local disturbances.",
      advances: { WS: 5, S: 5, Fel: 5, WP: 5, I: 5, Int: 0, Ag: 0, Dex: 0, T: 0, BS: 0 },
      skills: [
        "Charm",
        "Cool",
        "Gossip",
        "Intimidate",
        "Intuition",
        "Lore (Local)"
      ],
      talents: [
        "Break and Enter",
        "Criminal",
        "Night Vision",
        "Sprinter"
      ],
      trappings: [
        "Lantern and Pole",
        "Lamp Oil",
        "Copper Badge"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "watch-sergeant",
      name: "Watch Sergeant",
      class: "Burgher",
      careerPath: "Town Watch",
      tier: 3,
      description: "A seasoned sergeant, leading squads, maintaining order, and supervising patrols.",
      advances: { WS: 5, S: 5, Fel: 5, WP: 5, I: 5, Int: 0, Ag: 0, Dex: 0, T: 0, BS: 0 },
      skills: [
        "Entertain (Storytelling)",
        "Haggle",
        "Leadership",
        "Lore (Law)"
      ],
      talents: [
        "Disarm",
        "Etiquette (Soldiers)",
        "Fearless (Criminals)",
        "Nose for Trouble"
      ],
      trappings: [
        "Breastplate",
        "Helm",
        "Symbol of Rank"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "watch-captain",
      name: "Watch Captain",
      class: "Burgher",
      careerPath: "Town Watch",
      tier: 4,
      description: "The head of the town watch, commanding all officers, overseeing law enforcement, and managing political matters.",
      advances: { WS: 5, S: 5, Fel: 5, WP: 5, I: 5, Int: 5, Ag: 0, Dex: 0, T: 0, BS: 0 },
      skills: [
        "Lore (Politics)",
        "Ride (Horse)"
      ],
      talents: [
        "Public Speaker",
        "Robust",
        "Kingpin",
        "Schemer"
      ],
      trappings: [
        "Riding Horse with Saddle and Tack",
        "Quality Hat",
        "Quality Hand Weapon",
        "Quality Symbol of Rank"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }

    {
      id: "page",
      name: "Page",
      class: "Courtiers",
      careerPath: "Courtier",
      tier: 1,
      description: "A young court page, learning the ways of etiquette, politics, and courtly duties.",
      advances: { T: 5, I: 5, Ag: 5, Fel: 0, Int: 0, WP: 0, WS: 0, BS: 0, Dex: 0, S: 0 },
      skills: [
        "Bribery",
        "Consume Alcohol",
        "Endurance",
        "Gossip",
        "Haggle",
        "Language (Classical)",
        "Lore (Politics)",
        "Perception"
      ],
      talents: [
        "Beneath Notice",
        "Etiquette (Any)",
        "Gregarious",
        "Read/Write"
      ],
      trappings: [
        "Writing Kit"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "advisor",
      name: "Advisor",
      class: "Courtiers",
      careerPath: "Courtier",
      tier: 2,
      description: "A trusted court advisor, skilled in negotiation, observation, and local affairs.",
      advances: { T: 5, I: 5, Ag: 5, Fel: 5, Int: 5, WP: 0, WS: 0, BS: 0, Dex: 0, S: 0 },
      skills: [
        "Charm",
        "Cool",
        "Evaluate",
        "Gamble",
        "Intuition",
        "Lore (Local)"
      ],
      talents: [
        "Blather",
        "Criminal",
        "Schemer",
        "Supportive"
      ],
      trappings: [
        "Livery"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "counsellor",
      name: "Counsellor",
      class: "Courtiers",
      careerPath: "Courtier",
      tier: 3,
      description: "A senior counsellor, guiding nobles, managing court intrigues, and advising on policy.",
      advances: { T: 5, I: 5, Ag: 5, Fel: 5, Int: 5, WP: 0, WS: 0, BS: 0, Dex: 0, S: 0 },
      skills: [
        "Entertain (Storytelling)",
        "Leadership",
        "Language (Any)",
        "Lore (Any)"
      ],
      talents: [
        "Argumentative",
        "Briber",
        "Carouser",
        "Cat-tongued"
      ],
      trappings: [
        "Quality Clothing",
        "Aide"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "chancellor",
      name: "Chancellor",
      class: "Courtiers",
      careerPath: "Courtier",
      tier: 4,
      description: "The highest-ranking court official, commanding authority, managing the council, and overseeing political affairs.",
      advances: { T: 5, I: 5, Ag: 5, Fel: 5, Int: 5, WP: 5, WS: 0, BS: 0, Dex: 0, S: 0 },
      skills: [
        "Lore (Heraldry)",
        "Ride (Horse)"
      ],
      talents: [
        "Commanding Presence",
        "Embezzle",
        "Kingpin",
        "Suave"
      ],
      trappings: [
        "Riding Horse with Saddle and Harness",
        "Quality Courtly Garb",
        "Staff of Advisors and Aides"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }

    {
      id: "apprentice-artist",
      name: "Apprentice Artist",
      class: "Courtiers",
      careerPath: "Artist",
      tier: 1,
      description: "A young artist learning the basics of craft, observation, and urban life.",
      advances: { S: 5, I: 5, Dex: 5, Fel: 0, WP: 0, Int: 0, WS: 0, BS: 0, Ag: 0, T: 0 },
      skills: [
        "Art (Any)",
        "Cool",
        "Consume Alcohol",
        "Evaluate",
        "Endurance",
        "Gossip",
        "Perception",
        "Stealth (Urban)"
      ],
      talents: [
        "Artistic",
        "Sharp",
        "Strong Back",
        "Tenacious"
      ],
      trappings: [
        "Brush or Chisel or Quill Pen"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "artist",
      name: "Artist",
      class: "Courtiers",
      careerPath: "Artist",
      tier: 2,
      description: "A skilled artist, capable of navigating the art world, patrons, and urban society.",
      advances: { S: 5, I: 5, Dex: 5, Fel: 5, WP: 0, Int: 0, WS: 0, BS: 0, Ag: 0, T: 0 },
      skills: [
        "Climb",
        "Gamble",
        "Haggle",
        "Intuition",
        "Language (Classical)",
        "Trade (Art Supplies)"
      ],
      talents: [
        "Carouser",
        "Criminal",
        "Gregarious",
        "Nimble Fingered"
      ],
      trappings: [
        "Sling Bag containing Trade Tools (Artist)"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "master-artist",
      name: "Master Artist",
      class: "Courtiers",
      careerPath: "Artist",
      tier: 3,
      description: "A master of their craft, managing apprentices, patrons, and a thriving workshop.",
      advances: { S: 5, I: 5, Dex: 5, Fel: 5, WP: 5, Int: 0, WS: 0, BS: 0, Ag: 0, T: 0 },
      skills: [
        "Charm",
        "Leadership",
        "Lore (Art)",
        "Lore (Heraldry)"
      ],
      talents: [
        "Acute Sense (Any)",
        "Dealmaker",
        "Etiquette (Any)",
        "Nose for Trouble"
      ],
      trappings: [
        "Apprentice",
        "Patron",
        "Workshop (Artist)"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }
    {
      id: "maestro",
      name: "Maestro",
      class: "Burgher",
      careerPath: "Artist",
      tier: 4,
      description: "The pinnacle of artistic achievement, with influence, apprentices, and mastery recognized by all.",
      advances: { S: 5, I: 5, Dex: 5, Fel: 5, WP: 5, Int: 5, WS: 0, BS: 0, Ag: 0, T: 0 },
      skills: [
        "Research",
        "Ride (Horse)"
      ],
      talents: [
        "Ambidextrous",
        "Kingpin",
        "Magnum Opus",
        "Read/Write"
      ],
      trappings: [
        "Large Workshop (Artist)",
        "Library (Art)",
        "3 Apprentices"
      ],
      availableSpecies: ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
    }

    {
      "id": "fencer",
      "name": "Fencer",
      "class": "Courtiers",
      "careerPath": "Fencer",
      "tier": 1,
      "description": "A skilled combatant learning the art of fencing, agility, and battlefield awareness.",
      "advances": { "WS": 5, "BS": 0, "S": 5, "T": 0, "I": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 0, "Fel": 0 }
      "skills": [
        "Athletics",
        "Dodge",
        "Endurance",
        "Heal",
        "Intuition",
        "Language (Classical)",
        "Melee (Any)",
        "Perception"
      ],
      "talents": [
        "Beat Blade",
        "Distract",
        "Feint",
        "Step Aside"
      ],
      "trappings": [
        "Hand Weapon or Rapier",
        "Sling Bag containing Clothing and 1d10 Bandages"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "duellist",
      "name": "Duellist",
      "class": "Courtiers",
      "careerPath": "Fencer",
      "tier": 2,
      "description": "A duelist, adept at formal combat, parrying, and pistols for urban skirmishes.",
      "advances": { "WS": 5, "BS": 5, "S": 5, "T": 0, "I": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 0, "Fel": 0 }
      "skills": [
        "Charm",
        "Cool",
        "Gamble",
        "Melee (Parry)",
        "Ranged (Blackpowder)",
        "Trade (Gunsmith)"
      ],
      "talents": [
        "Combat Reflexes",
        "Etiquette (Any)",
        "Fast Shot",
        "Reversal"
      ],
      "trappings": [
        "Main Gauche or Sword-breaker",
        "Pistol with Gunpowder and Ammunition"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "duelmaster",
      "name": "Duelmaster",
      "class": "Courtiers",
      "careerPath": "Fencer",
      "tier": 3,
      "description": "A master duelist, capable of leading others in combat and performing acrobatics in battle.",
      "advances": { "WS": 5, "BS": 5, "S": 5, "T": 0, "I": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 0 }
      "skills": [
        "Intimidate",
        "Leadership",
        "Melee (Basic)",
        "Perform (Acrobatics)"
      ],
      "talents": [
        "Ambidextrous",
        "Disarm",
        "Dual Wielder",
        "Riposte"
      ],
      "trappings": [
        "Quality Rapier",
        "Hand Weapon",
        "Trusty Second",
        "2 Wooden Training Swords"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "judicial-champion",
      "name": "Judicial Champion",
      "class": "Courtiers",
      "careerPath": "Fencer",
      "tier": 4,
      "description": "The pinnacle of fencing skill, serving as a champion and enforcer of the law.",
      "advances": { "WS": 5, "BS": 5, "S": 5, "T": 0, "I": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 0 }
      "skills": [
        "Lore (Law)",
        "Melee (Any)"
      ],
      "talents": [
        "Combat Master",
        "Menacing",
        "Reaction Strike",
        "Strike to Injure"
      ],
      "trappings": [
        "2 Quality Weapons"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "herald",
      "name": "Herald",
      "class": "Courtiers",
      "careerPath": "Herald",
      "tier": 1,
      "description": "A young herald learning the arts of communication, travel, and noble etiquette.",
      "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 0, "Fel": 5, "I": 5 }
      "skills": [
        "Athletics",
        "Charm",
        "Drive",
        "Dodge",
        "Endurance",
        "Intuition",
        "Ride (Horse)",
        "Row"
      ],
      "talents": [
        "Blather",
        "Etiquette (Nobles)",
        "Read/Write",
        "Suave"
      ],
      "trappings": [
        "Leather Jack",
        "Livery",
        "Scroll Case"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "envoy",
      "name": "Envoy",
      "class": "Courtiers",
      "careerPath": "Herald",
      "tier": 2,
      "description": "An experienced envoy skilled in politics, writing, and navigating social networks.",
      "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "Ag": 5, "Dex": 0, "Int": 5, "WP": 0, "Fel": 5, "I": 5 }
      "skills": [
        "Art (Writing)",
        "Bribery",
        "Cool",
        "Gossip",
        "Haggle",
        "Lore (Politics)"
      ],
      "talents": [
        "Attractive",
        "Cat-tongued",
        "Etiquette (Any)",
        "Seasoned Traveller"
      ],
      "trappings": [
        "Quill and Ink",
        "10 sheets of parchment"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "diplomat",
      "name": "Diplomat",
      "class": "Courtiers",
      "careerPath": "Herald",
      "tier": 3,
      "description": "A skilled diplomat, able to negotiate, lead, and traverse international waters.",
      "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "Ag": 5, "Dex": 0, "Int": 5, "WP": 5, "Fel": 5, "I": 5 }
      "skills": [
        "Intimidate",
        "Language (Any)",
        "Leadership",
        "Navigation"
      ],
      "talents": [
        "Carouser",
        "Dealmaker",
        "Gregarious",
        "Schemer"
      ],
      "trappings": [
        "Aide",
        "Quality Clothes",
        "Map"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "ambassador",
      "name": "Ambassador",
      "class": "Courtiers",
      "careerPath": "Herald",
      "tier": 4,
      "description": "The highest-ranking diplomat, representing their faction with authority and influence.",
      "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "Ag": 5, "Dex": 0, "Int": 5, "WP": 5, "Fel": 5, "I": 5 }
      "skills": [
        "Language (Any)",
        "Lore (Any)"
      ],
      "talents": [
        "Briber",
        "Commanding Presence",
        "Noble Blood",
        "Savvy"
      ],
      "trappings": [
        "Aide",
        "Best Quality Courtly Clothes",
        "Staff of Diplomats",
        "Herald"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "scion",
      "name": "Scion",
      "class": "Courtiers",
      "careerPath": "Noble",
      "tier": 1,
      "description": "A young noble learning the ways of court, influence, and etiquette.",
      "advances": { "WS": 0, "BS": 0, "S": 0, "T": 0, "Ag": 0, "Dex": 5, "Int": 5, "WP": 5, "Fel": 5, "I": 5 }
      "skills": [
        "Bribery",
        "Consume Alcohol",
        "Gamble",
        "Intimidate",
        "Leadership",
        "Lore (Heraldry)",
        "Melee (Fencing)",
        "Play (Any)"
      ],
      "talents": [
        "Etiquette (Nobles)",
        "Luck",
        "Noble Blood",
        "Read/Write"
      ],
      "trappings": [
        "Courtly Garb",
        "Foil or Hand Mirror",
        "Jewellery worth 3d10 GC",
        "Personal Servant"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "noble",
      "name": "Noble",
      "class": "Courtiers",
      "careerPath": "Noble",
      "tier": 2,
      "description": "An established noble with influence, servants, and presence at court.",
      "advances": { "WS": 0, "BS": 0, "S": 0, "T": 0, "Ag": 0, "Dex": 5, "Int": 5, "WP": 5, "Fel": 5, "I": 5 }
      "skills": [
        "Charm",
        "Gossip",
        "Language (Classical)",
        "Lore (Local)",
        "Ride (Horse)",
        "Melee (Parry)"
      ],
      "talents": [
        "Attractive",
        "Briber",
        "Carouser",
        "Suave"
      ],
      "trappings": [
        "4 Household Servants",
        "Quality Courtly Garb",
        "Courtly Garb",
        "Riding Horse with Saddle and Harness or Coach",
        "Main Gauche or Quality Cloak",
        "Jewellery worth 50 GC"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "magnate",
      "name": "Magnate",
      "class": "Courtiers",
      "careerPath": "Noble",
      "tier": 3,
      "description": "A powerful noble, skilled in politics, trade, and wealth management.",
      "advances": { "WS": 0, "BS": 0, "S": 0, "T": 0, "Ag": 0, "Dex": 5, "Int": 5, "WP": 5, "Fel": 5, "I": 5 }
      "skills": [
        "Language (Any)",
        "Intuition",
        "Lore (Politics)",
        "Perception"
      ],
      "talents": [
        "Coolheaded",
        "Dealmaker",
        "Public Speaker",
        "Schemer"
      ],
      "trappings": [
        "2 sets of Quality Courtly Garb",
        "200 GC",
        "Fiefdom",
        "Jewellery worth 200 GC",
        "Signet Ring"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "noble-lord",
      "name": "Noble Lord",
      "class": "Courtiers",
      "careerPath": "Noble",
      "tier": 4,
      "description": "A top-tier noble, commanding lands, wealth, and political authority.",
      "advances": { "WS": 0, "BS": 0, "S": 0, "T": 0, "Ag": 0, "Dex": 5, "Int": 5, "WP": 5, "Fel": 5, "I": 5 }
      "skills": [
        "Lore (Any)",
        "Track"
      ],
      "talents": [
        "Commanding Presence",
        "Iron Will",
        "Warleader",
        "Wealthy"
      ],
      "trappings": [
        "4 sets of Best Quality Courtly Garb",
        "Quality Foil or Hand Mirror",
        "500 GC",
        "Jewellery worth 500 GC",
        "Province"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "menial",
      "name": "Menial",
      "class": "Courtiers",
      "careerPath": "Servant",
      "tier": 1,
      "description": "A low-ranking servant learning the basics of household work and obedience.",
      "advances": { "WS": 0, "S": 5, "T": 5, "Ag": 5, "Dex": 0, "I": 5, "Int": 5, "Fel": 0, "WP": 0, "BS": 0 }
      "skills": [
        "Athletics",
        "Climb",
        "Drive",
        "Dodge",
        "Endurance",
        "Intuition",
        "Perception",
        "Stealth (Any)"
      ],
      "talents": [
        "Beneath Notice",
        "Strong Back",
        "Strong-minded",
        "Sturdy"
      ],
      "trappings": [
        "Floor Brush"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "servant",
      "name": "Servant",
      "class": "Courtiers",
      "careerPath": "Servant",
      "tier": 2,
      "description": "A reliable household servant, skilled in domestic work and basic social interactions.",
      "advances": { "WS": 0, "S": 5, "T": 5, "Ag": 5, "Dex": 0, "I": 5, "Int": 5, "Fel": 0, "WP": 0, "BS": 0 }
      "skills": [
        "Animal Care",
        "Consume Alcohol",
        "Evaluate",
        "Gamble",
        "Gossip",
        "Haggle"
      ],
      "talents": [
        "Etiquette (Servants)",
        "Shadow",
        "Tenacious",
        "Well-prepared"
      ],
      "trappings": [
        "Livery"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "attendant",
      "name": "Attendant",
      "class": "Courtiers",
      "careerPath": "Servant",
      "tier": 3,
      "description": "A senior servant entrusted with minor household management and representing the household.",
      "advances": { "WS": 0, "S": 5, "T": 5, "Ag": 5, "Dex": 0, "I": 5, "Int": 5, "Fel": 5, "WP": 0, "BS": 0 }
      "skills": [
        "Charm",
        "Cool",
        "Intimidate",
        "Lore (Local)"
      ],
      "talents": [
        "Embezzle",
        "Resistance (Poison)",
        "Suave",
        "Supportive"
      ],
      "trappings": [
        "Quality Livery",
        "Storm Lantern",
        "Tinderbox",
        "Lamp Oil"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "steward",
      "name": "Steward",
      "class": "Courtiers",
      "careerPath": "Servant",
      "tier": 4,
      "description": "A senior household officer, overseeing staff, finances, and security within the estate.",
      "advances": { "WS": 0, "S": 5, "T": 5, "Ag": 5, "Dex": 0, "I": 5, "Int": 5, "Fel": 5, "WP": 5, "BS": 0 }
      "skills": [
        "Leadership",
        "Melee (Basic)"
      ],
      "talents": [
        "Etiquette (Any)",
        "Numismatics",
        "Read/Write",
        "Savvy"
      ],
      "trappings": [
        "Hand Weapon",
        "Fine Clothes",
        "Servant"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "informer",
      "name": "Informer",
      "class": "Courtiers",
      "careerPath": "Spy",
      "tier": 1,
      "description": "A novice operative gathering rumors, secrets, and useful tidbits from the streets.",
      "advances": { "Ag": 5, "WP": 0, "Fel": 5, "WS": 0, "I": 5, "Int": 5, "S": 0, "T": 0, "Dex": 0, "BS": 0 }
      "skills": [
        "Bribery",
        "Charm",
        "Cool",
        "Gamble",
        "Gossip",
        "Haggle",
        "Perception",
        "Stealth (Any)"
      ],
      "talents": [
        "Blather",
        "Carouser",
        "Gregarious",
        "Shadow"
      ],
      "trappings": [
        "Charcoal stick",
        "Sling Bag containing 2 different sets of clothing",
        "Hooded Cloak"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "spy",
      "name": "Spy",
      "class": "Courtiers",
      "careerPath": "Spy",
      "tier": 2,
      "description": "A skilled operative adept at clandestine actions, infiltration, and secret communication.",
      "advances": { "Ag": 5, "WP": 0, "Fel": 5, "WS": 5, "I": 5, "Int": 5, "S": 0, "T": 0, "Dex": 0, "BS": 0 }
      "skills": [
        "Climb",
        "Entertain (Act)",
        "Intuition",
        "Melee (Basic)",
        "Secret Signs (Any)",
        "Sleight of Hand"
      ],
      "talents": [
        "Etiquette (Any)",
        "Lip Reading",
        "Read/Write",
        "Secret Identity"
      ],
      "trappings": [
        "Informer",
        "Hand Weapon",
        "Disguise Kit",
        "Ring of Informers",
        "Telescope"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "agent",
      "name": "Agent",
      "class": "Courtiers",
      "careerPath": "Spy",
      "tier": 3,
      "description": "An experienced agent, able to manage messages, trained animals, and covert operations.",
      "advances": { "Ag": 5, "WP": 5, "Fel": 5, "WS": 5, "I": 5, "Int": 5, "S": 0, "T": 0, "Dex": 0, "BS": 0 }
      "skills": [
        "Animal Care",
        "Animal Training (Pigeon)",
        "Language (Any)",
        "Leadership"
      ],
      "talents": [
        "Attractive",
        "Cat-tongued",
        "Master of Disguise",
        "Mimic"
      ],
      "trappings": [
        "Book (Cryptography)",
        "Ring of Spies and Informers",
        "Loft of Homing Pigeons",
        "Quill and Ink"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "spymaster",
      "name": "Spymaster",
      "class": "Courtiers",
      "careerPath": "Spy",
      "tier": 4,
      "description": "The head of a spy network, coordinating intelligence, agents, and political influence.",
      "advances": { "Ag": 5, "WP": 5, "Fel": 5, "WS": 5, "I": 5, "Int": 5, "S": 0, "T": 0, "Dex": 0, "BS": 0 }
      "skills": [
        "Lore (Any)",
        "Research"
      ],
      "talents": [
        "Briber",
        "Schemer",
        "Suave",
        "Tower of Memories"
      ],
      "trappings": [
        "Office and Staff",
        "Large Spy Ring of Agents, Spies, and Informers"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "custodian",
      "name": "Custodian",
      "class": "Courtiers",
      "careerPath": "Warden",
      "tier": 1,
      "description": "A novice custodian responsible for maintaining order, security, and the care of property and animals.",
      "advances": { "S": 5, "T": 5, "WP": 5, "WS": 0, "Fel": 5, "Int": 5, "Ag": 0, "Dex": 0, "BS": 0 }
      "skills": [
        "Athletics",
        "Charm Animal",
        "Consume Alcohol",
        "Cool",
        "Endurance",
        "Intuition",
        "Lore (Local)",
        "Perception"
      ],
      "talents": [
        "Menacing",
        "Night Vision",
        "Sharp",
        "Strike to Stun"
      ],
      "trappings": [
        "Keys",
        "Lantern",
        "Lamp Oil",
        "Livery"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "warden",
      "name": "Warden",
      "class": "Courtiers",
      "careerPath": "Warden",
      "tier": 2,
      "description": "A skilled warden overseeing animals, security, and outdoor operations, capable of combat and survival.",
      "advances": { "S": 5, "T": 5, "WP": 5, "WS": 5, "Fel": 5, "Int": 5, "Ag": 0, "Dex": 0, "BS": 0 }
      "skills": [
        "Animal Care",
        "Melee (Basic)",
        "Outdoor Survival",
        "Ranged (Bow)",
        "Ride (Horse)",
        "Swim"
      ],
      "talents": [
        "Animal Affinity",
        "Etiquette (Servants)",
        "Strider (Any)",
        "Rover"
      ],
      "trappings": [
        "Hand Weapon or Bow with 10 arrows",
        "Riding Horse with Saddle and Harness",
        "Leather Jack"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "seneschal",
      "name": "Seneschal",
      "class": "Courtiers",
      "careerPath": "Warden",
      "tier": 3,
      "description": "A senior officer managing other custodians and wardens, handling leadership and administration duties.",
      "advances": { "S": 5, "T": 5, "WP": 5, "WS": 5, "Fel": 5, "Int": 5, "Ag": 0, "Dex": 0, "BS": 0 }
      "skills": [
        "Bribery",
        "Charm",
        "Gossip",
        "Leadership"
      ],
      "talents": [
        "Embezzle",
        "Numismatics",
        "Read/Write",
        "Supportive"
      ],
      "trappings": [
        "Breastplate",
        "Ceremonial Staff of Office",
        "Staff of Wardens and Custodians"
      ],
      "availableSpecies": ["human"]
    }
    {
      "id": "governor",
      "name": "Governor",
      "class": "Courtiers",
      "careerPath": "Warden",
      "tier": 4,
      "description": "The head of custodians and wardens, responsible for governance, evaluation, and high-level administration.",
      "advances": { "S": 5, "T": 5, "WP": 5, "WS": 5, "Fel": 5, "Int": 5, "Ag": 0, "Dex": 0, "BS": 0 }
      "skills": [
        "Evaluate",
        "Language (Any)"
      ],
      "talents": [
        "Commanding Presence",
        "Etiquette (Any)",
        "Savant (Local)",
        "Suave"
      ],
      "trappings": [
        "Aide",
        "Governor's Residence",
        "Servant"
      ],
      "availableSpecies": ["human"]
    }
      {
        "id": "Tax_collector",
        "name": "Tax Collector",
        "class": "Peasant",
        "careerPath": "Bailiff",
        "tier": 1,
        "description": "A novice operative skilled in basic collection and street-level enforcement.",
        "advances": { "WS": 0, "BS": 0, "S": 0, "T": 0, "I": 0, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
        "skills": ["Cool", "Dodge", "Endurance", "Gossip", "Haggle", "Intimidate", "Melee (Basic)", "Perception"],
        "talents": ["Embezzle", "Numismatics", "Strong Back", "Tenacious"],
        "trappings": ["Hand weapon", "Small lock box"],
        "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        "id": "bailiff",
        "name": "Bailiff",
        "class": "Peasant",
        "careerPath": "Bailiff",
        "tier": 2,
        "description": "An experienced tax collector and enforcer, adept at managing small teams.",
        "advances": { "WS": 5, "BS": 0, "S": 0, "T": 0, "I": 0, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
        "skills": ["Bribery", "Charm", "Evaluate", "Intuition", "Leadership", "Lore (Local)"],
        "talents": ["Break and Enter", "Criminal", "Public Speaking", "Strike to Stun"],
        "trappings": ["Leather Jack", "3 Tax Collectors"],
        "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        "id": "reeve",
        "name": "Reeve",
        "class": "Peasant",
        "careerPath": "Bailiff",
        "tier": 3,
        "description": "A high-ranking officer managing collections, heraldry, and mounted operations.",
        "advances": { "WS": 5, "BS": 0, "S": 0, "T": 0, "I": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
        "skills": ["Animal Care", "Lore (Heraldry)", "Navigation", "Ride (Horse)"],
        "talents": ["Kingpin", "Menacing", "Nose for Trouble", "Read/Write"],
        "trappings": ["Horse with Saddle and Tack", "Breastplate", "Bailiff"],
        "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        "id": "magistrate",
        "name": "Magistrate",
        "class": "Peasant",
        "careerPath": "Bailiff",
        "tier": 4,
        "description": "The top official overseeing law, administration, and judicial matters.",
        "advances": { "WS": 5, "BS": 0, "S": 0, "T": 0, "I": 5, "Ag": 5, "Dex": 0, "Int": 5, "WP": 5, "Fel": 5 }
        "skills": ["Language (Classical)", "Lore (Law)"],
        "talents": ["Commanding Presence", "Iron Will", "Savvy", "Schemer"],
        "trappings": ["Library (Law)", "Quality Robes", "Seal of Office"],
        "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        "id": "edge_apprentice",
        "name": "Edge Apprentice",
        "class": "Rogue",
        "careerPath": "Hedge Witch",
        "tier": 1,
        "description": "A novice learning the ways of magic and survival in the wilds.",
        "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 0, "Ag": 0, "Dex": 0, "Int": 0, "WP": 0, "Fel": 0 }
        "skills": ["Channelling", "Endurance", "Intuition", "Language (Magick)", "Lore (Folklore)", "Lore (Herbs)", "Outdoor Survival", "Perception"],
        "talents": ["Fast Hands", "Petty Magic", "Rover", "Strider (Woodlands)"],
        "trappings": ["1d10 Lucky Charms", "Quarterstaff", "Backpack"],
        "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        "id": "hedge_witch",
        "name": "Hedge Witch",
        "class": "Peasant",
        "careerPath": "Hedge Witch",
        "tier": 2,
        "description": "A practicing hedge witch skilled in local lore, healing, and trade of charms.",
        "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 0, "Dex": 5, "Int": 0, "WP": 0, "Fel": 0 }
        "skills": ["Cool", "Gossip", "Heal", "Lore (Local)", "Trade (Charms)", "Trade (Herbalist)"],
        "talents": ["Aethyric Attunement", "Animal Affinity", "Arcane Magic (Hedgecraft)", "Sixth Sense"],
        "trappings": ["Antitoxin Kit", "Healing Poultice", "Trade Tools (Herbalist)"],
        "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        "id": "hedge_master",
        "name": "Hedge Master",
        "class": "Peasant",
        "careerPath": "Hedge Witch",
        "tier": 3,
        "description": "A master of herbs, magic, and lore, often running isolated operations.",
        "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 0, "Dex": 5, "Int": 5, "WP": 0, "Fel": 0 }
        "skills": ["Haggle", "Lore (Genealogy)", "Lore (Magic)", "Lore (Spirits)"],
        "talents": ["Craftsman (Herbalist)", "Magical Sense", "Pure Soul", "Resistance (Disease)"],
        "trappings": ["Isolated Hut", "Apprentice"],
        "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        "id": "hedgewise",
        "name": "Hedgewise",
        "class": "Peasant",
        "careerPath": "Hedge Witch",
        "tier": 4,
        "description": "The top hedge mage, adept at rituals, crafting, and magical insight.",
        "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 0, "Dex": 5, "Int": 5, "WP": 5, "Fel": 5 }
        "skills": ["Intimidate", "Pray"],
        "talents": ["Acute Sense (Any)", "Master Craftsman (Herbalist)", "Night Vision", "Strong-minded"],
        "trappings": ["Assortment of Animal Skulls", "Ceremonial Cloak and Garland"],
        "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        "id": "herb_gatherer",
        "name": "Herb Gatherer",
        "class": "Peasant",
        "careerPath": "Herbalist",
        "tier": 1,
        "description": "A novice collector of herbs skilled in survival and animal handling.",
        "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 5, "Int": 0, "WP": 0, "Fel": 5 }
        "skills": ["Charm Animal", "Climb", "Endurance", "Lore (Herbs)", "Outdoor Survival", "Perception", "Swim", "Trade (Herbalist)"],
        "talents": ["Acute Sense (Taste)", "Orientation", "Rover", "Strider (any)"],
        "trappings": ["Boots", "Cloak", "Sling Bag containing Assortment of Herbs"],
        "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        "id": "herbalist",
        "name": "Herbalist",
        "class": "Peasant",
        "careerPath": "Herbalist",
        "tier": 2,
        "description": "A practicing herbalist skilled in local lore, healing, and trade of herbs.",
        "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 5, "Int": 0, "WP": 0, "Fel": 5 }
        "skills": ["Consume Alcohol", "Cool", "Gossip", "Haggle", "Heal", "Lore (Local)"],
        "talents": ["Dealmaker", "Nimble Fingered", "Sharp", "Sturdy"],
        "trappings": ["Hand Weapon (Sickle)", "Healing Poultice", "Trade Tools (Herbalist)"],
        "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        "id": "herb_master",
        "name": "Herb Master",
        "class": "Peasant",
        "careerPath": "Herbalist",
        "tier": 3,
        "description": "A master herbalist skilled in poisons, medicine, and leading apprentices.",
        "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 5, "Int": 5, "WP": 0, "Fel": 5 }
        "skills": ["Intuition", "Leadership", "Lore (Medicine)", "Trade (Poisons)"],
        "talents": ["Craftsman (Herbalist)", "Field Dressing", "Hardy", "Savvy"],
        "trappings": ["Herb Gatherer", "3 Healing Poultices", "Healing Draught", "Workshop (Herbalist)"],
        "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
        "id": "herbwise",
        "name": "Herbwise",
        "class": "Peasant",
        "careerPath": "Herbalist",
        "tier": 4,
        "description": "The top herbalist, adept at crafting, navigation, and magical herbal knowledge.",
        "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 5, "Int": 5, "WP": 5, "Fel": 5 }
        "skills": ["Drive", "Navigation"],
        "talents": ["Concoct", "Master Tradesman (Herbalist)", "Resistance (Poison)", "Savant (Herbs)"],
        "trappings": ["Pony and Cart"],
        "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
      },
      {
                                 "id": "trapper",
                                 "name": "Trapper",
                                 "class": "Peasant",
                                 "careerPath": "Hunter",
                                 "tier": 1,
                                 "description": "A novice tracker and beast handler, skilled in survival and trapping.",
                                 "advances": { "WS": 0, "BS": 0, "S": 5, "T": 5, "I": 0, "Ag": 0, "Dex": 5, "Int": 5, "WP": 0, "Fel": 0 }
                                 "skills": ["Charm Animal", "Climb", "Endurance", "Lore (Beasts)", "Outdoor Survival", "Perception", "Ranged (Sling)", "Set Trap"],
                                 "talents": ["Hardy", "Rover", "Strider (any)", "Trapper"],
                                 "trappings": ["Selection of Animal Traps", "Hand Weapon", "Sling with 10 Stone Bullets", "Sturdy Boots and Cloak"],
                                 "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                               }
                               {
                                 "id": "hunter",
                                 "name": "Hunter",
                                 "class": "Peasant",
                                 "careerPath": "Hunter",
                                 "tier": 2,
                                 "description": "A skilled hunter capable of stealth, archery, and rural tracking.",
                                 "advances": { "WS": 0, "BS": 0, "S": 5, "T": 5, "I": 0, "Ag": 0, "Dex": 5, "Int": 5, "WP": 0, "Fel": 0 }
                                 "skills": ["Cool", "Intuition", "Melee (Basic)", "Ranged (Bow)", "Secret Signs (Hunter)", "Stealth (Rural)"],
                                 "talents": ["Accurate Shot", "Fast Shot", "Hunter's Eye", "Marksman"],
                                 "trappings": ["Bow with 10 arrows"],
                                 "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                               }
                               {
                                 "id": "tracker",
                                 "name": "Tracker",
                                 "class": "Peasant",
                                 "careerPath": "Hunter",
                                 "tier": 3,
                                 "description": "An experienced tracker with expertise in navigation, riding, and survival skills.",
                                 "advances": { "WS": 0, "BS": 0, "S": 5, "T": 5, "I": 5, "Ag": 0, "Dex": 5, "Int": 5, "WP": 0, "Fel": 0 }
                                 "skills": ["Navigation", "Ride (Horse)", "Swim", "Track"],
                                 "talents": ["Acute Sense (any)", "Deadeye Shot", "Fearless (Animals)", "Sharpshooter"],
                                 "trappings": ["Backpack", "Bedroll", "Tent"],
                                 "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                               }
                               {
                                 "id": "huntsmaster",
                                 "name": "Huntsmaster",
                                 "class": "Peasant",
                                 "careerPath": "Hunter",
                                 "tier": 4,
                                 "description": "Master of hunting and animal training, skilled in monster tracking and mounted operations.",
                                 "advances": { "WS": 0, "BS": 0, "S": 5, "T": 5, "I": 5, "Ag": 0, "Dex": 5, "Int": 5, "WP": 5, "Fel": 0 }
                                 "skills": ["Animal Care", "Animal Training (Any)"],
                                 "talents": ["Fearless (Monsters)", "Robust", "Sniper", "Sure Shot"],
                                 "trappings": ["Riding Horse with Saddle and Tack", "Kennel of Hunting Dogs"],
                                 "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                               }
                                 {
                                   "id": "Prospector",
                                   "name": "Prospector",
                                   "class": "Peasant",
                                   "careerPath": "Miner",
                                   "tier": 1,
                                   "description": "A novice miner skilled in survival, prospecting, and basic combat.",
                                   "advances": { "WS": 0, "BS": 0, "S": 5, "T": 5, "I": 0, "Ag": 0, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                   "skills": ["Cool", "Endurance", "Intuition", "Lore (Local)", "Melee (Two-handed)", "Outdoor Survival", "Perception", "Swim"],
                                   "talents": ["Rover", "Strider (Rocky)", "Sturdy", "Tenacious"],
                                   "trappings": ["Charcoal Stick", "Crude Map", "Pan", "Spade"],
                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                 }
                                 {
                                   "id": "miner",
                                   "name": "Miner",
                                   "class": "Peasant",
                                   "careerPath": "Miner",
                                   "tier": 2,
                                   "description": "A skilled miner adept at climbing, evaluating, and handling explosives.",
                                   "advances": { "WS": 5, "BS": 0, "S": 5, "T": 5, "I": 0, "Ag": 0, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                   "skills": ["Climb", "Consume Alcohol", "Evaluate", "Melee (Basic)", "Secret Signs (Miner)", "Trade (Explosives)"],
                                   "talents": ["Night Vision", "Strike Mighty Blow", "Strong Back", "Very Strong"],
                                   "trappings": ["Davrich Lamp", "Hand Weapon (Pick)", "Lamp Oil", "Leather Jack"],
                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                 }
                                 {
                                   "id": "master_miner",
                                   "name": "Master Miner",
                                   "class": "Peasant",
                                   "careerPath": "Miner",
                                   "tier": 3,
                                   "description": "An experienced miner capable of underground stealth, geology, and engineering trades.",
                                   "advances": { "WS": 5, "BS": 0, "S": 5, "T": 5, "I": 5, "Ag": 0, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                   "skills": ["Gossip", "Lore (Geology)", "Stealth (Underground)", "Trade (Engineer)"],
                                   "talents": ["Careful Strike", "Craftsman (Explosives)", "Tinker", "Tunnel Rat"],
                                   "trappings": ["Great Weapon (Two-handed Pick)", "Helmet", "Trade Tools (Engineer)"],
                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                 }
                                 {
                                   "id": "mine_foreman",
                                   "name": "Mine Foreman",
                                   "class": "Peasant",
                                   "careerPath": "Miner",
                                   "tier": 4,
                                   "description": "The head of a mining crew, managing operations, leadership, and resources.",
                                   "advances": { "WS": 5, "BS": 0, "S": 5, "T": 5, "I": 5, "Ag": 0, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                   "skills": ["Charm", "Leadership"],
                                   "talents": ["Argumentative", "Strong-minded", "Embezzle", "Read/Write"],
                                   "trappings": ["Crew of Miners", "Writing Kit"],
                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                 }
                                   {
                                     "id": "fortune_teller",
                                     "name": "Fortune Teller",
                                     "class": "Peasant",
                                     "careerPath": "Mystic",
                                     "tier": 1,
                                     "description": "A novice fortune teller skilled in divination, charm, and streetwise dealings.",
                                     "advances": { "WS": 0, "BS": 0, "S": 0, "T": 0, "I": 5, "Ag": 0, "Dex": 5, "Int": 0, "WP": 5, "Fel": 5 }
                                     "skills": ["Charm", "Entertain (Fortune Telling)", "Dodge", "Gossip", "Haggle", "Intuition", "Perception", "Sleight of Hand"],
                                     "talents": ["Attractive", "Luck", "Second Sight", "Suave"],
                                     "trappings": ["Deck of Cards or Dice", "Cheap Jewellery"],
                                     "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                   }
                                   {
                                     "id": "mystic",
                                     "name": "Mystic",
                                     "class": "Peasant",
                                     "careerPath": "Mystic",
                                     "tier": 2,
                                     "description": "A developing mystic with knowledge of prophecy and minor magical detection.",
                                     "advances": { "WS": 0, "BS": 0, "S": 0, "T": 0, "I": 5, "Ag": 0, "Dex": 5, "Int": 0, "WP": 5, "Fel": 5 }
                                     "skills": ["Bribery", "Cool", "Entertain (Prophecy)", "Evaluate", "Intimidate", "Lore (Astrology)"],
                                     "talents": ["Detect Artefact", "Holy Visions", "Sixth Sense", "Well-prepared"],
                                     "trappings": ["Selection of Amulets"],
                                     "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                   }
                                   {
                                     "id": "sage",
                                     "name": "Sage",
                                     "class": "Peasant",
                                     "careerPath": "Mystic",
                                     "tier": 3,
                                     "description": "An experienced mystic capable of storytelling, animal charm, and scholarly writing.",
                                     "advances": { "WS": 0, "BS": 0, "S": 0, "T": 0, "I": 5, "Ag": 0, "Dex": 5, "Int": 5, "WP": 5, "Fel": 5 }
                                     "skills": ["Art (Writing)", "Charm Animal", "Entertain (Storytelling)", "Language (Any)"],
                                     "talents": ["Nose for Trouble", "Petty Magic", "Read/Write", "Witch!"],
                                     "trappings": ["Trade Tools (Writing)"],
                                     "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                   }
                                   {
                                     "id": "seer",
                                     "name": "Seer",
                                     "class": "Peasant",
                                     "careerPath": "Mystic",
                                     "tier": 4,
                                     "description": "A master seer able to channel celestial magic and interpret prophecies.",
                                     "advances": { "WS": 0, "BS": 0, "S": 0, "T": 0, "I": 5, "Ag": 0, "Dex": 5, "Int": 5, "WP": 5, "Fel": 5 }
                                     "skills": ["Lore (Prophecy)", "Channelling (Azyr)"],
                                     "talents": ["Arcane Magic (Celestial)", "Magical Sense", "Menacing", "Strong-minded"],
                                     "trappings": ["Trade Tools (Astrology)"],
                                     "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                   }
                                     {
                                       "id": "guide",
                                       "name": "Guide",
                                       "class": "Peasant",
                                       "careerPath": "Scout",
                                       "tier": 1,
                                       "description": "A novice guide skilled in survival, tracking, and local lore.",
                                       "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 0, "Fel": 0 }
                                       "skills": ["Charm Animal", "Climb", "Endurance", "Gossip", "Lore (Local)", "Melee (Basic)", "Outdoor Survival", "Perception"],
                                       "talents": ["Orientation", "Rover", "Sharp", "Strider (any)"],
                                       "trappings": ["Hand Weapon", "Leather Jack", "Sturdy Boots and Cloak", "Rope"],
                                       "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                     }
                                     {
                                       "id": "scout",
                                       "name": "Scout",
                                       "class": "Peasant",
                                       "careerPath": "Scout",
                                       "tier": 2,
                                       "description": "A skilled scout capable of stealth, navigation, and ranged attacks.",
                                       "advances": { "WS": 0, "BS": 5, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 5, "Int": 0, "WP": 0, "Fel": 0 }
                                       "skills": ["Athletics", "Navigation", "Ranged (Bow)", "Ride (Horse)", "Stealth (Rural)", "Track"],
                                       "talents": ["Combat Aware", "Night Vision", "Nose for Trouble", "Seasoned Traveller"],
                                       "trappings": ["Bow and 10 Arrows", "Mail Shirt"],
                                       "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                     }
                                     {
                                       "id": "pathfinder",
                                       "name": "Pathfinder",
                                       "class": "Peasant",
                                       "careerPath": "Scout",
                                       "tier": 3,
                                       "description": "An experienced pathfinder with acute senses, strong legs, and navigational expertise.",
                                       "advances": { "WS": 0, "BS": 5, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 5, "Int": 5, "WP": 0, "Fel": 0 }
                                       "skills": ["Animal Care", "Haggle", "Secret Signs (Hunter)", "Swim"],
                                       "talents": ["Acute Sense (Sight)", "Sixth Sense", "Strong Legs", "Very Resilient"],
                                       "trappings": ["Map", "Riding Horse with Saddle and Tack", "Saddlebags with 2 weeks' Rations", "Tent"],
                                       "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                     }
                                     {
                                       "id": "explorer",
                                       "name": "Explorer",
                                       "class": "Peasant",
                                       "careerPath": "Scout",
                                       "tier": 4,
                                       "description": "A master explorer capable of mapmaking, cartography, and long expeditions.",
                                       "advances": { "WS": 0, "BS": 5, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 5, "Int": 5, "WP": 5, "Fel": 5 }
                                       "skills": ["Language (Any)", "Trade (Cartographer)"],
                                       "talents": ["Hardy", "Linguistics", "Savant (Local)", "Tenacious"],
                                       "trappings": ["Selection of Maps", "Trade Tools (Cartographer)"],
                                       "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                     }
                                       {
                                         "id": "peasant",
                                         "name": "Peasant",
                                         "class": "Peasant",
                                         "careerPath": "Villager",
                                         "tier": 1,
                                         "description": "A novice villager skilled in basic survival, work, and local knowledge.",
                                         "advances": { "WS": 0, "BS": 0, "S": 5, "T": 5, "I": 0, "Ag": 5, "Dex": 0, "Int": 0, "WP": 0, "Fel": 0 }
                                         "skills": ["Animal Care", "Athletics", "Consume Alcohol", "Endurance", "Gossip", "Melee (Brawling)", "Lore (Local)", "Outdoor Survival"],
                                         "talents": ["Rover", "Strong Back", "Strong-minded", "Stone Soup"],
                                         "trappings": ["None"],
                                         "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                       }
                                       {
                                         "id": "villager",
                                         "name": "Villager",
                                         "class": "Peasant",
                                         "careerPath": "Villager",
                                         "tier": 2,
                                         "description": "A competent villager adept at trades, basic combat, and storytelling.",
                                         "advances": { "WS": 5, "BS": 0, "S": 5, "T": 5, "I": 0, "Ag": 5, "Dex": 0, "Int": 0, "WP": 0, "Fel": 0 }
                                         "skills": ["Dodge", "Drive", "Entertain (Storytelling)", "Haggle", "Melee (Basic)", "Trade (Any)"],
                                         "talents": ["Animal Affinity", "Hardy", "Tenacious", "Very Strong"],
                                         "trappings": ["Leather Jerkin", "Hand Weapon (Axe)", "Trade Tools (as Trade)"],
                                         "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                       }
                                       {
                                         "id": "councillor",
                                         "name": "Councillor",
                                         "class": "Peasant",
                                         "careerPath": "Villager",
                                         "tier": 3,
                                         "description": "A senior villager skilled in leadership, negotiation, and local management.",
                                         "advances": { "WS": 5, "BS": 0, "S": 5, "T": 5, "I": 0, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                         "skills": ["Bribery", "Charm", "Intimidate", "Leadership"],
                                         "talents": ["Craftsman (Any)", "Dealmaker", "Stout-hearted", "Very Resilient"],
                                         "trappings": ["Mule and Cart", "Village Home and Workshop"],
                                         "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                       }
                                       {
                                         "id": "village_elder",
                                         "name": "Village Elder",
                                         "class": "Peasant",
                                         "careerPath": "Villager",
                                         "tier": 4,
                                         "description": "The respected elder of the village, master of local knowledge and leadership.",
                                         "advances": { "WS": 5, "BS": 0, "S": 5, "T": 5, "I": 5, "Ag": 5, "Dex": 0, "Int": 5, "WP": 5, "Fel": 5 }
                                         "skills": ["Intuition", "Lore (History)"],
                                         "talents": ["Master Tradesman (Any)", "Nimble Fingered", "Public Speaker", "Savant (Local)"],
                                         "trappings": ["The Respect of the Village"],
                                         "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                       }
                                         {
                                           "id": "chief_taker",
                                           "name": "Chief-taker",
                                           "class": "Rangers",
                                           "careerPath": "Bounty Hunter",
                                           "tier": 1,
                                           "description": "A novice bounty hunter skilled in basic tracking and outdoor survival.",
                                           "advances": { "WS": 5, "BS": 0, "S": 0, "T": 5, "I": 0, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                           "skills": ["Bribery", "Charm", "Gossip", "Haggle", "Intuition", "Melee (Basic)", "Outdoor Survival", "Perception"],
                                           "talents": ["Break and Enter", "Shadow", "Strike to Stun", "Suave"],
                                           "trappings": ["Hand Weapon", "Leather Jerkin", "Rope"],
                                           "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                         }
                                         {
                                           "id": "bounty_hunter",
                                           "name": "Bounty Hunter",
                                           "class": "Rangers",
                                           "careerPath": "Bounty Hunter",
                                           "tier": 2,
                                           "description": "An experienced tracker and combatant, skilled with ranged weapons and pursuit.",
                                           "advances": { "WS": 5, "BS": 5, "S": 0, "T": 5, "I": 0, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                           "skills": ["Athletics", "Endurance", "Intimidate", "Ranged (Crossbow)", "Ranged (Entangling)", "Track"],
                                           "talents": ["Marksman", "Relentless", "Seasoned Traveller", "Strong Back"],
                                           "trappings": ["Crossbow and 10 bolts", "Leather Skullcap", "Manacles", "Net", "Warrant Papers"],
                                           "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                         }
                                         {
                                           "id": "master_bounty_hunter",
                                           "name": "Master Bounty Hunter",
                                           "class": "Rangers",
                                           "careerPath": "Bounty Hunter",
                                           "tier": 3,
                                           "description": "A highly skilled hunter of fugitives, adept in combat, tracking, and mounted operations.",
                                           "advances": { "WS": 5, "BS": 5, "S": 0, "T": 5, "I": 0, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                           "skills": ["Animal Care", "Climb", "Ride (Horse)", "Swim"],
                                           "talents": ["Accurate Shot", "Careful Strike", "Dual Wielder", "Sprinter"],
                                           "trappings": ["Mail Shirt", "Riding Horse and Saddle"],
                                           "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                         }
                                         {
                                           "id": "bounty_hunter_general",
                                           "name": "Bounty Hunter General",
                                           "class": "Rangers",
                                           "careerPath": "Bounty Hunter",
                                           "tier": 4,
                                           "description": "The master of bounty hunting operations, combining leadership with expert tracking and combat skills.",
                                           "advances": { "WS": 5, "BS": 5, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 0, "Int": 5, "WP": 5, "Fel": 5 }
                                           "skills": ["Drive", "Lore (Law)"],
                                           "talents": ["Deadeye Shot", "Fearless (Bounties)", "Hardy", "Sure Shot"],
                                           "trappings": ["Draught Horse and Cart", "Mail Shirt", "4 Pairs of Manacles"],
                                           "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                         }
                                           {
                                             "id": "postilion",
                                             "name": "Postilion",
                                             "class": "Rangers",
                                             "careerPath": "Coachman",
                                             "tier": 1,
                                             "description": "A novice coach driver skilled in handling horses and basic riding.",
                                             "advances": { "WS": 0, "BS": 5, "S": 0, "T": 5, "I": 0, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                             "skills": ["Animal Care", "Charm Animal", "Climb", "Drive", "Endurance", "Perception", "Ranged (Entangling)", "Ride (Horse)"],
                                             "talents": ["Animal Affinity", "Seasoned Traveller", "Trick-Riding", "Tenacious"],
                                             "trappings": ["Warm Coat and Gloves", "Whip"],
                                             "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                           }
                                           {
                                             "id": "coachman",
                                             "name": "Coachman",
                                             "class": "Rangers",
                                             "careerPath": "Coachman",
                                             "tier": 2,
                                             "description": "Experienced in driving coaches, handling blackpowder firearms, and navigation.",
                                             "advances": { "WS": 0, "BS": 5, "S": 0, "T": 5, "I": 0, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                             "skills": ["Consume Alcohol", "Gossip", "Intuition", "Lore (Local)", "Navigation", "Ranged (Blackpowder)"],
                                             "talents": ["Coolheaded", "Crack the Whip", "Gunner", "Strongminded"],
                                             "trappings": ["Blunderbuss with 10 Shots", "Coach Horn", "Leather Jack", "Hat"],
                                             "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                           }
                                           {
                                             "id": "coach_master",
                                             "name": "Coach Master",
                                             "class": "Rangers",
                                             "careerPath": "Coachman",
                                             "tier": 3,
                                             "description": "A skilled master of coach driving, armed with pistols and able to command others.",
                                             "advances": { "WS": 0, "BS": 5, "S": 0, "T": 5, "I": 0, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                             "skills": ["Animal Training (Horse)", "Intimidation", "Language (any)", "Lore (Routes)"],
                                             "talents": ["Accurate Shot", "Dealmaker", "Fearless (Outlaws)", "Nose for Trouble"],
                                             "trappings": ["Mail Shirt", "Pistol", "Quality Cloak"],
                                             "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                           }
                                           {
                                             "id": "route_master",
                                             "name": "Route Master",
                                             "class": "Rangers",
                                             "careerPath": "Coachman",
                                             "tier": 4,
                                             "description": "The master of coach routes, commanding fleets and excelling in leadership and marksmanship.",
                                             "advances": { "WS": 0, "BS": 5, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 0, "Int": 5, "WP": 5, "Fel": 5 }
                                             "skills": ["Charm", "Leadership"],
                                             "talents": ["Fearless (Beastmen)", "Marksman", "Orientation", "Rapid Reload"],
                                             "trappings": ["Fleet of Coaches and Horses", "Maps"],
                                             "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                           }
                                             {
                                               "id": "busker",
                                               "name": "Busker",
                                               "class": "Rangers",
                                               "careerPath": "Entertainer",
                                               "tier": 3,
                                               "description": "A street performer skilled in athletic feats, charm, and entertainment.",
                                               "advances": { "WS": 0, "BS": 0, "S": 0, "T": 0, "I": 0, "Ag": 5, "Dex": 5, "Int": 0, "WP": 0, "Fel": 5 }
                                               "skills": ["Athletics", "Charm", "Entertain (Any)", "Gossip", "Haggle", "Perform (Any)", "Play (Any)", "Sleight of Hand"],
                                               "talents": ["Attractive", "Mimic", "Public-Speaking", "Suave"],
                                               "trappings": ["Bowl", "Instrument"],
                                               "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                             }
                                             {
                                               "id": "entertainer",
                                               "name": "Entertainer",
                                               "class": "Rangers",
                                               "careerPath": "Entertainer",
                                               "tier": 4,
                                               "description": "Experienced entertainer able to perform, ride, and handle basic combat and ranged throwing.",
                                               "advances": { "WS": 0, "BS": 0, "S": 0, "T": 0, "I": 0, "Ag": 5, "Dex": 5, "Int": 0, "WP": 0, "Fel": 5 }
                                               "skills": ["Entertain (Any)", "Ride (Any)", "Melee (Basic)", "Perform (Any)", "Play (Any)", "Ranged (Throwing)"],
                                               "talents": ["Contortionist", "Jump Up", "Sharpshooter", "Trick Riding"],
                                               "trappings": ["Costume", "Instrument", "Selection of Scripts (that you can't yet read)", "Throwing Weapons"],
                                               "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                             }
                                             {
                                               "id": "troubadour",
                                               "name": "Troubadour",
                                               "class": "Rangers",
                                               "careerPath": "Entertainer",
                                               "tier": 5,
                                               "description": "A refined performer, skilled in arts, writing, and animal training.",
                                               "advances": { "WS": 0, "BS": 0, "S": 0, "T": 0, "I": 0, "Ag": 5, "Dex": 5, "Int": 5, "WP": 0, "Fel": 5 }
                                               "skills": ["Animal Care", "Animal Training (Any)", "Art (Writing)", "Language (Any)"],
                                               "talents": ["Blather", "Master of Disguise", "Perfect Pitch", "Read/Write"],
                                               "trappings": ["Trained Animal", "Writing Kit"],
                                               "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                             }
                                             {
                                               "id": "troupe_leader",
                                               "name": "Troupe Leader",
                                               "class": "Rangers",
                                               "careerPath": "Entertainer",
                                               "tier": 6,
                                               "description": "Leader of a troupe of entertainers, skilled in leadership, driving, and high etiquette.",
                                               "advances": { "WS": 0, "BS": 0, "S": 0, "T": 0, "I": 5, "Ag": 5, "Dex": 5, "Int": 5, "WP": 5, "Fel": 5 }
                                               "skills": ["Drive", "Leadership"],
                                               "talents": ["Dealmaker", "Etiquette (Any)", "Seasoned Traveller", "Sharp"],
                                               "trappings": ["Draught Horses and Wagon (Stage)", "Wardrobe of Costumes and Props", "Troupe of Entertainers"],
                                               "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                             }
                                               {
                                                 "id": "zealot",
                                                 "name": "Zealot",
                                                 "class": "Rangers",
                                                 "careerPath": "Zealot",
                                                 "tier": 1,
                                                 "description": "A fervent follower, skilled in combat, survival, and religious devotion.",
                                                 "advances": { "WS": 5, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 0, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                                 "skills": ["Dodge", "Endurance", "Heal", "Intimidate", "Intuition", "Lore (Sigmar)", "Melee (Flail)", "Outdoor Survival"],
                                                 "talents": ["Berserk Charge", "Frenzy", "Read/Write", "Stone Soup"],
                                                 "trappings": ["Flail", "Tattered Robes"],
                                                 "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                               }
                                               {
                                                 "id": "flagellant",
                                                 "name": "Flagellant",
                                                 "class": "Rangers",
                                                 "careerPath": "Zealot",
                                                 "tier": 2,
                                                 "description": "A devout enforcer of faith, skilled in endurance, athletics, and religious arts.",
                                                 "advances": { "WS": 5, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 0, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                                 "skills": ["Art (Icons)", "Athletics", "Cool", "Language (Classical)", "Lore (The Empire)", "Ranged (Sling)"],
                                                 "talents": ["Hardy", "Hatred (Heretics)", "Flagellant", "Implacable"],
                                                 "trappings": ["Placard", "Religious Symbol", "Sling"],
                                                 "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                               }
                                               {
                                                 "id": "penitent",
                                                 "name": "Penitent",
                                                 "class": "Rangers",
                                                 "careerPath": "Zealot",
                                                 "tier": 3,
                                                 "description": "A humble yet devout follower, skilled in lore, perception, and religious service.",
                                                 "advances": { "WS": 5, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 0, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                                 "skills": ["Charm", "Language (any)", "Lore (Theology)", "Perception"],
                                                 "talents": ["Field Dressing", "Furious Assault", "Menacing", "Seasoned Traveller"],
                                                 "trappings": ["Religious Relic"],
                                                 "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                               }
                                               {
                                                 "id": "prophet_of_doom",
                                                 "name": "Prophet of Doom",
                                                 "class": "Rangers",
                                                 "careerPath": "Zealot",
                                                 "tier": 4,
                                                 "description": "A charismatic religious leader, skilled in leadership, speech, and battle fervor.",
                                                 "advances": { "WS": 5, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 0, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                                 "skills": ["Entertain (Speeches)", "Leadership"],
                                                 "talents": ["Battle Rage", "Fearless (Heretics)", "Frightening", "Impassioned Zeal"],
                                                 "trappings": ["Book (Religion)", "Followers (including Penitents, Flagellants, and Zealots)"],
                                                 "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                               }
                                                 {
                                                   "id": "runner",
                                                   "name": "Runner",
                                                   "class": "Rangers",
                                                   "careerPath": "Runner",
                                                   "tier": 1,
                                                   "description": "A fast and agile messenger, skilled in running, climbing, and brawling.",
                                                   "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                                   "skills": ["Athletics", "Climb", "Dodge", "Endurance", "Gossip", "Navigation", "Perception", "Melee (Brawling)"],
                                                   "talents": ["Flee!", "Fleet Footed", "Sprinter", "Step Aside"],
                                                   "trappings": ["Scroll Case"],
                                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                 }
                                                 {
                                                   "id": "messenger",
                                                   "name": "Messenger",
                                                   "class": "Rangers",
                                                   "careerPath": "Runner",
                                                   "tier": 2,
                                                   "description": "A reliable courier skilled in riding, communication, and local knowledge.",
                                                   "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                                   "skills": ["Animal Care", "Charm", "Cool", "Lore (Local)", "Melee (Basic)", "Ride (Horse)"],
                                                   "talents": ["Crack the Whip", "Criminal", "Orientation", "Seasoned Traveller"],
                                                   "trappings": ["Hand Weapon", "Leather Jack", "Riding Horse with Saddle and Tack"],
                                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                 }
                                                 {
                                                   "id": "courier",
                                                   "name": "Courier",
                                                   "class": "Rangers",
                                                   "careerPath": "Runner",
                                                   "tier": 3,
                                                   "description": "A seasoned messenger, adept at survival, riding, and cunning.",
                                                   "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                                   "skills": ["Charm Animal", "Bribery", "Consume Alcohol", "Outdoor Survival"],
                                                   "talents": ["Nose for Trouble", "Relentless", "Tenacious", "Trick Rider"],
                                                   "trappings": ["Backpack", "Saddlebags", "Shield"],
                                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                 }
                                                 {
                                                   "id": "courier_captain",
                                                   "name": "Courier Captain",
                                                   "class": "Rangers",
                                                   "careerPath": "Runner",
                                                   "tier": 4,
                                                   "description": "Leader of couriers, skilled in intimidation, leadership, and strategy.",
                                                   "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                                   "skills": ["Intimidate", "Leadership"],
                                                   "talents": ["Dealmaker", "Hatred (Outlaws)", "Kingpin", "Very Resilient"],
                                                   "trappings": ["Couriers", "Mail Shirt", "Writing Kit"],
                                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                 }
                                                   {
                                                     "id": "vagabond",
                                                     "name": "Vagabond",
                                                     "class": "Rangers",
                                                     "careerPath": "Vagabond",
                                                     "tier": 1,
                                                     "description": "A wandering storyteller and survivalist, skilled in charm, gossip, and outdoor skills.",
                                                     "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                                     "skills": ["Charm", "Endurance", "Entertain (Storytelling)", "Gossip", "Haggle", "Intuition", "Outdoor Survival", "Stealth (Rural or Urban)"],
                                                     "talents": ["Fisherman", "Flee!", "Rover", "Tinker"],
                                                     "trappings": ["Backpack", "Bedroll", "Goods worth 2d10 Brass", "Tent"],
                                                     "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                   }
                                                   {
                                                     "id": "pedlar",
                                                     "name": "Pedlar",
                                                     "class": "Rangers",
                                                     "careerPath": "Vagabond",
                                                     "tier": 2,
                                                     "description": "A traveling merchant skilled in animal care, trade, and travel.",
                                                     "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                                     "skills": ["Animal Care", "Charm Animal", "Consume Alcohol", "Evaluate", "Ride (Horse)", "Trade (Tinker)"],
                                                     "talents": ["Dealmaker", "Orientation", "Seasoned Traveller", "Strong Back"],
                                                     "trappings": ["Mule and Saddlebags", "Goods worth 2d10 Silver", "Selection of Pots and Pans", "Trade Tools (Tinker)"],
                                                     "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                   }
                                                   {
                                                     "id": "master_pedlar",
                                                     "name": "Master Pedlar",
                                                     "class": "Rangers",
                                                     "careerPath": "Vagabond",
                                                     "tier": 3,
                                                     "description": "An experienced trader, capable of driving, negotiation, and surviving the road.",
                                                     "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                                     "skills": ["Drive", "Intimidate", "Language (any)", "Perception"],
                                                     "talents": ["Numismatics", "Sturdy", "Well-prepared", "Very Resilient"],
                                                     "trappings": ["Cart", "Goods worth at least 2d10 Gold"],
                                                     "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                   }
                                                   {
                                                     "id": "wandering_trader",
                                                     "name": "Wandering Trader",
                                                     "class": "Rangers",
                                                     "careerPath": "Vagabond",
                                                     "tier": 4,
                                                     "description": "A well-traveled trader, skilled in geography, local lore, and negotiation.",
                                                     "advances": { "WS": 0, "BS": 0, "S": 0, "T": 5, "I": 5, "Ag": 5, "Dex": 0, "Int": 0, "WP": 5, "Fel": 5 }
                                                     "skills": ["Lore (Local)", "Lore (Geography)"],
                                                     "talents": ["Cat-tongued", "Strong-minded", "Suave", "Tenacious"],
                                                     "trappings": ["Draught Horse and Wagon", "Goods worth at least 5d10 Gold", "50 Silver in Coin"],
                                                     "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                   }
                                                     {
                                                       "id": "toll_keeper",
                                                       "name": "Toll Keeper",
                                                       "class": "Rangers",
                                                       "careerPath": "Toll Keeper",
                                                       "tier": 1,
                                                       "description": "A local enforcer and collector of tolls, skilled in bribery, gambling, and crossbows.",
                                                       "advances": { "WS": 0, "BS": 5, "S": 0, "T": 5, "I": 5, "Ag": 0, "Dex": 0, "Int": 5, "WP": 0, "Fel": 5 }
                                                       "skills": ["Bribery", "Consume Alcohol", "Gamble", "Gossip", "Haggle", "Melee (Basic)", "Perception", "Ranged (Crossbow)"],
                                                       "talents": ["Coolheaded", "Embezzle", "Marksman", "Numismatics"],
                                                       "trappings": ["Crossbow with 10 Bolts", "Leather Jack"],
                                                       "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                     }
                                                     {
                                                       "id": "road_warden",
                                                       "name": "Road Warden",
                                                       "class": "Rangers",
                                                       "careerPath": "Toll Keeper",
                                                       "tier": 2,
                                                       "description": "A mounted enforcer responsible for patrolling roads, skilled in survival and intimidation.",
                                                       "advances": { "WS": 0, "BS": 5, "S": 0, "T": 5, "I": 5, "Ag": 0, "Dex": 0, "Int": 5, "WP": 0, "Fel": 5 }
                                                       "skills": ["Animal Care", "Endurance", "Intimidate", "Intuition", "Outdoor Survival", "Ride (Horse)"],
                                                       "talents": ["Crack the Whip", "Criminal", "Roughrider", "Seasoned Traveller"],
                                                       "trappings": ["Hand Weapon", "Mail Shirt", "Riding Horse with Saddle and Harness", "Rope"],
                                                       "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                     }
                                                     {
                                                       "id": "road_sergeant",
                                                       "name": "Road Sergeant",
                                                       "class": "Rangers",
                                                       "careerPath": "Toll Keeper",
                                                       "tier": 3,
                                                       "description": "A road commander with leadership skills and expertise in firearms and combat.",
                                                       "advances": { "WS": 0, "BS": 5, "S": 0, "T": 5, "I": 5, "Ag": 0, "Dex": 0, "Int": 5, "WP": 0, "Fel": 5 }
                                                       "skills": ["Athletics", "Charm", "Leadership", "Ranged (Blackpowder)"],
                                                       "talents": ["Etiquette (Soldiers)", "Fearless (Outlaws)", "Hatred (any)", "Nose for Trouble"],
                                                       "trappings": ["Squad of Road Wardens", "Pistol with 10 Shots", "Shield", "Symbol of Rank"],
                                                       "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                     }
                                                     {
                                                       "id": "road_captain",
                                                       "name": "Road Captain",
                                                       "class": "Rangers",
                                                       "careerPath": "Toll Keeper",
                                                       "tier": 4,
                                                       "description": "A commanding officer overseeing road security and enforcement, skilled in navigation and leadership.",
                                                       "advances": { "WS": 0, "BS": 5, "S": 0, "T": 5, "I": 5, "Ag": 0, "Dex": 0, "Int": 5, "WP": 0, "Fel": 5 }
                                                       "skills": ["Lore (Empire)", "Navigation"],
                                                       "talents": ["Combat Aware", "Commanding Presence", "Kingpin", "Public Speaker"],
                                                       "trappings": ["Light Warhorse", "Pistol with 10 Shots", "Quality Hat and Cloak", "Unit of Road Wardens"],
                                                       "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                     }
                                                       {
                                                         "id": "interrogator",
                                                         "name": "Interrogator",
                                                         "class": "Rangers",
                                                         "careerPath": "Interrogator",
                                                         "tier": 1,
                                                         "description": "A skilled questioner using intimidation and torture, trained in perception and melee combat.",
                                                         "advances": { "WS": 0, "T": 0, "WP": 0, "BS": 0, "Fel": 5, "Int": 5 }
                                                         "skills": ["Charm", "Consume Alcohol", "Heal", "Intimidate", "Intuition", "Lore (Torture)", "Melee (Brawling)", "Perception"],
                                                         "talents": ["Coolheaded", "Menacing", "Read/Write", "Resolute"],
                                                         "trappings": ["Hand Weapon", "Instruments of Torture"],
                                                         "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                       }
                                                       {
                                                         "id": "witch_hunter",
                                                         "name": "Witch Hunter",
                                                         "class": "Rangers",
                                                         "careerPath": "Interrogator",
                                                         "tier": 2,
                                                         "description": "A hunter of witches and heretics, skilled with firearms, melee, and horsemanship.",
                                                         "advances": { "WS": 0, "T": 0, "WP": 0, "BS": 0, "Fel": 5, "Int": 5 }
                                                         "skills": ["Cool", "Gossip", "Melee (Basic)", "Lore (Witches)", "Ranged (Any)", "Ride (Horse)"],
                                                         "talents": ["Dual Wielder", "Marksman", "Seasoned Traveller", "Shadow"],
                                                         "trappings": ["Crossbow or Pistol", "Hat (Henin)", "Leather Jack", "Riding Horse with Saddle and Tack", "Rope", "Silvered Sword"],
                                                         "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                       }
                                                       {
                                                         "id": "inquisitor",
                                                         "name": "Inquisitor",
                                                         "class": "Rangers",
                                                         "careerPath": "Interrogator",
                                                         "tier": 3,
                                                         "description": "A high-ranking witch hunter with leadership skills and deep knowledge of law and local affairs.",
                                                         "advances": { "WS": 0, "T": 0, "WP": 0, "BS": 0, "Fel": 5, "Int": 5 }
                                                         "skills": ["Endurance", "Leadership", "Lore (Law)", "Lore (Local)"],
                                                         "talents": ["Fearless (Witches)", "Nose for Trouble", "Relentless", "Strong-minded"],
                                                         "trappings": ["Quality Clothing", "Subordinate Interrogators"],
                                                         "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                       }
                                                       {
                                                         "id": "witchfinder_general",
                                                         "name": "Witchfinder General",
                                                         "class": "Rangers",
                                                         "careerPath": "Interrogator",
                                                         "tier": 4,
                                                         "description": "The ultimate authority on hunting witches, feared for power, knowledge, and magical sense.",
                                                         "advances": { "WS": 0, "T": 0, "WP": 0, "BS": 0, "Fel": 5, "Int": 5 }
                                                         "skills": ["Lore (Chaos)", "Lore (Politics)"],
                                                         "talents": ["Frightening", "Iron Will", "Magical Sense", "Pure Soul"],
                                                         "trappings": ["Best Quality Courtly Garb", "Subordinate Witch Hunters"],
                                                         "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                       }
                                                         {
                                                           "id": "boat_hand",
                                                           "name": "Boat-hand",
                                                           "class": "Riverfolk",
                                                           "careerPath": "Boatman",
                                                           "tier": 1,
                                                           "description": "A novice river worker, skilled in rowing, swimming, and basic river survival.",
                                                           "advances": { "S": 0, "T": 0, "Ag": 0, "I": 0, "Dex": 0, "Int": 0 }
                                                           "skills": ["Consume Alcohol", "Dodge", "Endurance", "Gossip", "Melee (Brawling)", "Row", "Sail", "Swim"],
                                                           "talents": ["Dirty Fighting", "Fisherman", "Strong Back", "Strong Swimmer"],
                                                           "trappings": ["Hand Weapon (Boat Hook)", "Leather Jack", "Pole"],
                                                           "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                         }
                                                         {
                                                           "id": "boatman",
                                                           "name": "Boatman",
                                                           "class": "Riverfolk",
                                                           "careerPath": "Boatman",
                                                           "tier": 2,
                                                           "description": "Experienced river worker and storyteller, skilled in river navigation and local trade.",
                                                           "advances": { "S": 0, "T": 0, "Ag": 0, "I": 0, "Dex": 0, "Int": 0 }
                                                           "skills": ["Athletics", "Entertain (Storytelling)", "Haggle", "Intuition", "Lore (Riverways)", "Perception"],
                                                           "talents": ["Etiquette (Guilder)", "Seasoned Traveller", "Very Strong", "Waterman"],
                                                           "trappings": ["Rope", "Rowboat"],
                                                           "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                         }
                                                         {
                                                           "id": "bargeswain",
                                                           "name": "Bargeswain",
                                                           "class": "Riverfolk",
                                                           "careerPath": "Boatman",
                                                           "tier": 3,
                                                           "description": "A skilled craftsman and entertainer, capable of managing boat maintenance and negotiations.",
                                                           "advances": { "S": 0, "T": 0, "Ag": 0, "I": 0, "Dex": 0, "Int": 0 }
                                                           "skills": ["Climb", "Entertain (Singing)", "Heal", "Trade (Boatbuilding)"],
                                                           "talents": ["Dealmaker", "Embezzle", "Nose for Trouble", "Strike Mighty Blow"],
                                                           "trappings": ["Backpack", "Trade Tools (Carpenter)"],
                                                           "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                         }
                                                         {
                                                           "id": "barge_master",
                                                           "name": "Barge Master",
                                                           "class": "Riverfolk",
                                                           "careerPath": "Boatman",
                                                           "tier": 4,
                                                           "description": "The master of river vessels, commanding crews and navigating the waterways with authority.",
                                                           "advances": { "S": 0, "T": 0, "Ag": 0, "I": 0, "Dex": 0, "Int": 0 }
                                                           "skills": ["Leadership", "Navigation"],
                                                           "talents": ["Menacing", "Orientation", "Pilot", "Public Speaker"],
                                                           "trappings": ["Hat", "Riverboat and Crew"],
                                                           "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                         }
                                                           {
                                                             "id": "riverguide",
                                                             "name": "Riverguide",
                                                             "class": "Riverfolk",
                                                             "careerPath": "Huffer",
                                                             "tier": 4,
                                                             "description": "Experienced river navigator, skilled in reading waterways and guiding crews safely.",
                                                             "advances": { "WS": 0, "T": 0, "I": 0, "WP": 0, "Int": 0, "Fel": 0 }
                                                             "skills": ["Consume Alcohol", "Gossip", "Intuition", "Lore (Local)", "Lore (Riverways)", "Perception", "Row", "Swim"],
                                                             "talents": ["Fisherman", "Night Vision", "Orientation", "Waterman"],
                                                             "trappings": ["Hand Weapon (Boat Hook)", "Storm Lantern and Oil"],
                                                             "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                           }
                                                           {
                                                             "id": "huffer",
                                                             "name": "Huffer",
                                                             "class": "Riverfolk",
                                                             "careerPath": "Huffer",
                                                             "tier": 1,
                                                             "description": "Skilled storyteller and navigator, known for charm and river knowledge.",
                                                             "advances": { "WS": 0, "T": 0, "I": 0, "WP": 0, "Int": 0, "Fel": 0 }
                                                             "skills": ["Charm", "Cool", "Entertain (Storytelling)", "Language (Any)", "Melee (Basic)", "Navigation"],
                                                             "talents": ["Dealmaker", "Etiquette (Guilder)", "Nose for Trouble", "River Guide"],
                                                             "trappings": ["Leather Jerkin", "Rope", "Row Boat"],
                                                             "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                           }
                                                           {
                                                             "id": "pilot",
                                                             "name": "Pilot",
                                                             "class": "Riverfolk",
                                                             "careerPath": "Huffer",
                                                             "tier": 3,
                                                             "description": "Experienced in river travel, wrecks, and negotiating tricky waterways.",
                                                             "advances": { "WS": 0, "T": 0, "I": 0, "WP": 0, "Int": 0, "Fel": 0 }
                                                             "skills": ["Haggle", "Intimidate", "Lore (Local)", "Lore (Wrecks)"],
                                                             "talents": ["Acute Sense (Sight)", "Pilot", "Sea Legs", "Very Strong"],
                                                             "trappings": ["Pole", "Storm Lantern and Oil"],
                                                             "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                           }
                                                           {
                                                             "id": "master_pilot",
                                                             "name": "Master Pilot",
                                                             "class": "Riverfolk",
                                                             "careerPath": "Huffer",
                                                             "tier": 5,
                                                             "description": "Master of river vessels, leading crews with skill and confidence.",
                                                             "advances": { "WS": 0, "T": 0, "I": 0, "WP": 0, "Int": 0, "Fel": 0 }
                                                             "skills": ["Leadership", "Sail"],
                                                             "talents": ["Sixth Sense", "Sharp", "Strong Swimmer", "Tenacious"],
                                                             "trappings": ["Boathand", "Small Riverboat"],
                                                             "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                           }
                                                             {
                                                               "id": "river_recruit",
                                                               "name": "River Recruit",
                                                               "class": "Riverfolk",
                                                               "careerPath": "Riverwarden",
                                                               "tier": 1,
                                                               "description": "New recruit of the river forces, trained in basic combat and river navigation.",
                                                               "advances": { "BS": 0, "S": 0, "Fel": 0, "WS": 0, "I": 0, "Int": 0 }
                                                               "skills": ["Athletics", "Dodge", "Endurance", "Melee (Basic)", "Perception", "Row", "Sail", "Swim"],
                                                               "talents": ["Strong Swimmer", "Strong Back", "Very Strong", "Waterman"],
                                                               "trappings": ["Hand Weapon (Sword)", "Leather Jack", "Uniform"],
                                                               "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                             }
                                                             {
                                                               "id": "riverwarden",
                                                               "name": "Riverwarden",
                                                               "class": "Riverfolk",
                                                               "careerPath": "Riverwarden",
                                                               "tier": 2,
                                                               "description": "Patrols rivers and enforces order; skilled with firearms and intimidation.",
                                                               "advances": { "BS": 0, "S": 0, "Fel": 0, "WS": 0, "I": 0, "Int": 0 }
                                                               "skills": ["Bribery", "Charm", "Intimidate", "Gossip", "Lore (Riverways)", "Ranged (Blackpowder)"],
                                                               "talents": ["Criminal", "Gunner", "Fisherman", "Seasoned Traveller"],
                                                               "trappings": ["Lantern and Oil", "Pistol with 10 shots", "Shield"],
                                                               "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                             }
                                                             {
                                                               "id": "shipsword",
                                                               "name": "Shipsword",
                                                               "class": "Riverfolk",
                                                               "careerPath": "Riverwarden",
                                                               "tier": 4,
                                                               "description": "Veteran sailor with combat and leadership skills; capable of confronting wreckers and river threats.",
                                                               "advances": { "BS": 0, "S": 0, "Fel": 0, "WS": 0, "I": 0, "Int": 0 }
                                                               "skills": ["Climb", "Cool", "Intuition", "Leadership"],
                                                               "talents": ["Fearless (Wreckers)", "Hatred (Any)", "Pilot", "Sea Legs"],
                                                               "trappings": ["Grappling Hook", "Helmet", "Mail Shirt"],
                                                               "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                             }
                                                             {
                                                               "id": "shipsword_master",
                                                               "name": "Shipsword Master",
                                                               "class": "Riverfolk",
                                                               "careerPath": "Riverwarden",
                                                               "tier": 5,
                                                               "description": "Elite river commander, leading patrols and enforcing law along waterways.",
                                                               "advances": { "BS": 0, "S": 0, "Fel": 0, "WS": 0, "I": 0, "Int": 0 }
                                                               "skills": ["Lore (Law)", "Navigation"],
                                                               "talents": ["Commanding Presence", "Kingpin", "Menacing", "Orientation"],
                                                               "trappings": ["Patrol Boats and Crew", "Symbol of Rank"],
                                                               "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                             }
                                                               {
                                                                 "id": "greenfish",
                                                                 "name": "Greenfish",
                                                                 "class": "Riverfolk",
                                                                 "careerPath": "Riverwoman",
                                                                 "tier": 2,
                                                                 "description": "Novice river fisher, skilled in swimming, rowing, and basic survival along rivers and marshes.",
                                                                 "advances": { "T": 0, "Ag": 0, "Dex": 0, "WS": 0, "I": 0, "Fel": 0 }
                                                                 "skills": ["Athletics", "Consume Alcohol", "Dodge", "Endurance", "Gossip", "Outdoor Survival", "Row", "Swim"],
                                                                 "talents": ["Fisherman", "Gregarious", "Strider (Marshes)", "Strong Swimmer"],
                                                                 "trappings": ["Bucket", "Fishing Rod and Bait", "Leather Leggings"],
                                                                 "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                               }
                                                               {
                                                                 "id": "riverwoman",
                                                                 "name": "Riverwoman",
                                                                 "class": "Riverfolk",
                                                                 "careerPath": "Riverwoman",
                                                                 "tier": 3,
                                                                 "description": "Experienced river worker, skilled in local river knowledge, fishing, and setting traps.",
                                                                 "advances": { "T": 0, "Ag": 0, "Dex": 0, "WS": 0, "I": 0, "Fel": 0 }
                                                                 "skills": ["Gamble", "Lore (Local)", "Lore (Riverways)", "Ranged (Entangling)", "Ranged (Throwing)", "Set Trap"],
                                                                 "talents": ["Craftsman (Boatbuilder)", "Rover", "Strong Back", "Waterman"],
                                                                 "trappings": ["Eel Trap", "Leather Jerkin", "Net", "Spear"],
                                                                 "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                               }
                                                               {
                                                                 "id": "riverwise",
                                                                 "name": "Riverwise",
                                                                 "class": "Riverfolk",
                                                                 "careerPath": "Riverwoman",
                                                                 "tier": 5,
                                                                 "description": "Seasoned river veteran, skilled in leadership, river navigation, and river combat.",
                                                                 "advances": { "T": 0, "Ag": 0, "Dex": 0, "WS": 0, "I": 0, "Fel": 0 }
                                                                 "skills": ["Charm", "Intuition", "Melee (Polearm)", "Perception"],
                                                                 "talents": ["Savant (Riverways)", "Stout-hearted", "Tenacious", "Very Strong"],
                                                                 "trappings": ["Row Boat", "Storm Lantern and Oil"],
                                                                 "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                               }
                                                               {
                                                                 "id": "river_elder",
                                                                 "name": "River Elder",
                                                                 "class": "Riverfolk",
                                                                 "careerPath": "Riverwoman",
                                                                 "tier": 2,
                                                                 "description": "Respected riverfolk leader, master of rivercraft, folklore, and storytelling.",
                                                                 "advances": { "T": 0, "Ag": 0, "Dex": 0, "WS": 0, "I": 0, "Fel": 0 }
                                                                 "skills": ["Entertain (Storytelling)", "Lore (Folklore)"],
                                                                 "talents": ["Master Craftsman (Boatbuilder)", "Public Speaker", "Sharp", "Strong-minded"],
                                                                 "trappings": ["Hut or Riverboat"],
                                                                 "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                               }
                                                                 {
                                                                   "id": "landsman",
                                                                   "name": "Landsman",
                                                                   "class": "Riverfolk",
                                                                   "careerPath": "Seaman",
                                                                   "tier": 1,
                                                                   "description": "Novice coastal worker, skilled in rowing, sailing, and basic rivercraft along shores and harbors.",
                                                                   "advances": { "Ag": 0, "Dex": 0, "Fel": 0, "WS": 0, "I": 0, "Int": 0 }
                                                                   "skills": ["Climb", "Consume Alcohol", "Gamble", "Gossip", "Row", "Melee (Brawling)", "Sail", "Swim"],
                                                                   "talents": ["Fisherman", "Strider (Coastal)", "Strong Back", "Strong Swimmer"],
                                                                   "trappings": ["Bucket", "Brush", "Mop"],
                                                                   "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                 }
                                                                 {
                                                                   "id": "seaman",
                                                                   "name": "Seaman",
                                                                   "class": "Riverfolk",
                                                                   "careerPath": "Seaman",
                                                                   "tier": 3,
                                                                   "description": "Experienced sailor and coastal worker, capable of basic combat and navigation at sea.",
                                                                   "advances": { "Ag": 0, "Dex": 0, "Fel": 0, "WS": 0, "I": 0, "Int": 0 }
                                                                   "skills": ["Athletics", "Dodge", "Endurance", "Entertain (Singing)", "Language (any)", "Melee (Basic)"],
                                                                   "talents": ["Catfall", "Sea Legs", "Seasoned Traveller", "Strong Legs"],
                                                                   "trappings": ["Hand Weapon (Boat Hook)", "Leather Jerkin"],
                                                                   "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                 }
                                                                 {
                                                                   "id": "boatswain",
                                                                   "name": "Boatswain",
                                                                   "class": "Riverfolk",
                                                                   "careerPath": "Seaman",
                                                                   "tier": 5,
                                                                   "description": "Senior crew member, skilled in leadership, ship maintenance, and river or coastal combat.",
                                                                   "advances": { "Ag": 0, "Dex": 0, "Fel": 0, "WS": 0, "I": 0, "Int": 0 }
                                                                   "skills": ["Cool", "Leadership", "Perception", "Trade (Carpenter)"],
                                                                   "talents": ["Old Salt", "Strike Mighty Blow", "Tenacious", "Very Strong"],
                                                                   "trappings": ["Trade Tools (Carpenter)"],
                                                                   "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                 }
                                                                 {
                                                                   "id": "ship_master",
                                                                   "name": "Ship's Master",
                                                                   "class": "Riverfolk",
                                                                   "careerPath": "Seaman",
                                                                   "tier": 2,
                                                                   "description": "Master of river and coastal navigation, commanding ships and crews with skill and authority.",
                                                                   "advances": { "Ag": 0, "Dex": 0, "Fel": 0, "WS": 0, "I": 0, "Int": 0 }
                                                                   "skills": ["Charm", "Navigation"],
                                                                   "talents": ["Orientation", "Pilot", "Public Speaking", "Savvy"],
                                                                   "trappings": ["Shipping Charts", "Sailing Ship and Crew", "Sextant", "Spyglass"],
                                                                   "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                 }
                                                                   {
                                                                     "id": "river_runner",
                                                                     "name": "River Runner",
                                                                     "class": "Riverfolk",
                                                                     "careerPath": "Smuggler",
                                                                     "tier": 2,
                                                                     "description": "Novice river operative skilled in rowing, sailing, and stealth along rivers and marshes.",
                                                                     "advances": { "Ag": 0, "Dex": 0, "WP": 0, "I": 0, "Int": 0, "Fel": 0 }
                                                                     "skills": ["Athletics", "Bribery", "Cool", "Consume Alcohol", "Row", "Sail", "Stealth (Rural or Urban)", "Swim"],
                                                                     "talents": ["Criminal", "Fisherman", "Strider (Marshes)", "Strong Back"],
                                                                     "trappings": ["Large Sack", "Mask or Scarves", "Tinderbox", "Storm Lantern and Oil"],
                                                                     "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                   }
                                                                   {
                                                                     "id": "smuggler",
                                                                     "name": "Smuggler",
                                                                     "class": "Riverfolk",
                                                                     "careerPath": "Smuggler",
                                                                     "tier": 3,
                                                                     "description": "Experienced river smuggler adept at subterfuge, negotiation, and river navigation.",
                                                                     "advances": { "Ag": 0, "Dex": 0, "WP": 0, "I": 0, "Int": 0, "Fel": 0 }
                                                                     "skills": ["Haggle", "Gossip", "Lore (Local)", "Melee (Basic)", "Perception", "Secret Signs (Smuggler)"],
                                                                     "talents": ["Dealmaker", "Etiquette (Criminals)", "Waterman", "Very Strong"],
                                                                     "trappings": ["2 Barrels", "Hand Weapon", "Leather Jack", "Row Boat"],
                                                                     "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                   }
                                                                   {
                                                                     "id": "master_smuggler",
                                                                     "name": "Master Smuggler",
                                                                     "class": "Riverfolk",
                                                                     "careerPath": "Smuggler",
                                                                     "tier": 5,
                                                                     "description": "Veteran smuggler commanding operations, highly skilled in bribery, navigation, and evading law enforcement.",
                                                                     "advances": { "Ag": 0, "Dex": 0, "WP": 0, "I": 0, "Int": 0, "Fel": 0 }
                                                                     "skills": ["Evaluate", "Intimidate", "Intuition", "Lore (Riverways)"],
                                                                     "talents": ["Briber", "Fearless (Riverwardens)", "Pilot", "Strong Swimmer"],
                                                                     "trappings": ["River Runner", "Speedy Riverboat"],
                                                                     "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                   }
                                                                   {
                                                                     "id": "smuggler_king",
                                                                     "name": "Smuggler King",
                                                                     "class": "Riverfolk",
                                                                     "careerPath": "Smuggler",
                                                                     "tier": 2,
                                                                     "description": "Master of riverine smuggling operations with leadership over fleets and networks.",
                                                                     "advances": { "Ag": 0, "Dex": 0, "WP": 0, "I": 0, "Int": 0, "Fel": 0 }
                                                                     "skills": ["Language (Any)", "Leadership"],
                                                                     "talents": ["Kingpin", "Savvy", "Strider (Coastal)", "Sea Legs"],
                                                                     "trappings": ["Disguise Kit", "Small Fleet of Riverboats"],
                                                                     "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                   }
                                                                     {
                                                                       "id": "dockhand",
                                                                       "name": "Dockhand",
                                                                       "class": "Riverfolk",
                                                                       "careerPath": "Stevedore",
                                                                       "tier": 3,
                                                                       "description": "Novice river worker skilled in basic dock labor, climbing, rowing, and handling cargo.",
                                                                       "advances": { "WS": 0, "T": 0, "I": 0, "S": 0, "WP": 0, "Int": 0 }
                                                                       "skills": ["Athletics", "Climb", "Consume Alcohol", "Dodge", "Endurance", "Gossip", "Melee (Basic)", "Swim"],
                                                                       "talents": ["Dirty Fighting", "Strong Back", "Sturdy", "Very Strong"],
                                                                       "trappings": ["Hand Weapon (Boat Hook)", "Leather Gloves"],
                                                                       "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                     }
                                                                     {
                                                                       "id": "stevedore",
                                                                       "name": "Stevedore",
                                                                       "class": "Riverfolk",
                                                                       "careerPath": "Stevedore",
                                                                       "tier": 1,
                                                                       "description": "Experienced dock worker, skilled in handling cargo, negotiation, and urban stealth.",
                                                                       "advances": { "WS": 0, "T": 0, "I": 0, "S": 0, "WP": 0, "Int": 0 }
                                                                       "skills": ["Bribery", "Entertain (Storytelling)", "Gamble", "Intimidate", "Perception", "Stealth (Urban)"],
                                                                       "talents": ["Criminal", "Etiquette (Guilders)", "Strong Legs", "Tenacious"],
                                                                       "trappings": ["Guild Licence", "Leather Jerkin", "Pipe and Tobacco", "Porter Cap"],
                                                                       "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                     }
                                                                     {
                                                                       "id": "foreman",
                                                                       "name": "Foreman",
                                                                       "class": "Riverfolk",
                                                                       "careerPath": "Stevedore",
                                                                       "tier": 3,
                                                                       "description": "Supervisor of dock laborers with leadership and evaluation skills, managing cargo operations.",
                                                                       "advances": { "WS": 0, "T": 0, "I": 0, "S": 0, "WP": 0, "Int": 0 }
                                                                       "skills": ["Cool", "Evaluate", "Intuition", "Leadership"],
                                                                       "talents": ["Dealmaker", "Embezzle", "Etiquette (Criminals)", "Public Speaking"],
                                                                       "trappings": ["Gang of Stevedores", "Whistle"],
                                                                       "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                     }
                                                                     {
                                                                       "id": "dock_master",
                                                                       "name": "Dock Master",
                                                                       "class": "Riverfolk",
                                                                       "careerPath": "Stevedore",
                                                                       "tier": 5,
                                                                       "description": "Master of dock operations, managing staff, taxes, and cargo flow with authority.",
                                                                       "advances": { "WS": 0, "T": 0, "I": 0, "S": 0, "WP": 0, "Int": 0 }
                                                                       "skills": ["Charm", "Lore (Taxes)"],
                                                                       "talents": ["Kingpin", "Menacing", "Numismatics", "Read/Write"],
                                                                       "trappings": ["Office and Staff", "Writing Kit"],
                                                                       "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                     }
                                                                       {
                                                                         "id": "cargo_scavenger",
                                                                         "name": "Cargo Scavenger",
                                                                         "class": "Riverfolk",
                                                                         "careerPath": "Wrecker",
                                                                         "tier": 2,
                                                                         "description": "Rough river worker skilled in scavenging cargo, climbing, rowing, and surviving harsh river conditions.",
                                                                         "advances": { "WS": 0, "S": 0, "I": 0, "WP": 0, "BS": 0, "Fel": 0 }
                                                                         "skills": ["Climb", "Consume Alcohol", "Dodge", "Endurance", "Row", "Melee (Basic)", "Outdoor Survival", "Swim"],
                                                                         "talents": ["Break and Enter", "Criminal", "Fisherman", "Strong Back"],
                                                                         "trappings": ["Crowbar", "Large Sack", "Leather Gloves"],
                                                                         "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                       }
                                                                       {
                                                                         "id": "wrecker",
                                                                         "name": "Wrecker",
                                                                         "class": "Riverfolk",
                                                                         "careerPath": "Wrecker",
                                                                         "tier": 3,
                                                                         "description": "Skilled scavenger and trap-setter, adept at stealth, navigation, and survival along the rivers.",
                                                                         "advances": { "WS": 0, "S": 0, "I": 0, "WP": 0, "BS": 0, "Fel": 0 }
                                                                         "skills": ["Bribery", "Cool", "Intuition", "Navigation", "Perception", "Set Traps"],
                                                                         "talents": ["Flee!", "Rover", "Strong Swimmer", "Trapper"],
                                                                         "trappings": ["Hand Weapon (Boat Hook)", "Leather Jack", "Storm Lantern and Oil"],
                                                                         "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                       }
                                                                       {
                                                                         "id": "river_pirate",
                                                                         "name": "River Pirate",
                                                                         "class": "Riverfolk",
                                                                         "careerPath": "Wrecker",
                                                                         "tier": 5,
                                                                         "description": "River rogue and raider skilled in intimidation, ranged combat, and stealth along waterways.",
                                                                         "advances": { "WS": 0, "S": 0, "I": 0, "WP": 0, "BS": 0, "Fel": 0 }
                                                                         "skills": ["Gossip", "Intimidate", "Ranged (Crossbow)", "Stealth (Rural)"],
                                                                         "talents": ["Dirty Fighting", "Etiquette (Criminals)", "Menacing", "Waterman"],
                                                                         "trappings": ["Crossbow with 10 Bolts", "Grappling Hook and Rope", "Riverboat"],
                                                                         "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                       }
                                                                       {
                                                                         "id": "wrecker_captain",
                                                                         "name": "Wrecker Captain",
                                                                         "class": "Riverfolk",
                                                                         "careerPath": "Wrecker",
                                                                         "tier": 2,
                                                                         "description": "Leader of a wrecker crew, commanding riverboats, engaging in combat, and overseeing scavenging operations.",
                                                                         "advances": { "WS": 0, "S": 0, "I": 0, "WP": 0, "BS": 0, "Fel": 0 }
                                                                         "skills": ["Leadership", "Lore (Riverways)"],
                                                                         "talents": ["Furious Assault", "In-fighter", "Pilot", "Warrior Born"],
                                                                         "trappings": ["Fleet of Riverboats and Wrecker Crew", "Keg of Ale", "Manacles"],
                                                                         "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                       }
                                                                         {
                                                                           "id": "hustler",
                                                                           "name": "Hustler",
                                                                           "class": "Rogue",
                                                                           "careerPath": "Bawd",
                                                                           "tier": 1,
                                                                           "description": "Streetwise operator skilled in bribery, charm, gossip, and entertaining to make quick coin.",
                                                                           "advances": { "Ag": 0, "Dex": 0, "Fel": 0, "I": 0, "WP": 0, "Int": 0 }
                                                                           "skills": ["Bribery", "Charm", "Consume Alcohol", "Entertain (Any)", "Gamble", "Gossip", "Haggle", "Intimidate"],
                                                                           "talents": ["Attractive", "Alley Cat", "Blather", "Gregarious"],
                                                                           "trappings": ["Flask of Spirits"],
                                                                           "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                         }
                                                                         {
                                                                           "id": "bawd",
                                                                           "name": "Bawd",
                                                                           "class": "Rogue",
                                                                           "careerPath": "Bawd",
                                                                           "tier": 3,
                                                                           "description": "Operator in the city’s underworld, skilled in survival, local lore, and handling shady business.",
                                                                           "advances": { "Ag": 0, "Dex": 0, "Fel": 0, "I": 0, "WP": 0, "Int": 0 }
                                                                           "skills": ["Dodge", "Endurance", "Intuition", "Lore (Local)", "Melee (Basic)", "Perception"],
                                                                           "talents": ["Ambidextrous", "Carouser", "Criminal", "Resistant (Disease)"],
                                                                           "trappings": ["Dose of Weirdroot", "Quality Clothing"],
                                                                           "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                         }
                                                                         {
                                                                           "id": "procurer",
                                                                           "name": "Procurer",
                                                                           "class": "Rogue",
                                                                           "careerPath": "Bawd",
                                                                           "tier": 1,
                                                                           "description": "Specialist in handling people and information, using charm and cleverness to advance criminal operations.",
                                                                           "advances": { "Ag": 0, "Dex": 0, "Fel": 0, "I": 0, "WP": 0, "Int": 0 }
                                                                           "skills": ["Cool", "Evaluate", "Language (any)", "Lore (Law)"],
                                                                           "talents": ["Dealmaker", "Embezzle", "Etiquette (Any)", "Suave"],
                                                                           "trappings": ["A Ring of Hustlers"],
                                                                           "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                         }
                                                                         {
                                                                           "id": "ringleader",
                                                                           "name": "Ringleader",
                                                                           "class": "Rogue",
                                                                           "careerPath": "Bawd",
                                                                           "tier": 3,
                                                                           "description": "Leader of a criminal network, skilled in leadership, lore, and managing operations discreetly.",
                                                                           "advances": { "Ag": 0, "Dex": 0, "Fel": 0, "I": 0, "WP": 0, "Int": 0 }
                                                                           "skills": ["Leadership", "Lore (Heraldry)"],
                                                                           "talents": ["Briber", "Kingpin", "Numismatics", "Savvy"],
                                                                           "trappings": ["Townhouse with Discreet Back Entrance", "Ring of Bawds"],
                                                                           "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                         }
                                                                           {
                                                                             "id": "swindler",
                                                                             "name": "Swindler",
                                                                             "class": "Rogue",
                                                                             "careerPath": "Charlatan",
                                                                             "tier": 3,
                                                                             "description": "A clever trickster, adept at bribery, gambling, and sleight of hand to cheat and charm targets.",
                                                                             "advances": { "I": 0, "Dex": 0, "Fel": 0, "WP": 0, "Ag": 0, "Int": 0 }
                                                                             "skills": ["Bribery", "Consume Alcohol", "Charm", "Entertain (Storytelling)", "Gamble", "Gossip", "Haggle", "Sleight of Hand"],
                                                                             "talents": ["Cardsharp", "Diceman", "Etiquette (Any)", "Luck"],
                                                                             "trappings": ["Backpack", "2 Sets of Clothing", "Deck of Cards", "Dice"],
                                                                             "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                           }
                                                                           {
                                                                             "id": "charlatan",
                                                                             "name": "Charlatan",
                                                                             "class": "Rogue",
                                                                             "careerPath": "Charlatan",
                                                                             "tier": 5,
                                                                             "description": "A master of deception and pretense, skilled in acting, dodging suspicion, and maintaining secret identities.",
                                                                             "advances": { "I": 0, "Dex": 0, "Fel": 0, "WP": 0, "Ag": 0, "Int": 0 }
                                                                             "skills": ["Cool", "Dodge", "Entertain (Acting)", "Evaluate", "Intuition", "Perception"],
                                                                             "talents": ["Blather", "Criminal", "Fast Hands", "Secret Identity"],
                                                                             "trappings": ["1 Forged Document", "2 Sets of Quality Clothing", "Selection of Coloured Powders and Water", "Selection of Trinkets and Charms"],
                                                                             "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                           }
                                                                           {
                                                                             "id": "con_artist",
                                                                             "name": "Con Artist",
                                                                             "class": "Rogue",
                                                                             "careerPath": "Charlatan",
                                                                             "tier": 2,
                                                                             "description": "Skilled in forgery, deception, and secret communications to manipulate and cheat others.",
                                                                             "advances": { "I": 0, "Dex": 0, "Fel": 0, "WP": 0, "Ag": 0, "Int": 0 }
                                                                             "skills": ["Language (Thief)", "Lore (Heraldry)", "Pick Lock", "Secret Signs (Thief)"],
                                                                             "talents": ["Attractive", "Cat-tongued", "Dealmaker", "Read/Write"],
                                                                             "trappings": ["Disguise Kit", "Lock Picks", "Multiple Forged Documents"],
                                                                             "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                           }
                                                                           {
                                                                             "id": "scoundrel",
                                                                             "name": "Scoundrel",
                                                                             "class": "Rogue",
                                                                             "careerPath": "Charlatan",
                                                                             "tier": 4,
                                                                             "description": "Expert in disguise and research, with a talent for charming and manipulating through knowledge and pretense.",
                                                                             "advances": { "I": 0, "Dex": 0, "Fel": 0, "WP": 0, "Ag": 0, "Int": 0 }
                                                                             "skills": ["Lore (Genealogy)", "Research"],
                                                                             "talents": ["Gregarious", "Master of Disguise", "Nose for Trouble", "Suave"],
                                                                             "trappings": ["Forged Seal", "Writing Kit"],
                                                                             "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                           }
                                                                             {
                                                                               "id": "broker",
                                                                               "name": "Broker",
                                                                               "class": "Rogue",
                                                                               "careerPath": "Fence",
                                                                               "tier": 1,
                                                                               "description": "A cunning trader of illicit goods, skilled in charming, gambling, and petty thievery to make a profit.",
                                                                               "advances": { "I": 0, "Ag": 0, "Fel": 0, "Dex": 0, "Int": 0, "WP": 0 }
                                                                               "skills": ["Charm", "Consume Alcohol", "Dodge", "Evaluate", "Gamble", "Gossip", "Haggle", "Melee (Basic)"],
                                                                               "talents": ["Alley Cat", "Cardsharp", "Dealmaker", "Gregarious"],
                                                                               "trappings": ["Hand Weapon", "Stolen Goods worth 3d10 Shillings"],
                                                                               "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                             }
                                                                             {
                                                                               "id": "fence",
                                                                               "name": "Fence",
                                                                               "class": "Rogue",
                                                                               "careerPath": "Fence",
                                                                               "tier": 2,
                                                                               "description": "A middleman for criminal networks, adept at intimidation, secret communication, and dealing in illicit goods.",
                                                                               "advances": { "I": 0, "Ag": 0, "Fel": 0, "Dex": 0, "Int": 0, "WP": 0 }
                                                                               "skills": ["Cool", "Intimidate", "Intuition", "Perception", "Secret Signs (Thief)", "Trade (Engraver)"],
                                                                               "talents": ["Criminal", "Etiquette (Criminals)", "Numismatics", "Savvy"],
                                                                               "trappings": ["Eye-glass", "Trade Tools (Engraver)", "Writing Kit"],
                                                                               "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                             }
                                                                             {
                                                                               "id": "master_fence",
                                                                               "name": "Master Fence",
                                                                               "class": "Rogue",
                                                                               "careerPath": "Fence",
                                                                               "tier": 3,
                                                                               "description": "An influential figure in the criminal underworld, skilled in high-level negotiation, art knowledge, and persuasion.",
                                                                               "advances": { "I": 0, "Ag": 0, "Fel": 0, "Dex": 0, "Int": 0, "WP": 0 }
                                                                               "skills": ["Bribery", "Entertain (Storytelling)", "Lore (Art)", "Lore (Local)"],
                                                                               "talents": ["Kingpin", "Strike to Stun", "Suave", "Super Numerate"],
                                                                               "trappings": ["Pawnbroker's Shop"],
                                                                               "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                             }
                                                                             {
                                                                               "id": "black_marketeer",
                                                                               "name": "Black Marketeer",
                                                                               "class": "Rogue",
                                                                               "careerPath": "Fence",
                                                                               "tier": 4,
                                                                               "description": "A feared and resourceful criminal, controlling networks of illicit trade and using muscle and cunning to dominate rivals.",
                                                                               "advances": { "I": 0, "Ag": 0, "Fel": 0, "Dex": 0, "Int": 0, "WP": 0 }
                                                                               "skills": ["Lore (Heraldry)", "Research"],
                                                                               "talents": ["Dirty Fighting", "Iron Will", "Menacing", "Briber"],
                                                                               "trappings": ["Hired Muscle", "Network of Informants", "Warehouse"],
                                                                               "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                             }
                                                                               {
                                                                                 "id": "body_snatcher",
                                                                                 "name": "Body Snatcher",
                                                                                 "class": "Rogue",
                                                                                 "careerPath": "Grave Robber",
                                                                                 "tier": 2,
                                                                                 "description": "A skulking criminal who makes a living by stealing corpses and supplies from graveyards, skilled in stealth, climbing, and escape.",
                                                                                 "advances": { "S": 0, "I": 0, "WP": 0, "WS": 0, "Dex": 0, "Int": 0 }
                                                                                 "skills": ["Climb", "Cool", "Dodge", "Endurance", "Gossip", "Intuition", "Perception", "Stealth (Any)"],
                                                                                 "talents": ["Alley Cat", "Criminal", "Flee!", "Strong Back"],
                                                                                 "trappings": ["Crowbar", "Handcart", "Hooded Cloak", "Tarpaulin"],
                                                                                 "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                               }
                                                                               {
                                                                                 "id": "grave_robber",
                                                                                 "name": "Grave Robber",
                                                                                 "class": "Rogue",
                                                                                 "careerPath": "Grave Robber",
                                                                                 "tier": 3,
                                                                                 "description": "A seasoned thief of tombs and crypts, skilled in basic combat, lore of medicine, and evaluating stolen goods.",
                                                                                 "advances": { "S": 0, "I": 0, "WP": 0, "WS": 0, "Dex": 0, "Int": 0 }
                                                                                 "skills": ["Bribery", "Drive", "Evaluate", "Haggle", "Lore (Medicine)", "Melee (Basic)"],
                                                                                 "talents": ["Break and Enter", "Night Vision", "Resistance (Disease)", "Very Strong"],
                                                                                 "trappings": ["Backpack", "Hand Weapon", "Spade", "Storm Lantern and Oil"],
                                                                                 "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                               }
                                                                               {
                                                                                 "id": "tomb_robber",
                                                                                 "name": "Tomb Robber",
                                                                                 "class": "Rogue",
                                                                                 "careerPath": "Grave Robber",
                                                                                 "tier": 4,
                                                                                 "description": "A cunning infiltrator of crypts and tombs, skilled in locks, traps, research, and historical lore.",
                                                                                 "advances": { "S": 0, "I": 0, "WP": 0, "WS": 0, "Dex": 0, "Int": 0 }
                                                                                 "skills": ["Lore (History)", "Pick Lock", "Research", "Set Trap"],
                                                                                 "talents": ["Read/Write", "Strike Mighty Blow", "Tenacious", "Tunnel Rat"],
                                                                                 "trappings": ["Hand Weapon (Pick)", "Horse and Cart", "Leather Jack", "Rope", "Trade Tools (Thief)"],
                                                                                 "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                               }
                                                                               {
                                                                                 "id": "treasure_hunter",
                                                                                 "name": "Treasure Hunter",
                                                                                 "class": "Rogue",
                                                                                 "careerPath": "Grave Robber",
                                                                                 "tier": 5,
                                                                                 "description": "An expert in looting ancient sites and exploring dangerous ruins, adept in navigation, engineering, and handling undead threats.",
                                                                                 "advances": { "S": 0, "I": 0, "WP": 0, "WS": 0, "Dex": 0, "Int": 0 }
                                                                                 "skills": ["Navigation", "Trade (Engineer)"],
                                                                                 "talents": ["Fearless (Undead)", "Sixth Sense", "Strong-minded", "Trapper"],
                                                                                 "trappings": ["Bedroll", "Maps", "Tent", "Trade Tools (Engineer)", "Writing Kit"],
                                                                                 "availableSpecies": ["human", "halfling", "dwarf", "gnome", "elf", "ogre", "lizard", "greenskin", "undead", "chaos", "skaven", "demon", "monstrousrace"]
                                                                               }
                                                                                 {
                                                                                   "id": "brigand",
                                                                                   "name": "Brigand",
                                                                                   "class": "Rogue",
                                                                                   "careerPath": "Outlaw",
                                                                                   "tier": 1,
                                                                                   "description": "A rough-and-ready criminal living off the roads, surviving by cunning and brawn.",
                                                                                   "advances": { "WS": 5, "S": 5, "T": 5, "BS": 0, "I": 0, "Fel": 5, "Ag": 0, "Dex": 0, "Int": 0, "WP": 0 }
                                                                                   "skills": ["Athletics", "Consume Alcohol", "Cool", "Endurance", "Gamble", "Intimidate", "Melee (Basic)", "Outdoor Survival"],
                                                                                   "talents": ["Combat Aware", "Criminal", "Rover", "Flee!"],
                                                                                   "trappings": ["Bedroll", "Hand Weapon", "Leather Jerkin", "Tinderbox"],
                                                                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                 }
                                                                                 {
                                                                                   "id": "outlaw",
                                                                                   "name": "Outlaw",
                                                                                   "class": "Rogue",
                                                                                   "careerPath": "Outlaw",
                                                                                   "tier": 2,
                                                                                   "description": "A hardened criminal skilled with bow and blade, striking from the shadows and evading capture.",
                                                                                   "advances": { "WS": 5, "S": 5, "T": 5, "BS": 0, "I": 0, "Fel": 5, "Ag": 0, "Dex": 0, "Int": 0, "WP": 0 }
                                                                                   "skills": ["Dodge", "Heal", "Lore (Local)", "Perception", "Ranged (Bow)", "Stealth (Rural)"],
                                                                                   "talents": ["Dirty Fighting", "Marksman", "Strike to Stun", "Trapper"],
                                                                                   "trappings": ["Bow with 10 Arrows", "Shield", "Tent"],
                                                                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                 }
                                                                                 {
                                                                                   "id": "outlaw_chief",
                                                                                   "name": "Outlaw Chief",
                                                                                   "class": "Rogue",
                                                                                   "careerPath": "Outlaw",
                                                                                   "tier": 3,
                                                                                   "description": "Leader of a gang of outlaws, skilled in command and daring raids.",
                                                                                   "advances": { "WS": 5, "S": 5, "T": 5, "BS": 5, "I": 0, "Fel": 5, "Ag": 0, "Dex": 0, "Int": 0, "WP": 0 }
                                                                                   "skills": ["Gossip", "Intuition", "Leadership", "Ride (Horse)"],
                                                                                   "talents": ["Rapid Reload", "Roughrider", "Menacing", "Very Resilient"],
                                                                                   "trappings": ["Helmet", "Riding Horse with Saddle and Tack", "Sleeved Mail Shirt", "Band of Outlaws"],
                                                                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                 }
                                                                                 {
                                                                                   "id": "bandit_king",
                                                                                   "name": "Bandit King",
                                                                                   "class": "Rogue",
                                                                                   "careerPath": "Outlaw",
                                                                                   "tier": 4,
                                                                                   "description": "The master of roadbands and brigands, feared and respected across the lands.",
                                                                                   "advances": { "WS": 5, "S": 5, "T": 5, "BS": 5, "I": 5, "Fel": 5, "Ag": 0, "Dex": 0, "Int": 0, "WP": 0 }
                                                                                   "skills": ["Charm", "Lore (Empire)"],
                                                                                   "talents": ["Deadeye Shot", "Fearless (Road Wardens)", "Iron Will", "Robust"],
                                                                                   "trappings": ["'Fiefdom' of Outlaw Chiefs", "Lair"],
                                                                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                 }
                                                                                   {
                                                                                     "id": "thug",
                                                                                     "name": "Thug",
                                                                                     "class": "Rogue",
                                                                                     "careerPath": "Racketeer",
                                                                                     "tier": 1,
                                                                                     "description": "A street-level enforcer, skilled in brawling and intimidation, surviving by muscle and cunning.",
                                                                                     "advances": { "WS": 5, "S": 5, "T": 5, "Fel": 0, "WP": 0, "Int": 0 }
                                                                                     "skills": ["Consume Alcohol", "Cool", "Dodge", "Endurance", "Intimidate", "Lore (Local)", "Melee (Brawling)", "Stealth (Urban)"],
                                                                                     "talents": ["Criminal", "Etiquette (Criminals)", "Menacing", "Strike Mighty Blow"],
                                                                                     "trappings": ["Knuckledusters", "Leather Jack"],
                                                                                     "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                   }
                                                                                   {
                                                                                     "id": "racketeer",
                                                                                     "name": "Racketeer",
                                                                                     "class": "Rogue",
                                                                                     "careerPath": "Racketeer",
                                                                                     "tier": 2,
                                                                                     "description": "A seasoned criminal managing illicit ventures and running small gangs.",
                                                                                     "advances": { "WS": 5, "S": 5, "T": 5, "Fel": 0, "WP": 5, "Int": 0 }
                                                                                     "skills": ["Bribery", "Charm", "Evaluate", "Gossip", "Language (Estalian or Tilean)", "Melee (Basic)"],
                                                                                     "talents": ["Dirty Fighting", "Embezzle", "Strike to Stun", "Warrior Born"],
                                                                                     "trappings": ["Hand Weapon", "Hat", "Mail Shirt"],
                                                                                     "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                   }
                                                                                   {
                                                                                     "id": "gang_boss",
                                                                                     "name": "Gang Boss",
                                                                                     "class": "Rogue",
                                                                                     "careerPath": "Racketeer",
                                                                                     "tier": 3,
                                                                                     "description": "Leader of a gang, coordinating criminal enterprises and ensuring loyalty through fear and respect.",
                                                                                     "advances": { "WS": 5, "S": 5, "T": 5, "Fel": 5, "WP": 5, "Int": 0 }
                                                                                     "skills": ["Intuition", "Leadership", "Perception", "Ranged (Crossbow)"],
                                                                                     "talents": ["Fearless (Watchmen)", "Iron Will", "Resistance (Poison)", "Robust"],
                                                                                     "trappings": ["Crossbow Pistol with 10 Bolts", "Gang of Thugs and Racketeers", "Lair"],
                                                                                     "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                   }
                                                                                   {
                                                                                     "id": "crime_lord",
                                                                                     "name": "Crime Lord",
                                                                                     "class": "Rogue",
                                                                                     "careerPath": "Racketeer",
                                                                                     "tier": 4,
                                                                                     "description": "The mastermind of organized crime, commanding multiple gangs and controlling city-wide rackets.",
                                                                                     "advances": { "WS": 5, "S": 5, "T": 5, "Fel": 5, "WP": 5, "Int": 5 }
                                                                                     "skills": ["Lore (Law)", "Lore (Politics)"],
                                                                                     "talents": ["Commanding Presence", "Kingpin", "Frightening", "Wealthy"],
                                                                                     "trappings": ["Network of Informers", "Quality Clothing and Hat", "Subordinate Gang Bosses"],
                                                                                     "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                   }
                                                                                     {
                                                                                       "id": "prowler",
                                                                                       "name": "Prowler",
                                                                                       "class": "Rogue",
                                                                                       "careerPath": "Thief",
                                                                                       "tier": 1,
                                                                                       "description": "A street-smart scout and burglar, skilled at stealth and survival in urban environments.",
                                                                                       "advances": { "I": 5, "Ag": 5, "WP": 5, "Dex": 0, "S": 0, "Fel": 0 }
                                                                                       "skills": ["Athletics", "Climb", "Cool", "Dodge", "Endurance", "Intuition", "Perception", "Stealth (Urban)"],
                                                                                       "talents": ["Alley Cat", "Criminal", "Flee!", "Strike to Stun"],
                                                                                       "trappings": ["Crowbar", "Leather Jerkin", "Sack"],
                                                                                       "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                     }
                                                                                     {
                                                                                       "id": "thief",
                                                                                       "name": "Thief",
                                                                                       "class": "Rogue",
                                                                                       "careerPath": "Thief",
                                                                                       "tier": 2,
                                                                                       "description": "A cunning burglar and trickster, adept at locks, secrets, and covert operations.",
                                                                                       "advances": { "I": 5, "Ag": 5, "WP": 5, "Dex": 5, "S": 0, "Fel": 0 }
                                                                                       "skills": ["Evaluate", "Gossip", "Lore (Local)", "Pick Lock", "Secret Signs (Thief)", "Sleight of Hand"],
                                                                                       "talents": ["Break and Enter", "Etiquette (Criminals)", "Fast Hands", "Shadow"],
                                                                                       "trappings": ["Trade Tools (Thief)", "Rope"],
                                                                                       "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                     }
                                                                                     {
                                                                                       "id": "master_thief",
                                                                                       "name": "Master Thief",
                                                                                       "class": "Rogue",
                                                                                       "careerPath": "Thief",
                                                                                       "tier": 3,
                                                                                       "description": "A highly skilled criminal, capable of complex heists and handling both subtlety and force.",
                                                                                       "advances": { "I": 5, "Ag": 5, "WP": 5, "Dex": 5, "S": 5, "Fel": 0 }
                                                                                       "skills": ["Bribery", "Gamble", "Intimidate", "Ranged (Crossbow)"],
                                                                                       "talents": ["Night Vision", "Nimble Fingered", "Step Aside", "Trapper"],
                                                                                       "trappings": ["Crossbow Pistol with 10 Bolts"],
                                                                                       "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                     }
                                                                                     {
                                                                                       "id": "cat_burglar",
                                                                                       "name": "Cat Burglar",
                                                                                       "class": "Rogue",
                                                                                       "careerPath": "Thief",
                                                                                       "tier": 4,
                                                                                       "description": "The ultimate infiltrator, combining agility, stealth, and cunning to execute high-profile burglaries.",
                                                                                       "advances": { "I": 5, "Ag": 5, "WP": 5, "Dex": 5, "S": 5, "Fel": 5 }
                                                                                       "skills": ["Charm", "Set Trap"],
                                                                                       "talents": ["Catfall", "Scale Sheer Surface", "Strong Legs", "Wealthy"],
                                                                                       "trappings": ["Dark Clothing", "Grappling Hook", "Mask or Scarve"],
                                                                                       "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                     }
                                                                                       {
                                                                                         "id": "hexer",
                                                                                         "name": "Hexer",
                                                                                         "class": "Rogue",
                                                                                         "careerPath": "Witch",
                                                                                         "tier": 1,
                                                                                         "description": "A novice practitioner of minor magic and street-level cunning, blending trickery and arcane knowledge.",
                                                                                         "advances": { "WS": 5, "T": 5, "WP": 5, "I": 0, "Fel": 0, "Int": 0 }
                                                                                         "skills": ["Channelling", "Cool", "Endurance", "Gossip", "Intimidate", "Language (Magick)", "Sleight of Hand", "Stealth (Rural)"],
                                                                                         "talents": ["Criminal", "Instinctive Diction", "Menacing", "Petty Magic"],
                                                                                         "trappings": ["Candles", "Chalk", "Doll", "Pins"],
                                                                                         "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                       }
                                                                                       {
                                                                                         "id": "witch",
                                                                                         "name": "Witch",
                                                                                         "class": "Rogue",
                                                                                         "careerPath": "Witch",
                                                                                         "tier": 2,
                                                                                         "description": "A magical practitioner capable of subtle influence over animals and herbs, blending charm and magic.",
                                                                                         "advances": { "WS": 5, "T": 5, "WP": 5, "I": 5, "Fel": 0, "Int": 0 }
                                                                                         "skills": ["Charm Animal", "Dodge", "Intuition", "Melee (Polearm)", "Perception", "Trade (Herbalist)"],
                                                                                         "talents": ["Arcane Magic (Witchery)", "Attractive", "Second Sight", "Witch!"],
                                                                                         "trappings": ["Quarterstaff", "Sack", "Selection of Herbs", "Trade Tools (Herbalist)"],
                                                                                         "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                       }
                                                                                       {
                                                                                         "id": "wyrd",
                                                                                         "name": "Wyrd",
                                                                                         "class": "Rogue",
                                                                                         "careerPath": "Witch",
                                                                                         "tier": 3,
                                                                                         "description": "A skilled manipulator of dark forces, capable of using magic for influence and protection.",
                                                                                         "advances": { "WS": 5, "T": 5, "WP": 5, "I": 5, "Fel": 5, "Int": 0 }
                                                                                         "skills": ["Bribery", "Charm", "Haggle", "Lore (Dark Magic)"],
                                                                                         "talents": ["Animal Affinity", "Fast Hands", "Frightening", "Magical Sense"],
                                                                                         "trappings": ["Backpack", "Cloak with Several Pockets", "Lucky Charm"],
                                                                                         "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                       }
                                                                                       {
                                                                                         "id": "warlock",
                                                                                         "name": "Warlock",
                                                                                         "class": "Rogue",
                                                                                         "careerPath": "Witch",
                                                                                         "tier": 4,
                                                                                         "description": "A master of magic and dark knowledge, commanding arcane forces and wielding influence over allies and enemies alike.",
                                                                                         "advances": { "WS": 5, "T": 5, "WP": 5, "I": 5, "Fel": 5, "Int": 5 }
                                                                                         "skills": ["Lore (Daemonology)", "Lore (Magic)"],
                                                                                         "talents": ["Aethyric Attunement", "Luck", "Strong-minded", "Very Resilient"],
                                                                                         "trappings": ["Robes", "Skull"],
                                                                                         "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                       }
                                                                                         {
                                                                                           "id": "horseman",
                                                                                           "name": "Horseman",
                                                                                           "class": "Warrior",
                                                                                           "careerPath": "Cavalry",
                                                                                           "tier": 1,
                                                                                           "description": "A mounted soldier skilled in riding and basic combat, mastering animal care and battlefield awareness.",
                                                                                           "advances": { "WS": 5, "S": 5, "Ag": 5, "BS": 0, "I": 0, "Fel": 0 }
                                                                                           "skills": ["Animal Care", "Charm Animal", "Endurance", "Language (Battle)", "Melee (Basic)", "Outdoor Survival", "Perception", "Ride (Horse)"],
                                                                                           "talents": ["Combat Aware", "Crack the Whip", "Lightning Reflexes", "Roughrider"],
                                                                                           "trappings": ["Leather Jack", "Riding Horse with Saddle and Tack"],
                                                                                           "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                         }
                                                                                         {
                                                                                           "id": "cavalryman",
                                                                                           "name": "Cavalryman",
                                                                                           "class": "Warrior",
                                                                                           "careerPath": "Cavalry",
                                                                                           "tier": 2,
                                                                                           "description": "An experienced cavalry soldier, adept with both melee and ranged attacks while mounted, and versed in military social etiquette.",
                                                                                           "advances": { "WS": 5, "S": 5, "Ag": 5, "BS": 5, "I": 0, "Fel": 0 }
                                                                                           "skills": ["Charm", "Consume Alcohol", "Cool", "Gossip", "Melee (Cavalry)", "Ranged (Blackpowder)"],
                                                                                           "talents": ["Etiquette (Soldiers)", "Gunner", "Seasoned Traveller", "Trick Riding"],
                                                                                           "trappings": ["Breastplate", "Helmet", "Light Warhorse with Saddle and Tack", "Pistol with 10 Shots", "Shield"],
                                                                                           "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                         }
                                                                                         {
                                                                                           "id": "cavalry_sergeant",
                                                                                           "name": "Cavalry Sergeant",
                                                                                           "class": "Warrior",
                                                                                           "careerPath": "Cavalry",
                                                                                           "tier": 3,
                                                                                           "description": "A battle-hardened sergeant leading cavalry units, skilled in leadership, intimidation, and tactical warfare.",
                                                                                           "advances": { "WS": 5, "S": 5, "Ag": 5, "BS": 5, "I": 5, "Fel": 0 }
                                                                                           "skills": ["Intimidate", "Intuition", "Leadership", "Lore (Warfare)"],
                                                                                           "talents": ["Combat Reflexes", "Fast Shot", "Hatred (Any)", "Warleader"],
                                                                                           "trappings": ["Sash"],
                                                                                           "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                         }
                                                                                         {
                                                                                           "id": "cavalry_officer",
                                                                                           "name": "Cavalry Officer",
                                                                                           "class": "Warrior",
                                                                                           "careerPath": "Cavalry",
                                                                                           "tier": 4,
                                                                                           "description": "An elite cavalry officer commanding troops, skilled in strategy, gambling, and battlefield leadership.",
                                                                                           "advances": { "WS": 5, "S": 5, "Ag": 5, "BS": 5, "I": 5, "Fel": 5 }
                                                                                           "skills": ["Gamble", "Lore (Heraldry)"],
                                                                                           "talents": ["Accurate Shot", "Inspiring", "Reaction Strike", "Robust"],
                                                                                           "trappings": ["Deck of Cards", "Quality Clothing"],
                                                                                           "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                         }
                                                                                           {
                                                                                             "id": "entry",
                                                                                             "name": "Entry",
                                                                                             "class": "Warrior",
                                                                                             "careerPath": "Guard",
                                                                                             "tier": 1,
                                                                                             "description": "A novice soldier serving as a basic guard, learning discipline and melee combat.",
                                                                                             "advances": { "WS": 5, "T": 5, "Ag": 5, "I": 0, "S": 0, "Int": 0 }
                                                                                             "skills": ["Consume Alcohol", "Endurance", "Entertain (Storytelling)", "Gamble", "Gossip", "Intuition", "Melee (Basic)", "Perception"],
                                                                                             "talents": ["Diceman", "Etiquette (Servants)", "Strike to Stun", "Tenacious"],
                                                                                             "trappings": ["Buckler", "Leather Jerkin", "Storm Lantern with Oil"],
                                                                                             "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                           }
                                                                                           {
                                                                                             "id": "guard",
                                                                                             "name": "Guard",
                                                                                             "class": "Warrior",
                                                                                             "careerPath": "Guard",
                                                                                             "tier": 2,
                                                                                             "description": "A trained guard skilled in melee and ranged combat, able to defend posts with discipline and resilience.",
                                                                                             "advances": { "WS": 5, "T": 5, "Ag": 5, "I": 5, "S": 0, "Int": 0 }
                                                                                             "skills": ["Athletics", "Cool", "Dodge", "Intimidate", "Melee (Polearm)", "Ranged (Bow)"],
                                                                                             "talents": ["Relentless", "Reversal", "Shieldsman", "Strike Mighty Blow"],
                                                                                             "trappings": ["Bow with 10 Arrows", "Sleeved Mail Shirt", "Shield", "Spear"],
                                                                                             "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                           }
                                                                                           {
                                                                                             "id": "honour_guard",
                                                                                             "name": "Honour Guard",
                                                                                             "class": "Warrior",
                                                                                             "careerPath": "Guard",
                                                                                             "tier": 3,
                                                                                             "description": "An elite guard specializing in heavy weapon combat, battlefield awareness, and protective duties.",
                                                                                             "advances": { "WS": 5, "T": 5, "Ag": 5, "I": 5, "S": 5, "Int": 0 }
                                                                                             "skills": ["Heal", "Language (Battle)", "Lore (Etiquette)", "Melee (Two-handed)"],
                                                                                             "talents": ["Fearless (Intruders)", "Jump Up", "Stout-hearted", "Unshakeable"],
                                                                                             "trappings": ["Great Weapon or Halberd", "Helmet", "Uniform"],
                                                                                             "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                           }
                                                                                           {
                                                                                             "id": "guard_officer",
                                                                                             "name": "Guard Officer",
                                                                                             "class": "Warrior",
                                                                                             "careerPath": "Guard",
                                                                                             "tier": 4,
                                                                                             "description": "A senior officer commanding guard units, excelling in leadership, warfare strategy, and robust combat abilities.",
                                                                                             "advances": { "WS": 5, "T": 5, "Ag": 5, "I": 5, "S": 5, "Int": 5 }
                                                                                             "skills": ["Leadership", "Lore (Warfare)"],
                                                                                             "talents": ["Combat Master", "Furious Assault", "Iron Will", "Robust"],
                                                                                             "trappings": ["Breastplate"],
                                                                                             "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                           }
                                                                                             {
                                                                                               "id": "squire",
                                                                                               "name": "Squire",
                                                                                               "class": "Warrior",
                                                                                               "careerPath": "Knight",
                                                                                               "tier": 1,
                                                                                               "description": "A young noble trainee learning horsemanship, combat, and chivalric duties under the guidance of a knight.",
                                                                                               "advances": { "S": 5, "I": 5, "Ag": 5, "WS": 0, "WP": 0, "Fel": 0 }
                                                                                               "skills": ["Athletics", "Animal Care", "Charm Animal", "Heal", "Lore (Heraldry)", "Melee (Cavalry)", "Ride (Horse)", "Trade (Farrier)"],
                                                                                               "talents": ["Etiquette (Any)", "Roughrider", "Sturdy", "Warrior Born"],
                                                                                               "trappings": ["Leather Jack", "Mail Shirt", "Riding Horse with Saddle and Tack", "Shield", "Trade Tools (Farrier)"],
                                                                                               "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                             }
                                                                                             {
                                                                                               "id": "knight",
                                                                                               "name": "Knight",
                                                                                               "class": "Warrior",
                                                                                               "careerPath": "Knight",
                                                                                               "tier": 2,
                                                                                               "description": "A fully trained knight excelling in mounted combat, tactics, and chivalric service.",
                                                                                               "advances": { "S": 5, "I": 5, "Ag": 5, "WS": 5, "WP": 5, "Fel": 0 }
                                                                                               "skills": ["Cool", "Dodge", "Endurance", "Intimidate", "Language (Battle)", "Melee (Any)"],
                                                                                               "talents": ["Menacing", "Seasoned Traveller", "Shieldsman", "Strike Mighty Blow"],
                                                                                               "trappings": ["Destrier with Saddle and Tack", "Melee Weapon (Any)", "Lance", "Plate Armour and Helm"],
                                                                                               "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                             }
                                                                                             {
                                                                                               "id": "first_knight",
                                                                                               "name": "First Knight",
                                                                                               "class": "Warrior",
                                                                                               "careerPath": "Knight",
                                                                                               "tier": 3,
                                                                                               "description": "A senior knight demonstrating leadership in battle and exemplary chivalric conduct.",
                                                                                               "advances": { "S": 5, "I": 5, "Ag": 5, "WS": 5, "WP": 0, "Fel": 0 }
                                                                                               "skills": ["Charm", "Consume Alcohol", "Leadership", "Lore (Warfare)"],
                                                                                               "talents": ["Fearless (Any)", "Stout-hearted", "Unshakeable", "Warleader"],
                                                                                               "trappings": ["Barding", "Small Unit of Knights"],
                                                                                               "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                             }
                                                                                             {
                                                                                               "id": "inner_circle_knight",
                                                                                               "name": "Knight of the Inner Circle",
                                                                                               "class": "Warrior",
                                                                                               "careerPath": "Knight",
                                                                                               "tier": 4,
                                                                                               "description": "A distinguished knight holding command within a knightly order, skilled in strategy, leadership, and esoteric knowledge of the order.",
                                                                                               "advances": { "S": 5, "I": 5, "Ag": 5, "WS": 5, "WP": 5, "Fel": 5 }
                                                                                               "skills": ["Lore (Any)", "Secret Signs (Knightly Order)"],
                                                                                               "talents": ["Disarm", "Inspiring", "Iron Will", "Strike to Injure"],
                                                                                               "trappings": ["Plumed Great Helm", "Squire", "Large Unit of Knights or Several Small Units of Knights"],
                                                                                               "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                             }
                                                                                               {
                                                                                                 "id": "pugilist",
                                                                                                 "name": "Pugilist",
                                                                                                 "class": "Warrior",
                                                                                                 "careerPath": "Pit Fighter",
                                                                                                 "tier": 1,
                                                                                                 "description": "A brawler learning the basics of fighting and endurance in brutal matches.",
                                                                                                 "advances": { "WS": 5, "S": 5, "T": 5, "I": 0, "Ag": 0, "Fel": 0 }
                                                                                                 "skills": ["Athletics", "Cool", "Dodge", "Endurance", "Gamble", "Intimidate", "Melee (Any)", "Melee (Brawling)"],
                                                                                                 "talents": ["Dirty Fighting", "In-fighter", "Iron Jaw", "Reversal"],
                                                                                                 "trappings": ["Bandages", "Knuckledusters", "Leather Jack"],
                                                                                                 "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                               }
                                                                                               {
                                                                                                 "id": "pit_fighter",
                                                                                                 "name": "Pit Fighter",
                                                                                                 "class": "Warrior",
                                                                                                 "careerPath": "Pit Fighter",
                                                                                                 "tier": 2,
                                                                                                 "description": "A skilled combatant, mastering weapons, tactics, and survival in pit matches.",
                                                                                                 "advances": { "WS": 5, "S": 5, "T": 5, "I": 5, "Ag": 5, "Fel": 0 }
                                                                                                 "skills": ["Haggle", "Intuition", "Melee (Basic)", "Melee (Flail or Two-handed)", "Perception", "Ranged (Entangling)"],
                                                                                                 "talents": ["Ambidextrous", "Combat Reflexes", "Dual Wielder", "Shieldsman"],
                                                                                                 "trappings": ["Flail or Great Weapon", "Hand Weapon", "Net or Whip", "Shield or Buckler"],
                                                                                                 "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                               }
                                                                                               {
                                                                                                 "id": "pit_champion",
                                                                                                 "name": "Pit Champion",
                                                                                                 "class": "Warrior",
                                                                                                 "careerPath": "Pit Fighter",
                                                                                                 "tier": 3,
                                                                                                 "description": "A renowned fighter in the pits, skilled in combat strategy, performance, and endurance.",
                                                                                                 "advances": { "WS": 5, "S": 5, "T": 5, "I": 5, "Ag": 0, "Fel": 0 }
                                                                                                 "skills": ["Consume Alcohol", "Gossip", "Lore (Anatomy)", "Perform (Fight)"],
                                                                                                 "talents": ["Combat Master", "Disarm", "Menacing", "Robust"],
                                                                                                 "trappings": ["Breast Plate", "Helmet"],
                                                                                                 "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                               }
                                                                                               {
                                                                                                 "id": "pit_legend",
                                                                                                 "name": "Pit Legend",
                                                                                                 "class": "Warrior",
                                                                                                 "careerPath": "Pit Fighter",
                                                                                                 "tier": 4,
                                                                                                 "description": "A legendary pit fighter feared for skill, ferocity, and resilience, commanding respect in all fighting circles.",
                                                                                                 "advances": { "WS": 5, "S": 5, "T": 5, "I": 5, "Ag": 5, "Fel": 5 }
                                                                                                 "skills": ["Charm", "Ranged (Any)"],
                                                                                                 "talents": ["Frightening", "Furious Assault", "Implacable", "Reaction Strike"],
                                                                                                 "trappings": ["Quality Helmet"],
                                                                                                 "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                               }
                                                                                                 {
                                                                                                   "id": "raggart",
                                                                                                   "name": "Raggart",
                                                                                                   "class": "Warrior",
                                                                                                   "careerPath": "Hitman",
                                                                                                   "tier": 1,
                                                                                                   "description": "A street fighter learning basic combat, intimidation, and survival skills.",
                                                                                                   "advances": { "WS": 5, "T": 5, "Ag": 5, "I": 0, "BS": 0, "Fel": 0 }
                                                                                                   "skills": ["Athletics", "Dodge", "Endurance", "Entertain (Taunt)", "Gossip", "Haggle", "Intimidate", "Melee (Any)"],
                                                                                                   "talents": ["In-fighter", "Dirty Fighting", "Menacing", "Warrior Born"],
                                                                                                   "trappings": ["Hood or Mask", "Knuckledusters", "Leather Jack"],
                                                                                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                                 }
                                                                                                 {
                                                                                                   "id": "protagonist",
                                                                                                   "name": "Protagonist",
                                                                                                   "class": "Warrior",
                                                                                                   "careerPath": "Hitman",
                                                                                                   "tier": 2,
                                                                                                   "description": "A developing combatant skilled in basic weaponry, horsemanship, and streetwise tactics.",
                                                                                                   "advances": { "WS": 5, "T": 5, "Ag": 5, "I": 5, "BS": 5, "Fel": 0 }
                                                                                                   "skills": ["Bribery", "Charm", "Intuition", "Melee (Basic)", "Perception", "Ride (Horse)"],
                                                                                                   "talents": ["Combat Reflexes", "Criminal", "Reversal", "Strike to Stun"],
                                                                                                   "trappings": ["Hand Weapon", "Mail Shirt", "Riding Horse with Saddle and Tack", "Shield"],
                                                                                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                                 }
                                                                                                 {
                                                                                                   "id": "hitman",
                                                                                                   "name": "Hitman",
                                                                                                   "class": "Warrior",
                                                                                                   "careerPath": "Hitman",
                                                                                                   "tier": 3,
                                                                                                   "description": "A skilled operative specializing in stealth, ranged attacks, and careful elimination of targets.",
                                                                                                   "advances": { "WS": 5, "T": 5, "Ag": 5, "I": 5, "BS": 0, "Fel": 0 }
                                                                                                   "skills": ["Climb", "Cool", "Navigation", "Ranged (Thrown)"],
                                                                                                   "talents": ["Careful Strike", "Disarm", "Marksman", "Relentless"],
                                                                                                   "trappings": ["Cloak", "Garotte", "Poison", "Throwing Knives"],
                                                                                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                                 }
                                                                                                 {
                                                                                                   "id": "assassin",
                                                                                                   "name": "Assassin",
                                                                                                   "class": "Warrior",
                                                                                                   "careerPath": "Hitman",
                                                                                                   "tier": 4,
                                                                                                   "description": "A master killer, highly skilled in stealth, ranged attacks, and precise assassination techniques.",
                                                                                                   "advances": { "WS": 5, "T": 5, "Ag": 5, "I": 5, "BS": 5, "Fel": 5 }
                                                                                                   "skills": ["Entertain (Acting)", "Ranged (Crossbow)"],
                                                                                                   "talents": ["Accurate Shot", "Ambidextrous", "Furious Assault", "Strike to Injure"],
                                                                                                   "trappings": ["Crossbow with 10 shots", "Disguise Kit"],
                                                                                                   "availableSpecies": ["human", "monstrousrace", "greenskin", "undead", "chaos", "skaven", "demon", "elf", "gnome", "ogre", "dwarf", "halfling", "lizard"]
                                                                                                 }
                                                                                                   {
                                                                                                     "id": "roll_slayer",
                                                                                                     "name": "Roll Slayer",
                                                                                                     "class": "Warrior",
                                                                                                     "careerPath": "Slayer",
                                                                                                     "tier": 2,
                                                                                                     "description": "A fighter who specializes in facing trolls and other monstrous foes with fearless aggression.",
                                                                                                     "advances": { "WS": 5, "S": 5, "WP": 5, "T": 5, "Ag": 5, "I": 0 }
                                                                                                     "skills": ["Consume Alcohol", "Cool", "Dodge", "Endurance", "Gamble", "Heal", "Lore (Trolls)", "Melee (Basic)"],
                                                                                                     "talents": ["Dual Wielder", "Fearless (Everything)", "Frenzy", "Slayer"],
                                                                                                     "trappings": ["Axe", "Flask of Spirits", "Shame", "Tattoos"],
                                                                                                     "availableSpecies": ["human", "dwarf", "halfling", "greenskin", "elf", "monstrousrace"]
                                                                                                   }
                                                                                                   {
                                                                                                     "id": "giant_slayer",
                                                                                                     "name": "Giant Slayer",
                                                                                                     "class": "Warrior",
                                                                                                     "careerPath": "Slayer",
                                                                                                     "tier": 2,
                                                                                                     "description": "A courageous fighter trained to hunt giants and survive in dangerous wilderness.",
                                                                                                     "advances": { "WS": 5, "S": 5, "WP": 5, "T": 5, "Ag": 5, "I": 0 }
                                                                                                     "skills": ["Evaluate", "Intimidate", "Language (Battle)", "Lore (Giants)", "Melee (Two-handed)", "Outdoor Survival"],
                                                                                                     "talents": ["Hardy", "Implacable", "Menacing", "Reversal"],
                                                                                                     "trappings": ["Great Axe", "Jewellery", "Troll's Head"],
                                                                                                     "availableSpecies": ["human", "dwarf", "halfling", "greenskin", "elf", "monstrousrace"]
                                                                                                   }
                                                                                                   {
                                                                                                     "id": "dragon_slayer",
                                                                                                     "name": "Dragon Slayer",
                                                                                                     "class": "Warrior",
                                                                                                     "careerPath": "Slayer",
                                                                                                     "tier": 2,
                                                                                                     "description": "A storyteller-warrior who seeks out dragons, known for bravery and deadly ranged skills.",
                                                                                                     "advances": { "WS": 5, "S": 5, "WP": 5, "T": 5, "Ag": 5, "I": 0 }
                                                                                                     "skills": ["Entertain (Storytelling)", "Lore (Dragons)", "Perception", "Ranged (Thrown)"],
                                                                                                     "talents": ["Robust"],
                                                                                                     "trappings": ["Giant's Head", "Throwing Axes"],
                                                                                                     "availableSpecies": ["human", "dwarf", "halfling", "greenskin", "elf", "monstrousrace"]
                                                                                                   }
                                                                                                   {
                                                                                                     "id": "daemon_slayer",
                                                                                                     "name": "Daemon Slayer",
                                                                                                     "class": "Warrior",
                                                                                                     "careerPath": "Slayer",
                                                                                                     "tier": 2,
                                                                                                     "description": "A fearless combatant who confronts chaos creatures, wielding both skill and terrifying presence.",
                                                                                                     "advances": { "WS": 5, "S": 5, "WP": 5, "T": 5, "Ag": 5, "I": 0 }
                                                                                                     "skills": ["Intuition", "Lore (Chaos)"],
                                                                                                     "talents": ["Combat Master", "Frightening", "Strike Mighty Blow", "Very Strong"],
                                                                                                     "trappings": ["Dragon's Head"],
                                                                                                     "availableSpecies": ["human", "dwarf", "halfling", "greenskin", "elf", "monstrousrace"]
                                                                                                   }
                                                                                                     {
                                                                                                       "id": "recruit",
                                                                                                       "name": "Recruit",
                                                                                                       "class": "Warrior",
                                                                                                       "careerPath": "Soldier",
                                                                                                       "tier": 1,
                                                                                                       "description": "A basic soldier in training, learning the essentials of combat and battlefield discipline.",
                                                                                                       "advances": { "WS": 5, "T": 5, "WP": 5, "BS": 5, "I": 0, "Fel": 0 }
                                                                                                       "skills": ["Athletics", "Climb", "Cool", "Dodge", "Endurance", "Language (Battle)", "Melee (Basic)", "Play (Drum or Fife)"],
                                                                                                       "talents": ["Diceman", "Marksman", "Strong Back", "Warrior Born"],
                                                                                                       "trappings": ["Dagger", "Leather Breastplate", "Uniform"],
                                                                                                       "availableSpecies": ["human", "dwarf", "halfling", "elf"]
                                                                                                     }
                                                                                                     {
                                                                                                       "id": "soldier",
                                                                                                       "name": "Soldier",
                                                                                                       "class": "Warrior",
                                                                                                       "careerPath": "Soldier",
                                                                                                       "tier": 3,
                                                                                                       "description": "A trained fighter capable of handling a variety of weapons and surviving in harsh conditions.",
                                                                                                       "advances": { "WS": 5, "T": 5, "WP": 5, "BS": 5, "I": 0, "Fel": 0 }
                                                                                                       "skills": ["Consume Alcohol", "Gamble", "Gossip", "Melee (Any)", "Ranged (Any)", "Outdoor Survival"],
                                                                                                       "talents": ["Drilled", "Etiquette (Soldiers)", "Rapid Reload", "Shieldsman"],
                                                                                                       "trappings": ["Breastplate", "Helmet", "Weapon (Any)"],
                                                                                                       "availableSpecies": ["human", "dwarf", "halfling", "elf"]
                                                                                                     }
                                                                                                     {
                                                                                                       "id": "sergeant",
                                                                                                       "name": "Sergeant",
                                                                                                       "class": "Warrior",
                                                                                                       "careerPath": "Soldier",
                                                                                                       "tier": 5,
                                                                                                       "description": "A seasoned battlefield leader, skilled in combat tactics and troop management.",
                                                                                                       "advances": { "WS": 5, "T": 5, "WP": 5, "BS": 5, "I": 0, "Fel": 0 }
                                                                                                       "skills": ["Heal", "Intuition", "Leadership", "Perception"],
                                                                                                       "talents": ["Combat Aware", "Enclosed Fighter", "Unshakeable", "Warleader"],
                                                                                                       "trappings": ["Symbol of Rank", "Unit of Troops"],
                                                                                                       "availableSpecies": ["human", "dwarf", "halfling", "elf"]
                                                                                                     }
                                                                                                     {
                                                                                                       "id": "officer",
                                                                                                       "name": "Officer",
                                                                                                       "class": "Warrior",
                                                                                                       "careerPath": "Soldier",
                                                                                                       "tier": 6,
                                                                                                       "description": "A high-ranking officer responsible for leading soldiers, planning campaigns, and commanding respect.",
                                                                                                       "advances": { "WS": 5, "T": 5, "WP": 5, "BS": 5, "I": 0, "Fel": 0 }
                                                                                                       "skills": ["Lore (Warfare)", "Navigation"],
                                                                                                       "talents": ["Inspiring", "Public Speaking", "Seasoned Traveller", "Stout-hearted"],
                                                                                                       "trappings": ["Letter of Commission", "Light Warhorse with Saddle and Tack", "Map", "Orders", "Unit of Soldiers", "Quality Uniform", "Symbol of Rank"],
                                                                                                       "availableSpecies": ["human", "dwarf", "halfling", "elf"]
                                                                                                     }
                                                                                                       {
                                                                                                         "id": "novitiate",
                                                                                                         "name": "Novitiate",
                                                                                                         "class": "Warrior",
                                                                                                         "careerPath": "Warrior Priest",
                                                                                                         "tier": 2,
                                                                                                         "description": "A religious initiate learning the arts of combat and faith, serving as both warrior and devotee.",
                                                                                                         "advances": { "WS": 5, "T": 5, "WP": 5, "S": 5, "I": 0, "Fel": 0 }
                                                                                                         "skills": ["Cool", "Dodge", "Endurance", "Heal", "Leadership", "Lore (Theology)", "Melee (Any)", "Pray"],
                                                                                                         "talents": ["Bless (Any)", "Etiquette (Cultists)", "Read/Write", "Strong-minded"],
                                                                                                         "trappings": ["Book (Religion)", "Leather Jerkin", "Religious Symbol", "Robes", "Weapon (Any Melee)"],
                                                                                                         "availableSpecies": ["human", "dwarf", "halfling", "elf"]
                                                                                                       }
                                                                                                       {
                                                                                                         "id": "warrior_priest",
                                                                                                         "name": "Warrior Priest",
                                                                                                         "class": "Warrior",
                                                                                                         "careerPath": "Warrior Priest",
                                                                                                         "tier": 2,
                                                                                                         "description": "A trained holy warrior, capable of inspiring allies and invoking divine powers on the battlefield.",
                                                                                                         "advances": { "WS": 5, "T": 5, "WP": 5, "S": 5, "I": 0, "Fel": 0 }
                                                                                                         "skills": ["Charm", "Entertain (Speeches)", "Intimidate", "Language (Battle)", "Melee (Any)", "Ranged (Any)"],
                                                                                                         "talents": ["Dual Wielder", "Inspiring", "Invoke (Any)", "Seasoned Traveller"],
                                                                                                         "trappings": ["Breastplate", "Weapon (Any)"],
                                                                                                         "availableSpecies": ["human", "dwarf", "halfling", "elf"]
                                                                                                       }
                                                                                                       {
                                                                                                         "id": "priest_sergeant",
                                                                                                         "name": "Priest Sergeant",
                                                                                                         "class": "Warrior",
                                                                                                         "careerPath": "Warrior Priest",
                                                                                                         "tier": 3,
                                                                                                         "description": "A holy battlefield leader, combining martial skill with divine guidance to protect allies.",
                                                                                                         "advances": { "WS": 5, "T": 5, "WP": 5, "S": 5, "I": 0, "Fel": 0 }
                                                                                                         "skills": ["Animal Care", "Intuition", "Perception", "Ride (Horse)"],
                                                                                                         "talents": ["Combat Aware", "Holy Visions", "Pure Soul", "Stout-hearted"],
                                                                                                         "trappings": ["Light Warhorse with Saddle and Tack"],
                                                                                                         "availableSpecies": ["human", "dwarf", "halfling", "elf"]
                                                                                                       }
                                                                                                       {
                                                                                                         "id": "priest_captain",
                                                                                                         "name": "Priest Captain",
                                                                                                         "class": "Warrior",
                                                                                                         "careerPath": "Warrior Priest",
                                                                                                         "tier": 4,
                                                                                                         "description": "A senior holy commander, leading troops with martial prowess and religious fervor.",
                                                                                                         "advances": { "WS": 5, "T": 5, "WP": 5, "S": 5, "I": 0, "Fel": 0 }
                                                                                                         "skills": ["Consume Alcohol", "Lore (Warfare)"],
                                                                                                         "talents": ["Fearless (Any)", "Furious Assault", "Holy Hatred", "Warleader"],
                                                                                                         "trappings": ["Religious Relic"],
                                                                                                         "availableSpecies": ["human", "dwarf", "halfling", "elf"]
                                                                                                       }
                                  
                               
                             
      
    ];

    ];

    this.talents = [
      {
        id: "accurate-shot",
        name: "Accurate Shot",
        description: "Add SL equal to the tens digit of your Ballistic Skill to ranged damage.",
        maxLevel: 1,
        category: "Ranged",
      },
      {
        id: "ambidextrous",
        name: "Ambidextrous", 
        description: "You do not suffer the normal -20 penalty for using a weapon in your secondary hand.",
        maxLevel: 1,
        category: "Physical",
      },
      {
        id: "combat-aware",
        name: "Combat Aware",
        description: "You may reverse the dice of any Initiative test. In addition, you may use Initiative instead of Perception to spot hidden enemies.",
        maxLevel: 1,
        category: "Combat",
      },
      {
        id: "craftsman",
        name: "Craftsman (Any)",
        description: "Add SL equal to the tens digit of the relevant Characteristic to the SL of any Trade Test.",
        maxLevel: 1,
        category: "General",
      },
      {
        id: "strike-mighty-blow",
        name: "Strike Mighty Blow",
        description: "Add SL equal to the tens digit of your Strength Bonus to melee damage dealt.",
        maxLevel: 1,
        category: "Combat",
      },
      {
        id: "linguistics",
        name: "Linguistics",
        description: "For each level, you may learn one additional Language at the time of purchase.",
        maxLevel: 10,
        category: "General",
      },
      {
        id: "read-write",
        name: "Read/Write", 
        description: "You are able to read and write in any Language you can speak.",
        maxLevel: 1,
        category: "General",
      },
      {
        id: "hardy",
        name: "Hardy",
        description: "Reduce the duration of Poisoned, Diseased, and similar Conditions by a number of Rounds equal to your level in Hardy.",
        maxLevel: 10,
        category: "Physical",
      },
      {
        id: "tunnel-rat",
        name: "Tunnel Rat",
        description: "You suffer no movement penalties for confined spaces and gain +20 to Stealth tests in tunnels and sewers.",
        maxLevel: 1,
        category: "Physical",
      },
      {
        id: "dealmaker", 
        name: "Dealmaker",
        description: "When using Haggle, you reduce or increase the price of goods by an additional 10% per level in Dealmaker.",
        maxLevel: 5,
        category: "Social",
      },
      {
        id: "numismatics",
        name: "Numismatics",
        description: "You may identify the value and origin of coins, gems, and similar valuables with an Intelligence test.",
        maxLevel: 1,
        category: "General",
      },
      {
        id: "acute-senses",
        name: "Acute Senses",
        description: "You may reverse the dice of any Perception test.",
        maxLevel: 1,
        category: "Physical",
      },
      {
        id: "attractive",
        name: "Attractive",
        description: "You gain +5 Fellowship when attempting to Charm those attracted to you.",
        maxLevel: 1,
        category: "Social",
      },
      {
        id: "public-speaker",
        name: "Public Speaker",
        description: "Add the tens digit of your Fellowship to the size of audience you can effectively entertain.",
        maxLevel: 1,
        category: "Social",
      },
    ];
    ];
  async getSpecies(): Promise<Species[]> {
    return [...this.species];
  }

  async getCareers(): Promise<Career[]> {
    return [...this.careers];
  }

  async getTalents(): Promise<Talent[]> {
    return [...this.talents];
  }

  private rollCharacteristic(base: string): number {
    const match = base.match(/(\d+)\+(\d+)d(\d+)/);
    if (!match) return 25; // fallback
    
    const baseVal = parseInt(match[1]);
    const numDice = parseInt(match[2]);
    const dieSize = parseInt(match[3]);
    
    let roll = 0;
    for (let i = 0; i < numDice; i++) {
      roll += Math.floor(Math.random() * dieSize) + 1;
    }
    
    return baseVal + roll;
  }

  private generateName(): string {
    const names = [
      "Marcus Ironwood", "Elena Brightshield", "Thorek Goldbeard", "Rosie Underhill",
      "Aelareth Moonwhisper", "Gareth Stormwind", "Brunhilde Axebreaker", "Pippin Greenhill",
      "Silvanas Starweaver", "Cedric Blackwater", "Morgana Redcloak", "Balin Ironforge"
    ];
    return names[Math.floor(Math.random() * names.length)];
  }

  async generateNPC(data: CreateNPC): Promise<NPC> {
    const species = this.species.find(s => s.id === data.speciesId);
    const careers = data.careerIds.map(id => this.careers.find(c => c.id === id)).filter(Boolean) as Career[];
    
    if (!species || careers.length === 0) {
      throw new Error("Invalid species or careers");
    }

    // Roll base characteristics
    const baseChars = {
      WS: this.rollCharacteristic(species.characteristics.WS),
      BS: this.rollCharacteristic(species.characteristics.BS),
      S: this.rollCharacteristic(species.characteristics.S),
      T: this.rollCharacteristic(species.characteristics.T),
      I: this.rollCharacteristic(species.characteristics.I),
      Ag: this.rollCharacteristic(species.characteristics.Ag),
      Dex: this.rollCharacteristic(species.characteristics.Dex),
      Int: this.rollCharacteristic(species.characteristics.Int),
      WP: this.rollCharacteristic(species.characteristics.WP),
      Fel: this.rollCharacteristic(species.characteristics.Fel),
    };

    // Apply career advances from all selected careers
    const totalAdvances = careers.reduce((acc, career) => ({
      WS: acc.WS + career.advances.WS,
      BS: acc.BS + career.advances.BS,
      S: acc.S + career.advances.S,
      T: acc.T + career.advances.T,
      I: acc.I + career.advances.I,
      Ag: acc.Ag + career.advances.Ag,
      Dex: acc.Dex + career.advances.Dex,
      Int: acc.Int + career.advances.Int,
      WP: acc.WP + career.advances.WP,
      Fel: acc.Fel + career.advances.Fel,
    }), { WS: 0, BS: 0, S: 0, T: 0, I: 0, Ag: 0, Dex: 0, Int: 0, WP: 0, Fel: 0 });

    const finalChars = {
      WS: baseChars.WS + totalAdvances.WS,
      BS: baseChars.BS + totalAdvances.BS,
      S: baseChars.S + totalAdvances.S,
      T: baseChars.T + totalAdvances.T,
      I: baseChars.I + totalAdvances.I,
      Ag: baseChars.Ag + totalAdvances.Ag,
      Dex: baseChars.Dex + totalAdvances.Dex,
      Int: baseChars.Int + totalAdvances.Int,
      WP: baseChars.WP + totalAdvances.WP,
      Fel: baseChars.Fel + totalAdvances.Fel,
    };

    // Calculate secondary attributes
    const wounds = Math.floor(finalChars.S / 10) + Math.floor(finalChars.T / 10) + Math.floor(finalChars.WP / 10);
    const fate = Math.floor(Math.random() * 2) + (species.fate.includes("2-3") ? 2 : 1);
    
    // Calculate skills with career path progression system
    const allSkills = new Set<string>();
    careers.forEach(career => career.skills.forEach(skill => allSkills.add(skill)));
    
    const skills: Record<string, number> = {};
    allSkills.forEach(skill => {
      // Enhanced skill to characteristic mapping
      const skillToChar: Record<string, keyof typeof finalChars> = {
        "Athletics": "S",
        "Intimidate": "S", 
        "Climb": "S",
        "Melee (Basic)": "WS",
        "Melee (Brawling)": "WS",
        "Melee (Fencing)": "WS",
        "Ranged (Bow)": "BS",
        "Ranged (Blackpowder)": "BS",
        "Ranged (Crossbow)": "BS",
        "Perception": "I",
        "Navigation": "I",
        "Track": "I",
        "Language (Classical)": "Int",
        "Language (Guilder)": "Int",
        "Language (Magick)": "Int",
        "Lore (Theology)": "Int",
        "Lore (Chemistry)": "Int",
        "Lore (Medicine)": "Int", 
        "Lore (Plants)": "Int",
        "Lore (Science)": "Int",
        "Lore (Engineer)": "Int",
        "Research": "Int",
        "Evaluate": "Int",
        "Animal Training": "Int",
        "Animal Care": "Int",
        "Outdoor Survival": "Int",
        "Trade (Calligrapher)": "Dex",
        "Trade (Apothecary)": "Dex",
        "Trade (Poisoner)": "Dex",
        "Trade (Engineer)": "Dex",
        "Sleight of Hand": "Dex",
        "Pick Lock": "Dex",
        "Stealth (Rural)": "Ag",
        "Stealth (Urban)": "Ag",
        "Dodge": "Ag",
        "Ride (Horse)": "Ag",
        "Perform (Dancing)": "Ag",
        "Cool": "WP",
        "Endurance": "T",
        "Consume Alcohol": "T",
        "Bribery": "Fel",
        "Haggle": "Fel",
        "Charm": "Fel",
        "Art (Singing)": "Fel",
        "Art (Writing)": "Fel",
        "Entertain (Storytelling)": "Fel",
        "Entertain (Rhetoric)": "Fel",
        "Gossip": "Fel",
        "Leadership": "Fel",
        "Channelling (Any Colour)": "WP",
        "Heal": "Int",
        "Intuition": "I",
        "Secret Signs (Guilder)": "Int",
        "Lore (Magic)": "Int",
        "Lore (Warfare)": "Int",
        "Lore (Politics)": "Int",
        "Lore (Any)": "Int",
        "Language (Battle)": "Int",
        "Language (Any)": "Int",
        "Gamble": "Int",
        "Trade (Printing)": "Dex",
        "Melee (Polearm)": "WS",
      };
      
      const char = skillToChar[skill] || "Int";
      
      // Career path progression system:
      // Skills get +5 for each career tier within the same career path after they first appear
      // Plus +5 for each additional career (different paths) that also has the skill
      
      // Find the first career where this skill appears
      let skillBonus = 0;
      const careerPaths = new Set<string>();
      
      for (let i = 0; i < careers.length; i++) {
        const career = careers[i];
        if (career.skills.includes(skill)) {
          // First time we see this skill in any career path
          if (skillBonus === 0) {
            skillBonus += 5; // Base skill learning
            careerPaths.add(career.careerPath);
            
            // Add +5 for each subsequent career in the SAME career path
            for (let j = i + 1; j < careers.length; j++) {
              if (careers[j].careerPath === career.careerPath) {
                skillBonus += 5;
              }
            }
          } else if (!careerPaths.has(career.careerPath)) {
            // This skill appears in a different career path, add +5
            skillBonus += 5;
            careerPaths.add(career.careerPath);
          }
        }
      }
      
      skills[skill.toLowerCase().replace(/[^a-z\s]/g, '').replace(/\s+/g, '_')] = finalChars[char] + skillBonus;
    });

    // Combine all career talents with selected additional talents and species traits
    const careerTalents = careers.flatMap(career => career.talents);
    const allTalents = [...careerTalents, ...(data.selectedTalents || [])];
    const talentsAndTraits = [...allTalents, ...species.traits];

    const npc: NPC = {
      id: randomUUID(),
      name: data.name || this.generateName(),
      species: species.name,
      careers: careers.map(c => c.name),
      characteristics: finalChars,
      wounds,
      movement: species.movement,
      fate,
      resilience: fate,
      resolve: fate,
      skills,
      talentsAndTraits,
      customTalents: data.customTalents || [],
      weapons: data.weapons || [],
    };

    return npc;
  }
}

export const storage = new MemStorage();
