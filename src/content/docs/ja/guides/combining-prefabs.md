---
title: 2つのプレハブを同じサブメニューにまとめる
description: 別々の制作者が用意したメニューを、元のプレハブを編集せずに整理します。
---

カメラには **Props → Camera**、ランタンには **Lights → Lantern** というスイッチが付いています。個別にオン・オフできるようにしたまま、両方を **Props** にまとめます。

## 元のメニューを確認する {#check-the-original-menus}

それぞれの説明書に従ってプレハブを取り付けます。この例ではどちらもアバターの直下にあります。プレハブの[トグル](../../components/toggle/)や[フルコントローラー](../../components/full-controller/)はそのまま残します。

[![同じアバターの下に置いた Camera と Lantern](/img/guides/prefabs.png)](/img/guides/prefabs.png)

再生モードで [Gesture Manager から各スイッチを試します](../accessories/#test-in-gesture-manager)。スペースも含めてメニューの名前を控え、再生モードを終了します。

## ランタンのスイッチを移動する {#move-the-lantern-switch}

1. アバターのルートに[メニュー項目の移動・名前変更](../../components/move-menu-item/)を追加します。
2. **移動元のパス** に `Lights/Lantern` と入力します。項目名まで指定すると、Lights にあるほかの項目は移動しません。
3. **移動先のパス** に `Props/Lantern` と入力します。Camera は最初から Props にあるため、変更は不要です。

[![Lights/Lantern を Props に移す設定](/img/guides/ja-lantern.png)](/img/guides/ja-lantern.png)

## 両方のスイッチを試す {#check-both-controls}

もう一度再生モードに入ります。**Expressions → Props** を開き、両方をオンにしてからカメラだけをオフにします。ランタンが点いたままなら成功です。

[![Gesture Manager の Props に並んだ Camera と Lantern](/img/guides/combined.png)](/img/guides/combined.png)

ボタンが見分けにくければ、片方の[メニューアイコン](../../components/override-menu-icon/)を変えます。カメラを先頭にするには[メニュー項目の並べ替え](../../components/reorder-menu-item/)で `Props/Camera` の位置を `0` にします。

新しいサブメニューを追加する場合は、両方のスイッチを移動します。たとえば移動先をそれぞれ `Gear/Camera`、`Gear/Lantern` にすると、VRCFury が **Gear** サブメニューを作成します。
