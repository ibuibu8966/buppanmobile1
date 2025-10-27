'use client';

import React from 'react';
import { Button } from './Button';

export const CTA: React.FC = () => {
  return (
    <section className="py-20 px-4 relative">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-cyan/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-blue rounded-full blur-[150px] opacity-10" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="neon-border-gradient rounded-3xl p-12 text-center bg-card-bg">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="neon-text-cyan">今すぐ</span>
            <span className="text-foreground">始めよう</span>
          </h2>
          <p className="text-xl text-gray-400 mb-8 leading-relaxed">
            仕入れの相棒、BUPPAN MOBILEで<br className="md:hidden" />
            コストを最適化しましょう。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button size="lg" variant="primary" onClick={() => window.location.href = '/apply?type=new'}>
              新規で申し込む
            </Button>
            <Button size="lg" variant="outline" onClick={() => window.location.href = '/apply?type=mnp'}>
              MNPで申し込む
            </Button>
          </div>

          <div className="text-sm text-gray-500">
            申込後1〜5営業日で発送 ／ 解約金なし・MNP転出0円
          </div>
        </div>
      </div>
    </section>
  );
};
