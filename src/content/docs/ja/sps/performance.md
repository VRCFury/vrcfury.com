---
title: パフォーマンスランク
---

プラグとソケットごとに、使う機能の行を足してください。[アバター全体で共有する分](#avatar-wide)は1回だけ数えます。以下は PC 版で公開チャンネルを1つ使う場合の数です。

## プラグ {#performance}

| プラグ1つあたり | 制約 | コンタクト | ライト |
| --- | ---: | ---: | ---: |
| <span id="base-cost"></span>プラグ | 2 | 8 | 0 |
| レンダラー5個目から4個ごと | 0 | 3 | 0 |
| 深さと半径のアニメーション | 0 | 0 | 0 |
| [旧式ソケットとの互換性](../compatibility/#legacy-compatibility-options) | 0 | 2 | 0 |
| 旧式の DPS ソケットアニメーション | 0 | 0 | **1** |

## ソケット {#sockets}

| ソケット1つあたり | 制約 | コンタクト | ライト |
| --- | ---: | ---: | ---: |
| <span id="common-setups"></span>ソケット | 1 | 1 | 0 |
| [ガイドパスのノード](../socket/#radius-offset-and-guided-paths)1つごと | 1 | 1 | 0 |
| 半径オフセット1か所ごと | 1 | 0 | 0 |
| <span id="animations-and-measurements"></span>自分を許可するアニメーションが1つ以上 | 0 | 1 | 0 |
| 他人を許可するアニメーションが1つ以上 | 0 | 1 | 0 |
| 自分と他人の両方を許可するアニメーションが1つ以上 | 0 | 2 | 0 |
| ローカル単位の計測、または入口の半径オフセットに上限あり（両方でも1回） | 2 | 1 | 0 |
| 半径オフセットに上限を設定したガイドパスのノード1つごと | 2 | 1 | 0 |
| <span id="legacy-compatibility"></span>[旧式プラグとの互換性](../compatibility/#legacy-compatibility-options) | 1 | 0 | **2** |
| 旧式の TPS プラグアニメーション | 0 | 1 | 0 |
| 旧式プラグとの互換性がオンで、他のプレイヤーのプラグの半径や幅を計測する場合 | 0 | 1 | 0 |

変形がオフの場合、「ソケット」の行は制約1個、コンタクト0個になります。

アニメーションの各行はソケットごとに1回だけ数えます。1つのアニメーションで自分と他人の両方を許可すると、3行すべてが該当し、コンタクトは合計4個になります。

SPS はアバターの大きさに合わせてローカル単位の距離やオフセットの上限を調整するために、スケールを計測します。

## アバター全体で共有する分 {#avatar-wide}

| アバター1体あたり | 制約 | コンタクト | ライト |
| --- | ---: | ---: | ---: |
| スケール計測の共有分（プラグ、ローカル単位の計測、半径オフセットの上限のいずれかを使う場合） | 1 | 1 | 0 |
| <span id="additional-costs"></span>[自動選択](../menus/#auto-mode)（対象のソケットがある場合） | 2 | 0 | 0 |

## その他の機能 {#other-features}

<table>
  <thead>
    <tr><th scope="col">機能</th><th scope="col">制約</th><th scope="col">コンタクト</th><th scope="col">ライト</th></tr>
  </thead>
  <tbody>
    <tr><td>タッチセンダー</td><td>0</td><td>1</td><td>0</td></tr>
    <tr><td>タッチゾーン</td><td>0</td><td>0</td><td>0</td></tr>
    <tr><td><a href="../haptics/">OGB の触覚フィードバック</a></td><td>0</td><td>0</td><td>0</td></tr>
    <tr>
      <td><a href="../../actions/change-sps-channels/">SPS チャンネルの変更</a></td>
      <td colspan="3">対象のプラグやソケットのコンタクト数が2倍になることがあります。</td>
    </tr>
  </tbody>
</table>

## ゲーム内の Legacy Mode {#legacy-mode}

**ゲーム内で `Legacy Mode` をオフにすると、SPS の互換用ライトは無効になり、描画負荷はかかりません。** ただし、VRChat の[パフォーマンスランク](https://creators.vrchat.com/avatars/avatar-performance-ranking-system/)には引き続きカウントされます。

PC 版では、標準設定の公開ソケット1つで**ライトが2個**追加され、ランクは **Very Poor** になります。ライトを取り除くには、ビルド前に [SPS オプション](../../components/sps-options/)で旧式プラグへの対応をオフにしてください。
