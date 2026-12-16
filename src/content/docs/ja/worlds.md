---
title: ワールド向け VRCFury
description: Udon の参照設定、SPS の利用、生成ファイルの管理。
---

アバターと同じ [VRCFury パッケージ](../download/)を使います。Udon があるワールドプロジェクトでは、シーン内のオブジェクトとプレハブの接続、Unity イベントの登録、SPS の測定値の取得ができます。

## UdonDI {#udondi}

再生時やビルド時に参照を設定するので、プレハブにシーン固有の参照を保存する必要がありません。

### 登録 {#how-registration-works}

[コンポーネントの登録](../components/udon-di-register/)は同じ GameObject 上のエディター専用以外のコンポーネントを登録します。1つだけなら ID は空欄で構いません。別々のアクセスリストを使う場合はそれぞれに ID を付けます。

### フィールドへの設定 {#how-injection-works}

[フィールドへの注入](../components/udon-di-inject/)は同じ GameObject の Udon や UdonSharp から名前が一致するフィールドを探し、通常は ID と型で登録先を選びます。**シーン内の指定した型の全コンポーネント** を選ぶと、個別に登録せずに型だけで検索できます。GameObject 自体を指定することもできます。配列なら該当するものがすべて入ります。

フィールドがない、一致するものがない、単一のフィールドに候補が複数ある場合は処理が止まります。

### 設定例 {#example}

1. 共有アクセスリストのオブジェクトに登録用コンポーネントを追加します。
2. 動画プレイヤーのプレハブに注入用コンポーネントを追加します。
3. スクリプトのフィールド名（例 `accessControl`）を入力し、両方の ID をそろえます。
4. 再生モードで2台のプレイヤーが同じリストを参照するか確認します。

## InjectUnityAction {#injectunityaction}

同じ GameObject にある別のコンポーネントの UnityEvent を UdonSharp で受け取れます。次のスクリプトを Button と同じオブジェクトに置きます。

```csharp
using com.vrcfury.udon.Attributes;
using UnityEngine;
using UdonSharp;

public class MyButtonHandler : UdonSharpBehaviour {
    [InjectUnityAction("onClick")]
    public void _OnClick() {
        Debug.Log("The button on this object was clicked!");
    }
}
```

VRCFury は名前が一致する `onClick` に `SendCustomEvent` を使う呼び出しを登録します。メソッドは引数なしで戻り値が `void` のものを使います。

## ワールドの SPS {#sps-for-worlds}

**Tools → VRCFury → SPS** から[プラグ](../sps/plug/)や[ソケット](../sps/socket/)を作ります。ワールドのソケットは親も含めて正の均一なスケールにします。コンポーネントや生成マテリアルはビルド用のコピーに反映されます。

チャンネル、ガイドパス、半径オフセット、旧バージョンとの互換機能に対応します。[プラグ](../components/sps-plug-udon-support/)や[ソケット](../components/sps-socket-udon-support/)の Udon サポートで測定値を読み取れます。アバターのメニュー、深さ・半径のアクションリスト、チャンネル変更アクションは使えません。

## Udon Cleaner {#udon-cleaner}

Udon の生成物によるシーンやプレハブへの変更を減らすオプションです。バックアップを取ってから **Tools → VRCFury → Settings → Enable Udon Cleaner (Alpha)** を有効にします。

### 互換性の注意 {#compatibility-warning}

:::caution
有効にして書き出したパッケージは、読み込む側でも Udon Cleaner が必要です。標準の SDK 環境に配布する場合はオフのままにします。
:::

### 変更内容 {#what-it-changes}

* UdonSharp のプログラムアセットと `SerializedUdonPrograms` を一時保存場所へ移動します。
* 保存前に生成された `programSource` と `serializedProgramAsset` の参照、不要なプレハブのオーバーライドを消します。
* シーンディスクリプターの `DynamicMaterials` と `DynamicPrefabs` の生成項目を取り除きます。
* Udon の一部のエディター処理が未変更のシーンを書き換えるのを防ぎます。

### 解除する場合 {#removing-the-cleaner}

VRCFury を削除する前に **Enable Udon Cleaner (Alpha)** をオフにします。スクリプトが再読み込みされ、修復が完了するまで待ちます。プログラムアセットの配置が元に戻り、プレハブと閉じているシーンも修復されます。

## 自動修正 {#automatic-fixes}

ワールド向けの修正は[自動修正一覧](../fixes/)にあります。
