/*
 * Copyright (C) 2026 tvoloshaniuk
 * GPL-3.0-only with the Obsidian Host Additional Permission.
 * See LICENSE, LICENSING.md and OBSIDIAN-HOST-PERMISSION.md.
 */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {expandCopyEmbeds,rebaseCopyLinks,COPY_TEXT_LIMIT,COPY_NOTE_LIMIT} from '../src/embed-copy';

test('copy expansion is opt-in, depth bounded and indents multiline note contents',async()=>{
  const notes:Record<string,string>={A:'First\nSecond ![[B]]',B:'Last ![[C]]',C:'End'};const calls:string[]=[];
  const resolve=async(target:string)=>{calls.push(target);return notes[target]?{path:target,text:notes[target]}:null;};
  const source='- Before ![[A]] after';assert.equal(await expandCopyEmbeds(source,'Root',0,resolve),source);assert.deepEqual(calls,[]);
  assert.equal(await expandCopyEmbeds(source,'Root',1,resolve),'- Before First\n\tSecond ![[B]] after');
  assert.equal(await expandCopyEmbeds(source,'Root',2,resolve),'- Before First\n\tSecond Last ![[C]] after');
  assert.equal(await expandCopyEmbeds(source,'Root',3,resolve),'- Before First\n\tSecond Last End after');
});
test('copy expansion preserves code, missing files, cycles and resolution failures',async()=>{
  const source='- ![[A]] ![[Missing]] ![[Error]]\n`![[A]]`\n```md\n![[A]]\n```\n\\![[A]]';let calls=0;
  const output=await expandCopyEmbeds(source,'Root',3,async target=>{calls++;if(target==='Error')throw Error('Unreadable');return target==='A'?{path:'A',text:'Text ![[Root]]'}:target==='Root'?{path:'Root',text:source}:null;});
  assert.equal(output,'- Text ![[Root]] ![[Missing]] ![[Error]]\n`![[A]]`\n```md\n![[A]]\n```\n\\![[A]]');assert.equal(calls,4);
});
test('copy expansion caches repeated reads and retains references beyond read and text limits',async()=>{
  let calls=0;assert.equal(await expandCopyEmbeds('![[A]] ![[A]]','Root',1,async()=>{calls++;return{path:'A',text:'Text'};}),'Text Text');assert.equal(calls,1);
  const source=Array.from({length:40},(_,i)=>'![[N'+i+']]').join(' ');calls=0;
  const output=await expandCopyEmbeds(source,'Root',1,async target=>{calls++;return{path:target,text:'x'};});assert.equal(calls,COPY_NOTE_LIMIT);assert.ok(output.endsWith('![[N39]]'));
  assert.equal(await expandCopyEmbeds('![[Huge]]','Root',1,async()=>({path:'Huge',text:'x'.repeat(COPY_TEXT_LIMIT+1)})),'![[Huge]]');
});
test('copied wiki links gain stable paths without rewriting code or escaped examples',()=>{
  const source='[[Target#Heading|Alias]] ![[Note]] [[#Local]] `[[Target]]`\n```\n[[Target]]\n```\n\\[[Target]]';
  assert.equal(rebaseCopyLinks(source,path=>path==='Target'?'Folder/Target.md':path==='Note'?'Folder/Note.md':path===''?'Current.md':null),'[[Folder/Target.md#Heading|Alias]] ![[Folder/Note.md]] [[Current.md#Local]] `[[Target]]`\n```\n[[Target]]\n```\n\\[[Target]]');
});
