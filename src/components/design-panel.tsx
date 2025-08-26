'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { UploadCloud, WandSparkles, Beaker } from 'lucide-react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Icons } from '@/components/icons';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import React, { useRef } from 'react';

type DesignPanelProps = {
  onDesignUpload: (dataUri: string) => void;
  onRefine: (prompt: string) => Promise<void>;
  onSuggestMaterials: (description: string, material: string) => Promise<void>;
  isDesignLoaded: boolean;
  isRefining: boolean;
  isSuggesting: boolean;
};

const materialFormSchema = z.object({
  designDescription: z.string().min(10, 'Please provide a more detailed description.'),
  currentMaterial: z.string().min(2, 'Please enter a material.'),
});

const refineFormSchema = z.object({
  prompt: z.string().min(5, 'Please provide more detail for refinement.'),
});

export function DesignPanel({
  onDesignUpload,
  onRefine,
  onSuggestMaterials,
  isDesignLoaded,
  isRefining,
  isSuggesting,
}: DesignPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const materialForm = useForm<z.infer<typeof materialFormSchema>>({
    resolver: zodResolver(materialFormSchema),
    defaultValues: { designDescription: '', currentMaterial: '' },
  });

  const refineForm = useForm<z.infer<typeof refineFormSchema>>({
    resolver: zodResolver(refineFormSchema),
    defaultValues: { prompt: '' },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        onDesignUpload(loadEvent.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRefineSubmit = (data: z.infer<typeof refineFormSchema>) => {
    onRefine(data.prompt);
  };

  const handleMaterialSubmit = (data: z.infer<typeof materialFormSchema>) => {
    onSuggestMaterials(data.designDescription, data.currentMaterial);
  };

  return (
    <Card className="sticky top-20">
      <CardContent className="p-4">
        <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-lg font-semibold">
              <div className="flex items-center gap-3">
                <UploadCloud className="h-5 w-5 text-primary" /> Upload Design
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <Input type="file" accept="image/*" onChange={handleFileChange} className="hidden" ref={fileInputRef} />
              <Button onClick={() => fileInputRef.current?.click()} className="w-full">
                <UploadCloud className="mr-2 h-4 w-4" /> Choose an Image
              </Button>
              <p className="text-xs text-muted-foreground mt-2 text-center">Upload a PNG or JPG of your design.</p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger className="text-lg font-semibold" disabled={!isDesignLoaded}>
              <div className="flex items-center gap-3">
                <WandSparkles className="h-5 w-5 text-primary" /> Refine with AI
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <Form {...refineForm}>
                <form onSubmit={refineForm.handleSubmit(handleRefineSubmit)} className="space-y-4">
                  <FormField
                    control={refineForm.control}
                    name="prompt"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Refinement Instructions</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="e.g., 'Make the sleeves longer and add a floral pattern'"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isRefining} className="w-full">
                    {isRefining ? <Icons.spinner className="mr-2" /> : <WandSparkles className="mr-2 h-4 w-4" />}
                    Refine Design
                  </Button>
                </form>
              </Form>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="border-b-0">
            <AccordionTrigger className="text-lg font-semibold">
              <div className="flex items-center gap-3">
                <Beaker className="h-5 w-5 text-primary" /> Suggest Materials
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <Form {...materialForm}>
                <form onSubmit={materialForm.handleSubmit(handleMaterialSubmit)} className="space-y-4">
                  <FormField
                    control={materialForm.control}
                    name="designDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Design Description</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g., 'A summer dress with a flowing skirt'" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={materialForm.control}
                    name="currentMaterial"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Current Material</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., 'Cotton'" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isSuggesting} className="w-full">
                    {isSuggesting ? <Icons.spinner className="mr-2" /> : <Beaker className="mr-2 h-4 w-4" />}
                    Get Suggestions
                  </Button>
                </form>
              </Form>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
