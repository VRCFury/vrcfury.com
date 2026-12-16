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

ソケットと変形がオンか、[チャンネル](../channels/)が共通かを確認します。他のアバターにだけ反応する場合は、[自分の腰を除外する設定](../channels/#automatic-socket-channels)も確認します。太もも、背骨、胸も対象です。

旧式の場合は[互換性の設定](../compatibility/)と互換モードを確認します。[世代間の制限](../compatibility/#cross-version-limitations)もあります。

### 変形するのにアニメーションや触覚が動かない {#deformation-works-but-an-animation-or-haptic-effect-does-not}

[アニメーションの範囲と単位](../animations/)を確認し、自分と他のプレイヤーのどちらを許可しているかも調べます。プラグ側の条件では、途中で一度でもプラグを縮めるガイドパスはホールとして扱います。入り口で最大ウェイトになる値は、プラグの幅の半分にあたる半径と比較してください。旧式では推定値しか取得できないことがあります。

触覚が動かない場合は、コンポーネントの [OGB 設定](../haptics/)に加えて **Tools → VRCFury → 設定 → SPS ハプティクスを有効にする** を確認します。古い場合は [SPS3 への更新](../upgrade/)と OGB のバージョンも確認します。

### 周囲にソケットが多いと旧式が動かない {#legacy-compatibility-stops-working-near-many-other-sockets}

近くにライトが多いと Unity が一部のライトを無視する場合があります。SPS3 同士の変形には影響しません。

### その他の質問 {#other-question}

[Discord で質問する](https://vrcfury.com/discord)
