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

## 実行順が重要な理由 {#warning-do-not-run-after-vrcfury}

後から追加しても統合処理に間に合いません。また、VRCFury が無効であれば、コピーだと思って編集したファイルがオリジナルかもしれません。統合時にパラメーターの名前や型が変わる場合もあります。

## 導入時に一度だけ設定する {#alternative-method-installer}

設定ウィザードから編集中のプレハブに直接追加する方法もあります。この場合はアセットを永続的に保存します。インストーラーは削除できますが、生成したアセットとコンポーネントは残してください。
