---
title: トグルをオフにしても元に戻らない
---

メニューでオフにしても小物が残る場合は、別のアニメーションが同じオブジェクトを操作していないか確認します。複数の無関係なスイッチで起きる場合は Write Defaults のオンとオフが混在している可能性があります。

## アバターのルートを確認する {#check-the-avatar-root}

1. VRC Avatar Descriptor のあるオブジェクトで [Write Defaults の修正](../components/fix-write-defaults/)を探します。
2. 無効なら自動に変更します。以前に修正をスキップして確認を止めた場合、無効になっていることがあります。
3. 再生モードに入り直し、小物を2回オン・オフします。オンのまま表情を変えた場合も試します。

[![Write Defaults の修正の設定](/img/components/ja-fix-write-defaults.png)](/img/components/ja-fix-write-defaults.png)

1つだけ戻らない場合は、オフの状態で対象が合っているか確認します。[Unity の Write Defaults](../technical/wd/) に別のレイヤーがリセットを妨げる例があります。
