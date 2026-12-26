// サイト全体の「リリース状況」を1箇所で管理するファイル。
// ステータスが変わったら、ここを書き換えるだけでヒーローのバッジ等に反映されます。
//
// stage の目安:
//   'development'  - 開発中（機能追加・大きな変更がまだある段階）
//   'pre_release'  - リリース直前の最終調整・審査対応中
//   'released'     - ストアで公開済み
//
// storeUrl / appStoreUrl は公開後に各ストアのURLを入れてください。
// nullのままだとリンクは表示されません。

export const releaseStatus = {
  stage: 'released',
  ja: 'Google Play ・ App Store で公開中',
  en: 'Available on Google Play & the App Store',
  storeUrl: 'https://play.google.com/store/apps/details?id=com.nokorikastudio.nokorika',
  appStoreUrl: 'https://apple.co/4jYFy2c',
  // 「開発○日目」カウンター表示の起点日（実際の開発開始日に差し替えてください）
  developmentStartDate: '2026-08-15',
};

export const koecareReleaseStatus = {
  stage: 'released',
  ja: 'Google Play ・ App Store で公開中',
  en: 'Available on Google Play & the App Store',
  storeUrl: 'https://play.google.com/store/apps/details?id=com.nokorikastudio.koecare',
  appStoreUrl: 'https://apps.apple.com/jp/app/koecare-%E5%9C%A8%E5%AE%85-%E4%BC%9A%E8%AD%B0%E3%81%AE%E5%A3%B0%E3%82%B1%E3%82%A2/id6834662370',
};

export const plugmapReleaseStatus = {
  stage: 'released',
  ja: 'Google Play ・ App Store で公開中',
  en: 'Available on Google Play & the App Store',
  storeUrl: 'https://play.google.com/store/apps/details?id=com.nokorikastudio.plugmap',
  appStoreUrl: 'https://apps.apple.com/jp/app/plugmap-%E3%82%B1%E3%83%BC%E3%83%96%E3%83%AB%E6%8E%A5%E7%B6%9A%E3%83%9E%E3%83%83%E3%83%97/id6843222852',
};

export const wakucamReleaseStatus = {
  stage: 'development',
  ja: '開発中',
  en: 'In development',
  storeUrl: null,
  appStoreUrl: null,
};
