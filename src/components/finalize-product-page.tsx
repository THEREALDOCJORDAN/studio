'use client';
import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const collections = ['ALKAMI', "CALI DIVA'S CLUB", 'SKID ROW JOE'];

export function FinalizeProductPage() {
  const router = useRouter();

  const handleAddToCollection = () => {
    // Logic to add to collection
    router.push('/product-design'); // Or a confirmation page
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader title="Finalize Product" showBack />
      <main className="flex-1 p-4 sm:p-6">
        <div className="mx-auto max-w-2xl space-y-8">
          <Card>
            <CardContent className="p-0">
              <div className="relative aspect-[3/4] w-full rounded-t-lg bg-muted overflow-hidden">
                <Image src="https://picsum.photos/600/800" alt="Final Product" fill className="object-cover" data-ai-hint="male model clothing"/>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <div>
              <Label htmlFor="sku" className="text-muted-foreground">SKU: 1234567890</Label>
            </div>
            <div>
              <Label htmlFor="product-name">Product Name</Label>
              <Input id="product-name" placeholder="Enter product name" />
            </div>
            <div>
              <Label htmlFor="price">Price</Label>
              <Input id="price" type="number" placeholder="Enter price" />
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Collection</CardTitle>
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

          <Button className="w-full" onClick={handleAddToCollection}>
            Add to Collection
          </Button>
        </div>
      </main>
    </div>
  );
}
