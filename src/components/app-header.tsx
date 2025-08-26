import { Scissors } from 'lucide-react';
import { Button } from './ui/button';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <Scissors className="h-6 w-6 text-primary" />
          <span className="ml-2 text-xl font-bold font-headline">Stitch Assistant</span>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="ghost" disabled>
            My Designs
          </Button>
          <Button variant="ghost" disabled>
            Profile
          </Button>
        </div>
      </div>
    </header>
  );
}
