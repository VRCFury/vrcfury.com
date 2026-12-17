// Katakana and hiragana are parallel blocks in Unicode.
export function hiragana(text) {
  return text.normalize('NFKC').replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

// Several pages share each of these words in their titles. Prefer the general
// reference for a search like "Toggle", while still matching "Object Toggle".
export const ranking = { metaWeights: { title: 3, topic: 8, english: 3 } };
export const topics = {
  'components/toggle': 'Toggle トグル',
  'components/gestures': 'Gestures ジェスチャー',
  'actions/blendshape': 'BlendShape ブレンドシェイプ',
  'sps': 'SPS',
  'components/sps-plug': 'Plug プラグ',
  'components/sps-socket': 'Socket ソケット',
};

// Search terms people use before they know the name shown in the Inspector.
export const aliases = {
  'components/toggle': [
    'Add a toggle, menu switch or submenu. Make a slider, radial puppet or on/off button. Change clothes with exclusive toggles.',
    'トグルで衣装を切り替える。サブメニューを追加する。スライダーやオン・オフボタンを作る。ラジアルパペット、着替え。',
  ],
  'components/move-menu-item': [
    'Move a menu item into a folder. Rename or delete a submenu.',
    'メニューを移動、フォルダーにまとめる、サブメニューの名前を変更、項目を削除。',
  ],
  'components/armature-link': [
    'Attach a hat to the head, put a prop in a hand, attach clothing, merge armatures, bone transfer.',
    '帽子を付ける、頭にアクセサリーをつける、小物を手に持たせる、着せ替え、衣装のボーン統合、アーマチュア結合。',
  ],
  'components/blendshape-link': [
    'Make clothes follow body shape, sync shape keys, fit clothing.',
    '服を体型に合わせる、シェイプキー連動、衣装の貫通対策。',
  ],
  'components/full-controller': [
    'Merge FX controllers and expression menus. Add a submenu. Set up face tracking and inject parameters.',
    'FX 統合、表情メニューの結合、サブメニューを追加、顔トラ、フェイストラッキング、パラメータの取り込み。',
  ],
  'components/advanced-visemes': ['Lip sync, lipsync, mouth shapes.', '口パク、リップシンク、母音。'],
  'components/gestures': ['Hand signs, facial expressions, gesture lock.', 'ハンドサイン、表情変更、表情を固定。'],
  'components/remove-built-in-blinking': ['Stop automatic blinking on the avatar.', 'アバターの自動まばたきを止める。'],
  'components/fix-write-defaults': ['Fix mixed WD settings.', 'ライトデフォルトの混在を修正。'],
  'components/parameter-compressor': ['Over the parameter limit, sync budget.', 'パラメータ上限、パラメータ容量不足。'],
  'components/direct-tree-optimizer': ['DBT, layer to tree optimizer.', 'DBT、レイヤーの最適化。'],
  'components/show-in-first-person': ['Head accessories in first person, head chop.', '一人称視点、頭のアクセサリー、ヘッドチョップ。'],
  'components/security-pin-number': ['Passcode, avatar lock.', '暗証番号、アバターロック。'],
  'actions/object-toggle': ['Show or hide an object, turn a GameObject off.', 'オブジェクトを隠す、表示・非表示の切り替え。'],
  'actions/disable-blinking': ['Stop blinking during an expression or a wink.', '表情やウィンク中のまばたきを止める、瞬きを止める。'],
  'actions/disable-visemes': ['Turn off lip sync, stop mouth movement.', '口パクを止める、リップシンクを無効にする。'],
  'actions/world-drop': ['Leave a prop in place, world lock.', '小物をワールド固定、空中に置く。'],
  'actions/blendshape': ['Morphs, shape keys.', 'モーフ、シェイプキー。'],
  'actions/material-swap': ['Change colors, replace a material, swap textures.', '色替え、マテリアルを変更、マテリアル差し替え、テクスチャの差し替え。'],
  'actions/material-property': ['Change hair color, adjust emission.', '髪色を変える、発光の強さを調整。'],
  'guides/accessories': ['Add a submenu to the expressions menu.', 'サブメニューを追加、メニューにボタンを作る。'],
  'guides/combining-prefabs': ['Make a submenu for existing controls.', 'サブメニューを作る、複数のメニューをまとめる。'],
  'guides/outfits': [
    'Change clothes, switch outfits, wardrobe, mutually exclusive toggles.',
    '着替え、衣装を切り替える、衣装切り替え、排他制御。',
  ],
  'script-errors': ['Missing Script, compile errors.', 'スクリプトが見つからない、コンパイルエラー。'],
  'broken-wd': ['Toggle not working, stuck toggles, mixed WD.', 'トグルが動かない、トグルが戻らない、WD 混在。'],
  'quest': ['Android, mobile avatar sync.', 'Android、モバイル版の同期。'],
  'sps': ['SPS setup, plugs and sockets.', 'SPS の設定、導入方法、使い方。'],
};
