import {
  releaseStatus as nokorikaStatus,
  koecareReleaseStatus,
  plugmapReleaseStatus,
  wakucamReleaseStatus,
} from './status.js';

// ホームのアプリ一覧などで使うカタログ。
// 個別ページの詳細コピーは各 apps/*.astro 側に置く。

export const apps = [
  {
    id: 'nokorika',
    href: '/apps/nokorika/',
    name: 'Nokorika',
    nameJa: 'ノコリカ',
    category: { ja: 'カレンダー', en: 'Calendar' },
    summary: {
      ja: '月・週表示で予定をシンプルに管理できるカレンダーアプリ。Google Play・App Store で公開中。',
      en: 'A simple calendar app with month and week views. Available on Google Play and the App Store.',
    },
    status: {
      stage: nokorikaStatus.stage,
      ja: nokorikaStatus.ja,
      en: nokorikaStatus.en,
      storeUrl: nokorikaStatus.storeUrl,
      appStoreUrl: nokorikaStatus.appStoreUrl,
    },
  },
  {
    id: 'koecare',
    href: '/apps/koecare/',
    name: 'KoeCare',
    nameJa: 'KoeCare',
    category: { ja: '騒音計測', en: 'Noise meter' },
    summary: {
      ja: '身のまわりの音を計測し、わかりやすく把握するための騒音計測アプリ。Google Play・App Store で公開中。',
      en: 'A noise meter app that helps you measure and understand everyday sound levels. Available on Google Play and the App Store.',
    },
    status: {
      stage: koecareReleaseStatus.stage,
      ja: koecareReleaseStatus.ja,
      en: koecareReleaseStatus.en,
      storeUrl: koecareReleaseStatus.storeUrl,
      appStoreUrl: koecareReleaseStatus.appStoreUrl,
    },
  },
  {
    id: 'plugmap',
    href: '/apps/plugmap/',
    name: 'PlugMap',
    nameJa: 'PlugMap',
    category: { ja: '接続マップ', en: 'Connection map' },
    summary: {
      ja: 'ケーブルとデバイスの接続をマップで整理。端末内保存に加え、ログイン時はクラウドへ自動同期。Google Play・App Store で公開中。',
      en: 'Map cable and device connections. Local storage by default, with automatic cloud sync when signed in. Available on Google Play and the App Store.',
    },
    status: {
      stage: plugmapReleaseStatus.stage,
      ja: plugmapReleaseStatus.ja,
      en: plugmapReleaseStatus.en,
      storeUrl: plugmapReleaseStatus.storeUrl,
      appStoreUrl: plugmapReleaseStatus.appStoreUrl,
    },
  },
  {
    id: 'wakucam',
    href: '/apps/wakucam/',
    name: 'WakuCam',
    nameJa: 'WakuCam',
    category: { ja: '構図ガイド', en: 'Composition guides' },
    summary: {
      ja: 'ライブカメラ映像に、デッサン・構図用の補助線を重ねて組み立てる参照ツール。開発中。',
      en: 'A reference tool for overlaying drawing and composition guides on a live camera view. In development.',
    },
    status: {
      stage: wakucamReleaseStatus.stage,
      ja: wakucamReleaseStatus.ja,
      en: wakucamReleaseStatus.en,
      storeUrl: wakucamReleaseStatus.storeUrl,
      appStoreUrl: wakucamReleaseStatus.appStoreUrl,
    },
  },
];
