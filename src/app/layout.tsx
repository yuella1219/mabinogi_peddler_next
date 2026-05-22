import type { Metadata } from 'next';
import { AppShell } from './app-shell';
import '../assets/css/styles.css';

export const metadata: Metadata = {
  title: '마비노기 보부상 - 걸어서 에린 속으로',
  description: '마비노기 교역 NPC 상점과 이동 경로를 확인하는 보부상 도우미입니다.',
  icons: {
    icon: '/mabinogi_peddler_next/img/icon/gold-plated-pine-con.png',
    apple: '/mabinogi_peddler_next/logo192.png',
  },
  manifest: '/mabinogi_peddler_next/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <div id="root">
          <AppShell>{children}</AppShell>
        </div>
      </body>
    </html>
  );
}
