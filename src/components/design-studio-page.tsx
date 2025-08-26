'use client';
import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export function DesignStudioPage() {
    const router = useRouter();

    const handleCreate = () => {
        router.push('/finalize-product');
    }
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader title="Design Studio" showBack />
      <main className="flex-1 p-4 sm:p-6">
        <div className="mx-auto max-w-2xl space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Product View</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-square w-full rounded-lg bg-muted overflow-hidden">
                <Image src="https://picsum.photos/400/400" alt="T-shirt" fill className="object-contain" data-ai-hint="t-shirt" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Design Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="text">
                <TabsList>
                  <TabsTrigger value="text">Text</TabsTrigger>
                  <TabsTrigger value="image">Image</TabsTrigger>
                  <TabsTrigger value="patterns">Patterns</TabsTrigger>
                  <TabsTrigger value="explore">Explore</TabsTrigger>
                </TabsList>
                <TabsContent value="text" className="pt-4">
                  <Input placeholder="Enter text" />
                </TabsContent>
                <TabsContent value="image" className="pt-4">
                    <Button variant="outline" className="w-full">Upload Image</Button>
                </TabsContent>
                <TabsContent value="patterns" className="pt-4">
                    <p className="text-sm text-muted-foreground">Pattern library coming soon.</p>
                </TabsContent>
                <TabsContent value="explore" className="pt-4">
                    <p className="text-sm text-muted-foreground">Explore designs coming soon.</p>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
          <Button className="w-full" onClick={handleCreate}>Create Product</Button>
        </div>
      </main>
    </div>
  );
}
