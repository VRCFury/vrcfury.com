---
title: 衣装プレハブを作る
description: 衣装のボーンをアバターにつなぎ、体型スライダーに合わせて服の形を変えます。
---

衣装のボーン構成がアバターと一致している必要があります。すでに VRCFury の設定がある場合は、リンクを追加する前に作者の手順を確認してください。

## 衣装のボーンをつなぐ {#a-linking-the-armature}

1. 衣装プレハブをアバターのルートにドラッグします。衣装側でアバターと対応する最上位のボーンを探します。多くの場合は Hips です。
2. 衣装に[アーマチュアリンク](../components/armature-link/)を追加し、リンク元に **衣装の Hips**、リンク先に **アバターの Hips** を指定します。
3. 再帰的にリンクして子ボーンも対応させます。Chest から始まる衣装なら両方とも Chest にします。
4. 再生モードで腕を動かし、袖が肘と手首についてくるか確認します。

[![衣装とアバターの Hips をリンクする設定](/img/components/ja-armature-link.png)](/img/components/ja-armature-link.png)

### 衣装が伸縮したり上下逆になったりする場合 {#warning-about-mis-matched-rigs}

再生前は正しい位置にあるなら、詳細設定で回転の位置合わせをオフにしてみます。ポーズを付けたアバターでずれる可能性があるため、配布する衣装では可能な限り元のリグの回転を直してください。

## 体型スライダーに合わせる {#b-linking-the-blendshapes-optional}

トレーナーにもウエスト用のシェイプがある場合は、素体のスライダーと連動させられます。

1. 同じオブジェクトに[ブレンドシェイプリンク](../components/blendshape-link/)を追加し、素体のメッシュ名（例 `Body`）を入力します。
2. リンクするメッシュにトレーナーの Skinned Mesh Renderer を指定します。他のパーツも同様に追加します。
3. デバッグ情報で対応を確認します。素体が `Waist`、衣装が `Waist_Shirt` なら、詳細設定でこの2つを組にします。

[![Body の Waist に連動するトレーナー](/img/components/ja-blendshape-link.png)](/img/components/ja-blendshape-link.png)

### まばたきと口の動き {#warning-about-visemes-and-blink-blendshapes}

SDK Avatars 3.10.6 以降なら、顔のまばたきやビジームに使う標準のブレンドシェイプにも[ブレンドシェイプリンク](../components/blendshape-link/#face-accessories)で連動できます。以前の SDK では、[まばたきコントローラー](../components/blink-controller/)や[高度なビジーム](../components/advanced-visemes/)で両方のメッシュを一緒に動かします。

## プレハブを保存する {#save-the-prefab}

再生を止め、衣装のルートをプロジェクトウィンドウにドラッグして保存するか、既存のプレハブに変更を保存します。[衣装の切り替え](../guides/outfits/)を作る前に、素体の別のコピーに置いて試します。
