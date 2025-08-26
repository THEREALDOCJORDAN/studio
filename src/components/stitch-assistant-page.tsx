'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import type { MaterialSuggestionOutput } from '@/ai/flows/material-suggestion';
import { suggestMaterials as suggestMaterialsFlow } from '@/ai/flows/material-suggestion';
import { refineDesign as refineDesignFlow } from '@/ai/flows/refine-design';
import { DesignPanel } from './design-panel';
import { PreviewPanel } from './preview-panel';

export type Design = {
  id: string;
  name: string;
  dataUri: string;
};

export function StitchAssistantPage() {
  const { toast } = useToast();

  const [activeDesignUri, setActiveDesignUri] = useState<string | null>(null);
  const [refinedDesignUri, setRefinedDesignUri] = useState<string | null>(null);
  const [isRefining, setIsRefining] = useState(false);

  const [materialSuggestions, setMaterialSuggestions] = useState<MaterialSuggestionOutput | null>(null);
  const [isSuggesting, setIsSuggesting] = useState(false);

  const [savedDesigns, setSavedDesigns] = useState<Design[]>([]);

  const handleDesignUpload = (dataUri: string) => {
    setActiveDesignUri(dataUri);
    setRefinedDesignUri(null);
    setMaterialSuggestions(null);
  };

  const handleRefineDesign = async (prompt: string) => {
    if (!activeDesignUri) {
      toast({
        title: 'Error',
        description: 'Please upload a design first.',
        variant: 'destructive',
      });
      return;
    }

    setIsRefining(true);
    setRefinedDesignUri(null);

    try {
      const result = await refineDesignFlow({ designDataUri: activeDesignUri, userInput: prompt });
      if (result.refinedDesign) {
        setRefinedDesignUri(result.refinedDesign);
        toast({
          title: 'Success',
          description: 'Your design has been refined!',
        });
      } else {
        throw new Error('Refined design was not returned.');
      }
    } catch (error) {
      console.error(error);
      toast({
        title: 'Refinement Failed',
        description: 'Could not refine the design. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsRefining(false);
    }
  };

  const handleSuggestMaterials = async (designDescription: string, currentMaterial: string) => {
    setIsSuggesting(true);
    setMaterialSuggestions(null);

    try {
      const result = await suggestMaterialsFlow({ designDescription, currentMaterial });
      setMaterialSuggestions(result);
      toast({
        title: 'Suggestions Ready',
        description: 'New material ideas have been generated.',
      });
    } catch (error) {
      console.error(error);
      toast({
        title: 'Suggestion Failed',
        description: 'Could not generate material suggestions. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const handleSaveDesign = (name: string) => {
    const designToSave = refinedDesignUri || activeDesignUri;
    if (!designToSave) {
      toast({
        title: 'Error',
        description: 'No active design to save.',
        variant: 'destructive',
      });
      return;
    }
    const newDesign: Design = {
      id: new Date().toISOString(),
      name,
      dataUri: designToSave,
    };
    setSavedDesigns((prev) => [...prev, newDesign]);
    toast({
      title: 'Design Saved',
      description: `"${name}" has been added to your designs.`,
    });
  };

  const loadSavedDesign = (design: Design) => {
    setActiveDesignUri(design.dataUri);
    setRefinedDesignUri(null);
    setMaterialSuggestions(null);
     toast({
      title: 'Design Loaded',
      description: `Now viewing "${design.name}".`,
    });
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 xl:col-span-3">
          <DesignPanel
            onDesignUpload={handleDesignUpload}
            onRefine={handleRefineDesign}
            onSuggestMaterials={handleSuggestMaterials}
            isDesignLoaded={!!activeDesignUri}
            isRefining={isRefining}
            isSuggesting={isSuggesting}
          />
        </div>
        <div className="lg:col-span-8 xl:col-span-9">
          <PreviewPanel
            designUri={activeDesignUri}
            refinedDesignUri={refinedDesignUri}
            materialSuggestions={materialSuggestions}
            isLoadingRefinement={isRefining}
            onSaveDesign={handleSaveDesign}
            savedDesigns={savedDesigns}
            onLoadSavedDesign={loadSavedDesign}
          />
        </div>
      </div>
    </div>
  );
}
