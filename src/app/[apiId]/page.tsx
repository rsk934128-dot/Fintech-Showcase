import { notFound } from 'next/navigation';
import { apiData, type ApiInfo } from '@/lib/api-data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ExplainSection } from './explain-section';
import { SummarizeSection } from './summarize-section';

type ApiDetailPageProps = {
  params: {
    apiId: string;
  };
};

export default function ApiDetailPage({ params }: ApiDetailPageProps) {
  const api = apiData.find((a) => a.id === params.apiId);

  if (!api) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Button variant="outline" size="sm" asChild>
        <Link href="/">
          <ArrowLeft className="mr-2 size-4" />
          Back to Dashboard
        </Link>
      </Button>

      <div className="space-y-2">
        <div className="flex items-center gap-4">
          <div className="bg-primary/10 p-3 rounded-lg">
            <api.icon className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-headline font-bold">{api.name}</h1>
        </div>
        <p className="text-lg text-muted-foreground">{api.description}</p>
      </div>

      <Tabs defaultValue="explanation" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="explanation">AI Explanation</TabsTrigger>
          <TabsTrigger value="simulation">API Simulation</TabsTrigger>
        </TabsList>
        <TabsContent value="explanation" className="mt-4">
          <ExplainSection />
        </TabsContent>
        <TabsContent value="simulation" className="mt-4">
          <SummarizeSection documentation={api.documentation} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export function generateStaticParams() {
  return apiData.map((api) => ({
    apiId: api.id,
  }));
}
