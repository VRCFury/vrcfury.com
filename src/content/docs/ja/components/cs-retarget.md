---
title: "コンストレイントの対象を変更"
description: "プレハブの VRC Constraint の対象にアバターのボーンを指定します。"
---

CS Retarget はプレハブの VRC Constraint の対象を、装着先のアバターのボーンに変更します。ビルド時にボーンを探すので、特定のアバターの骨格をプレハブから参照する必要がありません。

指定したボーンは CS Retarget と同じオブジェクト上のすべての VRC Constraint の対象になります。各コンストレイントのソースは変わりません。

指定したボーンがない場合は該当するコンストレイントが削除されます。Head Chop には[Head Chop の対象を変更](../hc-retarget/)を使います。

## 設定例 {#examples}

### 装着先の腰を対象にする

**VRC Constraint** と同じオブジェクトに追加し、対象のボーンを **Hips** にします。ソースのリストは変わりません。

[![対象のボーンに Hips を選んだ例](/img/components/ja-cs-retarget.png)](/img/components/ja-cs-retarget.png)

ビルド時に同じオブジェクト上のすべての VRC Constraint が Hips に作用します。別のボーンを動かすものはオブジェクトを分けてください。
