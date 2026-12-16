---
title: ハンドジェスチャーで表情を作る
description: 右手で笑顔、左手で目を閉じる表情を作り、両手で組み合わせます。
---
右手で笑顔、左手で目を閉じる設定を作ります。両手を使えば、目を閉じた笑顔にもできます。

## 右手で笑顔にする {#a-right-handed-smile}

1. アバターのルートに[ジェスチャー](../../components/gestures/)を追加します。
2. **右手** と **ピース** を選び、[ブレンドシェイプ](../../actions/blendshape/)を追加します。
3. 顔のレンダラーを指定し、**検索** で笑顔のシェイプを選んで値を設定します。

[![右手のピースで Smile を有効にする設定](/img/components/ja-gestures.png)](/img/components/ja-gestures.png)

## 左手で目を閉じる {#close-the-eyes-with-the-other-hand}

1. リストの下の **+** で行を増やし、左手のグーを選びます。
2. 目を閉じるブレンドシェイプを追加します。左右で分かれていれば同じ行に両方を追加します。
3. 行の内側の **+** から[まばたきを無効にする](../../actions/disable-blinking/)を追加し、自動まばたきが割り込まないようにします。

## 組み合わせを試す {#test-the-combinations}

Gesture Manager で片手ずつ試し、次に両手で同時に試します。片手ずつ戻して、意図しない表情が出る場合は、[標準ジェスチャーを削除](../../components/remove-hand-gestures/)する前に元のアバターの割り当てを確認します。
