import { AppHeader } from '@/components/app-header';
import { StitchAssistantPage } from '@/components/stitch-assistant-page';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1">
        <StitchAssistantPage />
      </main>
    </div>
  );
}
