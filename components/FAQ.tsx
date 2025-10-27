'use client';

import React, { useState } from 'react';

const faqs = [
  {
    question: '申込から何日で使えますか?',
    answer: '物理SIMは通常1〜5営業日で発送、到着後の開通操作でご利用開始。eSIMは非対応です。',
  },
  {
    question: 'MNP転入・転出は可能ですか?',
    answer: 'はい。転出手数料は0円です。マイページからお手続きいただけます。',
  },
  {
    question: '通話料金は?',
    answer: '従量は11円/30秒。定額は5分/10分/かけ放題（1通話120分で自動終了）をご用意。',
  },
  {
    question: 'データ追加は?',
    answer: '月内いつでも500MB 770円／1GB 1,320円を都度購入できます。',
  },
  {
    question: '速度制御はありますか?',
    answer: '各プランに3日間合計の上限があり、到達時は当該期間256kbpsに制御されます。',
  },
  {
    question: '対象外番号は?',
    answer: '0570／0180／104／衛星系は定額対象外です。',
  },
  {
    question: 'テザリングは使えますか?',
    answer: '可能です（端末仕様に依存）。',
  },
  {
    question: '国際電話・SMS・ローミングは?',
    answer: 'いずれも対応（要申請）。通話/通信料はキャリアの実費100%をご請求。',
  },
  {
    question: '初月・解約月は日割りになりますか?',
    answer: 'いいえ、日割りはありません（オプション含む）。',
  },
  {
    question: '最低利用期間は?',
    answer: '小売りとしての解約金は設けません（初回3ヶ月パックは返金不可）。',
  },
  {
    question: 'SIMを失くした・破損した',
    answer: '再発行手数料がかかります（再発行＋配送）。',
  },
  {
    question: '請求タイミング',
    answer: '基本料は月次、従量通話などは翌々月に合算。',
  },
  {
    question: '支払い方法は?',
    answer: '銀行振込（請求書対応可）／クレジットカード に対応しています。',
  },
  {
    question: 'ポケモンカードの認証はできますか?',
    answer: 'はい、可能です。',
  },
  {
    question: '個人は何回線まで契約できますか?',
    answer: '最大5回線までです。',
  },
  {
    question: '法人の申込条件は?',
    answer: '20回線以上のお申込は別途審査が必要です（与信・運用体制の確認）。',
  },
  {
    question: '個人の3ヶ月パックはまた申し込めますか?',
    answer: '利用終了後に当社へご連絡のうえ、3ヶ月以内に回線名義を当社に戻すことで再申込が可能です（在庫・審査状況により前後）。',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4" id="faq">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-block bg-gradient-to-b from-background/80 via-background/90 to-transparent py-4 md:py-6 px-4 md:px-8 rounded-3xl">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-2 md:mb-4">
              <span className="neon-text-cyan">よくある質問</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base md:text-lg">
              FAQ
            </p>
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-card-bg rounded-2xl border-2 border-card-border overflow-hidden transition-all duration-300 hover:border-neon-cyan/50"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-4 sm:p-6 flex justify-between items-center gap-3 sm:gap-4"
              >
                <h3 className="text-sm sm:text-base md:text-lg font-semibold text-foreground">
                  {faq.question}
                </h3>
                <svg
                  className={`w-6 h-6 text-neon-cyan transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-sm sm:text-base text-gray-400 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
