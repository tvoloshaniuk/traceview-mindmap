/*
 * Copyright (C) 2026 tvoloshaniuk
 * GPL-3.0-only with the Obsidian Host Additional Permission.
 * See LICENSE, LICENSING.md and OBSIDIAN-HOST-PERMISSION.md.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { guardedChange, History, parseState, serializeViewState, restoreViewState } from '../src/session';
import { parseMap, editNode } from '../src/core';

test('stale edits cannot overwrite incoming Syncthing content', () => {
  assert.throws(() => guardedChange('new phone edit', 'old desktop content', 'desktop change'));
  assert.equal(guardedChange('old', 'old', 'new'), 'new');
});
test('undo and redo only work against their exact source revision', () => {
  const history = new History();
  history.push('a', 'b');
  assert.equal(history.can('undo', 'b'), true);
  assert.equal(history.can('undo', 'external'), false);
  assert.throws(() => history.peek('undo', 'external'));
  assert.equal(history.peek('undo', 'b'), 'a');
  history.commit('undo');
  assert.equal(history.peek('redo', 'a'), 'b');
  history.commit('redo');
  history.push('b', 'c');
  assert.equal(history.peek('redo', 'c'), null);
});

test('saved folds survive external decimal renumbering and ancestor rename', () => {
  const doc = parseMap('- Root\n  - [ ] #step 1.1) Task\n    - Child\n');
  const saved = serializeViewState(doc, { collapsed: [doc.nodes[1].id], selected: doc.nodes[1].id, focusRoot: null, camera: { x: 0, y: 0, scale: 1 } });
  const changed = parseMap('- Renamed\n  - [ ] #step 2) Task\n    - Child\n');
  const restored = restoreViewState(changed, saved)!;
  assert.deepEqual(restored.collapsed, [changed.nodes[1].id]);
  assert.equal(restored.selected, changed.nodes[1].id);
});
test('malformed saved state cannot poison layout', () => {
  assert.equal(parseState('{broken'), undefined);
  assert.equal(parseState('{"collapsed":[],"camera":{"x":0,"y":0,"scale":"bad"}}'), undefined);
  assert.deepEqual(parseState('{"collapsed":["x",4],"camera":{"x":0,"y":0,"scale":99}}')?.collapsed, ['x']);
  assert.equal(parseState('{"collapsed":[],"camera":{"x":0,"y":0,"scale":99}}')?.camera.scale, 32);
  assert.equal(parseState('{"collapsed":[],"camera":{"x":0,"y":0,"scale":16}}')?.camera.scale, 16);
});

test('renamed ancestors preserve folded descendants after full close and reopen', () => {
  const original = parseMap('- Root\n  - Branch\n    - Leaf\n');
  const renamed = parseMap(editNode(original, original.roots[0], 'Renamed root'), original);
  const state = { collapsed: [renamed.nodes[1].id], selected: renamed.nodes[1].id, focusRoot: null, camera: { x: -111, y: 27, scale: 0.8 } };
  const saved = serializeViewState(renamed, state);
  const fresh = parseMap(renamed.source);
  const restored = restoreViewState(fresh, saved)!;
  assert.deepEqual(restored.collapsed, [fresh.nodes[1].id]);
  assert.equal(restored.selected, fresh.nodes[1].id);
  assert.deepEqual(restored.camera, state.camera);
});

test('external ancestor rename while closed restores unique folded branch labels', () => {
  const original = parseMap('- Root\n  - Branch\n    - Leaf\n');
  const saved = serializeViewState(original, { collapsed: [original.nodes[1].id], selected: original.nodes[1].id, focusRoot: null, camera: { x: 5, y: 8, scale: 1 } });
  const fresh = parseMap('- Different root\n  - Inserted sibling\n  - Branch\n    - Leaf\n');
  assert.deepEqual(restoreViewState(fresh, saved)!.collapsed, [fresh.nodes[2].id]);
});

test('manual node sizes survive canonical identity changes and reject malformed dimensions', () => {
  const before=parseMap('- Original\n- Other\n');const id=before.nodes[0].id;
  const edited=parseMap(editNode(before,id,'Renamed'),before);
  const state={collapsed:[],selected:id,focusRoot:null,camera:{x:0,y:0,scale:1},nodeSizes:{[id]:{width:500,height:120}}};
  const serialized=serializeViewState(edited,state), restored=restoreViewState(parseMap(edited.source),serialized)!;
  const canonical=parseMap(edited.source).nodes[0].id;
  assert.deepEqual(restored.nodeSizes,{[canonical]:{width:500,height:120}});
  assert.equal(edited.source,'- Renamed\n- Other\n');
  const checked=parseState(JSON.stringify({...state,nodeSizes:{bad:{width:'500',height:100},huge:{width:1e6,height:-3},nil:null}}))!;
  assert.deepEqual(checked.nodeSizes,{huge:{width:2400,height:40}});
});

test('resize history interleaves with text edits, snapshots dimensions and keeps external text protection', () => {
  const history=new History(),sizes={root:{width:500,height:300}};
  history.push('source','source',{after:sizes});sizes.root.width=900;
  history.push('source','edited');
  assert.equal(history.peek('undo','edited'),'source');assert.equal(history.peekNodeSizes('undo'),null);history.commit('undo');
  assert.equal(history.peek('undo','source'),'source');assert.deepEqual(history.peekNodeSizes('undo'),{sizes:undefined});history.commit('undo');
  assert.equal(history.peek('redo','source'),'source');assert.deepEqual(history.peekNodeSizes('redo'),{sizes:{root:{width:500,height:300}}});history.commit('redo');
  assert.equal(history.peek('redo','source'),'edited');history.commit('redo');assert.throws(()=>history.peek('undo','external'));
});


test('restoring many changed identities indexes labels once and preserves every folded branch',()=>{
  const source='- Root\n'+Array.from({length:300},(_,i)=>'  - Branch '+i+'\n    - Leaf '+i).join('\n');
  const before=parseMap(source),state={collapsed:before.nodes.filter(n=>n.children.length&&n.parentId).map(n=>n.id),selected:before.nodes.at(-1)!.id,focusRoot:null,camera:{x:1,y:2,scale:1}};
  const saved=serializeViewState(before,state),after=parseMap(source.replace('Root','Renamed'));
  let reads=0;for(const node of after.nodes){const value=node.text;Object.defineProperty(node,'text',{get:()=>{reads++;return value;}});}
  const restored=restoreViewState(after,saved)!;
  assert.equal(restored.collapsed.length,300);assert.equal(restored.selected,after.nodes.at(-1)!.id);
  assert.ok(reads<after.nodes.length*10,'Restoration must not rescan all node labels for each saved identity');
});
