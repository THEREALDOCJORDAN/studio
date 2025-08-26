'use client';

import type { MaterialSuggestionOutput } from '@/ai/flows/material-suggestion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from './ui/skeleton';
import { Button } from './ui/button';
import { Save, User, Shirt, PlusCircle } from 'lucide-react';
import type { Design } from './stitch-assistant-page';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useState } from 'react';
import { ScrollArea, ScrollBar } from './ui/scroll-area';

type PreviewPanelProps = {
  designUri: string | null;
  refinedDesignUri: string | null;
  materialSuggestions: MaterialSuggestionOutput | null;
  isLoadingRefinement: boolean;
  onSaveDesign: (name: string) => void;
  savedDesigns: Design[];
  onLoadSavedDesign: (design: Design) => void;
};

const models = [
  { src: 'https://picsum.photos/id/1027/400/600', hint: 'fashion model posing' },
  { src: 'https://picsum.photos/id/1005/400/600', hint: 'woman fashion' },
  { src: 'https://picsum.photos/id/64/400/600', hint: 'mannequin clothing' },
  { src: 'https://picsum.photos/id/219/400/600', hint: 'standing pose' },
];

export function PreviewPanel({
  designUri,
  refinedDesignUri,
  materialSuggestions,
  isLoadingRefinement,
  onSaveDesign,
  savedDesigns,
  onLoadSavedDesign,
}: PreviewPanelProps) {
  const [activeTab, setActiveTab] = useState<'original' | 'refined'>('original');
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [designName, setDesignName] = useState('');

  const displayUri = activeTab === 'refined' && refinedDesignUri ? refinedDesignUri : designUri;

  const handleSave = () => {
    if (designName.trim()) {
      onSaveDesign(designName.trim());
      setDesignName('');
      setSaveDialogOpen(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Design Preview</CardTitle>
          <CardDescription>View your design on different models. Use the arrows to switch.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2 lg:w-1/3">
              <Carousel className="w-full">
                <CarouselContent>
                  {models.map((model, index) => (
                    <CarouselItem key={index}>
                      <div className="relative aspect-[2/3] w-full bg-muted rounded-lg overflow-hidden">
                        <Image
                          src={model.src}
                          alt={`Model ${index + 1}`}
                          fill
                          className="object-cover"
                          data-ai-hint={model.hint}
                        />
                        {displayUri && (
                          <Image
                            src={displayUri}
                            alt="Clothing Design"
                            fill
                            className="object-contain"
                            data-ai-hint="clothing design"
                          />
                        )}
                        {!displayUri && !isLoadingRefinement && (
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/10">
                            <Shirt className="h-16 w-16 text-white/50" />
                            <p className="mt-2 text-white/80 font-medium">Upload a design</p>
                          </div>
                        )}
                        {isLoadingRefinement && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                            <Skeleton className="w-full h-full" />
                          </div>
                        )}
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="-left-4" />
                <CarouselNext className="-right-4" />
              </Carousel>
            </div>
            <div className="w-full md:w-1/2 lg:w-2/3 space-y-4">
              {designUri && (
                <div className="flex items-center gap-2">
                  <Button
                    variant={activeTab === 'original' ? 'default' : 'outline'}
                    onClick={() => setActiveTab('original')}
                  >
                    Original Design
                  </Button>
                  <Button
                    variant={activeTab === 'refined' ? 'default' : 'outline'}
                    onClick={() => setActiveTab('refined')}
                    disabled={!refinedDesignUri}
                  >
                    Refined Design
                    {!refinedDesignUri && <Badge variant="secondary" className="ml-2">AI</Badge>}
                  </Button>
                </div>
              )}
              {materialSuggestions && (
                <Card className="bg-background/50">
                  <CardHeader>
                    <CardTitle>Material Suggestions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {materialSuggestions.suggestedMaterials.map((material, i) => (
                        <li key={i} className="text-sm">
                          <span className="font-semibold text-primary">{material}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-sm text-muted-foreground">{materialSuggestions.reasoning}</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
            <DialogTrigger asChild>
              <Button disabled={!displayUri}>
                <Save className="mr-2 h-4 w-4" /> Save Design
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Save Your Design</DialogTitle>
                <DialogDescription>Give your design a name to save it to your collection.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={designName}
                    onChange={(e) => setDesignName(e.target.value)}
                    className="col-span-3"
                    placeholder="e.g., 'My Summer Dress'"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleSave} disabled={!designName.trim()}>
                  Save
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardFooter>
      </Card>

      {savedDesigns.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Saved Designs</CardTitle>
            <CardDescription>Your personal collection. Click to load a design.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea>
              <div className="flex space-x-4 pb-4">
                {savedDesigns.map((design) => (
                  <button
                    key={design.id}
                    className="flex-shrink-0 group"
                    onClick={() => onLoadSavedDesign(design)}
                  >
                    <div className="w-32 h-48 rounded-md overflow-hidden relative border-2 border-transparent group-hover:border-primary transition-all">
                       <Image src={design.dataUri} alt={design.name} fill className="object-cover" />
                    </div>
                    <p className="mt-2 text-sm font-medium text-center truncate w-32">{design.name}</p>
                  </button>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
