import { useState, useMemo, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Species, Career, Talent, NPC, CreateNPC, CustomTalent, TraitInfo } from "@shared/schema";
import { HelpCircle, Dice1, Users, Briefcase, Star, Download, Copy, Trash2, RotateCcw, Plus, X, Sword } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function Home() {
  const { toast } = useToast();

  // Helper function to get trait description
  const getTraitDescription = async (traitName: string): Promise<string> => {
    try {
      const response = await fetch(`/api/trait-description/${encodeURIComponent(traitName)}`);
      const data: TraitInfo = await response.json();
      return data.description;
    } catch (error) {
      return "No description available for this trait.";
    }
  };

  // Component to display trait with tooltip description
  const TraitWithTooltip = ({ traitName, className = "" }: { traitName: string; className?: string }) => {
    const [description, setDescription] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const loadDescription = async () => {
      if (!description && !isLoading) {
        setIsLoading(true);
        const desc = await getTraitDescription(traitName);
        setDescription(desc);
        setIsLoading(false);
      }
    };

    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <span 
              className={`cursor-help underline decoration-dotted hover:decoration-solid ${className}`}
              onMouseEnter={loadDescription}
            >
              {traitName}
            </span>
          </TooltipTrigger>
          <TooltipContent className="max-w-xs bg-wfrp-dark border-wfrp-border text-gray-200 p-3">
            <p className="text-sm">
              {isLoading ? "Loading description..." : description || "No description available."}
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  };

  // Component to display talent/trait with optional description
  const TalentTraitDisplay = ({ 
    name, 
    talent, 
    showDescription, 
    getTraitDescription 
  }: { 
    name: string; 
    talent?: Talent; 
    showDescription: boolean;
    getTraitDescription: (name: string) => Promise<string>;
  }) => {
    const [traitDescription, setTraitDescription] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const loadTraitDescription = async () => {
      if (!talent && showDescription && !traitDescription && !isLoading) {
        setIsLoading(true);
        const desc = await getTraitDescription(name);
        setTraitDescription(desc);
        setIsLoading(false);
      }
    };

    // Load description when showDescription becomes true
    if (!talent && showDescription && !traitDescription && !isLoading) {
      loadTraitDescription();
    }

    return (
      <div>
        <p className="font-medium text-gray-200">{name}</p>
        {showDescription && (
          <div className="text-xs text-gray-300 ml-4">
            {talent ? (
              talent.description
            ) : isLoading ? (
              "Loading description..."
            ) : (
              traitDescription || "No description available."
            )}
          </div>
        )}
      </div>
    );
  };

  // Component to display just the description part for talent/trait
  const TalentTraitDescription = ({ 
    name, 
    talent, 
    getTraitDescription 
  }: { 
    name: string; 
    talent?: Talent; 
    getTraitDescription: (name: string) => Promise<string>;
  }) => {
    const [traitDescription, setTraitDescription] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
      if (!talent && !traitDescription && !isLoading) {
        setIsLoading(true);
        getTraitDescription(name)
          .then(desc => setTraitDescription(desc))
          .finally(() => setIsLoading(false));
      }
    }, [name, talent, traitDescription, isLoading, getTraitDescription]);

    return (
      <div className="text-xs text-gray-300 ml-4">
        {talent ? (
          talent.description
        ) : isLoading ? (
          "Loading description..."
        ) : (
          traitDescription || "No description available."
        )}
      </div>
    );
  };
  
  // State
  const [selectedRace, setSelectedRace] = useState<string>("");
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");
  const [selectedCareers, setSelectedCareers] = useState<string[]>([]);
  const [selectedTalents, setSelectedTalents] = useState<string[]>([]);
  const [customTalents, setCustomTalents] = useState<CustomTalent[]>([]);
  const [weapons, setWeapons] = useState<string[]>([]);
  const [npcName, setNpcName] = useState<string>("");
  const [traitChoices, setTraitChoices] = useState<Record<string, string>>({});
  const [selectedOptionalTraits, setSelectedOptionalTraits] = useState<string[]>([]);
  const [careerClassFilter, setCareerClassFilter] = useState<string>("");
  const [careerPathFilter, setCareerPathFilter] = useState<string>("");
  const [templateSearch, setTemplateSearch] = useState<string>("");
  const [careerSearch, setCareerSearch] = useState<string>("");
  const [talentSearch, setTalentSearch] = useState<string>("");
  const [generatedNPC, setGeneratedNPC] = useState<NPC | null>(null);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);
  const [showDescriptions, setShowDescriptions] = useState<boolean>(false);
  
  // Custom talent form state
  const [showCustomTalentForm, setShowCustomTalentForm] = useState<boolean>(false);
  const [customTalentName, setCustomTalentName] = useState<string>("");
  const [customTalentDescription, setCustomTalentDescription] = useState<string>("");
  
  // Weapon form state
  const [newWeapon, setNewWeapon] = useState<string>("");
  
  // Custom trait state
  const [newTraitName, setNewTraitName] = useState<string>("");
  const [selectedCustomTraits, setSelectedCustomTraits] = useState<string[]>([]);
  const [traitSearch, setTraitSearch] = useState<string>("");
  const [showTraitBrowser, setShowTraitBrowser] = useState<boolean>(false);
  const [showTraitVariantDialog, setShowTraitVariantDialog] = useState<boolean>(false);
  const [selectedTraitForVariant, setSelectedTraitForVariant] = useState<string>("");

  // Queries
  const speciesQuery = useQuery<Species[]>({
    queryKey: ["/api/species"],
  });

  const careersQuery = useQuery<Career[]>({
    queryKey: ["/api/careers", selectedTemplate],
    enabled: !!selectedTemplate,
  });

  const talentsQuery = useQuery<Talent[]>({
    queryKey: ["/api/talents"],
  });

  // Mutations
  const generateNPCMutation = useMutation({
    mutationFn: async (data: CreateNPC) => {
      const response = await apiRequest("POST", "/api/generate-npc", data);
      return response.json();
    },
    onSuccess: (npc: NPC) => {
      setGeneratedNPC(npc);
      toast({
        title: "NPC Generated!",
        description: `${npc.name} the ${npc.species} ${(npc.careers || []).join(", ")} has been created.`,
      });
    },
    onError: () => {
      toast({
        title: "Generation Failed",
        description: "Unable to generate NPC. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Parse traits with "or" options (ignoring anything in brackets)
  const parseTraitChoices = (traits: string[]) => {
    const choiceTraits: { original: string; options: string[] }[] = [];
    const fixedTraits: string[] = [];
    
    traits.forEach(trait => {
      // Remove anything in brackets first
      const cleanTrait = trait.replace(/\([^)]*\)/g, '').trim();
      
      // Check if it contains " or " (with spaces)
      if (cleanTrait.includes(' or ')) {
        const options = cleanTrait.split(' or ').map(opt => opt.trim());
        choiceTraits.push({ original: trait, options });
      } else {
        fixedTraits.push(trait);
      }
    });
    
    return { choiceTraits, fixedTraits };
  };

  // Computed values
  const filteredCareers = useMemo(() => {
    if (!careersQuery.data) return [];
    
    let filtered = careersQuery.data;
    
    // Filter by class if selected
    if (careerClassFilter) {
      filtered = filtered.filter(career => career.class === careerClassFilter);
    }
    
    // Filter by path if selected
    if (careerPathFilter) {
      filtered = filtered.filter(career => career.careerPath === careerPathFilter);
    }
    
    // Filter by search term
    if (careerSearch.trim()) {
      const searchTerm = careerSearch.toLowerCase();
      filtered = filtered.filter(career => 
        career.name.toLowerCase().includes(searchTerm) ||
        career.description.toLowerCase().includes(searchTerm) ||
        career.class.toLowerCase().includes(searchTerm) ||
        career.careerPath.toLowerCase().includes(searchTerm) ||
        (career.skills || []).some(skill => skill.toLowerCase().includes(searchTerm)) ||
        (career.talents || []).some(talent => talent.toLowerCase().includes(searchTerm))
      );
    }
    
    return filtered;
  }, [careersQuery.data, careerClassFilter, careerPathFilter, careerSearch]);



  const careerClasses = useMemo(() => {
    if (!careersQuery.data) return [];
    const uniqueClasses = new Set(careersQuery.data.map(career => career.class));
    const classes = Array.from(uniqueClasses);
    return classes.sort();
  }, [careersQuery.data]);

  const careerPaths = useMemo(() => {
    if (!careersQuery.data) return [];
    // Only show career paths that match the selected class filter
    const relevantCareers = careerClassFilter 
      ? careersQuery.data.filter(career => career.class === careerClassFilter)
      : careersQuery.data;
    const uniquePaths = new Set(relevantCareers.map(career => career.careerPath));
    const paths = Array.from(uniquePaths);
    return paths.sort();
  }, [careersQuery.data, careerClassFilter]);

  const selectedTemplateData = useMemo(() => {
    if (!selectedTemplate || !speciesQuery.data) return null;
    return speciesQuery.data.find(s => s.id === selectedTemplate);
  }, [selectedTemplate, speciesQuery.data]);

  // Get unique races for filtering
  const uniqueRaces = useMemo(() => {
    if (!speciesQuery.data) return [];
    const races = new Set(speciesQuery.data.map(species => species.species).filter(Boolean));
    return Array.from(races).sort();
  }, [speciesQuery.data]);

  // Filter templates by selected race and search
  const filteredTemplates = useMemo(() => {
    if (!speciesQuery.data) return [];
    
    let filtered = speciesQuery.data;
    
    // Filter by race if selected
    if (selectedRace) {
      filtered = filtered.filter(species => species.species === selectedRace);
    }
    
    // Filter by search term
    if (templateSearch.trim()) {
      const searchTerm = templateSearch.toLowerCase();
      filtered = filtered.filter(species => 
        species.name.toLowerCase().includes(searchTerm) ||
        species.description.toLowerCase().includes(searchTerm) ||
        (species.traits || []).some(trait => trait.toLowerCase().includes(searchTerm))
      );
    }
    
    return filtered;
  }, [speciesQuery.data, selectedRace, templateSearch]);

  const selectedCareersData = useMemo(() => {
    if (!selectedCareers.length || !careersQuery.data) return [];
    return selectedCareers.map(id => careersQuery.data.find(c => c.id === id)).filter(Boolean) as Career[];
  }, [selectedCareers, careersQuery.data]);

  // Get talents from selected careers for highlighting
  const careerTalents = useMemo(() => {
    if (!selectedCareersData.length) return new Set<string>();
    const talents = new Set<string>();
    selectedCareersData.forEach((career: Career) => {
      career.talents.forEach((talent: string) => talents.add(talent));
    });
    return talents;
  }, [selectedCareersData]);

  const filteredTalents = useMemo(() => {
    if (!talentsQuery.data) return [];
    
    const filtered = talentsQuery.data.filter(talent => 
      talent.name.toLowerCase().includes(talentSearch.toLowerCase()) ||
      talent.description.toLowerCase().includes(talentSearch.toLowerCase())
    );
    
    // Sort talents: career talents first, then alphabetically
    return filtered.sort((a, b) => {
      const aIsCareer = careerTalents.has(a.name);
      const bIsCareer = careerTalents.has(b.name);
      
      // If one is a career talent and the other isn't, prioritize the career talent
      if (aIsCareer && !bIsCareer) return -1;
      if (!aIsCareer && bIsCareer) return 1;
      
      // Otherwise, sort alphabetically
      return a.name.localeCompare(b.name);
    });
  }, [talentsQuery.data, talentSearch, careerTalents]);

  // Progress calculation
  const currentStep = useMemo(() => {
    if (!selectedRace) return 1;
    if (!selectedTemplate) return 2;
    if (selectedCareers.length === 0) return 3;
    return 4;
  }, [selectedRace, selectedTemplate, selectedCareers]);

  // Handlers
  const handleRaceSelect = (raceValue: string) => {
    setSelectedRace(raceValue);
    setSelectedTemplate("");
    setSelectedCareers([]);
    setSelectedTalents([]);
    setCustomTalents([]);
    setWeapons([]);
    setGeneratedNPC(null);
  };

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    setSelectedCareers([]);
    setSelectedTalents([]);
    setCustomTalents([]);
    setWeapons([]);
    setTraitChoices({});
    setSelectedOptionalTraits([]);
    setGeneratedNPC(null);
  };

  const handleCareerToggle = (careerId: string) => {
    setSelectedCareers(prev => [...prev, careerId]);
    setGeneratedNPC(null);
  };

  const handleRemoveCareer = (careerId: string) => {
    setSelectedCareers(prev => {
      const index = prev.indexOf(careerId);
      if (index > -1) {
        const newCareers = [...prev];
        newCareers.splice(index, 1);
        return newCareers;
      }
      return prev;
    });
    setGeneratedNPC(null);
  };

  const handleTalentToggle = (talentId: string) => {
    // Always add the talent, allowing multiple selections of the same talent
    setSelectedTalents(prev => [...prev, talentId]);
  };

  const handleRemoveTalent = (index: number) => {
    setSelectedTalents(prev => prev.filter((_, i) => i !== index));
  };

  // Additional handlers for new features
  const handleAddCustomTalent = () => {
    if (!customTalentName.trim() || !customTalentDescription.trim()) return;
    
    const newCustomTalent: CustomTalent = {
      id: `custom_${Date.now()}`,
      name: customTalentName,
      description: customTalentDescription,
      isCustom: true,
    };
    
    setCustomTalents(prev => [...prev, newCustomTalent]);
    setCustomTalentName("");
    setCustomTalentDescription("");
    setShowCustomTalentForm(false);
  };

  const handleRemoveCustomTalent = (talentId: string) => {
    setCustomTalents(prev => prev.filter(t => t.id !== talentId));
  };

  const handleAddWeapon = () => {
    if (!newWeapon.trim()) return;
    setWeapons(prev => [...prev, newWeapon.trim()]);
    setNewWeapon("");
  };

  const handleRemoveWeapon = (index: number) => {
    setWeapons(prev => prev.filter((_, i) => i !== index));
  };

  const handleAddCustomTrait = () => {
    if (!newTraitName.trim()) return;
    setSelectedCustomTraits(prev => [...prev, newTraitName.trim()]);
    setNewTraitName("");
  };

  const handleRemoveCustomTrait = (index: number) => {
    setSelectedCustomTraits(prev => prev.filter((_, i) => i !== index));
  };

  const handleSelectTrait = (traitName: string) => {
    if (selectedCustomTraits.includes(traitName)) return;
    
    // Add the trait directly since we now show all variants in the list
    setSelectedCustomTraits(prev => [...prev, traitName]);
  };

  const handleSelectTraitVariant = (variant: string) => {
    setSelectedCustomTraits(prev => [...prev, variant]);
    setShowTraitVariantDialog(false);
    setSelectedTraitForVariant("");
  };

  // Get available variants for a trait based on original species data
  const getTraitVariants = (baseTrait: string): string[] => {
    if (!speciesQuery.data) return [baseTrait];
    
    const variants = new Set<string>();
    
    // Special handling for known traits with variants
    if (baseTrait.toLowerCase() === 'size') {
      return ['Size (Tiny)', 'Size (Little)', 'Size (Small)', 'Size (Average)', 'Size (Large)', 'Size (Enormous)', 'Size (Monstrous)'];
    }
    
    if (baseTrait.toLowerCase() === 'armour') {
      return ['Armour (1)', 'Armour (2)', 'Armour (3)', 'Armour (4)', 'Armour (5)'];
    }
    
    if (baseTrait.toLowerCase() === 'weapon') {
      return ['Weapon (+3)', 'Weapon (+4)', 'Weapon (+5)', 'Weapon (+6)', 'Weapon (+7)', 'Weapon (+8)', 'Weapon (+9)', 'Weapon (+10)'];
    }
    
    if (baseTrait.toLowerCase() === 'immunity') {
      return ['Immunity (Disease)', 'Immunity (Poison)', 'Immunity (Psychology)', 'Immunity (Magic)', 'Immunity (Fear)'];
    }
    
    // For other traits, check the actual species data for variants
    speciesQuery.data.forEach(species => {
      species.traits.forEach(trait => {
        const cleanTrait = trait.replace(/\([^)]*\)/g, '').trim();
        if (cleanTrait.toLowerCase() === baseTrait.toLowerCase()) {
          variants.add(trait);
        }
      });
      
      (species.optionalTraits || []).forEach(trait => {
        const cleanTrait = trait.replace(/\([^)]*\)/g, '').trim();
        if (cleanTrait.toLowerCase() === baseTrait.toLowerCase()) {
          variants.add(trait);
        }
      });
    });
    
    return variants.size > 1 ? Array.from(variants).sort() : [baseTrait];
  };

  // Create comprehensive trait list from all species
  const allTraitsList = useMemo(() => {
    if (!speciesQuery.data?.length || !talentsQuery.data?.length) return [];
    
    const traitSet = new Set<string>();
    const talentNames = new Set(talentsQuery.data.map(talent => talent.name.toLowerCase()));
    
    speciesQuery.data.forEach(species => {
      // Process regular traits
      species.traits.forEach(trait => {
        // Split traits with "or" separators first
        if (trait.includes(' or ')) {
          trait.split(' or ').forEach(subTrait => {
            const cleanSubTrait = subTrait.trim();
            const baseName = cleanSubTrait.replace(/\([^)]*\)/g, '').trim().toLowerCase();
            // Only add if not a talent name
            if (!talentNames.has(baseName)) {
              traitSet.add(cleanSubTrait);
            }
          });
        } else {
          const baseName = trait.replace(/\([^)]*\)/g, '').trim().toLowerCase();
          // Only add if not a talent name
          if (!talentNames.has(baseName)) {
            traitSet.add(trait);
          }
        }
      });
      
      // Process optional traits
      (species.optionalTraits || []).forEach(trait => {
        // Split traits with "or" separators first
        if (trait.includes(' or ')) {
          trait.split(' or ').forEach(subTrait => {
            const cleanSubTrait = subTrait.trim();
            const baseName = cleanSubTrait.replace(/\([^)]*\)/g, '').trim().toLowerCase();
            // Only add if not a talent name
            if (!talentNames.has(baseName)) {
              traitSet.add(cleanSubTrait);
            }
          });
        } else {
          const baseName = trait.replace(/\([^)]*\)/g, '').trim().toLowerCase();
          // Only add if not a talent name
          if (!talentNames.has(baseName)) {
            traitSet.add(trait);
          }
        }
      });
    });
    
    // Add common trait variants that might not be in species data
    const commonVariants = [
      'Size (Tiny)', 'Size (Little)', 'Size (Small)', 'Size (Average)', 'Size (Large)', 'Size (Enormous)', 'Size (Monstrous)',
      'Armour (1)', 'Armour (2)', 'Armour (3)', 'Armour (4)', 'Armour (5)',
      'Weapon (+3)', 'Weapon (+4)', 'Weapon (+5)', 'Weapon (+6)', 'Weapon (+7)', 'Weapon (+8)', 'Weapon (+9)', 'Weapon (+10)',
      'Immunity (Disease)', 'Immunity (Poison)', 'Immunity (Psychology)', 'Immunity (Magic)', 'Immunity (Fear)'
    ];
    
    commonVariants.forEach(variant => {
      const baseName = variant.replace(/\([^)]*\)/g, '').trim().toLowerCase();
      if (!talentNames.has(baseName)) {
        traitSet.add(variant);
      }
    });
    
    return Array.from(traitSet).sort();
  }, [speciesQuery.data, talentsQuery.data]);

  const handleGenerateNPC = () => {
    if (!selectedTemplate) return;
    
    generateNPCMutation.mutate({
      speciesId: selectedTemplate,
      careerIds: selectedCareers.length > 0 ? selectedCareers : undefined,
      selectedTalents,
      customTalents,
      name: npcName.trim() || undefined,
      weapons: weapons.length > 0 ? weapons : undefined,
      traitChoices: Object.keys(traitChoices).length > 0 ? traitChoices : undefined,
      selectedOptionalTraits: selectedOptionalTraits.length > 0 ? selectedOptionalTraits : undefined,
      customTraits: selectedCustomTraits.length > 0 ? selectedCustomTraits : undefined,
    });
  };

  const handleRegenerateStats = () => {
    if (!selectedTemplate || selectedCareers.length === 0) return;
    handleGenerateNPC();
  };

  const handleExportNPC = () => {
    if (!generatedNPC) return;
    
    const dataStr = JSON.stringify(generatedNPC, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${generatedNPC.name.replace(/\s+/g, '_')}_NPC.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyToClipboard = async () => {
    if (!generatedNPC) return;
    
    // Helper function to get talent/trait descriptions for copy
    const getTalentTraitText = async (talents: string[]) => {
      if (!showDescriptions) {
        return talents.join(', ');
      }
      
      const talentTexts = await Promise.all(talents.map(async (talentName) => {
        const talent = talentsQuery.data?.find(t => t.name === talentName);
        if (talent) {
          return `${talentName}: ${talent.description}`;
        } else {
          const description = await getTraitDescription(talentName);
          return `${talentName}: ${description}`;
        }
      }));
      
      return talentTexts.join('\n');
    };
    
    const talentsText = await getTalentTraitText(generatedNPC.talents || []);
    
    const customTalentsText = generatedNPC.customTalents && generatedNPC.customTalents.length > 0 
      ? (showDescriptions 
          ? generatedNPC.customTalents.map(t => `${t.name}: ${t.description}`).join('\n') 
          : generatedNPC.customTalents.map(t => t.name).join(', '))
      : '';
    
    const weaponsText = generatedNPC.weapons && generatedNPC.weapons.length > 0 
      ? `\nWeapons: ${generatedNPC.weapons.join(', ')}` 
      : '';
    
    const npcText = `
${generatedNPC.name}
${generatedNPC.species} - ${generatedNPC.careers.join(', ')}

Characteristics:
WS: ${generatedNPC.characteristics.WS}  BS: ${generatedNPC.characteristics.BS}  S: ${generatedNPC.characteristics.S}  T: ${generatedNPC.characteristics.T}  I: ${generatedNPC.characteristics.I}
Ag: ${generatedNPC.characteristics.Ag}  Dex: ${generatedNPC.characteristics.Dex}  Int: ${generatedNPC.characteristics.Int}  WP: ${generatedNPC.characteristics.WP}  Fel: ${generatedNPC.characteristics.Fel}

Secondary Attributes:
Wounds: ${generatedNPC.wounds}  Movement: ${generatedNPC.movement}  Fate: ${generatedNPC.fate}
Resilience: ${generatedNPC.resilience}  Resolve: ${generatedNPC.resolve}${weaponsText}

Skills: ${Object.entries(generatedNPC.skills).map(([skill, value]) => `${skill.replace(/_/g, ' ')}: ${value}`).join(', ')}

Talents & Traits: ${showDescriptions ? '\n' + talentsText : (generatedNPC.talents || []).join(', ')}${customTalentsText ? (showDescriptions ? '\nCustom Talents:\n' + customTalentsText : `\nCustom Talents: ${customTalentsText}`) : ''}
    `.trim();
    
    try {
      await navigator.clipboard.writeText(npcText);
      toast({
        title: "Copied!",
        description: `NPC details ${showDescriptions ? 'with descriptions ' : ''}copied to clipboard.`,
      });
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Unable to copy to clipboard.",
        variant: "destructive",
      });
    }
  };

  const handleClearAll = () => {
    setSelectedRace("all");
    setSelectedTemplate("");
    setSelectedCareers([]);
    setSelectedTalents([]);
    setCustomTalents([]);
    setWeapons([]);
    setNpcName("");
    setGeneratedNPC(null);
    setCareerClassFilter("all");
    setTalentSearch("");
    setShowCustomTalentForm(false);
    setCustomTalentName("");
    setCustomTalentDescription("");
    setNewWeapon("");
  };

  if (speciesQuery.isLoading || talentsQuery.isLoading) {
    return (
      <div className="min-h-screen bg-wfrp-dark text-gray-200 flex items-center justify-center">
        <div className="text-center">
          <Dice1 className="h-12 w-12 text-wfrp-gold animate-spin mx-auto mb-4" />
          <p>Loading WFRP data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-wfrp-dark text-gray-200 font-inter min-h-screen">
      {/* Header */}
      <header className="bg-wfrp-panel border-b border-wfrp-border">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-wfrp-burgundy rounded-lg flex items-center justify-center">
                <Dice1 className="text-wfrp-gold text-xl" />
              </div>
              <div>
                <h1 className="font-cinzel text-3xl font-bold text-wfrp-gold">WFRP 4e NPC Generator</h1>
                <p className="text-gray-400 text-sm">Create complete NPCs with species, career, and talents</p>
              </div>
            </div>
            <Dialog open={isHelpOpen} onOpenChange={setIsHelpOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="bg-wfrp-burgundy hover:bg-red-800 text-white border-wfrp-burgundy">
                  <HelpCircle className="mr-2 h-4 w-4" />
                  Help
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-wfrp-panel border-wfrp-border">
                <DialogHeader>
                  <DialogTitle className="text-wfrp-text text-xl">WFRP NPC Generator Help</DialogTitle>
                  <DialogDescription className="text-gray-300">
                    Learn how to use the generator effectively
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-6 text-gray-200">
                  {/* Example Walkthrough */}
                  <section>
                    <h3 className="text-lg font-semibold text-wfrp-text mb-3 flex items-center">
                      <Users className="mr-2 h-5 w-5 text-wfrp-accent" />
                      Example: Creating an Orc Warrior
                    </h3>
                    <div className="bg-wfrp-background rounded-lg p-4 border border-wfrp-border">
                      <p className="mb-4 text-wfrp-accent font-medium">
                        Choose a base template. This represents a young or otherwise inexperienced examples of each race:
                      </p>
                      <div className="space-y-4">
                        <div className="bg-wfrp-panel p-3 rounded border border-wfrp-border">
                          <h4 className="font-medium text-wfrp-text mb-2">Step 1: Select Template</h4>
                          <p className="text-sm text-gray-300">Choose "Orc" template to provide base characteristics and traits</p>
                        </div>
                        <div className="bg-wfrp-panel p-3 rounded border border-wfrp-border">
                          <h4 className="font-medium text-wfrp-text mb-2">Step 2: Add Career (Optional)</h4>
                          <p className="text-sm text-gray-300">Select one or more careers such as Soldier. For each career you pick you should add one or two of the recommended talents. </p>
                        </div>
                        <div className="bg-wfrp-panel p-3 rounded border border-wfrp-border">
                          <h4 className="font-medium text-wfrp-text mb-2">Step 3: Customize Traits</h4>
                          <p className="text-sm text-gray-300">Gain all orc traits and add optional traits if you wish.</p>
                        </div>
                        <div className="bg-wfrp-panel p-3 rounded border border-wfrp-border">
                          <h4 className="font-medium text-wfrp-text mb-2">Step 4: Generate</h4>
                          <p className="text-sm text-gray-300">Result: An Orc ready to join the Boyz for some crumpin</p>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Generator Process */}
                  <section>
                    <h3 className="text-lg font-semibold text-wfrp-text mb-3 flex items-center">
                      <Dice1 className="mr-2 h-5 w-5 text-wfrp-accent" />
                      How the Generator Works
                    </h3>
                    <div className="bg-wfrp-background rounded-lg p-4 border border-wfrp-border space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium text-wfrp-text mb-2">1. Base Generation</h4>
                          <p className="text-sm text-gray-300">
                            Uses your selected template's characteristic ranges (e.g., "20+2d10") to roll starting values.
                            Each characteristic gets a random roll within its range.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium text-wfrp-text mb-2">2. Career Advancement</h4>
                          <p className="text-sm text-gray-300">
                            Career paths add advances to characteristics. Multiple careers stack their bonuses,
                            creating experienced NPCs with accumulated skills.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium text-wfrp-text mb-2">3. Trait Processing</h4>
                          <p className="text-sm text-gray-300">
                            Combines template traits with career talents. Processes "or" choices you make
                            and includes optional traits you select.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium text-wfrp-text mb-2">4. Final Calculations</h4>
                          <p className="text-sm text-gray-300">
                            Calculates bonuses, movement, wounds (including size-based), and organizes
                            all traits into a complete NPC profile.
                          </p>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Size and Wounds */}
                  <section>
                    <h3 className="text-lg font-semibold text-wfrp-text mb-3 flex items-center">
                      <Sword className="mr-2 h-5 w-5 text-wfrp-accent" />
                      Size-Based Wound Calculation
                    </h3>
                    <div className="bg-wfrp-background rounded-lg p-4 border border-wfrp-border">
                      <p className="mb-3 text-sm text-gray-300">
                        The generator automatically calculates wounds based on Size traits:
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                        <div className="bg-wfrp-panel p-2 rounded border border-wfrp-border">
                          <div className="font-medium text-wfrp-accent">Tiny</div>
                          <div className="text-gray-300">1 wound</div>
                        </div>
                        <div className="bg-wfrp-panel p-2 rounded border border-wfrp-border">
                          <div className="font-medium text-wfrp-accent">Little</div>
                          <div className="text-gray-300">TB</div>
                        </div>
                        <div className="bg-wfrp-panel p-2 rounded border border-wfrp-border">
                          <div className="font-medium text-wfrp-accent">Small</div>
                          <div className="text-gray-300">2×TB + WPB</div>
                        </div>
                        <div className="bg-wfrp-panel p-2 rounded border border-wfrp-border">
                          <div className="font-medium text-wfrp-accent">Average</div>
                          <div className="text-gray-300">SB + 2×TB + WPB</div>
                        </div>
                        <div className="bg-wfrp-panel p-2 rounded border border-wfrp-border">
                          <div className="font-medium text-wfrp-accent">Large</div>
                          <div className="text-gray-300">2 × (SB + 2×TB + WPB)</div>
                        </div>
                        <div className="bg-wfrp-panel p-2 rounded border border-wfrp-border">
                          <div className="font-medium text-wfrp-accent">Enormous</div>
                          <div className="text-gray-300">4 × (SB + 2×TB + WPB)</div>
                        </div>
                        <div className="bg-wfrp-panel p-2 rounded border border-wfrp-border">
                          <div className="font-medium text-wfrp-accent">Monstrous</div>
                          <div className="text-gray-300">8 × (SB + 2×TB + WPB)</div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Tips */}
                  <section>
                    <h3 className="text-lg font-semibold text-wfrp-text mb-3 flex items-center">
                      <Star className="mr-2 h-5 w-5 text-wfrp-accent" />
                      Generation Tips
                    </h3>
                    <div className="bg-wfrp-background rounded-lg p-4 border border-wfrp-border">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium text-wfrp-text mb-2">Quick NPCs</h4>
                          <ul className="space-y-1 text-sm text-gray-300">
                            <li>• Choose template → Generate immediately</li>
                            <li>• Careers are completely optional</li>
                            <li>• Perfect for crowds, background characters</li>
                            <li>• Customize traits as needed</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-medium text-wfrp-text mb-2">Detailed NPCs</h4>
                          <ul className="space-y-1 text-sm text-gray-300">
                            <li>• Add 1-3 career paths for depth</li>
                            <li>• Multiple careers create veterans</li>
                            <li>• Select specific talents for personality</li>
                            <li>• Add custom weapons and equipment</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-2 overflow-x-auto pb-2">
            <div className="flex items-center">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white font-semibold text-xs ${
                currentStep >= 1 ? 'bg-wfrp-success' : 'bg-wfrp-border text-gray-400'
              }`}>
                1
              </div>
              <span className={`ml-1 font-semibold text-xs ${currentStep >= 1 ? 'text-wfrp-success' : 'text-gray-400'}`}>
                Race
              </span>
            </div>
            <div className={`w-8 h-0.5 ${currentStep >= 2 ? 'bg-wfrp-success' : 'bg-wfrp-border'}`}></div>
            <div className="flex items-center">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white font-semibold text-xs ${
                currentStep >= 2 ? 'bg-wfrp-success' : 'bg-wfrp-border text-gray-400'
              }`}>
                2
              </div>
              <span className={`ml-1 font-semibold text-xs ${currentStep >= 2 ? 'text-wfrp-success' : 'text-gray-400'}`}>
                Template
              </span>
            </div>
            <div className={`w-8 h-0.5 ${currentStep >= 3 ? 'bg-wfrp-burgundy' : 'bg-wfrp-border'}`}></div>
            <div className="flex items-center">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white font-semibold text-xs ${
                currentStep >= 3 ? 'bg-wfrp-burgundy' : 'bg-wfrp-border text-gray-400'
              }`}>
                3
              </div>
              <span className={`ml-1 font-semibold text-xs ${currentStep >= 3 ? 'text-white' : 'text-gray-400'}`}>
                Career
              </span>
            </div>
            <div className={`w-8 h-0.5 ${currentStep >= 4 ? 'bg-wfrp-gold' : 'bg-wfrp-border'}`}></div>
            <div className="flex items-center">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white font-semibold text-xs ${
                currentStep >= 4 ? 'bg-wfrp-gold' : 'bg-wfrp-border text-gray-400'
              }`}>
                4
              </div>
              <span className={`ml-1 font-semibold text-xs ${currentStep >= 4 ? 'text-wfrp-gold' : 'text-gray-400'}`}>
                Talents
              </span>
            </div>
            <div className={`w-8 h-0.5 ${generatedNPC ? 'bg-wfrp-success' : 'bg-wfrp-border'}`}></div>
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                generatedNPC ? 'bg-wfrp-success text-white' : 'bg-wfrp-border text-gray-400'
              }`}>
                ✓
              </div>
              <span className={`ml-2 text-sm ${generatedNPC ? 'text-wfrp-success' : 'text-gray-400'}`}>
                Complete
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Species, Career, Talents */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Race Selection */}
            <Card className="bg-wfrp-panel border-wfrp-border">
              <CardContent className="p-6">
                <h2 className="font-cinzel text-2xl font-bold text-wfrp-gold mb-6 flex items-center">
                  <Users className="mr-3" />
                  Choose Species
                </h2>
                
                <div className="mb-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-200">Filter by Race:</label>
                    <Select value={selectedRace} onValueChange={handleRaceSelect}>
                      <SelectTrigger className="w-full bg-wfrp-dark border-wfrp-border text-gray-200">
                        <SelectValue placeholder="Select a race..." />
                      </SelectTrigger>
                      <SelectContent className="bg-wfrp-dark border-wfrp-border text-gray-200">
                        {uniqueRaces.map(race => (
                          <SelectItem key={race} value={race} className="text-gray-200 hover:bg-wfrp-border focus:bg-wfrp-border">
                            {race ? race.charAt(0).toUpperCase() + race.slice(1) : 'Unknown'}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-200">Search Templates:</label>
                    <Input
                      type="text"
                      placeholder="Search by name, description, or traits..."
                      value={templateSearch}
                      onChange={(e) => setTemplateSearch(e.target.value)}
                      className="bg-wfrp-dark border-wfrp-border text-gray-200 placeholder:text-gray-400"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Template Selection */}
            <Card className="bg-wfrp-panel border-wfrp-border">
              <CardContent className="p-6">
                <h2 className="font-cinzel text-2xl font-bold text-wfrp-gold mb-6 flex items-center">
                  <Users className="mr-3" />
                  Choose Template
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 max-h-96 overflow-y-auto pr-2">
                  {filteredTemplates.map((species) => (
                    <div
                      key={species.id}
                      className={`cursor-pointer rounded-lg p-4 border-2 transition-all duration-200 hover:border-wfrp-gold ${
                        selectedTemplate === species.id 
                          ? 'border-wfrp-success bg-wfrp-dark' 
                          : 'border-wfrp-border bg-wfrp-dark'
                      }`}
                      onClick={() => handleTemplateSelect(species.id)}
                    >
                      <h3 className="font-cinzel text-lg font-semibold text-wfrp-gold mb-2">{species.name}</h3>
                      <div className="text-sm text-gray-300 space-y-1">
                        <p><span className="font-semibold">Movement:</span> {species.movement}</p>
                        <p><span className="font-semibold">Fate:</span> {species.fate}</p>
                        <p><span className="font-semibold">Traits:</span> {(species.traits || []).join(", ")}</p>
                      </div>
                      <div className="mt-3 text-xs text-gray-400">
                        {species.description}
                      </div>
                    </div>
                  ))}
                </div>

                {selectedTemplateData && (
                  <div className="mt-6 space-y-4">
                    <div className="p-4 bg-wfrp-dark rounded-lg">
                      <h4 className="font-semibold text-wfrp-gold mb-2">Selected: {selectedTemplateData.name}</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-200 mb-2">Base Characteristics:</p>
                          <div className="font-mono space-y-1 text-gray-200">
                            <div>WS: {selectedTemplateData.characteristics.WS}</div>
                            <div>BS: {selectedTemplateData.characteristics.BS}</div>
                            <div>S: {selectedTemplateData.characteristics.S}</div>
                            <div>T: {selectedTemplateData.characteristics.T}</div>
                            <div>I: {selectedTemplateData.characteristics.I}</div>
                          </div>
                        </div>
                        <div>
                          <p className="text-gray-200 mb-2">&nbsp;</p>
                          <div className="font-mono space-y-1 text-gray-200">
                            <div>Ag: {selectedTemplateData.characteristics.Ag}</div>
                            <div>Dex: {selectedTemplateData.characteristics.Dex}</div>
                            <div>Int: {selectedTemplateData.characteristics.Int}</div>
                            <div>WP: {selectedTemplateData.characteristics.WP}</div>
                            <div>Fel: {selectedTemplateData.characteristics.Fel}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Trait Choices and Optional Traits */}
                    {(() => {
                      const { choiceTraits, fixedTraits } = parseTraitChoices(selectedTemplateData.traits || []);
                      const optionalTraits = selectedTemplateData.optionalTraits || [];
                      
                      if (choiceTraits.length === 0 && optionalTraits.length === 0) return null;
                      
                      return (
                        <div className="p-4 bg-wfrp-dark rounded-lg">
                          <h4 className="font-semibold text-wfrp-gold mb-3">Customize Traits</h4>
                          
                          {/* Choice Traits (or selections) */}
                          {choiceTraits.length > 0 && (
                            <div className="space-y-3 mb-4">
                              <h5 className="text-sm font-medium text-gray-200">Required Choices:</h5>
                              {choiceTraits.map((traitChoice, index) => (
                                <div key={index} className="space-y-2">
                                  <label className="block text-sm font-medium text-gray-200">
                                    {traitChoice.original}:
                                  </label>
                                  <Select 
                                    value={traitChoices[traitChoice.original] || ""} 
                                    onValueChange={(value) => setTraitChoices(prev => ({
                                      ...prev,
                                      [traitChoice.original]: value
                                    }))}
                                  >
                                    <SelectTrigger className="w-full bg-wfrp-dark border-wfrp-border text-gray-200">
                                      <SelectValue placeholder="Choose an option..." />
                                    </SelectTrigger>
                                    <SelectContent className="bg-wfrp-dark border-wfrp-border text-gray-200">
                                      {traitChoice.options.map((option) => (
                                        <SelectItem key={option} value={option} className="text-gray-200 hover:bg-wfrp-border focus:bg-wfrp-border">
                                          {option}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </div>
                              ))}
                            </div>
                          )}
                          
                          {/* Optional Traits */}
                          {optionalTraits.length > 0 && (
                            <div className="space-y-3">
                              {choiceTraits.length > 0 && <div className="border-t border-wfrp-border pt-3" />}
                              <h5 className="text-sm font-medium text-gray-200">Optional Traits:</h5>
                              <div className="space-y-2">
                                {optionalTraits.map((trait) => (
                                  <div key={trait} className="flex items-center space-x-3">
                                    <Checkbox
                                      id={`optional-trait-${trait}`}
                                      checked={selectedOptionalTraits.includes(trait)}
                                      onCheckedChange={(checked) => {
                                        if (checked) {
                                          setSelectedOptionalTraits(prev => [...prev, trait]);
                                        } else {
                                          setSelectedOptionalTraits(prev => prev.filter(t => t !== trait));
                                        }
                                      }}
                                      className="data-[state=checked]:bg-wfrp-burgundy data-[state=checked]:border-wfrp-burgundy"
                                    />
                                    <label 
                                      htmlFor={`optional-trait-${trait}`}
                                      className="text-sm text-gray-200 cursor-pointer"
                                    >
                                      {trait}
                                    </label>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {fixedTraits.length > 0 && (
                            <div className="mt-4 pt-3 border-t border-wfrp-border">
                              <p className="text-sm text-gray-200">
                                <span className="font-medium">Fixed Traits:</span>{" "}
                                {fixedTraits.map((trait, index) => (
                                  <span key={trait}>
                                    <TraitWithTooltip traitName={trait} />
                                    {index < fixedTraits.length - 1 && ", "}
                                  </span>
                                ))}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Career Selection */}
            {selectedTemplate && (
              <Card className="bg-wfrp-panel border-wfrp-border">
                <CardContent className="p-6">
                  <h2 className="font-cinzel text-2xl font-bold text-wfrp-gold mb-6 flex items-center">
                    <Briefcase className="mr-3" />
                    Select Careers <span className="text-sm text-gray-400 font-normal">(Optional - Multiple allowed)</span>
                  </h2>
                  
                  <div className="mb-4 space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-200">Filter by Career Class:</label>
                      <Select value={careerClassFilter} onValueChange={(value) => {
                        setCareerClassFilter(value);
                        setCareerPathFilter(""); // Reset career path filter when class changes
                      }}>
                        <SelectTrigger className="w-full bg-wfrp-dark border-wfrp-border text-gray-200">
                          <SelectValue placeholder="Select a class..." />
                        </SelectTrigger>
                        <SelectContent className="bg-wfrp-dark border-wfrp-border text-gray-200">
                          {careerClasses.map(cls => (
                            <SelectItem key={cls} value={cls} className="text-gray-200 hover:bg-wfrp-border focus:bg-wfrp-border">{cls}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-200">Filter by Career Path:</label>
                      <Select value={careerPathFilter} onValueChange={setCareerPathFilter}>
                        <SelectTrigger className="w-full bg-wfrp-dark border-wfrp-border text-gray-200">
                          <SelectValue placeholder="Select a career path..." />
                        </SelectTrigger>
                        <SelectContent className="bg-wfrp-dark border-wfrp-border text-gray-200">
                          {careerPaths.map(path => (
                            <SelectItem key={path} value={path} className="text-gray-200 hover:bg-wfrp-border focus:bg-wfrp-border">{path}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-200">Search Careers:</label>
                      <Input
                        type="text"
                        placeholder="Search by name, description, class, path, skills, or talents..."
                        value={careerSearch}
                        onChange={(e) => setCareerSearch(e.target.value)}
                        className="bg-wfrp-dark border-wfrp-border text-gray-200 placeholder:text-gray-400"
                      />
                    </div>
                  </div>

                  {selectedCareers.length > 0 && (
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2 text-gray-200">Selected Careers:</label>
                      <div className="flex flex-wrap gap-2">
                        {Array.from(new Set(selectedCareers)).map((careerId) => {
                          const career = careersQuery.data?.find(c => c.id === careerId);
                          if (!career) return null;
                          const count = selectedCareers.filter(id => id === careerId).length;
                          const displayName = count > 1 ? `${career.name} (${count})` : career.name;
                          
                          return (
                            <Badge 
                              key={careerId} 
                              variant="secondary" 
                              className="bg-wfrp-burgundy text-white pr-1"
                            >
                              {displayName}
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-auto p-1 ml-1 hover:bg-red-800"
                                onClick={() => handleRemoveCareer(careerId)}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </Badge>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 max-h-96 overflow-y-auto pr-2">
                    {filteredCareers.map((career) => (
                      <div
                        key={career.id}
                        className={`cursor-pointer rounded-lg p-4 border-2 transition-all duration-200 hover:border-wfrp-gold ${
                          selectedCareers.includes(career.id) 
                            ? 'border-wfrp-success bg-wfrp-dark' 
                            : 'border-wfrp-border bg-wfrp-dark'
                        }`}
                        onClick={() => handleCareerToggle(career.id)}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="font-cinzel text-lg font-semibold text-wfrp-gold">{career.name}</h3>
                          <div className="flex flex-col items-end gap-1">
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary" className="bg-wfrp-burgundy text-white">
                                {career.class}
                              </Badge>
                              {selectedCareers.includes(career.id) && (
                                <div className="w-5 h-5 bg-wfrp-success rounded-full flex items-center justify-center">
                                  <div className="w-2 h-2 bg-white rounded-full" />
                                </div>
                              )}
                            </div>
                            <div className="text-xs text-gray-300 text-right">
                              <div className="font-semibold text-wfrp-gold">Tier {career.tier}</div>
                              <div className="text-gray-200">{career.careerPath}</div>
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-gray-200 mb-3">{career.description}</p>
                        <div className="text-xs text-gray-300 space-y-1">
                          <p><strong className="text-gray-200">Skills:</strong> {(career.skills || []).join(", ")}</p>
                          <p><strong className="text-gray-200">Talents:</strong> {(career.talents || []).join(", ")}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}



            {/* Talent Selection - Available after template selection */}
            {selectedTemplate && (
              <Card className="bg-wfrp-panel border-wfrp-border">
                <CardContent className="p-6">
                  <h2 className="font-cinzel text-2xl font-bold text-wfrp-gold mb-6 flex items-center">
                    <Star className="mr-3" />
                    Additional Talents & Traits <span className="text-sm text-gray-300 font-normal">(Optional)</span>
                  </h2>
                  
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2 text-gray-200">Search Talents:</label>
                    <Input
                      type="text"
                      placeholder="Search talents by name or description..."
                      value={talentSearch}
                      onChange={(e) => setTalentSearch(e.target.value)}
                      className="bg-wfrp-dark border-wfrp-border text-gray-200 placeholder:text-gray-400"
                    />
                  </div>

                  {/* Selected Talents */}
                  {selectedTalents.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-wfrp-gold mb-3">Selected Talents</h3>
                      <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto">
                        {(() => {
                          // Group talents by ID and count occurrences
                          const talentCounts = selectedTalents.reduce((acc, talentId) => {
                            acc[talentId] = (acc[talentId] || 0) + 1;
                            return acc;
                          }, {} as Record<string, number>);

                          return Object.entries(talentCounts).map(([talentId, count]) => {
                            const talent = talentsQuery.data?.find(t => t.id === talentId);
                            if (!talent) return null;
                            
                            return (
                              <div
                                key={talentId}
                                className="flex items-center justify-between bg-wfrp-dark border border-wfrp-success rounded-lg p-2"
                              >
                                <div className="flex-1">
                                  <span className="text-sm font-medium text-wfrp-gold">{talent.name}</span>
                                  {count > 1 && (
                                    <Badge className="ml-2 text-xs bg-wfrp-burgundy text-white">
                                      ×{count}
                                    </Badge>
                                  )}
                                  <Badge variant="outline" className="ml-2 text-xs border-gray-500 text-gray-300">
                                    {talent.category}
                                  </Badge>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => {
                                      // Remove one instance of this talent
                                      const index = selectedTalents.indexOf(talentId);
                                      if (index > -1) handleRemoveTalent(index);
                                    }}
                                    className="h-6 w-6 p-0 text-gray-400 hover:text-red-400"
                                    title="Remove one"
                                  >
                                    −
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => {
                                      // Remove all instances of this talent
                                      setSelectedTalents(prev => prev.filter(id => id !== talentId));
                                    }}
                                    className="h-6 w-6 p-0 text-gray-400 hover:text-red-400"
                                    title="Remove all"
                                  >
                                    ×
                                  </Button>
                                </div>
                              </div>
                            );
                          });
                        })()}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-3 max-h-96 overflow-y-auto">
                    {filteredTalents.map((talent) => {
                      const isCareerTalent = careerTalents.has(talent.name);
                      
                      return (
                        <div
                          key={talent.id}
                          className={`rounded-lg p-3 border transition-all duration-200 ${
                            isCareerTalent
                              ? 'border-wfrp-gold bg-wfrp-dark bg-opacity-75 ring-2 ring-wfrp-gold ring-opacity-30'
                              : 'border-wfrp-border bg-wfrp-dark hover:border-wfrp-gold'
                          } cursor-pointer`}
                          onClick={() => handleTalentToggle(talent.id)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-semibold text-wfrp-gold">{talent.name}</h4>
                              <p className="text-sm text-gray-200 mt-1">{talent.description}</p>
                              <div className="flex items-center mt-2 space-x-4">
                                <span className="text-xs text-gray-300">Max: {talent.maxLevel}</span>
                                <Badge variant="outline" className="text-xs border-gray-500 text-gray-300">
                                  {talent.category}
                                </Badge>
                                {isCareerTalent && (
                                  <Badge className="text-xs bg-wfrp-gold text-wfrp-dark font-semibold">
                                    From Career
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleTalentToggle(talent.id);
                              }}
                              className="border-wfrp-gold text-wfrp-gold hover:bg-wfrp-gold hover:text-wfrp-dark"
                            >
                              Add
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Trait Browser */}
                  <div className="mt-6 pt-4 border-t border-wfrp-border">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold text-wfrp-gold">Browse Creature Traits</h3>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowTraitBrowser(!showTraitBrowser)}
                        className="border-wfrp-gold text-wfrp-gold hover:bg-wfrp-gold hover:text-wfrp-dark"
                      >
                        {showTraitBrowser ? "Hide" : "Show"} Traits
                      </Button>
                    </div>
                    
                    {showTraitBrowser && (
                      <div className="mb-6">
                        <div className="mb-4">
                          <Input
                            type="text"
                            placeholder="Search creature traits..."
                            value={traitSearch}
                            onChange={(e) => setTraitSearch(e.target.value)}
                            className="bg-wfrp-dark border-wfrp-border text-gray-200 placeholder:text-gray-400"
                          />
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-64 overflow-y-auto">
                          {allTraitsList
                            .filter(trait => trait.toLowerCase().includes(traitSearch.toLowerCase()))
                            .map((trait) => {
                              const isSelected = selectedCustomTraits.includes(trait);
                              
                              return (
                                <TraitWithTooltip
                                  key={trait}
                                  traitName={trait}
                                  className={`cursor-pointer rounded-lg p-2 border transition-all duration-200 text-center ${
                                    isSelected
                                      ? 'border-wfrp-success bg-wfrp-success bg-opacity-20 text-wfrp-success'
                                      : 'border-wfrp-border bg-wfrp-dark hover:border-wfrp-gold text-gray-200'
                                  }`}
                                  onClick={() => handleSelectTrait(trait)}
                                />
                              );
                            })}
                        </div>
                      </div>
                    )}
                    
                    <h3 className="text-lg font-semibold text-wfrp-gold mb-3">Add Custom Trait</h3>
                    <div className="flex gap-2">
                      <Input
                        type="text"
                        placeholder="Enter trait name (e.g., 'Armour (2)', 'Night Vision')"
                        value={newTraitName}
                        onChange={(e) => setNewTraitName(e.target.value)}
                        className="bg-wfrp-dark border-wfrp-border text-gray-200 placeholder:text-gray-400"
                        onKeyPress={(e) => e.key === 'Enter' && handleAddCustomTrait()}
                      />
                      <Button 
                        onClick={handleAddCustomTrait}
                        disabled={!newTraitName.trim()}
                        className="bg-wfrp-burgundy hover:bg-red-800 text-white"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    {selectedCustomTraits.length > 0 && (
                      <div className="mt-3">
                        <p className="text-sm text-gray-300 mb-2">Selected Custom Traits:</p>
                        <div className="flex flex-wrap gap-2">
                          {selectedCustomTraits.map((trait, index) => (
                            <Badge key={index} variant="secondary" className="bg-wfrp-border text-white pr-1">
                              {trait}
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-auto p-1 ml-1 hover:bg-red-800"
                                onClick={() => handleRemoveCustomTrait(index)}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 text-sm text-gray-300 flex items-start">
                    <div className="mr-2 mt-0.5">ℹ️</div>
                    Click "Add" to include talents in your NPC. Career talents appear at the top with golden borders. You can add the same talent multiple times. Use the custom trait input to add any additional traits not covered by talents.
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Name and Weapons Input - Available after template selection */}
            {selectedTemplate && (
              <Card className="bg-wfrp-panel border-wfrp-border">
                <CardContent className="p-6">
                  <h2 className="font-cinzel text-2xl font-bold text-wfrp-gold mb-6 flex items-center">
                    <Users className="mr-3" />
                    Character Details <span className="text-sm text-gray-300 font-normal">(Optional)</span>
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-200">Custom Name:</label>
                      <Input
                        type="text"
                        placeholder="Leave empty for random name"
                        value={npcName}
                        onChange={(e) => setNpcName(e.target.value)}
                        className="bg-wfrp-dark border-wfrp-border text-gray-200 placeholder:text-gray-400"
                      />
                    </div>
                    
                    {/* Weapon Input */}
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-200">Add Weapon:</label>
                      <div className="flex gap-2">
                        <Input
                          type="text"
                          placeholder="Sword, Bow, Dagger, etc."
                          value={newWeapon}
                          onChange={(e) => setNewWeapon(e.target.value)}
                          className="bg-wfrp-dark border-wfrp-border text-gray-200 placeholder:text-gray-400"
                          onKeyPress={(e) => e.key === 'Enter' && handleAddWeapon()}
                        />
                        <Button 
                          onClick={handleAddWeapon}
                          disabled={!newWeapon.trim()}
                          className="bg-wfrp-burgundy hover:bg-red-800 text-white"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      {weapons.length > 0 && (
                        <div className="mt-3">
                          <p className="text-sm text-gray-300 mb-2">Weapons:</p>
                          <div className="flex flex-wrap gap-2">
                            {weapons.map((weapon, index) => (
                              <Badge key={index} variant="secondary" className="bg-wfrp-border text-white pr-1">
                                <Sword className="h-3 w-3 mr-1" />
                                {weapon}
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-auto p-1 ml-1 hover:bg-red-800"
                                  onClick={() => handleRemoveWeapon(index)}
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Custom Talents Section */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-wfrp-gold">Custom Talents</h3>
                      <Button 
                        onClick={() => setShowCustomTalentForm(!showCustomTalentForm)}
                        className="bg-wfrp-burgundy hover:bg-red-800 text-white"
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add Custom Talent
                      </Button>
                    </div>
                    
                    {showCustomTalentForm && (
                      <div className="p-4 border border-wfrp-border rounded-lg mb-4">
                        <div className="grid grid-cols-1 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-2 text-gray-200">Talent Name:</label>
                            <Input
                              type="text"
                              placeholder="e.g., Combat Expert"
                              value={customTalentName}
                              onChange={(e) => setCustomTalentName(e.target.value)}
                              className="bg-wfrp-dark border-wfrp-border text-gray-200 placeholder:text-gray-400"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2 text-gray-200">Description:</label>
                            <Input
                              type="text"
                              placeholder="Describe what this talent does..."
                              value={customTalentDescription}
                              onChange={(e) => setCustomTalentDescription(e.target.value)}
                              className="bg-wfrp-dark border-wfrp-border text-gray-200 placeholder:text-gray-400"
                            />
                          </div>
                          <div className="flex gap-2">
                            <Button 
                              onClick={handleAddCustomTalent}
                              disabled={!customTalentName.trim() || !customTalentDescription.trim()}
                              className="bg-wfrp-success hover:bg-green-700 text-white"
                            >
                              Add Talent
                            </Button>
                            <Button 
                              onClick={() => {
                                setShowCustomTalentForm(false);
                                setCustomTalentName("");
                                setCustomTalentDescription("");
                              }}
                              variant="outline"
                              className="border-wfrp-border text-gray-200"
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {customTalents.length > 0 && (
                      <div className="space-y-3">
                        {customTalents.map((talent) => (
                          <div key={talent.id} className="p-3 border border-wfrp-border rounded-lg bg-wfrp-dark">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-semibold text-wfrp-gold">{talent.name}</h4>
                                <p className="text-sm text-gray-300 mt-1">{talent.description}</p>
                                <Badge className="mt-2 text-xs bg-wfrp-burgundy text-white">Custom</Badge>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemoveCustomTalent(talent.id)}
                                className="text-gray-400 hover:text-red-400 hover:bg-red-900"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Generate NPC Button - Always visible after template selection */}
            {selectedTemplate && (
              <div className="text-center">
                <Button 
                  onClick={handleGenerateNPC} 
                  disabled={generateNPCMutation.isPending}
                  className="bg-wfrp-burgundy hover:bg-wfrp-burgundy/90 text-white px-8 py-3 text-lg"
                >
                  {generateNPCMutation.isPending ? "Generating..." : "Generate NPC"}
                </Button>
                {selectedCareers.length === 0 && (
                  <p className="text-sm text-gray-400 mt-2">
                    Careers are optional - you can generate NPCs with just species traits
                  </p>
                )}
              </div>
            )}

          </div>

          {/* Right Column - NPC Stat Block */}
          <div className="lg:col-span-1">
            <Card className="bg-wfrp-panel border-wfrp-border sticky top-4">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-cinzel text-xl font-bold text-wfrp-gold">Generated NPC</h2>
                  {generatedNPC && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleRegenerateStats}
                      disabled={generateNPCMutation.isPending}
                      className="text-gray-400 hover:text-white"
                      title="Regenerate Stats"
                    >
                      <Dice1 className={`h-4 w-4 ${generateNPCMutation.isPending ? 'animate-spin' : ''}`} />
                    </Button>
                  )}
                </div>

                {generatedNPC ? (
                  <div className="space-y-6">
                    {/* Basic Info */}
                    <div className="bg-wfrp-dark rounded-lg p-4">
                      <h3 className="font-cinzel text-lg font-semibold text-wfrp-gold mb-2">{generatedNPC.name}</h3>
                      <div className="text-sm text-gray-300 space-y-1">
                        <p><span className="font-semibold">Species:</span> {generatedNPC.species}</p>
                        <p><span className="font-semibold">Careers:</span> {(generatedNPC.careers || []).join(", ")}</p>
                        {generatedNPC.weapons && generatedNPC.weapons.length > 0 && (
                          <p><span className="font-semibold">Weapons:</span> {(generatedNPC.weapons || []).join(", ")}</p>
                        )}
                      </div>
                    </div>

                    {/* Characteristics */}
                    <div className="bg-wfrp-dark rounded-lg p-4">
                      <h4 className="font-semibold text-wfrp-gold mb-3">Characteristics</h4>
                      <div className="grid grid-cols-2 gap-2 font-mono text-sm text-gray-200">
                        {Object.entries(generatedNPC.characteristics).map(([char, value]) => (
                          <div key={char} className="flex justify-between">
                            <span>{char}</span><span>{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Secondary Attributes */}
                    <div className="bg-wfrp-dark rounded-lg p-4">
                      <h4 className="font-semibold text-wfrp-gold mb-3">Secondary Attributes</h4>
                      <div className="font-mono text-sm space-y-2 text-gray-200">
                        <div className="flex justify-between">
                          <span>Wounds</span><span>{generatedNPC.wounds}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Movement</span><span>{generatedNPC.movement}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Fate</span><span>{generatedNPC.fate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Resilience</span><span>{generatedNPC.resilience}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Resolve</span><span>{generatedNPC.resolve}</span>
                        </div>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="bg-wfrp-dark rounded-lg p-4">
                      <h4 className="font-semibold text-wfrp-gold mb-3">Skills</h4>
                      <div className="text-sm space-y-1 text-gray-200">
                        {Object.entries(generatedNPC.skills).map(([skill, value]) => (
                          <div key={skill} className="flex justify-between">
                            <span className="capitalize">{skill.replace(/_/g, ' ')}</span>
                            <span className="font-mono">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Talents & Traits */}
                    <div className="bg-wfrp-dark rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-wfrp-gold">Talents & Traits</h4>
                        <div className="flex items-center space-x-2">
                          <Checkbox 
                            id="show-descriptions"
                            checked={showDescriptions}
                            onCheckedChange={(checked) => setShowDescriptions(!!checked)}
                            className="data-[state=checked]:bg-wfrp-gold data-[state=checked]:border-wfrp-gold"
                          />
                          <label htmlFor="show-descriptions" className="text-xs text-gray-300 cursor-pointer">
                            Show descriptions
                          </label>
                        </div>
                      </div>
                      <div className="space-y-2 text-sm">
                        {/* Display all talents and traits combined with grouping */}
                        {(() => {
                          // Combine talents and traits
                          const allItems = [
                            ...(generatedNPC.talents || []).map(talentOrTraitName => {
                              // First try to find by ID (for talents), then by name (for both talents and traits)
                              const talent = talentsQuery.data?.find(t => t.id === talentOrTraitName || t.name.toLowerCase() === talentOrTraitName.toLowerCase());
                              return {
                                name: talent ? talent.name : talentOrTraitName,
                                type: talent ? 'talent' as const : 'trait' as const,
                                talent: talent
                              };
                            }),
                            ...(generatedNPC.traits || []).map(traitName => ({
                              name: traitName,
                              type: 'trait' as const,
                              talent: undefined
                            }))
                          ];

                          // Group by name and count occurrences
                          const itemCounts = allItems.reduce((acc, item) => {
                            const key = item.name;
                            if (!acc[key]) {
                              acc[key] = { ...item, count: 0 };
                            }
                            acc[key].count += 1;
                            return acc;
                          }, {} as Record<string, { name: string; type: 'talent' | 'trait'; talent?: any; count: number }>);

                          return Object.entries(itemCounts).map(([name, item]) => (
                            <div key={`${item.type}-${name}`}>
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-gray-200">{item.name}</span>
                                {item.count > 1 && (
                                  <Badge className="text-xs bg-wfrp-burgundy text-white">
                                    ×{item.count}
                                  </Badge>
                                )}
                              </div>
                              {showDescriptions && (
                                <TalentTraitDescription 
                                  name={item.name}
                                  talent={item.talent}
                                  getTraitDescription={getTraitDescription}
                                />
                              )}
                            </div>
                          ));
                        })()}
                        {generatedNPC.customTalents && generatedNPC.customTalents.map((talent) => (
                          <div key={talent.id}>
                            <p className="font-medium flex items-center gap-2 text-gray-200">
                              {talent.name}
                              <Badge className="text-xs bg-wfrp-burgundy text-white">Custom</Badge>
                            </p>
                            {showDescriptions && (
                              <p className="text-xs text-gray-300 ml-4">{talent.description}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                      <Button 
                        onClick={handleExportNPC}
                        className="w-full bg-wfrp-success hover:bg-green-700 text-white"
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Export NPC
                      </Button>
                      <Button 
                        onClick={handleCopyToClipboard}
                        className="w-full bg-wfrp-burgundy hover:bg-red-800 text-white"
                      >
                        <Copy className="mr-2 h-4 w-4" />
                        Copy to Clipboard
                      </Button>
                      <Button 
                        onClick={handleClearAll}
                        variant="outline"
                        className="w-full bg-wfrp-border hover:bg-gray-600 text-white border-wfrp-border"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Clear & Start Over
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-300">
                    <Dice1 className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <p>Select a species template to generate an NPC</p>
                    <p className="text-sm text-gray-400 mt-2">Careers are optional!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Trait Variant Selection Dialog */}
      <Dialog open={showTraitVariantDialog} onOpenChange={setShowTraitVariantDialog}>
        <DialogContent className="max-w-md bg-wfrp-panel border-wfrp-border">
          <DialogHeader>
            <DialogTitle className="text-wfrp-text">Select {selectedTraitForVariant} Variant</DialogTitle>
            <DialogDescription className="text-gray-300">
              Choose the specific variant of {selectedTraitForVariant} to add to your NPC.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-3">
            {getTraitVariants(selectedTraitForVariant).map((variant) => (
              <Button
                key={variant}
                variant="outline"
                className="w-full justify-start border-wfrp-border text-gray-200 hover:border-wfrp-gold hover:bg-wfrp-gold hover:text-wfrp-dark"
                onClick={() => handleSelectTraitVariant(variant)}
              >
                {variant}
              </Button>
            ))}
          </div>
          
          <div className="flex justify-end pt-4">
            <Button
              variant="outline"
              onClick={() => setShowTraitVariantDialog(false)}
              className="border-wfrp-border text-gray-300 hover:bg-gray-600"
            >
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
