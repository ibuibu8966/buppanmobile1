'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Footer } from '@/components/Footer';

export default function MyPage() {
  // サンプルデータ（実際のアプリではAPIから取得）
  const [userData] = useState({
    phoneNumber: '090-XXXX-XXXX',
    planName: '1GB',
    currentUsage: 450, // MB
    usageLimit: 1000, // MB
    threeDayUsage: 65, // MB
    threeDayLimit: 100, // MB
    voiceMinutes: 15, // 分
    voiceChargeEstimate: 330, // 円
    options: [
      { id: 1, name: '5分かけ放題', price: 660, active: true },
    ],
  });

  const [showMNPDialog, setShowMNPDialog] = useState(false);
  const [showCancelDialog, setShowCancelDialog] = useState(false);

  // データ使用率の計算
  const usagePercent = (userData.currentUsage / userData.usageLimit) * 100;
  const threeDayPercent = (userData.threeDayUsage / userData.threeDayLimit) * 100;

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-neon-cyan hover:text-neon-blue transition-colors mb-4"
          >
            <svg className="w-5 h-5 mr-2" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            トップページに戻る
          </Link>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
            <span className="neon-text-cyan">マイページ</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">電話番号: {userData.phoneNumber}</p>
        </div>

        {/* 利用状況 */}
        <section className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-neon-blue">利用状況</h2>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* 今月のデータ使用量 */}
            <Card glow>
              <h3 className="text-xl font-bold text-neon-cyan mb-4">今月のデータ使用量</h3>
              <div className="mb-4">
                <div className="flex justify-between mb-2 text-sm">
                  <span className="text-gray-400">使用量</span>
                  <span className="text-foreground font-semibold">{userData.currentUsage}MB / {userData.usageLimit}MB</span>
                </div>
                <div className="w-full bg-card-border rounded-full h-4 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-neon-cyan to-neon-blue rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(usagePercent, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">プラン: {userData.planName}</p>
              </div>
            </Card>

            {/* 3日間カウント */}
            <Card glow>
              <h3 className="text-xl font-bold text-neon-cyan mb-4">3日間カウント</h3>
              <div className="mb-4">
                <div className="flex justify-between mb-2 text-sm">
                  <span className="text-gray-400">直近3日間</span>
                  <span className="text-foreground font-semibold">{userData.threeDayUsage}MB / {userData.threeDayLimit}MB</span>
                </div>
                <div className="w-full bg-card-border rounded-full h-4 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      threeDayPercent >= 90
                        ? 'bg-gradient-to-r from-red-500 to-orange-500'
                        : 'bg-gradient-to-r from-neon-cyan to-neon-blue'
                    }`}
                    style={{ width: `${Math.min(threeDayPercent, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {threeDayPercent >= 90 ? '制限まであと少しです' : '速度制限まで余裕があります'}
                </p>
              </div>
            </Card>
          </div>

          {/* 従量通話の概算 */}
          <Card>
            <h3 className="text-xl font-bold text-neon-cyan mb-4">従量通話の概算</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-400 mb-1">今月の通話時間</p>
                <p className="text-2xl font-bold text-foreground">{userData.voiceMinutes}<span className="text-base">分</span></p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">概算請求額（翌々月合算）</p>
                <p className="text-2xl font-bold text-neon-blue">¥{userData.voiceChargeEstimate.toLocaleString()}</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              ※ 従量通話料は11円/30秒で計算されています。実際の請求額は翌々月に合算されます。
            </p>
          </Card>
        </section>

        {/* 追加チャージ購入 */}
        <section className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-neon-blue">追加チャージ購入</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Card>
              <h3 className="text-lg font-bold text-foreground mb-2">500MB</h3>
              <p className="text-3xl font-bold text-neon-cyan mb-4">¥770</p>
              <Button variant="primary" className="w-full">購入する</Button>
            </Card>
            <Card>
              <h3 className="text-lg font-bold text-foreground mb-2">1GB</h3>
              <p className="text-3xl font-bold text-neon-cyan mb-4">¥1,320</p>
              <Button variant="primary" className="w-full">購入する</Button>
            </Card>
          </div>
        </section>

        {/* オプション管理 */}
        <section className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-neon-blue">オプション管理</h2>
          <Card>
            <div className="space-y-4">
              {/* 5分かけ放題 */}
              <div className="flex justify-between items-center pb-4 border-b border-card-border">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">5分かけ放題</h3>
                  <p className="text-sm text-gray-400">¥660/月</p>
                </div>
                <Button
                  variant={userData.options.find(o => o.id === 1)?.active ? 'outline' : 'primary'}
                  size="md"
                >
                  {userData.options.find(o => o.id === 1)?.active ? '解除' : '追加'}
                </Button>
              </div>

              {/* 10分かけ放題 */}
              <div className="flex justify-between items-center pb-4 border-b border-card-border">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">10分かけ放題</h3>
                  <p className="text-sm text-gray-400">¥880/月</p>
                </div>
                <Button variant="primary" size="md">追加</Button>
              </div>

              {/* 完全かけ放題 */}
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">完全かけ放題</h3>
                  <p className="text-sm text-gray-400">¥2,200/月（1通話120分で自動終了）</p>
                </div>
                <Button variant="primary" size="md">追加</Button>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              ※ オプションの追加・削除は翌月から適用されます
            </p>
          </Card>
        </section>

        {/* MNP予約番号の発行 / 解約申請 */}
        <section className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-neon-blue">契約管理</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Card>
              <h3 className="text-lg font-bold text-foreground mb-2">MNP予約番号の発行</h3>
              <p className="text-sm text-gray-400 mb-4">
                他社への乗り換えに必要なMNP予約番号を発行します。<br />
                発行手数料は無料です。
              </p>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setShowMNPDialog(true)}
              >
                MNP予約番号を発行
              </Button>
            </Card>

            <Card>
              <h3 className="text-lg font-bold text-foreground mb-2">解約申請</h3>
              <p className="text-sm text-gray-400 mb-4">
                当月末での解約を申請します。<br />
                解約金は発生しません。
              </p>
              <Button
                variant="outline"
                className="w-full border-red-500 text-red-500 hover:bg-red-500 hover:text-background"
                onClick={() => setShowCancelDialog(true)}
              >
                解約申請
              </Button>
            </Card>
          </div>
        </section>

        {/* MNP予約番号発行ダイアログ */}
        {showMNPDialog && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <Card className="max-w-md w-full">
              <h3 className="text-xl font-bold text-neon-cyan mb-4">MNP予約番号の発行</h3>
              <p className="text-gray-400 mb-6">
                MNP予約番号を発行します。発行後、15日間有効です。<br />
                発行手数料は無料です。
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowMNPDialog(false)}
                >
                  キャンセル
                </Button>
                <Button
                  variant="primary"
                  className="flex-1"
                  onClick={() => {
                    alert('MNP予約番号の発行申請を受け付けました。');
                    setShowMNPDialog(false);
                  }}
                >
                  発行する
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* 解約申請ダイアログ */}
        {showCancelDialog && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <Card className="max-w-md w-full">
              <h3 className="text-xl font-bold text-red-500 mb-4">解約申請の確認</h3>
              <p className="text-gray-400 mb-6">
                本当に解約しますか？<br />
                解約は当月末に適用されます。<br />
                解約金は発生しません。
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowCancelDialog(false)}
                >
                  キャンセル
                </Button>
                <Button
                  variant="primary"
                  className="flex-1 bg-red-500 hover:bg-red-600"
                  onClick={() => {
                    alert('解約申請を受け付けました。');
                    setShowCancelDialog(false);
                  }}
                >
                  解約する
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}
