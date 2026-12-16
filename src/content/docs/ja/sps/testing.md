---
title: 動作確認とトラブルシューティング
---

Gesture Manager または Av3Emulator で、アップロード前に動作を確認できます。

1. テスト用のプラグとソケットをシーンに置きます。
2. 再生モードに入り、SPS メニューでソケットをオンにします。
3. プラグを近づけ、変形と深さ・半径のアニメーションを確認します。

旧式のライトで試す場合はシーンのライティングを有効にします。SPS3 同士では不要です。

## トラブルシューティング {#troubleshooting}

### Unity では動くのにゲーム内では動かない {#plug-works-in-the-editor-but-not-in-game}

自分同士で試すには VRChat の **Avatar Self Interact** を有効にします。

<img src="/img/sps/self-interact.png" alt="Avatar Self Interact の設定" width="300" />

他のプレイヤーとの場合は、お互いにインタラクションを許可します。メニューを開くと相手のネームプレートに黄色い手が表示されます。

### ソケットに反応しない {#plug-does-not-target-a-socket}

ソケットと変形がオンか、[チャンネル](../channels/)が共通かを確認します。旧式では[互換性の設定](../compatibility/)も確認します。

### 変形するのにアニメーションや触覚が動かない {#deformation-works-but-an-animation-or-haptic-effect-does-not}

[距離の範囲と単位](../animations/)、自分と他人、穴とリングの条件を確認します。古いプラグでは半径が取得できない場合があります。[SPS3 への更新](../upgrade/)と OGB のバージョンも確認します。

### 周囲にソケットが多いと旧式が動かない {#legacy-compatibility-stops-working-near-many-other-sockets}

近くにライトが多いと Unity が一部のライトを無視する場合があります。SPS3 同士の変形には影響しません。

### その他の質問 {#other-question}

[Discord で質問する](https://vrcfury.com/discord)
