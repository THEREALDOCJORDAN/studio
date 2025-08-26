import { Building, ChevronLeft, Menu } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';

type AppHeaderProps = {
  title: string;
  showBack?: boolean;
};

export function AppHeader({ title, showBack = false }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        <div className="flex items-center gap-4">
          {showBack ? (
            <Link href="#" passHref>
              <Button variant="ghost" size="icon" aria-label="Go back">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
          ) : (
            <Link href="/" className="flex items-center gap-2">
                <Building className="h-6 w-6 text-primary" />
                <span className="font-bold">DOC JOIR DANS</span>
            </Link>
          )}
          <h1 className="text-xl font-semibold">{title}</h1>
        </div>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </div>
    </header>
  );
}
