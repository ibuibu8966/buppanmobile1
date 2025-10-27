import React from 'react';
import { Card } from './Card';

const features = [
  {
    title: '音声通話込み',
    description: '全プラン音声通話＋SMS標準装備。定額オプションも充実。',
    gradient: 'from-neon-cyan to-neon-blue',
  },
  {
    title: '使うぶんだけ最適化',
    description: '自動じゃなく"選べる"設計。1GB〜100GB目安まで、用途に合わせて。',
    gradient: 'from-neon-blue to-neon-light-blue',
  },
  {
    title: '請求シンプル',
    description: '基本料は月次、従量分は翌々月合算。明快な料金体系。',
    gradient: 'from-neon-light-blue to-neon-cyan',
  },
  {
    title: 'MNP転出0円',
    description: '解約金なし、MNP転出手数料も無料。いつでも自由に。',
    gradient: 'from-neon-blue to-neon-cyan',
  },
  {
    title: '法人・大口対応',
    description: '100回線以上の継続利用で全プラン100円引き。',
    gradient: 'from-neon-dark-blue to-neon-blue',
  },
  {
    title: '3ヶ月パック',
    description: '事務手数料込み。50回線以上4,200円/回線、未満4,600円/回線。',
    gradient: 'from-neon-cyan to-neon-blue',
  },
];

export const Features: React.FC = () => {
  return (
    <section className="py-20 px-4 relative">
      {/* Background image */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: 'url(/chuttersnap-BNBA1h-NgdY-unsplash.jpg)' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-b from-background/80 via-background/90 to-transparent py-6 px-8 rounded-3xl">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="neon-text-blue">特徴</span>
            </h2>
            <p className="text-gray-400 text-lg">
              BUPPAN MOBILEが選ばれる理由
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} glow>
              <div className="text-center">
                <h3 className={`text-2xl font-bold mb-3 bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent`}>
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Network info */}
        <Card className="mt-12 max-w-4xl mx-auto">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4 text-neon-cyan">安心のドコモ網系MVNO</h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-400">
              <div>
                <div className="text-neon-blue font-semibold mb-2">提供区域</div>
                <div>日本国内（ドコモ網エリア準拠）</div>
              </div>
              <div>
                <div className="text-neon-cyan font-semibold mb-2">緊急通報</div>
                <div>110/118/119 発信可能</div>
              </div>
              <div>
                <div className="text-neon-light-blue font-semibold mb-2">テザリング</div>
                <div>可能（端末仕様に依存）</div>
              </div>
            </div>
            <div className="mt-6 text-xs text-gray-500">
              速度：ベストエフォート（下り最大375Mbps／上り最大50Mbps想定）
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
