import type { ComponentType, ReactNode } from 'react';
import type { AppProps } from '../context';
import { BriefcaseIcon, ChessIcon, DocIcon, ExplorerIcon, FolderIcon, MailIcon, PdfIcon, TerminalIcon, TrashIcon, type AppIcon } from '../icons';
import { Explorer } from './Explorer';
import { Notepad } from './Notepad';
import { Terminal } from './Terminal';
import { ResumeViewer } from './Resume';
import { Mail } from './Mail';
import { Chess } from './Chess';
import { Archive } from './Archive';

export type AppDef = {
  id: string;
  title: string;
  label: string;
  Icon: AppIcon;
  size: [number, number];
  Component: ComponentType<AppProps>;
  status?: ReactNode;
  single?: boolean;
  desktop?: boolean;
};

export const apps: AppDef[] = [
  { id: 'explorer', title: 'Naman Dadhich - Showcase', label: 'My Showcase', Icon: ExplorerIcon, size: [940, 640], Component: Explorer, single: true, desktop: true },
  { id: 'projects', title: 'Projects', label: 'Projects', Icon: FolderIcon, size: [940, 640], Component: (p) => <Explorer {...p} props={{ page: 'projects' }} />, single: true, desktop: true },
  { id: 'experience', title: 'Experience', label: 'Experience', Icon: BriefcaseIcon, size: [940, 640], Component: (p) => <Explorer {...p} props={{ page: 'experience' }} />, single: true, desktop: true },
  { id: 'welcome', title: 'welcome.txt - Notepad', label: 'welcome.txt', Icon: DocIcon, size: [520, 420], Component: Notepad, single: true, desktop: true },
  { id: 'resume', title: 'Resume.pdf', label: 'Resume.pdf', Icon: PdfIcon, size: [760, 640], Component: ResumeViewer, single: true, desktop: true },
  { id: 'terminal', title: 'nsh - Terminal', label: 'Terminal', Icon: TerminalIcon, size: [700, 440], Component: Terminal, desktop: true },
  { id: 'mail', title: 'New Message', label: 'Contact Me', Icon: MailIcon, size: [560, 500], Component: Mail, single: true, desktop: true },
  { id: 'chess', title: 'Chess - Play Naman', label: 'Chess', Icon: ChessIcon, size: [560, 640], Component: Chess, single: true, desktop: true },
  { id: 'archive', title: 'Old Portfolios', label: 'Old Portfolios', Icon: TrashIcon, size: [520, 360], Component: Archive, single: true, desktop: true },
];

export const appById = (id: string) => apps.find((a) => a.id === id);
