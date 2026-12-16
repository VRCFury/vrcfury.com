---
title: VRCFury のアドオンを作る
description: Unity のエディタースクリプトで生成したコントローラー、メニュー、表情パラメーターを VRCFury で統合します。
---

公開 C# API を使うと、インスペクターから追加できるコンポーネントをスクリプトで作れます。配布するファイルがすでにあるなら、[フルコントローラー](../components/full-controller/)だけで組み込めます。アバターごとにファイルを生成する場合はビルド前処理が便利です。

## VRCFury より先に実行する {#step-1-create-a-vrc-avatar-preprocessor-hook-that-runs-before-vrcfury}

エディター用アセンブリで `IVRCSDKPreprocessAvatarCallback` を実装します。VRCFury の実行順は `-10000` なので、`-20000` にすると先に実行できます。アセンブリ定義に `com.vrcfury.api` への参照を追加します。

## 一時アセットを作る {#step-2-generate-temporary-assets-during-your-hook}

コールバック内でコントローラー、表情メニュー、パラメーターを新しく作って一時保存します。元の Avatar Descriptor が参照するファイルは変更しません。

## 作成したファイルを統合する {#step-3-instruct-vrcfury-to-merge-the-controller-for-you}

カメラの場合は、ビルド用コピーにあるカメラのオブジェクトを `CreateFullController` に渡します。クリップのパスはカメラを基準にできます。標準のレイヤーは FX です。

```csharp
var feature = com.vrcfury.api.FuryComponents.CreateFullController(cameraObject);
feature.AddController(controller);
feature.AddMenu(menu, "Props/Camera");
feature.AddParams(parameters);
```

その後のビルド処理で VRCFury がこのコンポーネントを読み取ります。同じ API で `CreateArmatureLink`、`CreateToggle`、`CreateSocket` も使えます。

## フルコントローラーの設定 {#full-controller-options}

* `AddGlobalParam("Camera/Zoom")` で、ほかのコントローラーからも同じ名前を使えます。[ワイルドカードや例外](../components/full-controller/#global-parameters)も指定できます。
* `AddPathRewrite("OldLens", "Lens")` でアニメーションのパスを書き換えます。`AddInjectedParam(sourceObject, sourceParam, targetParam)` はコンポーネントの測定値をコントローラーのパラメータに渡します。
* `AppendLocomotion()` を呼ぶと、独自の移動レイヤーを追加してもアバター側の既存のレイヤーが残ります。

VRChat SDK Avatars 3.10.6 以降では、[フェイストラッキング](../components/full-controller/#face-tracking)も設定できます。`AddFaceTrackingRenderer` に `SkinnedMeshRenderer` を渡し、SDK のブレンドシェイプセットを `AddFaceTrackingBlendshapeSet`、パラメータビヘイビアを `AddFaceTrackingBehavior` で追加します。古い SDK にも対応する場合は、自分のアセンブリ定義で `com.vrchat.avatars` のバージョンに応じたシンボルを定義し、対応バージョンでのみ呼び出します。

## トグルを生成する {#generate-toggle}

小物の表示を切り替えるだけなら、上記の 3 つのアセットを用意せずに済みます。ここではビルド用のコピーにある小物を使います。

```csharp
var toggle = com.vrcfury.api.FuryComponents.CreateToggle(cameraObject);
toggle.SetMenuPath("Props/Camera");
toggle.SetSaved();
toggle.GetActions().AddTurnOn(cameraObject);
```

## 実行順が重要な理由 {#warning-do-not-run-after-vrcfury}

後から追加しても統合処理に間に合いません。また、VRCFury が無効であれば、コピーだと思って編集したファイルがオリジナルかもしれません。統合時にパラメーターの名前や型が変わる場合もあります。

## 導入時に一度だけ設定する {#alternative-method-installer}

設定ウィザードから編集中のプレハブに直接追加する方法もあります。この場合はアセットを永続的に保存します。インストーラーは削除できますが、生成したアセットとコンポーネントは残してください。
