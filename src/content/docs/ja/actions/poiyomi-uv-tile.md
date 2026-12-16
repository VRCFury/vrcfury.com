---
title: "Poiyomi UV タイル"
description: "UV タイル単位でメッシュを切り替えます。"
---

[Poiyomi UV Tile Discard](https://www.poiyomi.com/special-fx/uv-tile-discard) で分けた部分の表示を切り替えます。

レンダラーを選び、タイルの行と列をそれぞれ 0 から 3 で指定します。アクションが有効な間は破棄の値が 0、無効な間は 1 になります。

マテリアルでディゾルブを使う場合は、詳細設定で **UV Tile Dissolve を使用** をオンにします。Poiyomi でアニメーション用のプロパティを改名した場合は、**プロパティ名の接尾辞** に追加部分だけを入力します。`_UDIMDiscardRow0_0_Hat` なら `Hat` です。

## 設定例 {#example}

持ち手をタイル (0, 0) に配置した場合は行と列を両方 0 にします。同じタイル内の面はすべて一緒に切り替わります。

[![Poiyomi UV タイル の設定例](/img/actions/ja-poiyomi-uv-tile.png)](/img/actions/ja-poiyomi-uv-tile.png)
