import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { ApiInfo } from '@/lib/api-data';
import { ArrowRight } from 'lucide-react';

type ApiCardProps = {
  api: ApiInfo;
};

export function ApiCard({ api }: ApiCardProps) {
  return (
    <Link href={`/${api.id}`} className="group">
      <Card className="h-full flex flex-col transition-all duration-200 group-hover:border-primary group-hover:shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-lg">
              <api.icon className="w-6 h-6 text-primary" />
            </div>
            <CardTitle className="font-headline">{api.name}</CardTitle>
          </div>
          <CardDescription className="pt-4">{api.description}</CardDescription>
        </CardHeader>
        <CardFooter className="mt-auto">
          <Button variant="ghost" size="sm" className="text-primary group-hover:translate-x-1 transition-transform">
            <span>Explore API</span>
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
