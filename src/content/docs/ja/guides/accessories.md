---
title: 小物の表示を切り替える
description: 表情メニューにカメラのスイッチを作り、Gesture Manager で動作を確認します。
---

写真を撮るときだけカメラを取り出せるように、表情メニューの **Props** にスイッチを作ります。アバターに取り付け済みで、独立した GameObject になっている小物なら同じ方法で設定できます。

## 切り替えるオブジェクトを探す {#pick-the-object}

ヒエラルキーでカメラを選び、インスペクター上部の名前の横にあるチェックを外します。カメラだけが消えれば、そのオブジェクトが操作対象です。チェックを元に戻しておきます。

[![ヒエラルキーで Avatar の子の Camera を選択した状態](/img/guides/camera.png)](/img/guides/camera.png)

## メニューにスイッチを作る {#make-a-menu-switch}

1. アバターのルートを選び、インスペクターの一番下の **コンポーネントを追加** を押します。`トグル VRCFury` で検索し、[トグル](../../components/toggle/)を選びます。
2. **メニューパス** に `Props/Camera` と入力します。スラッシュで区切ると Props の中に Camera が入ります。

   [![メニューパスを入力したトグルとアクションを追加するボタン](/img/guides/ja-empty.png)](/img/guides/ja-empty.png)

3. **トグルがオンのとき** の **アクションを追加** から[オブジェクトのオン・オフ](../../actions/object-toggle/)を選びます。
4. **オンにする** のまま、ヒエラルキーの Camera を右の欄にドラッグします。

[![オンにする対象に Camera を指定したトグル](/img/components/ja-toggle.png)](/img/components/ja-toggle.png)

## Gesture Manager で試す {#test-in-gesture-manager}

Gesture Manager を導入したら、**Tools → Gesture Manager Emulator** でシーンに追加します。すでにある場合は追加不要です。再生モードに入り、ヒエラルキーで **GestureManager** を選んでインスペクターの **Expressions → Props** を開きます。

[![Gesture Manager の Props に表示された Camera スイッチ](/img/guides/props.png)](/img/guides/props.png)

**Camera** を選ぶとカメラが現れ、もう一度選ぶと消えます。[オフにしても消えない](../../broken-wd/)場合は、ほかのアニメーションでも Camera を操作していないか確認します。トグルを編集するときは再生モードを終了してください。
