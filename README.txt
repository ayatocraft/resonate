# Resonate update bundle

## Web / PWA
Deploy `index.html`, `manifest.webmanifest`, and `sw.js` in the same directory over HTTPS.
Install from the browser's "ホーム画面に追加" / "アプリをインストール".
The existing IndexedDB library remains in the same origin. Do not change the site's origin/path without migrating IndexedDB.

## Electron prototype
Run `npm install`, then `npm start`.
`electron-main.js` is a minimal tray scaffold. Replace `nativeImage.createEmpty()` with a real tray icon before packaging.
The window hides to tray on close; tray menu has playback controls.

## Included changes
- Portrait/mobile responsive layout while preserving desktop layout.
- Permanent track deletion from the track context menu; also removes IndexedDB data, playlist references, queue references and object URLs.
- Media Session play/pause/next/previous/seek/stop handlers synchronize playback state, metadata and seek position; queue navigation is guarded against empty queues.
- PWA manifest and service worker shell caching.

## Not silently faked / needs external service
- Shazam-style song recognition needs a recognition provider and API credentials (e.g. ACRCloud/Audd); browser-only code cannot identify arbitrary recordings reliably.
- Automatic timed lyrics need a lyrics catalog/API. The current app already parses/imports LRC. LRCLIB lookup is included in this updated bundle. It can only retrieve existing catalog entries; it cannot guarantee a match or transcribe arbitrary audio.
- Free online music needs source-by-source licensing checks and playback-compatible URLs. Internet Archive/Jamendo-style catalogs have different API and usage requirements; do not scrape commercial streaming services.


追加修正（Responsive / Lyrics / Media Session）
- 縦画面: アプリ全体をdvh基準の2段レイアウトにし、ヘッダー・コンテンツ・プレイヤーを別々にスクロール/固定。曲一覧とプレイヤーバーをタッチ操作向けに調整。
- 歌詞: 曲を選ぶとLRCLIBの公開APIから曲名・アーティスト・アルバム・再生時間を使って歌詞データを検索。同期歌詞があればLRCタイムスタンプとして表示し、なければ通常歌詞として表示。取得結果はIndexedDBに保存。手動再試行ボタンあり。
- 注意: これは音声をAIで文字起こしして歌詞を新規生成する機能ではなく、既存の歌詞データを自動検索・取得する機能です。登録がない曲は取得できません。LRCLIBへの通信が必要です。
- OS操作: Media Sessionのplay/pause/next/previous/seek/stopを再登録し、再生状態・メタデータ・再生位置を同期。OS/ブラウザ側がMedia Session操作に対応している必要があります。
