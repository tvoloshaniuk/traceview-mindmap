/*
 * Copyright (C) 2026 tvoloshaniuk
 * GPL-3.0-only with the Obsidian Host Additional Permission.
 * See LICENSE, LICENSING.md and OBSIDIAN-HOST-PERMISSION.md.
 */
export interface CopyNote { path: string; text: string; }
export const COPY_NOTE_LIMIT = 32;
export const COPY_TEXT_LIMIT = 512_000;

/** Expand only requested note embeds; unresolved or bounded content stays literal. */
export async function expandCopyEmbeds(text: string, sourcePath: string, depth: number,
  resolve: (target: string, source: string) => Promise<CopyNote | null>): Promise<string> {
  const limit = Math.max(0, Math.min(3, Math.floor(depth) || 0));
  if (!limit || text.length > COPY_TEXT_LIMIT) return text;
  const cache = new Map<string, Promise<CopyNote | null>>();
  let loaded = 0;
  const expand = async (value: string, from: string, remaining: number, parents: Set<string>): Promise<string> => {
    if (!remaining) return value;
    const eol = value.includes('\r\n') ? '\r\n' : '\n';
    const lines = value.split(/\r?\n/); let fence: {char: string; length: number} | undefined;
    for (let i=0;i<lines.length;i++) {
      const line=lines[i], marker=/^\s*(`{3,}|~{3,})/.exec(line)?.[1];
      if (fence) { if (marker?.[0]===fence.char && marker.length>=fence.length) fence=undefined; continue; }
      if (marker) { fence={char:marker[0],length:marker.length}; continue; }
      const code: [number,number][]=[];
      for (const match of line.matchAll(/(`+).*?\1/g)) code.push([match.index!,match.index!+match[0].length]);
      let result='', end=0;
      for (const match of line.matchAll(/!\[\[([^\]\n]+)\]\]/g)) {
        const start=match.index!;
        if (line[start-1]==='\\' || code.some(([a,b])=>start>=a&&start<b)) continue;
        const target=match[1].split('|')[0], key=from+'\0'+target;
        if (!cache.has(key)) {
          if (cache.size>=COPY_NOTE_LIMIT) continue;
          cache.set(key,resolve(target,from).catch(()=>null));
        }
        const note=await cache.get(key)!;
        if (!note || parents.has(note.path) || loaded+note.text.length>COPY_TEXT_LIMIT) continue;
        loaded+=note.text.length;
        const branch=new Set(parents);branch.add(note.path);
        const body=await expand(note.text,note.path,remaining-1,branch);
        const indent=/^\s*/.exec(line)![0]+(/^\s*(?:[-+*]|\d+[.)])\s/.test(line)?'\t':'');
        const replacement=body.replace(/\r?\n/g,eol+indent);
        if (value.length-line.length+result.length+(start-end)+replacement.length+line.length-start-match[0].length>COPY_TEXT_LIMIT) continue;
        result+=line.slice(end,start)+replacement;end=start+match[0].length;
      }
      if (end) lines[i]=result+line.slice(end);
    }
    const result=lines.join(eol);return result.length<=COPY_TEXT_LIMIT?result:value;
  };
  return expand(text,sourcePath,limit,new Set([sourcePath]));
}
/** Keep literal code examples unchanged when giving copied wiki links a stable context. */
export function rebaseCopyLinks(text: string, resolve: (path: string) => string | null): string {
  const eol=text.includes('\r\n')?'\r\n':'\n';let fence: {char:string;length:number}|undefined;
  return text.split(/\r?\n/).map(line=>{
    const marker=/^\s*(`{3,}|~{3,})/.exec(line)?.[1];
    if(fence){if(marker?.[0]===fence.char&&marker.length>=fence.length)fence=undefined;return line;}
    if(marker){fence={char:marker[0],length:marker.length};return line;}
    const code=[...line.matchAll(/(`+).*?\1/g)].map(match=>[match.index!,match.index!+match[0].length]);
    return line.replace(/(!?\[\[)([^\]#|\n]*)([^\]\n]*)\]\]/g,(all,open,path,tail,offset:number)=>{
      if(line[offset-1]==='\\'||code.some(([a,b])=>offset>=a&&offset<b))return all;
      const target=resolve(path);return target?open+target+tail+']]':all;
    });
  }).join(eol);
}
