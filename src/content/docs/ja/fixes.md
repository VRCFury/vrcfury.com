---
title: 自動修正
description: VRCFury が Unity や VRChat SDK、各種ツールの不具合にどのように対処するかを紹介します。
---

VRCFury がプロジェクト内で行う修正をツール別にまとめました。開発元で修正された問題は各項目の末尾にあり、対応バージョンも確認できます。

## VRCSDK (Base)

* Pi-hole や AdGuard が AmplitudeAPI を遮断したとき、コンソールに繰り返し出る分析サービスのエラーを非表示にします。
* 推奨バージョンが Unity 2022.3 の場合に、古いバージョン警告を非表示にします。
* 複数プラットフォームへのアップロード中に SDK が切り替え後のビルドを認識しなくても、アップロード専用の処理を各ビルドで実行します。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/multi-platform-build-does-not-set-vrc-sdkbuilderactivebuildtype-after-the-first)
* SDK 3.7.5 以降では、**並列インポート** を有効にした状態で **Override Kaiser mipmapping** を変更すると、テクスチャのインポート時にエラーが出たり、変更前の設定が使われたりすることがあります。VRCFury は SDK がテクスチャを再インポートする前に設定を保存します。インポートワーカーは設定に従って SDK の DPID フィルターを使いますが、コンピュートシェーダーを実行できない場合は Unity 標準の方法でミップマップを生成します。VRCFury の更新後、影響を受けた Kaiser テクスチャを一度再インポートしてください。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/375-parallel-import-encounters-null-exception-following-migration-from-vrcsettin)
* SDK 3.10.5 以降で XRGeneralSettings.asset の保存に繰り返し失敗するため、SDK 内の `Editor/XR/` だけを保存可能にします。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/vrcsdk-causes-repeated-xrgeneralsettingsasset-save-failure)
* Apple Silicon では Intel 専用の `AudioPluginOculusSpatializer` を読み込めないため、エディター用 CPU を x86_64 に設定します。ビルド設定は変わりません。初回は警告が出る場合があります。

<details>
<summary>修正済み (4)</summary>

* ~~**[VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)** 再生中も SDK のタブを切り替えられるようにし、ほかの警告がない場合はビルド前に再生を止めるよう表示しました。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/sdk-3110-beta1-the-vrcsdk-panel-doesnt-work-properly-in-play-mode)~~
* ~~**VRCSDK 3.10.5** SDK が作成した Assets/XR フォルダーを一時パッケージに移動しました。~~
* ~~**VRCSDK 3.10.5** スクリプト再読み込み時に SDK が行う不要な保存を省きました。~~
* ~~**[VRCSDK 3.11.0 beta for Unity 6](https://vrc-beta-docs.netlify.app/releases/release-3-11-0/#unity-6-support) (Harmony 2.4.3)** Apple Silicon で Rosetta を使わずに修正が動作するよう Harmony 2.0.5 を補正しました。~~

</details>

## VRCSDK (Avatars)

* テクスチャの Android タブを開くと Windows 用にも Android の検証が走る場合があるため、SDK パネルを開いたときとビルド開始時に対象を戻します。
* リグを Humanoid から Generic に変えて戻すと FX が重複する場合があるため、ディスクリプターの FX と Action の割り当てを直します。
* メニューアイコンのサイズが原因でビルドに失敗したとき、該当ファイルのパスを表示します。
* 再生中にマウスをインスペクターの外に置いても Contact Receiver のデバッグ値を更新します。
* Unity を開き直すと変更が戻る問題に対し、Animator Tracking Control、Animator Locomotion Control、Temporary Pose Space、Avatar Station の編集と Expression Parameters への追加を保存対象にします。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/vrc-animator-tracking-control-does-not-save-and-reverts-on-unity-restart)
* ディスクリプターを開いたときやビルド完了時の Gesture と FX のマスク同期を Undo 履歴から除きます。
* ログイン済みの場合、スクリプトの再読み込み後に認証タブから Builder に戻します。
* リグの変更後にコライダーの設定を開かなくても、ビルド時に対象の Transform を再計算します。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/avatar-auto-collider-transforms-are-not-updated-before-an-upload)
* 入室直後にほかのプレイヤー側で `ScaleFactor` がずれることがあるため、必要な機能では実際のスケールを測ります。 [SDK の不具合報告](https://feedback.vrchat.com/bug-reports/p/scalefactor-is-not-synchronized-to-late-joiners-or-existing-players-in-newly-joi)
* アップロードに必要なテクスチャのコピーで **Streaming Mip-Maps** を有効にします。
* 大きすぎるアイコンや未圧縮のアイコンをコピーし、縮小または圧縮します。
* SDK がアイコンのプラットフォーム別設定を無視する場合、実際のサイズと圧縮設定を反映したコピーで検証し、不要な画質低下を防ぎます。
* 必要な音声クリップのコピーで **Load in Background** を有効にします。
* モバイル版のアニメーションからデスクトップ専用マテリアルへの参照を取り除きます。
* アップロード時に Unity の制約を VRC Constraints に変換します。**Tools → VRCFury → Settings** で解除できます。
* VRChat の **Security Checks** でアバターが無効になるパーティクル設定を修正します。
* Android で再生できない `VRCAnimatorPlayAudio` と、それだけが参照する音声をモバイル版から除外します。
* 順序で同期する場合は同じ Blueprint ID の直近のデスクトップ版に並びを合わせ、欠けた項目を補います。モバイル専用の項目は同期を外して警告します。
* 不正なメニュー項目の種類をインスペクターの表示に合わせて **Button** に直します。
* ディスクリプターの Animator Override Controller を通常のコントローラーに変換します。
* 非同期のものを含め、ゲーム内で使うパラメーターの種類が 256 を超えたときに通知します。
* コンタクト生成後に合計 256 個の上限を確認します。SDK 3.7.5 以降のコントロールパネルでも Local Only を含めて判定します。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/avatar-contact-hard-limit-is-not-documented-or-sdk-enforced)
* 空白とアンダースコアだけが違うパラメーター名を変更し、IK と OSC の競合を防ぎます。
* IK や OSC の不具合を防ぐため、`[]` を含むパラメーター名を変更します。
* 読み込み直後に Animator Tracking Control が無視される場合に備え、変更を数回繰り返します。
* 鏡のアバターと同期できなくなる原因となる、不正な型の FX パラメーターを削除します。 [SDK の不具合報告](https://feedback.vrchat.com/bug-reports/p/invalid-parameter-type-within-a-controller-breaks-mirror-clone-and-spams-output)
* 全身アニメーションが止まらないよう、複数の子を無視する設定でも Humanoid ボーンを対象にする PhysBone の **Is Animated** を有効にします。
* Animator やリグがなく表情メニューが出ない場合に必要な汎用リグを補います。Animator を追加する場合だけ SDK のエラーを抑えます。

<details>
<summary>修正済み (19)</summary>

* ~~**VRCSDK 3.10.4** 再生中に自分と他人のコンタクトを区別できない。~~
* ~~**VRCSDK 3.11.0-beta.1** Animator パラメーターが多いとコンタクトや PhysBone の初期化で再生開始が遅れる。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/animparameteraccessavatarsdk-can-add-multiple-seconds-to-avatar-play-mode-entry)~~
* ~~**VRCSDK 3.11.0-beta.1** 再生中にマテリアルコンタクトのプレイヤー ID が複数のアバターで重複する。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/material-contacts-playerid-collision-is-very-likely-in-editor-play-mode)~~
* ~~**VRCSDK 3.8.0** SDK 3.7.6 で 2 回目以降の再生時に Dynamics とコンタクトが動かない。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/376-dynamics-only-work-the-first-time-you-enter-play-mode)~~
* ~~**VRCSDK 3.10.5** 自分のものではない Blueprint ID が設定されていると SDK パネルが開けない。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/vrcsdk-panel-crashes-if-you-dont-own-the-blueprint-id-for-the-selected-avatar)~~
* ~~**VRCSDK 3.10.5** Parameter Driver の表示中にスクリプトが再読み込みされると閉じられない空の Animator ウィンドウが開く。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/parameter-driver-editor-sometimes-causes-broken-animator-windows)~~
* ~~**VRCSDK 3.10.5** コンタクトがあると読み込み前に「Animator is not playing an AnimatorController」が繰り返し表示される。~~
* ~~**VRCSDK 3.10.5** スクリプトの再読み込み後に AnimatorPlayAudioEditor で例外が発生する。~~
* ~~**VRCSDK 3.7.6** ContactManager の処理順によって再生中にコンタクトが動かない。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/race-condition-in-contactmanager-often-crashes-contacts-in-the-editor)~~
* ~~**VRCSDK 3.7.6** スクリプト再読み込み後の最初の再生時に stopwatch のエラーが出る。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/contactmanager-throws-an-npe-because-stopwatch-may-not-exist)~~
* ~~**VRCSDK 3.10.5** コライダーの設定を表示するだけでカスタム Transform が元に戻る。~~
* ~~**VRCSDK 3.10.5** アバターの X 座標が 0 以外の場合にコライダーのオフセットが正しく反転しない。~~
* ~~**[VRChat 2026.4.2 open beta, build 1952](https://docs.vrchat.com/docs/vrchat-202642-open-beta)** 重なったまま再度有効にしたコンタクトが反応しなくなる。 [SDK の不具合報告](https://feedback.vrchat.com/bug-reports/p/overlapping-on-load-receivers-are-still-broken)~~
* ~~**[VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)** EditorOnly オブジェクトとその子のコンタクトがパフォーマンスランクに含まれる。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/sdk-3110-beta1-performance-rank-improperly-includes-editoronly-dontsaveinbuild-c)~~
* ~~**[VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)** 再生中にレシーバーを有効にすると初期化前に IndexOutOfRangeException が発生する。 [SDK の不具合報告](https://feedback.vrchat.com/open-beta/p/sdk-3110-beta1-indexoutofrangeexception-thrown-when-reload-domain-is-disabled)~~
* ~~**[VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)** Unity 6 で PhysBone や制約による「Adding null Transform to TransformAccessArray」の警告が大量に出る。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/sdk-3110-beta1-physbones-flood-play-mode-console-with-adding-null-transform-to-t)~~
* ~~**[VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)** Unity 6 で Expression Parameters を開くとビット数や符号の設定が元に戻る。 [SDK の不具合報告](https://feedback.vrchat.com/unity-6-sdk/p/u6sdk-3110-truncated-unsigned-parameters-arent-saved)~~
* ~~**[VRCSDK 3.11.0-beta.2](https://vrc-beta-docs.netlify.app/releases/release-3-11-0#fixes--changes-in-3110-beta2)** アバターのプロジェクトで TextMesh Pro Essentials のインポートを求められる。 [SDK の不具合報告](https://feedback.vrchat.com/unity-6-sdk/p/avatar-6-template-immediately-opens-tmp-importer-prompt)~~
* ~~**[VRCSDK 3.11.0-beta.3](https://vrc-beta-docs.netlify.app/releases/release-3-11-0/#fixes--changes-in-3110-beta3)** アバターを削除した後、選択欄でエラーが起きて SDK パネルが操作できなくなる。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/sdk-3110-beta1-removed-descriptors-can-cause-vrcsdk-panel-to-crash-until-reloade)~~

</details>

## VRCSDK (Worlds)

* テスト時にはアップロード専用のプロダクト ID とシーンのネットワーク ID を割り当てません。
* プロジェクト外のパッケージにも Assets/Create/U# Script でスクリプトを保存できるようにします。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/assets-create-u-script-still-fails-if-destination-file-is-outside-project-root) [元の報告](https://feedback.vrchat.com/sdk-bug-reports/p/assets-create-u-script-fails-if-destination-file-is-outside-project-root)
* ClientSim などが繰り返し出力する対処不要なエラーを非表示にします。

<details>
<summary>修正済み (8)</summary>

* ~~**VRCSDK 3.10.5** UdonSharp のインスペクターを初めて表示したときに下のコンポーネントが見切れる。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/udonsharp-components-eat-the-body-of-the-component-beneath-them-on-first-view)~~
* ~~**VRCSDK 3.10.5** シリアライズや再読み込み時に「Value cannot be null」が繰り返し表示される。~~
* ~~**VRCSDK 3.10.5** 再生終了処理中に UdonBehaviour.OnDisable が呼ばれる。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/udon-behaviours-shouldnt-run-ondisable-in-the-editor-when-play-mode-is-exiting)~~
* ~~**VRCSDK 3.10.5** Build & Reload でワールドのビルド中を示すフラグが設定されない。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/vrc-sdkbuilderactivebuildtype-remains-unset-during-build-and-reload-for-worlds)~~
* ~~**VRCSDK 3.10.5** ClientSim が永続データの保存を同時に複数回行う。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/clientsimplayerobjectstorage-throws-an-error-if-persistence-updates-happen-too-f)~~
* ~~**VRCSDK 3.10.5** ドメインの再読み込みを無効にすると ClientSimNetworkingUtilities が動作しない。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/clientsim-crashes-in-some-cases-when-play-mode-domain-reloading-is-disabled)~~
* ~~**VRCSDK 3.10.5** シーンの再読み込みを無効にすると ClientSim が EditorOnly オブジェクトを早く削除しすぎる。 [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/editoronly-objects-are-deleted-too-early-by-clientsim-when-you-use-play-mode-opt)~~
* ~~**VRCSDK 3.10.5** UdonSharp の更新でアセットが何度もインポートされる。~~

</details>

## Mono

* Windows のシステムロケールによってはプロジェクトのパスに日本語などが含まれると、Mono が Harmony などの動的アセンブリ名を読み取る際に文字列変換エラーが発生します。Unity 6 でも起こる問題です。VRCFury はこの例外を処理し、SDK の Builder やほかのツールを使えるようにします。 [Mono issue #20968](https://github.com/mono/mono/issues/20968) [SDK の不具合報告](https://feedback.vrchat.com/sdk-bug-reports/p/string-conversion-errors-from-runtimeassemblygetcodebase-with-japanese-locale-an)

## Unity (Editor)

* アバター用のトグルと間違えやすい Unity UI の Toggle、Dropdown、Toggle Group をコンポーネント追加メニューから非表示にします。
* スクリプトの再読み込み時にコンソールのエラー表示を有効にします。
* Gesture Manager が一時停止したままにならないよう、スクリプトの再読み込み時に一時停止と Error Pause を解除します。
* 再生中に再コンパイルして続行する設定の場合、再生終了後に再コンパイルする設定に変更します。
* SDK のサムネイル撮影後に Unity がクラッシュするのを防ぐため、処理前にメインカメラの指定を解除します。
* ビルド時のマテリアル編集で不要なプロパティ描画処理を省きます。
* ビルド用の一時アセットを書き込む際はアセットの後処理を省きます。
* 複数のコントローラーを使うときの「Invalid Layer Index」とウェイトやパラメーターの表示を修正します。
* アセットが強調表示されるとき、ほかのタブの裏にあるプロジェクトウィンドウを手前に出します。
* 折りたたんだコンポーネントの見出し下の余白を 1 ピクセル削除します。
* ステート、Motion 欄、ブレンドツリーのクリップをダブルクリックすると、サブアセットでもアニメーションウィンドウに表示します。
* 大きなブレンドツリーのグラフ表示を高速化します。
* 空の Animator を開いたまま再読み込みしたときの UnityEditor.Graphs.Edge.WakeUp の例外を防ぎます。
* 再生開始時のドメインとシーンの再読み込みを無効にして起動を速くします。
* シェーダーが多いと時間のかかる未使用 UV チャンネルの削除（Mesh Data Optimization）を無効にします。
* 再生中のプレビューが切れないよう、ライブリンク中はステートのドラッグを無効にします。
* レイヤーの移動や削除時にリストが先頭に戻らないようにします。
* コンパイル後も Missing Script と表示される場合、該当スクリプトを再インポートし、必要ならクリーンコンパイルを要求します。
* Unity 6 で生成したメッシュがインポート後に消えないよう、レンダラーに再設定します。

<details>
<summary>修正済み (2)</summary>

* ~~**Unity 6000.0.80f1** Unity 6000.0.67f1 で多数の漢字などを表示すると kDontSaveInEditor のアサーションが出る。~~
* ~~**Unity 2022** Unity 2019 で外部からの変更が入れ子のプレハブに反映されない。~~

</details>

## Unity (Avatars)

* レイヤー 0 で筋肉のアニメーションの遷移時間が無視される場合、空のベースレイヤーを挿入します。
* 削除したレイヤーのアセットがアップロードに含まれないよう、使用中のレイヤーとステートからコントローラーを作り直します。
* 動作に影響しない空のレイヤーを削除します。
* 存在しないオブジェクトへのアニメーションを削除します。
* 既定の Additive コントローラーを取り除きます。Fix Write Defaults の使用時には加算レイヤーの WD をオンにし、シェイプキーの値が 3 倍になるなどの問題を防ぎます。
* Fix Write Defaults の使用時に Direct ブレンドツリーの WD をオンにし、ほかのアニメーションへの影響を防ぎます。
* 未指定のモーションがほかのアニメーションを壊す場合、1 秒の空のクリップに置き換えます。
* FX が Gesture の Transform を上書きしないよう、筋肉以外のアニメーションを Gesture から FX の先頭に移します。 [マスクの制限](../technical/wd/#broken-properties-in-masked-layers)
* WD の混在による不具合を検出し、設定の統一を提案します。加算レイヤーと Direct ブレンドツリーは例外です。
* MMD Compatibility を使うと、MMD ワールドで Gesture や FX が無効になった場合や WD がオフの場合でも動作するよう調整します。
* Int を Bool として作り直したとき、エディターの表示どおり true で遷移するよう条件を修正します。
* パラメーターの削除や型変更によって成立しなくなった遷移を削除します。
* Float を Int として作り直したとき、内部のしきい値をエディターの表示に合わせます。
* フレーム間でアニメーションがリセットされないよう、ディスクリプターの None の欄に空のコントローラーを設定します。
* MMD ステーションを出るまで Animator Tracking Control の変更を保留します。
* ゲーム内で WD オンのときに先頭のマテリアルの初期値がほかのスロットにも使われる場合、正しい値を記録します。
* VR で視界内のメッシュが消えないよう、アバター全体の範囲内で描画範囲を広げます。ライトを使う DPS、TPS、SPS などは対象外です。

## Unity (Package Importer)

* すでに導入済みの Poiyomi や SDK がアバターパッケージから再インポートされるのを防ぎます。

## AudioLink

* 再生開始後に作ったレンダラーにも反映されるよう、アバターの前処理後にシーンの AudioLink を再初期化します。

## Av3Emulator

* 圧縮パラメーターのテストが実際の同期に近づくよう、旧版の同期周期の初期値を 200 ms から 100 ms に変更します。 [Av3Emulator プルリクエスト #233](https://github.com/lyuma/Av3Emulator/pull/233)

<details>
<summary>修正済み (1)</summary>

* ~~**[Av3Emulator 3.5.0](https://github.com/lyuma/Av3Emulator/releases/tag/v3.5.0)** コンタクトレシーバーの詳細パラメーターが Animator に渡らない。~~

</details>

## Gesture Manager

* 未対応のバージョンでコンタクトレシーバーの詳細パラメーターを Animator に渡します。 [Gesture Manager プルリクエスト #108](https://github.com/BlackStartx/VRC-Gesture-Manager/pull/108)

<details>
<summary>修正済み (1)</summary>

* ~~**[Gesture Manager 3.10.0](https://github.com/BlackStartx/VRC-Gesture-Manager/releases/tag/v3.10.0)** SDK のプレイヤー ID が上書きされ、自分と他人を区別できなくなる。~~

</details>

## CommonTXL / Texel

* 新しい SDK に合わせて VRCPlayerApi の配列サイズを 100 から 200 に変更します。

## Bakery

* 高速な再生モードでも Bakery のエディター機能が動作するようにします。

## PCSS Shader

* SPS で使う際、コンパイルに失敗するシェーダーパスを修正します。

## Poiyomi

* 再生時などにマテリアルがロックされないよう、実際のアップロード時だけロック処理を許可します。
* Anchor Override Fix を使用中は Thry の Auto Anchor による上書きを防ぎます。
* 生成したマテリアルの GUID を Thry に登録し、プリセットキャッシュの再構築を防ぎます。

## lilToon

* 実際のアップロード時だけマテリアルのロック処理を許可します。
