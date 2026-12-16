---
title: "SPS タッチゾーン"
description: "指定した範囲への接触の強さを OscGoesBrrr に送ります。"
---

SPS タッチゾーンは、触れられた強さを [OscGoesBrrr](../../sps/haptics/) に送る範囲です。端に触れると弱く、中心に近づくほど強く反応します。

手、指、足、SPS プラグ、[タッチセンダー](../touch-sender/)、ほかのプレイヤーの頭に反応します。

## 形と位置 {#shape-and-position}

ゾーンは取り付け先のボーンやオブジェクトに追従します。OscGoesBrrr では OGB に送信する ID で各ゾーンを識別します。

半径は反応する範囲の幅の半分です。高さがゼロなら球形になります。カプセルの場合、高さには両端の丸い部分も含まれます。

## 設定例 {#examples}

### 肩へのタッチを検出する

1. 肩のボーンの下に空のオブジェクトを作り、一番強く反応させたい位置に置きます。
2. SPS タッチゾーンを追加し、**OGB に送信する ID** に `Shoulder` と入力します。
3. スケールが 1 で幅 10 cm、全長 16 cm のカプセルなら、半径を `0.05`、高さを `0.16` にします。シーンビューで範囲を確認します。

[![肩に合わせたカプセルと Shoulder の ID](/img/components/ja-sps-touch-zone.png)](/img/components/ja-sps-touch-zone.png)
