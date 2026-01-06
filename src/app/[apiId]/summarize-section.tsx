'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { handleSummarizeApi } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Zap } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const initialState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Zap className="mr-2 h-4 w-4" />
      )}
      Summarize with AI
    </Button>
  );
}

type SummarizeSectionProps = {
  documentation: string;
};

export function SummarizeSection({ documentation }: SummarizeSectionProps) {
  const [state, formAction] = useActionState(handleSummarizeApi, initialState);

  return (
    <Card>
      <CardHeader>
        <CardTitle>API Simulation & Documentation</CardTitle>
        <CardDescription>
          Below is a sample of the API's documentation. Use the AI to get a quick summary.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg bg-slate-900 p-4 text-sm text-slate-50 overflow-x-auto">
          <pre>
            <code>{documentation.trim()}</code>
          </pre>
        </div>

        <form action={formAction}>
          <input type="hidden" name="documentation" value={documentation} />
          <SubmitButton />
        </form>

        {state.error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
            </Alert>
        )}

        {state.result && (
          <div className="space-y-2 rounded-lg border bg-secondary/50 p-4">
            <h3 className="font-semibold text-foreground">AI Summary</h3>
            <div className="prose prose-sm max-w-none text-foreground">
                <p>{state.result.summary}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
