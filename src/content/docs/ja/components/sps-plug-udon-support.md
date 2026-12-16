---
title: "SPS Plug Udon Support"
description: "ワールド側のプラグの寸法と最寄りのソケットまでの距離を取得します。"
---

ワールドの Udon スクリプトから、取り付け先の SPS プラグの大きさと、最寄りのソケットまでの距離を取得できます。

[ワールドプロジェクト](../../worlds/#sps-for-worlds)で [SPS プラグ](../sps-plug/)と同じオブジェクトに置くコンポーネントです。UdonSharp からこのコンポーネントを参照して測定値を読み取れます。

## 測定値 {#measurements}

`_GetPlugLength()` と `_GetPlugRadius()` はスケール適用後の長さと半径をメートル単位で返します。

`_GetProximity()` は根元から最寄りのソケットまでの距離からプラグの長さを引いた値です。ゼロならプラグの長さと同じ距離にあり、それより近いと負になります。範囲内にソケットがなければ正の無限大を返します。

## 設定例 {#examples}

### ランプを点灯させる

サポート用のコンポーネントを `plug` に指定し、UdonSharp の `Update()` 内で次の処理を実行します。範囲内にソケットがなければランプは消えたままです。

```csharp
float distance = plug._GetProximity();
indicator.SetActive(distance < 0f);
```
