---
title: プレハブを配布する
---

## プレハブに含めるもの {#how-can-vrcfury-be-useful-to-artists-distributing-their-own-prefabs}

小物と VRCFury の設定を同じプレハブにまとめます。アップロード時にアバターのコピーに設定が反映されるので、プレハブを外して再ビルドすれば元に戻ります。

<span id="merge-in-a-custom-controller--menu--parameters"></span>

## コントローラーとメニュー {#include-a-controller-and-menu}

[フルコントローラー](../components/full-controller/)でコントローラー、メニュー、パラメーターを統合します。プレハブを基準に録画すれば、利用者が名前を変えても動きます。複数置いても独立して動くように、共有するパラメーターだけをグローバルにします。

[カメラの作例](../guides/controllers/)ではズームの設定から配布までを説明します。ズームが飛び飛びになる場合はスムージングを試します。他のアバターでは [Write Defaults](../components/fix-write-defaults/) も確認します。

## 衣装を合わせる {#link-your-asset-to-the-users-armature}

[アーマチュアリンク](../components/armature-link/)で衣装のボーンをアバターに合わせます。[衣装プレハブの作り方](../clothes/)では体型スライダーや回転のずれも扱います。

## ボーンに小物を付ける {#reparent-an-object-to-a-specific-bone-on-the-avatar}

手に持つ小物なら、持ち手を手のボーンにリンクします。指に付ける場合は、その指がないアバター用の代替ボーンも指定します。

## スイッチを作る {#create-a-menu-toggle-for-something-in-your-prefab-without-even-making-a-controller}

[トグル](../components/toggle/)で子の表示、マテリアル、アニメーションを切り替えられます。`Props/Lantern` のようなパスで関連する操作をまとめます。

## 初期状態を決める {#apply-a-property-or-delete-an-object-when-the-avatar-is-uploaded}

アニメーションに必要な親は[アップロード時に適用](../components/apply-during-upload/)で有効にできます。配置用の目印は[アップロード時に削除](../components/delete-during-upload/)で取り除けます。

## エディターの目印 {#editor-gizmos}

[ギズモ](../components/gizmo/)で見えない制約のターゲットやパーティクルの向きを示します。利用者が動かす位置にはラベルを付けます。

## 新しいプレハブで試す {#test-what-vrcfury-is-going-to-do}

保存したプレハブを未改変のアバターに置き、再生モードで Gesture Manager から各操作を試します。再生を止めてプレハブを外し、元のアバターも確認します。

## 手動導入にも対応する {#allow-users-to-install-using-vrcfury-or-manually}

手動用のプレハブを別に保ち、それを子にしたプレハブのルートに VRCFury を付けます。どちらか一方だけを導入することが分かる名前にします。

商品ページで VRCFury 対応版を区別する際には、[VRCFury のロゴやアイコン](../branding/)をお使いいただけます。

## その他の機能 {#learn-more-about-vrcfury-components}

[コンポーネント一覧](../components/)と[アクション一覧](../actions/)から目的別に探せます。
