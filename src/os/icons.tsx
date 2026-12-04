// Hand-drawn pixel-style icons for NamanOS. Each is a 32x32 SVG built from rects.
import type { ReactElement } from 'react';

type IconProps = { size?: number };

const Svg = ({ size = 32, children }: { size?: number; children: React.ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">
    {children}
  </svg>
);

export const ExplorerIcon = ({ size }: IconProps) => (
  <Svg size={size}>
    <rect x="3" y="4" width="26" height="19" fill="#1b1b1b" />
    <rect x="4" y="5" width="24" height="17" fill="#d4d0c8" />
    <rect x="6" y="7" width="20" height="13" fill="#0b6e6e" />
    <rect x="8" y="9" width="7" height="2" fill="#7cf3d0" />
    <rect x="8" y="12" width="12" height="1" fill="#e8fff8" />
    <rect x="8" y="14" width="10" height="1" fill="#e8fff8" />
    <rect x="8" y="16" width="13" height="1" fill="#e8fff8" />
    <rect x="12" y="23" width="8" height="3" fill="#8a8780" />
    <rect x="7" y="26" width="18" height="2" fill="#5f5c56" />
  </Svg>
);

export const FolderIcon = ({ size }: IconProps) => (
  <Svg size={size}>
    <rect x="3" y="7" width="11" height="3" fill="#c79a1f" />
    <rect x="3" y="9" width="26" height="17" fill="#1b1b1b" />
    <rect x="4" y="10" width="24" height="15" fill="#f1c84b" />
    <rect x="4" y="10" width="24" height="2" fill="#ffe28a" />
    <rect x="4" y="23" width="24" height="2" fill="#c79a1f" />
  </Svg>
);

export const DocIcon = ({ size }: IconProps) => (
  <Svg size={size}>
    <rect x="7" y="3" width="18" height="26" fill="#1b1b1b" />
    <rect x="8" y="4" width="16" height="24" fill="#ffffff" />
    <rect x="19" y="4" width="5" height="5" fill="#bdbdbd" />
    <rect x="10" y="10" width="12" height="1" fill="#2a4d9b" />
    <rect x="10" y="13" width="12" height="1" fill="#6b6b6b" />
    <rect x="10" y="15" width="10" height="1" fill="#6b6b6b" />
    <rect x="10" y="17" width="12" height="1" fill="#6b6b6b" />
    <rect x="10" y="19" width="8" height="1" fill="#6b6b6b" />
    <rect x="10" y="22" width="11" height="1" fill="#6b6b6b" />
  </Svg>
);

export const PdfIcon = ({ size }: IconProps) => (
  <Svg size={size}>
    <rect x="7" y="3" width="18" height="26" fill="#1b1b1b" />
    <rect x="8" y="4" width="16" height="24" fill="#ffffff" />
    <rect x="5" y="15" width="18" height="8" fill="#c62828" />
    <rect x="7" y="17" width="2" height="4" fill="#fff" />
    <rect x="9" y="17" width="1" height="2" fill="#fff" />
    <rect x="11" y="17" width="2" height="4" fill="#fff" />
    <rect x="13" y="18" width="1" height="2" fill="#fff" />
    <rect x="15" y="17" width="2" height="4" fill="#fff" />
    <rect x="17" y="17" width="2" height="1" fill="#fff" />
    <rect x="17" y="19" width="1" height="1" fill="#fff" />
    <rect x="10" y="7" width="10" height="1" fill="#6b6b6b" />
    <rect x="10" y="10" width="12" height="1" fill="#6b6b6b" />
    <rect x="10" y="25" width="10" height="1" fill="#6b6b6b" />
  </Svg>
);

export const TerminalIcon = ({ size }: IconProps) => (
  <Svg size={size}>
    <rect x="3" y="5" width="26" height="22" fill="#1b1b1b" />
    <rect x="4" y="6" width="24" height="3" fill="#3a3a3a" />
    <rect x="4" y="9" width="24" height="17" fill="#0a0f0a" />
    <rect x="6" y="12" width="2" height="2" fill="#39ff7a" />
    <rect x="8" y="14" width="2" height="2" fill="#39ff7a" />
    <rect x="6" y="16" width="2" height="2" fill="#39ff7a" />
    <rect x="12" y="17" width="7" height="1" fill="#39ff7a" />
    <rect x="25" y="7" width="2" height="1" fill="#ff5f56" />
  </Svg>
);

export const MailIcon = ({ size }: IconProps) => (
  <Svg size={size}>
    <rect x="3" y="8" width="26" height="17" fill="#1b1b1b" />
    <rect x="4" y="9" width="24" height="15" fill="#fafafa" />
    <rect x="5" y="10" width="2" height="1" fill="#1b1b1b" />
    <rect x="7" y="11" width="2" height="1" fill="#1b1b1b" />
    <rect x="9" y="12" width="2" height="1" fill="#1b1b1b" />
    <rect x="11" y="13" width="2" height="1" fill="#1b1b1b" />
    <rect x="13" y="14" width="2" height="1" fill="#1b1b1b" />
    <rect x="15" y="15" width="2" height="1" fill="#1b1b1b" />
    <rect x="17" y="14" width="2" height="1" fill="#1b1b1b" />
    <rect x="19" y="13" width="2" height="1" fill="#1b1b1b" />
    <rect x="21" y="12" width="2" height="1" fill="#1b1b1b" />
    <rect x="23" y="11" width="2" height="1" fill="#1b1b1b" />
    <rect x="25" y="10" width="2" height="1" fill="#1b1b1b" />
    <rect x="22" y="18" width="5" height="5" fill="#d32f2f" />
  </Svg>
);

export const ChessIcon = ({ size }: IconProps) => (
  <Svg size={size}>
    <rect x="4" y="4" width="24" height="24" fill="#1b1b1b" />
    {[0, 1, 2, 3].map((r) =>
      [0, 1, 2, 3].map((c) => (
        <rect key={`${r}${c}`} x={5 + c * 5.5} y={5 + r * 5.5} width="5.5" height="5.5" fill={(r + c) % 2 ? '#7a4d2b' : '#f0d9b5'} />
      )),
    )}
    <rect x="13" y="9" width="6" height="3" fill="#111" />
    <rect x="11" y="11" width="6" height="3" fill="#111" />
    <rect x="13" y="14" width="5" height="6" fill="#111" />
    <rect x="11" y="20" width="10" height="3" fill="#111" />
    <rect x="17" y="10" width="1" height="1" fill="#fff" />
  </Svg>
);

export const UserIcon = ({ size }: IconProps) => (
  <Svg size={size}>
    <rect x="11" y="4" width="10" height="11" fill="#1b1b1b" />
    <rect x="12" y="5" width="8" height="9" fill="#f2c79b" />
    <rect x="12" y="5" width="8" height="3" fill="#2b1d14" />
    <rect x="14" y="9" width="1" height="1" fill="#1b1b1b" />
    <rect x="17" y="9" width="1" height="1" fill="#1b1b1b" />
    <rect x="6" y="16" width="20" height="12" fill="#1b1b1b" />
    <rect x="7" y="17" width="18" height="11" fill="#2e7d6b" />
    <rect x="14" y="17" width="4" height="3" fill="#f2c79b" />
  </Svg>
);

export const BriefcaseIcon = ({ size }: IconProps) => (
  <Svg size={size}>
    <rect x="11" y="6" width="10" height="5" fill="#1b1b1b" />
    <rect x="13" y="8" width="6" height="3" fill="#d4d0c8" />
    <rect x="3" y="10" width="26" height="17" fill="#1b1b1b" />
    <rect x="4" y="11" width="24" height="15" fill="#8b5a2b" />
    <rect x="4" y="11" width="24" height="5" fill="#a06a35" />
    <rect x="14" y="15" width="4" height="3" fill="#f1c84b" />
  </Svg>
);

export const StarIcon = ({ size }: IconProps) => (
  <Svg size={size}>
    <rect x="14" y="3" width="4" height="6" fill="#f1c84b" />
    <rect x="12" y="9" width="8" height="4" fill="#f1c84b" />
    <rect x="3" y="11" width="26" height="4" fill="#f1c84b" />
    <rect x="7" y="15" width="18" height="4" fill="#f1c84b" />
    <rect x="9" y="19" width="14" height="3" fill="#f1c84b" />
    <rect x="7" y="22" width="6" height="5" fill="#f1c84b" />
    <rect x="19" y="22" width="6" height="5" fill="#f1c84b" />
    <rect x="15" y="12" width="2" height="2" fill="#c79a1f" />
  </Svg>
);

export const TrashIcon = ({ size }: IconProps) => (
  <Svg size={size}>
    <rect x="7" y="6" width="18" height="3" fill="#1b1b1b" />
    <rect x="13" y="4" width="6" height="2" fill="#1b1b1b" />
    <rect x="8" y="9" width="16" height="19" fill="#1b1b1b" />
    <rect x="9" y="10" width="14" height="17" fill="#c7cfd6" />
    <rect x="11" y="12" width="2" height="13" fill="#8a96a1" />
    <rect x="15" y="12" width="2" height="13" fill="#8a96a1" />
    <rect x="19" y="12" width="2" height="13" fill="#8a96a1" />
  </Svg>
);

export const PowerIcon = ({ size }: IconProps) => (
  <Svg size={size}>
    <rect x="15" y="4" width="3" height="11" fill="#c62828" />
    <rect x="9" y="8" width="3" height="3" fill="#c62828" />
    <rect x="21" y="8" width="3" height="3" fill="#c62828" />
    <rect x="6" y="11" width="3" height="9" fill="#c62828" />
    <rect x="24" y="11" width="3" height="9" fill="#c62828" />
    <rect x="9" y="20" width="3" height="4" fill="#c62828" />
    <rect x="21" y="20" width="3" height="4" fill="#c62828" />
    <rect x="12" y="24" width="9" height="3" fill="#c62828" />
  </Svg>
);

export const LogoMark = ({ size = 20 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 20 20" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="0" y="0" width="20" height="20" fill="#111" />
    <rect x="3" y="4" width="3" height="12" fill="#f5a524" />
    <rect x="6" y="6" width="2" height="3" fill="#f5a524" />
    <rect x="8" y="8" width="2" height="3" fill="#f5a524" />
    <rect x="10" y="4" width="3" height="12" fill="#f5a524" />
    <rect x="14" y="13" width="3" height="3" fill="#39d98a" />
  </svg>
);

export type AppIcon = (p: IconProps) => ReactElement;
