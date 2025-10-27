import Link from 'next/link';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: '特定商取引法に基づく表記 - BUPPAN MOBILE',
  description: 'BUPPAN MOBILEの特定商取引法に基づく表記',
};

export default function TokushohoPage() {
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
          特定商取引法に基づく表記
        </h1>

        <div className="bg-card-bg rounded-3xl p-8 border-2 border-card-border space-y-6">
          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">販売業者</h2>
            <p className="text-gray-300">合同会社ピーチ（BUPPAN MOBILE運営）</p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">代表責任者</h2>
            <p className="text-gray-300">宮崎 忍</p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">所在地</h2>
            <p className="text-gray-300">〒290-0242 千葉県市原市荻作530-4</p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">電話番号</h2>
            <p className="text-gray-300">090-5997-2623</p>
            <p className="text-sm text-gray-500 mt-1">平日10:00-18:00</p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">メールアドレス</h2>
            <p className="text-gray-300">peach.2023.7.19@gmail.com</p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">販売価格</h2>
            <p className="text-gray-300">各プラン料金表に記載（税込）</p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">商品代金以外の必要料金</h2>
            <p className="text-gray-300">
              ユニバーサルサービス料/電話リレーサービス料、追加データ、従量通話、各種オプション、振込手数料（銀行振込の場合）
            </p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">申込方法</h2>
            <p className="text-gray-300">Web（オンライン申込）</p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">支払方法</h2>
            <p className="text-gray-300">銀行振込（請求書対応可）／クレジットカード</p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">支払時期</h2>
            <p className="text-gray-300">月末締め翌月請求（従量分は翌々月合算）</p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">引き渡し時期</h2>
            <p className="text-gray-300">
              物理SIMは申込後1-5営業日で発送、到着後の開通手続で利用開始／eSIMは審査完了後プロファイル交付
            </p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">返品・交換・解約</h2>
            <p className="text-gray-300">
              通信サービスの性質上、開通後の返品不可。不良SIMは再発行（手数料あり）。解約金なし（当月解約は月末、日割なし）
            </p>
          </div>

          <div className="border-b border-card-border pb-4">
            <h2 className="text-neon-magenta font-semibold mb-2">役務提供条件</h2>
            <p className="text-gray-300">
              電波状況・設備保守・天災等により一時的に利用できない場合あり
            </p>
          </div>

          <div>
            <h2 className="text-neon-magenta font-semibold mb-2">クーリング・オフ</h2>
            <p className="text-gray-300">
              適用外（通信役務・通信販売における適用除外のため）
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
