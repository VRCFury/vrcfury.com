---
title: よくある質問
description: Unity のエラー、必要なパッケージの不足、VRChat へのアップロード失敗の解決方法。
---

## パッケージの導入

<details id="vrcfury-doesnt-show-up-or-install-or-update">
<summary>インストールしても Unity に VRCFury が表示されない</summary>

リポジトリを追加しただけではプロジェクトにインストールされません。**VRChat Creator Companion** で、Unity で開いているプロジェクトの **Manage Project** を開きます。VRCFury の行にプラスボタンが残っていたらクリックしてください。ALCOM でも対象のプロジェクトのパッケージ一覧を確認します。

[![Creator Companion の VRCFury の行にあるプラスボタン](/img/vcc-manage.png)](/img/vcc-manage.png)

一覧にない場合は[リポジトリを追加](../download/)します。導入済みなのにメニューが出ない場合は[コンソールを確認](../script-errors/)してください。

</details>

<details id="missing-script">
<summary>プレハブに Missing Script と表示される</summary>

コンポーネントを削除する前に、制作者が指定したパッケージがそろっているか確認します。VRCFury のスクリプトなら[コンパイルエラーを確認](../script-errors/)してください。

古いアバターの耳、尻尾、スカートなどでは Dynamic Bones の場合があります。制作者に確認できたら、プロジェクトをバックアップして [Dynamic Bones スタブ](https://github.com/VRLabs/Dynamic-Bones-Stub/releases/tag/v1.0.0)を導入します。アバターのルートを選択し、**VRChat SDK → Utilities → Convert DynamicBones to PhysBones** を実行します。

</details>

<details id="poiyomi-is-broken">
<summary>_PoiyomiShaders や「No overload for method」のエラーが出る</summary>

ファイルの場所が _PoiyomiShaders/Scripts なら、[公式リポジトリ](https://poiyomi.github.io/vpm/)から Poiyomi を更新し、Unity のコンパイルが完了してから VRCFury を確認します。

</details>

## ビルドとアップロード

<details id="preprocess-callback-failed">
<summary>Preprocess Callback Failed</summary>

この表示は、先に発生したエラーでビルドが止まったことを示します。VRCFury のダイアログか、コンソールで `VRCSDKPreprocessAvatarCallback` より前に出た最初の赤いエラーを確認します。原因のアセットやスクリプトの名前が書かれていることがあります。

</details>

<details id="extra-field-cant-be-serialized">
<summary>Extra field can’t be serialized</summary>

古いスクリプトが読み込まれたままの可能性があります。プレハブを保存する前に[コンパイル状態とキャッシュを確認](../script-errors/)してください。

</details>

<details id="failed-to-create-state-behaviour">
<summary>Failed to create state behaviour</summary>

[Unity のコンソール](../script-errors/)で先に発生したコンパイルエラーを確認します。ビヘイビアのスクリプトを読み込めないと Animator のステートを作成できません。

</details>

<details id="the-type-or-namespace-name-androidexternaltoolssettings-does-not-exist-in-the-namespace-unityeditorandroid-are-you-missing-an-assembly-reference">
<summary id="android">UnityEditor.Android is missing AndroidExternalToolsSettings</summary>

Android Build Support をインストールした直後なら、Unity を再起動してから Android に切り替えてください。

</details>

## VRChat 内の動作

<details id="toggles-or-other-properties-stick-or-do-not-work-at-all">
<summary>スイッチをオフにしても小物が消えない</summary>

同じオブジェクトをほかのアニメーションで操作していないか確認します。無関係なトグルも戻らない場合は[アバターのルートで Write Defaults を確認](../broken-wd/)してください。

</details>

<details id="blendshapes-are-clamped-from-0-to-100">
<summary>シェイプキーが 0 または 100 で止まる</summary>

VRChat ではシェイプキーの値が 0～100 に制限されます。Unity でも同じ範囲で確認するには Player 設定の **Clamp BlendShapes (Deprecated)** を有効にします。SDK 3.5.1 以降では自動で有効になります。

</details>

## 古いプロジェクト

<details id="2019-vrm">
<summary>‘Client’ does not contain a definition for ‘Resolve’</summary>

Unity 2019 で VRChat Package Resolver Tool 0.1.27 以降を使うと発生することがあります。まず Creator Companion を更新し、そこからプロジェクトを Unity 2022 に移行します。Unity 2019 が必要なら Resolver を 0.1.26 に戻します。

</details>

<details id="errors-caused-by-really-old-vrcfury-installs">
<summary>Tarball package [com.vrcfury.installer] cannot be found</summary>

古いインストーラーでは `Ambiguous match found` や `VRCFury encountered an error while installing` と表示されることもあります。まずプロジェクトをバックアップし、Unity を閉じます。

1. `Packages/manifest.json` から古い VRCFury の項目を削除します。項目間のカンマに注意してください。
2. まだエラーが出る場合は `Assets` に残っている古い VRCFury または VRCFury Installer だけを削除します。
3. 必要に応じて [VRCFury を再インストール](../download/)します。

</details>
