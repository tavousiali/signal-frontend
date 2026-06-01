import { Metadata } from 'next';
import AIAgent from './ai-agent';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'AI Agent',
  description: 'AI Agent',
};

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AIAgent />
    </Suspense>
  );
}
