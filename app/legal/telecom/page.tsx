import Link from 'next/link';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: '電気通信事業法表示 - BUPPAN MOBILE',
  description: 'BUPPAN MOBILEの電気通信事業法に基づく表示',
};

export default function TelecomPage() {
  return (
    <main className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link
          href="/"
          className="inline-flex items-center text-neon-cyan hover:text-neon-magenta transition-colors mb-8"
        >
          <svg className="w-5 h-5 mr-2" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          トップページに戻る
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold mb-8 neon-text-cyan">
          電気通信事業法表示
        </h1>

        <div className="bg-card-bg rounded-3xl p-8 border-2 border-card-border space-y-6">
          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">電気通信事業者</h2>
            <p className="text-gray-300">合同会社ピーチ</p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">届出番号</h2>
            <p className="text-gray-300">A-07-22969</p>
            <p className="text-sm text-gray-400 mt-1">届出年月日：令和7年10月6日</p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">受理通知</h2>
            <p className="text-gray-300 mb-4">
              受理通知のスキャン画像を本ページに掲載（誤記防止のため）
            </p>
            <div className="bg-background/50 rounded-2xl p-4 border border-card-border">
              <a href="/20251022133036857.pdf" target="_blank" rel="noopener noreferrer" className="block hover:opacity-80 transition-opacity">
                <p className="text-neon-cyan text-sm mb-2 text-center">※ 受理通知画像（クリックでPDF表示）</p>
              </a>
            </div>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">提供区域</h2>
            <p className="text-gray-300">日本国内（ドコモ網の提供エリアに準拠）</p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">緊急通報</h2>
            <p className="text-gray-300">110/118/119 発信可能</p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">通話定額の対象外番号</h2>
            <p className="text-gray-300">0570／0180／104／衛星系</p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">フェアユース（速度制御）</h2>
            <p className="text-gray-300">
              各プランの3日合計上限超過時は当該期間256kbpsに制御
            </p>
            <div className="mt-4 space-y-2 text-sm text-gray-400">
              <div className="flex justify-between">
                <span>1GB:</span>
                <span>100MB/3日で制御</span>
              </div>
              <div className="flex justify-between">
                <span>3GB:</span>
                <span>500MB/3日で制御</span>
              </div>
              <div className="flex justify-between">
                <span>7.5GB:</span>
                <span>1GB/3日で制御</span>
              </div>
              <div className="flex justify-between">
                <span>10GB:</span>
                <span>1.5GB/3日で制御</span>
              </div>
              <div className="flex justify-between">
                <span>20GB:</span>
                <span>3GB/3日で制御</span>
              </div>
              <div className="flex justify-between">
                <span>100GB目安:</span>
                <span>10GB/3日で制御</span>
              </div>
            </div>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">ネットワーク</h2>
            <p className="text-gray-300">NTTドコモ網系MVNO</p>
            <p className="text-sm text-gray-400 mt-2">
              速度：ベストエフォート（下り最大375Mbps／上り最大50Mbps想定）
            </p>
          </div>

          <div>
            <h2 className="text-neon-magenta font-semibold mb-2">テザリング</h2>
            <p className="text-gray-300">可能（端末仕様に依存）</p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
