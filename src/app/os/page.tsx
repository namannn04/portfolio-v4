import type { Metadata } from 'next';
import { OsLoader } from '@/components/OsLoader';

export const metadata: Metadata = {
  title: 'NamanOS · Naman Dadhich',
  description: 'The desktop inside the CRT: projects, experience, skills, a terminal and a chess bot.',
};

export default function OsPage() {
  return <OsLoader />;
}
