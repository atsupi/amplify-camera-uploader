# amplify-camera-uploader

[![CI](https://github.com/atsupi/amplify-camera-uploader/actions/workflows/ci.yml/badge.svg)](https://github.com/atsupi/amplify-camera-uploader/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Amazon S3](https://img.shields.io/badge/Amazon-S3-569A31?logo=amazons3&logoColor=white)

ブラウザのカメラ入力（MediaDevices API）から撮影した画像を Amazon S3 へアップロードする、React + TypeScript + Vite と AWS Amplify のフルスタック構成サンプルです。

## Tech Stack

- **Frontend:** React, TypeScript (Strict Mode), Vite, MediaDevices API
- **Cloud Storage & Auth:** AWS Amplify, Amazon S3, Amazon Cognito
- **Testing & CI:** Vitest, GitHub Actions

## Getting Started

```bash
# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run dev

# 型チェック & 単体テストの実行
npx tsc --noEmit && npx vitest run
```
