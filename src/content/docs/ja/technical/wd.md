---
title: Unity の Write Defaults
---

Unity の Write Defaults（WD）は、ステートが指定していないプロパティの扱いを決めます。トグルが戻らない場合は、まず[アバターの設定](../../broken-wd/)を確認してください。

| 症状 | 確認する項目 |
| --- | --- |
| 小物が消えない | [設定の混在](#wd-off-layers-prevent-wd-on-resets)や [None のステート](#wd-off-none-motions-can-freeze-animated-properties) |
| 値が毎フレーム変わる | [Direct Blend Tree](#wd-off-direct-blendtrees-can-accumulate-values-every-frame) や[正規化したツリー](#wd-off-blendtrees-can-drift-with-constant-inputs) |
| マテリアルが切り替わらない | [アバターマスク](#broken-properties-in-masked-layers) |
| フェード中に値が飛ぶ | [ステートの遷移](#wd-on-transitions-can-ignore-earlier-layers)や[ブレンドの重み](#partial-blendtree-weights-can-ignore-earlier-layers) |

以下は Windows 版 Unity **2022.3.22f1** の編集モードと再生モードで調べた結果です。PhysBone の例には SDK **3.10.6-beta.4** を使いました。Unity や SDK のバージョンによって挙動が違う場合があります。

一覧の上にあるレイヤーを「先」、下にあるものを「後」と呼びます。通常は後のレイヤーが優先されます。WD オフでも、クリップにないプロパティに以前の値を書き続けることがあります。

## WD オフのレイヤーが WD オンのリセットを妨げる {#wd-off-layers-prevent-wd-on-resets}

別のレイヤーに WD オフがあると、WD オンで動かした値が次のステートで初期値に戻らないことがあります。オフ側がそのプロパティを一度も動かしていなくても起きます。レイヤーごとに統一したり、順番やコントローラーを分けたりしても、VRChat の同じ Animator 内では干渉します。

Direct Blend Tree と加算レイヤーはオンに保ち、それ以外では混在を避けます。初期値を明示的にアニメーションする方法や先頭に初期値用レイヤーを置く方法もありますが、保持したい値や[ブレンド結果](#partial-blendtree-weights-can-ignore-earlier-layers)が変わります。明示的なカーブも効かないときは [None](#wd-off-none-motions-can-freeze-animated-properties) を確認します。

## WD オンで戻した値が元に戻る {#wd-off-restores-values-from-before-a-wd-on-reset}

同じレイヤーで次の順に切り替えると、以前の値が復活します。

1. WD オフで 20 にします。
2. WD オンで指定を省くと初期値 3 になります。
3. WD オフでも指定を省くと 20 に戻ります。

2 番目で明示的に 3 を書けば 3 が残ります。レイヤー内の設定を統一するとこの問題を避けられます。

## Direct Blend Tree で値が毎フレーム加算される {#wd-off-direct-blendtrees-can-accumulate-values-every-frame}

正規化しない Direct Blend Tree を WD オフにすると、値を指定しない子が直前の値を足す場合があります。初期状態が 10 で、10 を書く子と指定しない子の重みが両方 1 なら、20、30、40、50 と増えます。

1D や 2D の中に入れても同じです。先のレイヤーで毎フレーム書けば増加が止まっても、合計は誤る場合があります。正規化すると重みの意味も変わります。入れ子を含め Direct Blend Tree は WD オンで使います。オンでもリセットや部分的なブレンドの問題は残ります。

## 加算レイヤーが指定のない値を加算する {#wd-off-additive-layers-can-add-unanimated-values}

初期値が 3、先のレイヤーが 5 のとき、後の加算レイヤーで値のない子に重みを全部与えると、5 のままにならず 8 になる場合があります。1D でも起きます。加算レイヤーの全ステートで WD をオンにします。

## 一定の入力でも正規化したツリーの値が変化する {#wd-off-blendtrees-can-drift-with-constant-inputs}

WD オフの 1D、2D、正規化した Direct Blend Tree で、子によって指定するプロパティが違うと前の値が混ざります。初期値 3 から、10 のクリップと指定のないクリップを半分ずつ混ぜると、6.5、8.25、9.125、9.5625 と変化します。

関連するすべての子に値を入れます。値を保持する必要がなければ先のレイヤーで毎フレーム指定する方法もありますが、ブレンド結果が変わる場合があります。

## 他のレイヤーに保持値を上書きされる {#retained-values-overwritten-by-other-layers}

保持する値はレイヤーごとに独立していません。先の WD オフで 20 を書き、別の項目だけを動かす状態に移ります。後のレイヤーが一時的に 10 を指定すると、解除後も 10 のままになる場合があります。

両方をオフにしても起きます。戻したい値は先のレイヤーで書き続けるか、保持が必要な項目を共有しないようにします。

## WD オフのコントローラーが別のコントローラーを妨げる {#wd-off-controllers-can-block-other-controllers-animations}

後のコントローラー（VRChat では通常 FX）が、マスクされていない Transform の制御を取る場合があります。先がオンで、後が対象を直接動かさなくても起きます。同じコンポーネント上の別々の Float や空のクリップでも干渉します。

対象を WD オンにする、Gesture と FX を統合する、FX のマスクで必要な Transform を除外する方法があります。統合してもレイヤー間の問題は残り、[マスクの制限](#broken-properties-in-masked-layers)にも注意が必要です。

## 筋肉のクリップが他の部位を上書きする {#muscle-clips-can-override-muscles-they-do-not-animate}

左腕だけを動かすクリップでも、マスクが右腕を許可していれば先の右腕の動きを止める場合があります。WD の設定に関係なく、コントローラーを分けても起きます。

Humanoid のマスクで部位ごとに除外します。ミキサーの入力にも適用が必要です。VRChat ではベースレイヤーのマスクがコピーされます。一時的な上書きなら終了時にレイヤーの重みを 0 にするか、筋肉以外の項目だけを含むクリップに移ります。

## マスクでマテリアルや PhysBone が動かなくなる {#broken-properties-in-masked-layers}

Transform のパスを含む Avatar Mask では WD に関係なく次の問題があります。

* スロット 1 以降は全パスを有効にしても交換できないことがあります。0 はレンダラーか祖先のパスを有効にすると交換できる場合があります。
* PhysBone の Integration Type などの列挙型や Root Transform などの参照が動かない場合があります。Pull、Gravity、Radius、Is Animated は全パスが無効でも動作しました。

Humanoid だけを制限するなら Transform パスのないマスクを使います。Unity 単体と違い VRChat ではベースレイヤーのマスクがコントローラー全体に影響します。

## None が以前のアニメーションを固定する {#wd-off-none-motions-can-freeze-animated-properties}

WD オフで Motion が None のステートや子が空参照のツリーに移ると、先のレイヤーが明示的に書いても変えられないことがあります。両方オフでも起きます。

実体のあるクリップに差し替えます。テストでは無効なバインディングでも1つ入れると固定を防げました。ベース以外なら重みを 0 にする方法もあります。

## 空クリップでもリセットや他のコントローラーを妨げる {#wd-off-empty-clips-can-block-resets-and-other-controllers}

実体はあるもののカーブのないクリップでは、同じコントローラーで先のレイヤーが 10 から 20 に変えられても、WD オンでのリセット時に 20 のまま残る場合があります。別のコントローラーでは明示的なカーブも止めることがあります。ダミーのカーブではこの2つの問題は解消しません。

## WD オンの遷移が先のレイヤーを無視する {#wd-on-transitions-can-ignore-earlier-layers}

初期値が 3、先のレイヤーが 5 のとき、後の Override レイヤーが指定なしから 10 に移ると、中間値が 7.5 ではなく 6.5 になる場合があります。逆方向では 3 に向かってから最後に 5 に飛びます。

両方のステートで値を明示すれば避けられますが、変動する先の値には追従できません。先頭の初期値レイヤーも効きません。通常のクリップでは先が毎フレーム指定していれば WD オフでブレンドできる場合があります。

## ブレンドの重みが一部だけだと先の値を無視する {#partial-blendtree-weights-can-ignore-earlier-layers}

初期値 0、先の値 5、後の Direct Blend Tree で 10 の重みが 0.1、指定なしが 0.9 なら、5.5 の代わりに 1 が出る場合があります。重みが 0 になると急に 5 に戻ります。

正規化しない場合は WD オフでも起きます。初期値 3 で 10 を指定する子が2つとも重み 0.05 なら結果は 3.7 です。共有項目は全対象に値を入れ、合計の重みを確保します。Direct Blend Tree で中途半端な重みを避けます。1D や 2D への置き換えでは重みや再生速度が変わります。

## アニメーションするパラメーターでリセットが遅れる {#animated-parameters-can-delay-wd-on-resets-until-a-transition-ends}

WD オンで Float パラメーターをアニメーションすると、無関係なツリーへの遷移でも、対象を指定しない子に移る間は元の値が残る場合があります。

初期値 3 のライト強度とブレンドシェイプは遷移の最後まで 20 に留まりました。パラメーターを動かさない場合は 20 から 3 に補間されました。Transform の位置はどちらも正常でした。

1D、2D、Direct のいずれでも起きます。必要な子にリセット値を明示します。先のレイヤーとのブレンドも確認してください。
