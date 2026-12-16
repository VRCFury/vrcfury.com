---
title: 用語集
description: VRCFury で使うグローバルパラメーター、メニューパス、アバターのルートについて。
---

## グローバルパラメーター {#global-parameter}

コントローラーを統合しても名前が変わらないパラメーターです。外部のコントローラーや OSC から同じ名前で参照する場合に使います。通常は同じプレハブを複数置いても独立して動くように、[フルコントローラー](../../components/full-controller/#global-parameters)が固有の名前を付けます。

## メニューパス {#menu-path}

表情メニューをたどる順番です。例えば `Props/Camera` では **Props** の中に **Camera** が表示されます。Unity でのメニューの保存場所とは別です。[トグル](../../components/toggle/#menu-path)もご覧ください。

## ルート専用コンポーネント {#root-only-components}

アバターのルートは VRC Avatar Descriptor のある GameObject です。ルート専用コンポーネントはそこか、直下の VRCFury 専用オブジェクトに置きます。入れ子のプレハブが意図せずアバター全体の設定を変更するのを防ぐためです。
