import type { Metadata } from 'next';
import { PlayerProvider } from '@/components/player/PlayerProvider';
import './globals.css';

export const metadata: Metadata = {
  title: '沉浸式音乐播放器',
  description: '支持桌面端和移动端的在线音乐播放器',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <PlayerProvider>
          {children}
        </PlayerProvider>
      </body>
    </html>
  );
}
