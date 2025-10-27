import Link from 'next/link';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: 'プライバシーポリシー - BUPPAN MOBILE',
  description: 'BUPPAN MOBILEのプライバシーポリシー',
};

export default function PrivacyPage() {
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
          プライバシーポリシー
        </h1>

        <div className="bg-card-bg rounded-3xl p-8 border-2 border-card-border space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">1. 基本方針</h2>
            <p className="text-gray-300 leading-relaxed">
              合同会社ピーチ（以下「当社」といいます）は、BUPPAN MOBILEサービスの提供にあたり、お客様の個人情報保護の重要性を認識し、
              個人情報の保護に関する法律（以下「個人情報保護法」といいます）その他の関連法令を遵守し、
              お客様の個人情報を適切に取り扱います。
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">2. 個人情報の定義</h2>
            <p className="text-gray-300 leading-relaxed">
              本プライバシーポリシーにおいて「個人情報」とは、個人情報保護法第2条第1項に定義される、
              生存する個人に関する情報であって、当該情報に含まれる氏名、生年月日その他の記述等により
              特定の個人を識別することができるもの（他の情報と容易に照合することができ、それにより特定の個人を識別することができることとなるものを含む）をいいます。
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">3. 収集する個人情報</h2>
            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>当社は、本サービスの提供にあたり、以下の個人情報を収集します：</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>氏名、住所、電話番号、メールアドレス</li>
                <li>生年月日、性別</li>
                <li>本人確認書類の情報</li>
                <li>支払情報（クレジットカード情報、銀行口座情報等）</li>
                <li>通信履歴（通話履歴、データ通信量等）</li>
                <li>位置情報</li>
                <li>Cookie、広告識別子等のデバイス情報</li>
                <li>その他、本サービスの提供に必要な情報</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">4. 個人情報の利用目的</h2>
            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>当社は、収集した個人情報を以下の目的で利用します：</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>本サービスの提供、維持、改善</li>
                <li>本人確認、契約内容の確認</li>
                <li>料金の請求、決済処理</li>
                <li>お客様からのお問い合わせへの対応</li>
                <li>新サービス、キャンペーン等のご案内</li>
                <li>利用状況の分析、統計データの作成</li>
                <li>不正利用の防止、調査</li>
                <li>法令に基づく対応</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">5. 個人情報の第三者提供</h2>
            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>当社は、以下の場合を除き、お客様の個人情報を第三者に提供しません：</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>お客様の同意がある場合</li>
                <li>法令に基づく場合</li>
                <li>人の生命、身体または財産の保護のために必要がある場合</li>
                <li>公衆衛生の向上または児童の健全な育成の推進のために特に必要がある場合</li>
                <li>国の機関等への協力が必要な場合</li>
                <li>業務委託先への提供（適切な監督を行います）</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">6. Cookie・広告識別子の取扱い</h2>
            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>
                当社のウェブサイトでは、お客様の利便性向上のためCookieを使用する場合があります。
                Cookieは、お客様のブラウザを識別するための小さなデータファイルです。
              </p>
              <p>
                また、モバイルアプリケーションにおいて、広告配信等の目的で広告識別子を使用する場合があります。
              </p>
              <p className="mt-2">
                お客様は、ブラウザの設定によりCookieを無効化することができます。
                ただし、Cookieを無効化すると一部のサービスが利用できなくなる場合があります。
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">7. 個人情報の管理</h2>
            <p className="text-gray-300 leading-relaxed">
              当社は、お客様の個人情報を正確かつ最新の内容に保つよう努め、
              不正アクセス、紛失、破壊、改ざん、漏洩等を防止するため、
              必要かつ適切な安全管理措置を講じます。
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">8. 個人情報の開示・訂正・削除</h2>
            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>
                お客様は、当社が保有するお客様の個人情報について、開示、訂正、利用停止、削除を請求することができます。
              </p>
              <p>
                請求される場合は、当社所定の方法でお問い合わせください。
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">9. プライバシーポリシーの変更</h2>
            <p className="text-gray-300 leading-relaxed">
              当社は、法令の変更、社会情勢の変化等に応じて、本プライバシーポリシーを変更することがあります。
              変更後のプライバシーポリシーは、当社ウェブサイトに掲載した時点で効力を生じます。
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">10. お問い合わせ窓口</h2>
            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>個人情報の取扱いに関するお問い合わせは、以下までご連絡ください：</p>
              <div className="bg-background/50 rounded-2xl p-6 border border-card-border mt-4">
                <p className="font-semibold mb-2">合同会社ピーチ</p>
                <p>〒290-0242 千葉県市原市荻作530-4</p>
                <p>電話番号：090-5997-2623（平日10:00-18:00）</p>
                <p>メールアドレス：peach.2023.7.19@gmail.com</p>
              </div>
            </div>
          </section>

          <div className="border-t border-card-border pt-6 mt-8">
            <p className="text-gray-500 text-sm text-right">
              制定日：2025年1月1日（※仮）<br />
              合同会社ピーチ
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
