---
title: "アニメーションクリップ"
description: "録画したアニメーションや既存のクリップを再生します。"
---

Unity のアニメーションクリップを再生します。繰り返す場合はクリップの **Loop Time** をオンにします。

VRCFury はまずコンポーネントのあるオブジェクトを基準にパスを探します。[フルコントローラー](../../components/full-controller/)と同様に、プレハブ内の子を対象にすれば、プレハブごと移動してもパスを書き換える必要がありません。

小物が現れるときに一度だけ再生するクリップは[トグルの遷移](../../components/toggle/#enable-transition-state)に設定します。2つの姿勢を繰り返す動きには[なめらかなループの作成](../smooth-loop-builder/)も使えます。

## 設定例 {#example}

ランタンの扉が開いてからライトが点くクリップを指定します。Unity で動きを作るには **アニメーションを記録** を使います。

[![アニメーションクリップ の設定例](/img/actions/ja-animation-clip.png)](/img/actions/ja-animation-clip.png)
