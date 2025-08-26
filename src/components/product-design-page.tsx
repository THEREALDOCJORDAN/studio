'use client';
import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const collections = ['ALKAMI', "CALI DIVA'S CLUB", 'SKID ROW JOE'];
const productTypes = [
  { name: 'T-shirts', img: 'https://picsum.photos/200/200' },
  { name: 'Hoodies', img: 'https://picsum.photos/200/200' },
  { name: 'Hats', img: 'https://picsum.photos/200/200' },
  { name: 'Sweatpants', img: 'https://picsum.photos/200/200' },
  { name: 'Jackets', img: 'https://picsum.photos/200/200' },
  { name: 'Accessories', img: 'https://picsum.photos/200/200' },
];
const itemSources = ['Printful', 'In-House', 'Yoycol', 'Other'];

export function ProductDesignPage() {
    const router = useRouter();

    const handleNext = () => {
        router.push('/design-studio');
    }
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader title="Product Design" showBack />
      <main className="flex-1 p-4 sm:p-6">
        <div className="mx-auto max-w-2xl space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Select Collection</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {collections.map((collection) => (
                  <Button key={collection} variant="outline">
                    {collection}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Select Product Type</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {productTypes.map((type) => (
                  <div key={type.name} className="flex flex-col items-center gap-2">
                    <div className="relative aspect-square w-full rounded-lg bg-muted overflow-hidden">
                      <Image src={type.img} alt={type.name} fill className="object-cover" />
                    </div>
                    <span className="text-sm font-medium">{type.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Select Item Source</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <RadioGroup defaultValue="in-house">
                <div className="flex flex-wrap gap-4">
                  {itemSources.map((source) => (
                    <div key={source} className="flex items-center space-x-2">
                       <RadioGroupItem value={source.toLowerCase()} id={source.toLowerCase()} />
                       <Label htmlFor={source.toLowerCase()}>{source}</Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
              <Input placeholder="Specify 'Other'" />
            </CardContent>
          </Card>
          <Button className="w-full" onClick={handleNext}>Next</Button>
        </div>
      </main>
    </div>
  );
}
