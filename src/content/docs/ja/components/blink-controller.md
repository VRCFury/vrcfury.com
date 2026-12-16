---
title: "まばたきコントローラー"
description: "顔やマスク、マスコットにまばたきを設定します。"
---

まばたきコントローラーは、指定した閉じ目のポーズを使ってまばたきを繰り返します。アバター標準のまばたきを置き換えたり、マスクやマスコットの目を動かしたりできます。

まばたきの状態は、目を閉じきったポーズです。[ブレンドシェイプ](../../actions/blendshape/)や1フレームのクリップでこのポーズを指定すると、VRCFury がまぶたを閉じて再び開く動きを作ります。

## 表情とまばたき {#blinking-during-expressions}

ウインクに[まばたきの無効化](../../actions/disable-blinking/)を組み合わせると、反対の目を開いたままにできます。Avatar Descriptor も同じまぶたを動かしている場合は、[標準のまばたきを削除](../remove-built-in-blinking/)すると制御を一本化できます。

## 設定例 {#examples}

### 両目を閉じるポーズを作る

1. まばたきの状態に[ブレンドシェイプ](../../actions/blendshape/)を追加します。
2. 顔のレンダラーを選び、`Blink` を `100` にします。左右のまぶたが別々なら、片目ずつアクションを追加します。
3. 何度かまばたきを見て、詳細設定で閉じる速さと目を閉じている時間を調整します。

[![Body の Blink で両目を閉じる例](/img/components/ja-blink-controller.png)](/img/components/ja-blink-controller.png)
