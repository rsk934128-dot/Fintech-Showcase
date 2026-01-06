'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { handleExplainApi } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Bot, Loader2, User } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const initialState = {
  result: 'I can explain how this API works. Ask me anything, like "How do I create a payment?" or "What are the security requirements?"',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Ask AI
    </Button>
  );
}

export function ExplainSection() {
  const [state, formAction] = useActionState(handleExplainApi, initialState);

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI-Powered Explanation</CardTitle>
        <CardDescription>
          Have questions about this API? Ask our AI assistant for a clear explanation.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form action={formAction} className="space-y-4">
          <div className="relative">
             <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
             <Textarea
              name="prompt"
              placeholder="e.g., How do I refund a payment?"
              className="pl-10"
              rows={3}
              required
            />
          </div>
          <SubmitButton />
        </form>

        {state.error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
            </Alert>
        )}

        {state.result && (
          <div className="space-y-4 rounded-lg border bg-secondary/50 p-4">
             <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground rounded-full p-2">
                    <Bot className="h-5 w-5" />
                </div>
                <div className="prose prose-sm max-w-none text-foreground pt-1">
                    <p>{state.result}</p>
                </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
