'use client';

import React, { useState } from 'react';
import { Card } from './Card';

const standardPlans = [
  { capacity: '1GB', price: '¥880', note: '音声＋SMS込み', limit: '100MB/3日で制御', highlight: true },
  { capacity: '3GB', price: '¥1,680', note: '500MB/3日で制御', limit: '500MB/3日で制御' },
  { capacity: '7.5GB', price: '¥2,280', note: '1GB/3日で制御', limit: '1GB/3日で制御' },
  { capacity: '10GB', price: '¥2,780', note: '1.5GB/3日で制御', limit: '1.5GB/3日で制御' },
  { capacity: '20GB', price: '¥3,580', note: '3GB/3日で制御', limit: '3GB/3日で制御' },
  { capacity: '100GB目安', price: '¥4,580', note: '10GB/3日で制御', limit: '10GB/3日で制御' },
];

const bulkPlans = [
  { capacity: '1GB', price: '¥780', note: '音声＋SMS込み', limit: '100MB/3日で制御', highlight: true },
  { capacity: '3GB', price: '¥1,580', note: '500MB/3日で制御', limit: '500MB/3日で制御' },
  { capacity: '7.5GB', price: '¥2,180', note: '1GB/3日で制御', limit: '1GB/3日で制御' },
  { capacity: '10GB', price: '¥2,680', note: '1.5GB/3日で制御', limit: '1.5GB/3日で制御' },
  { capacity: '20GB', price: '¥3,480', note: '3GB/3日で制御', limit: '3GB/3日で制御' },
  { capacity: '100GB目安', price: '¥4,480', note: '10GB/3日で制御', limit: '10GB/3日で制御' },
];

export const PricingTable: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'standard' | 'bulk'>('standard');

  const currentPlans = activeTab === 'standard' ? standardPlans : bulkPlans;

  return (
    <section className="py-20 px-4 relative" id="pricing">
      {/* Background image */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: 'url(/sim-card-4475678.jpg)' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-block bg-gradient-to-b from-background/80 via-background/90 to-transparent py-4 md:py-6 px-4 md:px-8 rounded-3xl">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-2 md:mb-4">
              <span className="neon-text-cyan">料金プラン</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base md:text-lg">
              全プラン音声＋SMS込み・<br className="sm:hidden" />税込価格
            </p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex justify-center mb-8 md:mb-12">
          <div className="inline-flex flex-col sm:flex-row bg-card-bg rounded-2xl p-2 border-2 border-card-border w-full max-w-md sm:max-w-none sm:w-auto">
            <button
              onClick={() => setActiveTab('standard')}
              className={`px-4 sm:px-6 md:px-8 py-2 sm:py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 ${
                activeTab === 'standard'
                  ? 'bg-gradient-to-r from-neon-cyan to-neon-blue text-background shadow-[0_0_20px_rgba(0,217,255,0.5)]'
                  : 'text-gray-400 hover:text-foreground'
              }`}
            >
              標準プラン
            </button>
            <button
              onClick={() => setActiveTab('bulk')}
              className={`px-4 sm:px-6 md:px-8 py-2 sm:py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 mt-2 sm:mt-0 ${
                activeTab === 'bulk'
                  ? 'bg-gradient-to-r from-neon-cyan to-neon-blue text-background shadow-[0_0_20px_rgba(0,217,255,0.5)]'
                  : 'text-gray-400 hover:text-foreground'
              }`}
            >
              100回線以上<br className="sm:hidden" />（継続）専用
            </button>
          </div>
        </div>

        {/* Plan description */}
        <div className="text-center mb-8 max-w-3xl mx-auto px-2">
          {activeTab === 'bulk' && (
            <div className="bg-neon-blue/10 border border-neon-blue rounded-2xl p-3 sm:p-4 mb-8">
              <p className="text-neon-blue font-semibold text-sm sm:text-base">
                条件：継続利用＆<br className="sm:hidden" />毎月100回線以上の<br className="sm:hidden" />ご契約<br className="sm:hidden" />（法人/代理店向け）
              </p>
              <p className="text-gray-400 text-xs sm:text-sm mt-2">
                価格ルール：<br className="sm:hidden" />標準価格から<br className="sm:hidden" />税込100円引き<br className="sm:hidden" />（各容量一律）
              </p>
            </div>
          )}
        </div>

        {/* Price grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {currentPlans.map((plan, index) => (
            <Card key={index} glow={plan.highlight}>
              <div className="text-center">
                {plan.highlight && (
                  <div className="bg-gradient-to-r from-neon-cyan to-neon-blue text-background text-sm font-bold px-4 py-1 rounded-full inline-block mb-4">
                    おすすめ
                  </div>
                )}
                <div className="text-gray-400 text-sm mb-2">{plan.capacity}</div>
                <div className={`text-5xl font-bold mb-4 ${plan.highlight ? 'neon-text-cyan' : 'text-foreground'}`}>
                  {plan.price}
                </div>
                <div className="text-gray-400 text-sm mb-4">{plan.note}</div>
                <div className="border-t border-card-border pt-4">
                  <div className="text-xs text-gray-500">{plan.limit}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional info */}
        <Card className="max-w-4xl mx-auto">
          <div className="space-y-4 text-sm text-gray-400">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-neon-cyan font-semibold mb-2">追加データ（都度チャージ）</h4>
                <ul className="space-y-1">
                  <li>500MB：<span className="text-foreground font-semibold">¥770</span></li>
                  <li>1GB：<span className="text-foreground font-semibold">¥1,320</span></li>
                </ul>
              </div>
              <div>
                <h4 className="text-neon-blue font-semibold mb-2">通話料金</h4>
                <ul className="space-y-1">
                  <li>従量：<span className="text-foreground font-semibold">¥11/30秒</span></li>
                  <li className="text-xs">(対象外：0570／0180／104／衛星系)</li>
                </ul>
              </div>
            </div>
            <div>
              <h4 className="text-neon-light-blue font-semibold mb-2">定額通話オプション（任意）</h4>
              <ul className="space-y-1">
                <li>5分かけ放題：<span className="text-foreground font-semibold">¥660/月</span></li>
                <li>10分かけ放題：<span className="text-foreground font-semibold">¥880/月</span></li>
                <li>完全かけ放題：<span className="text-foreground font-semibold">¥2,200/月</span> (1通話120分で自動終了)</li>
              </ul>
            </div>
            <div>
              <h4 className="text-neon-cyan font-semibold mb-2">初回費用：3ヶ月パック</h4>
              <ul className="space-y-1">
                <li>50回線以上：<span className="text-foreground font-semibold">¥4,200/回線</span>（3ヶ月分・登録/個別配送込み）</li>
                <li>50回線未満：<span className="text-foreground font-semibold">¥4,600/回線</span>（3ヶ月分・登録/個別配送込み）</li>
              </ul>
            </div>
            <div className="border-t border-card-border pt-4 mt-4">
              <p className="text-xs text-gray-500">
                ※ 「100GB」は厳密な月間容量ではなく"10GB/3日で速度制御"の目安表記です（3日で上限到達時は当該期間256kbpsに制御）<br />
                ※ ユニバーサルサービス料2円/月、電話リレーサービス料1円/月を別途ご請求<br />
                ※ 従量通話の請求はご利用月の翌々月に合算<br />
                ※ 申込初月・解約月の日割り無し（オプション含む）
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
