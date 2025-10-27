import Link from 'next/link';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: '利用規約 - BUPPAN MOBILE',
  description: 'BUPPAN MOBILEの利用規約',
};

export default function TermsPage() {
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
          BUPPAN MOBILE 利用規約
        </h1>

        <div className="bg-card-bg rounded-3xl p-8 border-2 border-card-border space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">第1条（適用範囲）</h2>
            <p className="text-gray-300 leading-relaxed">
              本規約は、合同会社ピーチ（以下「当社」といいます）が提供するBUPPAN MOBILE（以下「本サービス」といいます）の利用に関する条件を定めるものです。
              本サービスを利用する全てのお客様（以下「利用者」といいます）に適用されます。
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">第2条（サービス内容）</h2>
            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>
                本サービスは、NTTドコモ網系MVNOを利用した移動体通信サービスです。以下のサービスを提供します：
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>音声通話サービス</li>
                <li>SMSサービス</li>
                <li>データ通信サービス</li>
                <li>その他付随するサービス</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">第3条（申込と契約）</h2>
            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>1. 本サービスの利用を希望する方は、当社所定の方法で申し込みを行うものとします。</p>
              <p>2. 個人のお客様は最大5回線まで契約可能です。</p>
              <p>3. 法人のお客様で20回線以上のお申込は、別途審査が必要となります。</p>
              <p>4. 当社は、申込内容を審査の上、承諾の可否を決定します。</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">第4条（料金）</h2>
            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>1. 利用者は、当社所定の料金を支払うものとします。</p>
              <p>2. 初回申込時は3ヶ月パック料金が適用されます。</p>
              <p>3. 月額基本料は月次請求、従量通話料等は翌々月に合算して請求します。</p>
              <p>4. 申込初月・解約月の日割り計算は行いません。</p>
              <p>5. ユニバーサルサービス料、電話リレーサービス料を別途請求します。</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">第5条（速度制御）</h2>
            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>
                各プランには3日間の通信量上限が設定されており、上限を超過した場合は当該期間中、通信速度を256kbpsに制御します。
                詳細は料金表をご確認ください。
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">第6条（禁止事項）</h2>
            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>利用者は、本サービスの利用にあたり、以下の行為を行ってはなりません：</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>法令に違反する行為</li>
                <li>公序良俗に反する行為</li>
                <li>当社または第三者の権利を侵害する行為</li>
                <li>ネットワークに過度な負荷をかける行為</li>
                <li>本サービスの運営を妨害する行為</li>
                <li>その他、当社が不適切と判断する行為</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">第7条（解約）</h2>
            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>1. 利用者は、マイページから当月解約申請を行うことで、当月末に解約できます。</p>
              <p>2. 解約金は発生しません。</p>
              <p>3. MNP転出手数料は無料です。</p>
              <p>4. 初回3ヶ月パックの返金は行いません。</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">第8条（免責事項）</h2>
            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>1. 当社は、以下の事由による本サービスの中断・停止について責任を負いません：</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>電波状況による通信障害</li>
                <li>設備の保守・点検</li>
                <li>天災地変等の不可抗力</li>
                <li>その他やむを得ない事由</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">第9条（個人情報の取扱い）</h2>
            <div className="text-gray-300 leading-relaxed">
              <p>
                当社は、利用者の個人情報を当社プライバシーポリシーに従って適切に取り扱います。
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">第10条（規約の変更）</h2>
            <div className="text-gray-300 leading-relaxed">
              <p>
                当社は、必要に応じて本規約を変更できるものとします。変更後の規約は、当社ウェブサイトに掲載した時点で効力を生じます。
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neon-magenta mb-4">第11条（準拠法・管轄裁判所）</h2>
            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>1. 本規約の準拠法は日本法とします。</p>
              <p>2. 本サービスに関する一切の紛争については、東京地方裁判所を第一審の専属的合意管轄裁判所とします。</p>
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
