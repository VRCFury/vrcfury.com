---
title: "高度なコライダー"
description: "Avatar Descriptor の特定のコライダーを上書きします。"
---

高度なコライダーは Avatar Descriptor のコライダーを個別に置き換えます。手や動物の前足などが標準の当たり判定からはみ出す場合に役立ちます。

## コライダーの設定 {#collider-settings}

アバターのルートで **コライダー** に置き換える部位を指定します。Transform が中心と向きの基準になります。半径と高さで決まる大きさはシーンビューで確認できます。

特定の部位を指定する必要がなければ、[グローバルコライダー](../global-collider/)が指の枠を自動で選びます。

## 設定例 {#examples}

### 前足の中心にコライダーを合わせる

1. 右手のボーンの下に空の `Right Paw` を作り、前足の中心に置きます。
2. アバターのルートに高度なコライダーを追加します。一覧から `handR` を選び、Transform に Right Paw を指定します。
3. スケールが 1 で直径 20 cm の丸い前足なら、半径を `0.1`、高さを `0` にします。

[![右手のコライダーを Right Paw 中心の球に置き換える例](/img/components/ja-advanced-collider.png)](/img/components/ja-advanced-collider.png)
