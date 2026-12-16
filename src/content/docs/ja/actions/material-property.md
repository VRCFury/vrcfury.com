---
title: "マテリアルプロパティ"
description: "シェーダーの値を名前で指定して変更します。"
---

シェーダーの色や数値などを変更します。多くのシェーダーでは項目を右クリックしてプロパティ名をコピーできます。シェーダーをロックする場合は、先に対象をアニメーション可能にします。

同じレンダラーで同名のプロパティを使うすべてのマテリアルに反映されます。1つだけを変えたい場合は [Poiyomi の Rename Animated](https://www.poiyomi.com/general/locking#rename-animated) などを使います。**アバターのすべてのレンダラーに適用** を選ぶと他のメッシュにも反映されます。

特定のスロットのマテリアルごと交換する場合は、[マテリアルの切り替え](../material-swap/)を使います。

## 設定例 {#example}

Unity の Standard シェーダーを使うランタンの `_Glossiness` を 1 にすると、表面に光沢が出ます。

[![マテリアルプロパティ の設定例](/img/actions/ja-material-property.png)](/img/actions/ja-material-property.png)
