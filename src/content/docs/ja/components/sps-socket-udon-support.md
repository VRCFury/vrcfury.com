---
title: "SPS Socket Udon Support"
description: "ワールド側のソケットで最寄りのプラグの寸法を取得します。"
---

ワールドの Udon スクリプトから、ソケットに一番近いプラグの寸法を取得できます。プラグ全体の半径と入り口での半径を別々に取得できるので、ソケットのアニメーションにも使えます。

[ワールドプロジェクト](../../worlds/#sps-for-worlds)で [SPS ソケット](../sps-socket/)と同じオブジェクトに置くコンポーネントです。UdonSharp からこのコンポーネントを参照して測定値を読み取れます。

## 測定値 {#measurements}

`_GetPlugLength()` と `_GetPlugRadius()` は最寄りのプラグ全体の長さと半径をメートル単位で返します。`_GetPlugEntryRadius()` は入り口での半径です。先端に向かって細くなる形状なら、通過する位置によって値が変わります。

`_GetProximity()` はメートル単位の距離を返します。SPS3 では先端が入り口に来たときがゼロで、入ると負、離れると正になります。旧式プラグの値は推定値です。プラグを検出していないときは寸法はゼロ、`_GetProximity()` は正の無限大になります。

## 設定例 {#examples}

### 直径 10 cm まで開くアニメーション

サポート用のコンポーネントを `socket` に指定します。Animator の `Open` が 0〜1 の場合、半径を直径に直してから開口部の幅と比べます。

```csharp
float diameter = 2f * socket._GetPlugEntryRadius();
float amount = Mathf.Clamp01(diameter / 0.1f);
animator.SetFloat("Open", amount);
```

半径 2.5 cm で半分、5 cm 以上で全開になります。
