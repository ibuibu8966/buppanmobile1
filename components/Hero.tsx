'use client';

import React from 'react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Background grid effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Neon orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-neon-cyan rounded-full blur-[120px] opacity-20 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-blue rounded-full blur-[120px] opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Logo/Brand */}
        <div className="mb-8 bg-gradient-to-b from-background/60 via-background/80 to-transparent py-8 px-4 rounded-3xl">
          <h1 className="text-6xl md:text-8xl font-bold mb-4">
            <span className="text-neon-cyan" style={{ textShadow: '0 0 10px var(--neon-cyan), 0 0 20px var(--neon-cyan)' }}>BUPPAN</span>{' '}
            <span className="text-neon-blue" style={{ textShadow: '0 0 10px var(--neon-blue), 0 0 20px var(--neon-blue)' }}>MOBILE</span>
          </h1>
        </div>

        {/* Main catchphrase */}
        <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
          仕入れの相棒。<br />
          音声込みで<span className="text-neon-cyan">"使うぶんだけ"</span>に最適化。
        </h2>

        {/* Sub catchphrase */}
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto">
          <span className="text-neon-blue font-semibold">1GB/月880円</span>・音声＋SMS込み。<br />
          重い月は<span className="text-neon-cyan font-semibold">100GB目安（10GB/3日）</span>で使い倒せる。
        </p>

        {/* 3ヶ月パック看板 */}
        <div className="bg-gradient-to-r from-card-bg to-card-bg border-2 border-neon-cyan rounded-3xl p-8 mb-12 max-w-4xl mx-auto neon-glow-cyan">
          <div className="text-sm text-neon-cyan font-semibold mb-3 uppercase tracking-wider">
            事務手数料込み・3ヶ月パック（音声＋SMS）
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-background/50 rounded-2xl p-6 border border-neon-cyan/30">
              <div className="text-gray-400 text-sm mb-2">50回線以上の一括申込</div>
              <div className="text-4xl font-bold text-neon-cyan">¥4,200<span className="text-lg">/回線</span></div>
              <div className="text-gray-400 text-sm mt-2">3ヶ月分・税込</div>
            </div>
            <div className="bg-background/50 rounded-2xl p-6 border border-neon-blue/30">
              <div className="text-gray-400 text-sm mb-2">50回線未満</div>
              <div className="text-4xl font-bold text-neon-blue">¥4,600<span className="text-lg">/回線</span></div>
              <div className="text-gray-400 text-sm mt-2">3ヶ月分・税込</div>
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-400">
            SIM登録・個別配送込み ／ MNP転出0円
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" variant="primary" onClick={() => window.location.href = '/apply?type=new'}>
            新規で申し込む
          </Button>
          <Button size="lg" variant="outline" onClick={() => window.location.href = '/apply?type=mnp'}>
            MNPで申し込む
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 animate-bounce">
          <div className="text-neon-cyan text-sm mb-2">料金プランを見る</div>
        </div>
      </div>
    </section>
  );
};
