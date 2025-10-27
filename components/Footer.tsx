import React from 'react';
import Link from 'next/link';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-card-border bg-card-bg">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              <span className="neon-text-cyan">BUPPAN</span>{' '}
              <span className="neon-text-blue">MOBILE</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              仕入れの相棒。音声込みで"使うぶんだけ"に最適化。<br />
              1GB/月880円から、100GB目安まで。
            </p>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">法定表記</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/legal/tokushoho" className="text-gray-400 hover:text-neon-cyan transition-colors">
                  特定商取引法に基づく表記
                </Link>
              </li>
              <li>
                <Link href="/legal/telecom" className="text-gray-400 hover:text-neon-cyan transition-colors">
                  電気通信事業法表示
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="text-gray-400 hover:text-neon-cyan transition-colors">
                  利用規約
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="text-gray-400 hover:text-neon-cyan transition-colors">
                  プライバシーポリシー
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">ナビゲーション</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#pricing" className="text-gray-400 hover:text-neon-blue transition-colors">
                  料金プラン
                </a>
              </li>
              <li>
                <a href="#faq" className="text-gray-400 hover:text-neon-blue transition-colors">
                  よくある質問
                </a>
              </li>
              <li>
                <Link href="/apply" className="text-gray-400 hover:text-neon-blue transition-colors">
                  お申し込み
                </Link>
              </li>
              <li>
                <Link href="/mypage" className="text-gray-400 hover:text-neon-blue transition-colors">
                  マイページ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-card-border pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} BUPPAN MOBILE（合同会社ピーチ運営）. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
