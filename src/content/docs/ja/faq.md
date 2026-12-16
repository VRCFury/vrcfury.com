---
title: トラブルシューティング
description: スクリプトの読み込み、アップロードの失敗、トグルや衣装の不具合について、症状別に解決方法を探せます。
sidebar:
  label: 一覧
---

## インストールと Unity

* [リポジトリを追加したのに Unity に VRCFury が表示されない](../common-questions/#vrcfury-doesnt-show-up-or-install-or-update)
* [プレハブに Missing Script と表示される](../common-questions/#missing-script)
* [コンソールに赤いエラーが出る](../script-errors/)
* [古いインストーラーが原因でプロジェクトを開けない](../common-questions/#errors-caused-by-really-old-vrcfury-installs)

## アップロード時のエラー

* [SDK に Preprocess Callback Failed と表示される](../common-questions/#preprocess-callback-failed)
* [ステートのビヘイビアを作成できない](../common-questions/#failed-to-create-state-behaviour)
* [Android に切り替えるとエラーが出る](../common-questions/#android)

## 再生中や VRChat 内の動作

* [トグルをオフにしてもオブジェクトが消えない](../broken-wd/)
* [衣装のサイズが変わる、または反転する](../clothes/#warning-about-mis-matched-rigs)
* [シェイプキーの値が 100 で止まる](../common-questions/#blendshapes-are-clamped-from-0-to-100)
* [Quest 版と PC 版で状態が一致しない](../quest/)
* [SPS ソケットが反応しない](../sps/testing/)

## ビルドの作業ログを確認する {#build-log}

アップロードせずに確認するには、ヒエラルキーでアバターを右クリックし、**VRCFury → エディター用のテストコピーをビルド** を選びます。コピーのアバターディスクリプターで、ビルド後のコントローラーやメニューを確認できます。

プロジェクトフォルダーの `Packages/com.vrcfury.temp/Builds/` を開き、アバター名のフォルダーから `_ work-log.txt` を探します。メッシュ名、パラメータ名、レイヤー名で検索すると、VRCFury が変更した内容を確認できます。次のビルドで置き換わることがあるため、残しておきたいログは別の場所にコピーしてください。

処理の途中でコントローラー、メニュー、パラメータがどう変わったかを調べるには、**Tools → VRCFury → ユーティリティ → ビルド時にデバッグコピーを作成** を有効にします。`Backups` に前処理の開始時、VRCFury の処理前後、パラメータ圧縮後のコピーが保存されます。ビルド時間が大幅に延びることがあるので、確認が済んだらオフに戻してください。

[よくある質問](../common-questions/) · [自動修正](../fixes/) · [Discord で相談する](https://vrcfury.com/discord)
