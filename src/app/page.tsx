import { apiData } from '@/lib/api-data';
import { ApiCard } from '@/components/api-card';

export default function Home() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight">Mastercard API Hub</h1>
        <p className="text-muted-foreground">Explore our suite of Mastercard APIs and demo platforms.</p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {apiData.map((api) => (
          <ApiCard key={api.id} api={api} />
        ))}
      </div>
    </div>
  );
}
