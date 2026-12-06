/*
 * Copyright (C) 2026 tvoloshaniuk
 * GPL-3.0-only with the Obsidian Host Additional Permission.
 * See LICENSE, LICENSING.md and OBSIDIAN-HOST-PERMISSION.md.
 */
export type MapLayout = 'map' | 'vertical' | 'outline' | 'table';

export interface MapNode {
  id: string;
  text: string;
  line: number;
  endLine: number;
  indent: number;
  kind: 'bullet' | 'heading' | 'root';
  prefix: string;
  parentId: string | null;
  children: string[];
  blockId?: string;
}
export interface MapDocument {
  source: string;
  lines: string[];
  eol: string;
  nodes: MapNode[];
  roots: string[];
  byId: Map<string, MapNode>;
}
export interface Camera { x: number; y: number; scale: number }
export const MIN_SCALE = 0.15;
export const MAX_SCALE = 32;
export type WidthMode = 'fixed' | 'content' | 'column';
export type DropPosition = 'before' | 'after' | 'child';
export interface NodeSize { width: number; height: number }
export interface MapViewState {
  collapsed: string[];
  selected: string | null;
  camera: Camera;
  focusRoot: string | null;
  nodeSizes?: Record<string, NodeSize>;
}
export type NodeAction = 'node-backlinks' | 'remove-node-address' | 'copy-node-link' | 'copy-node-text' | 'completed-bottom' | 'node-note' | 'convert-node-note' | 'attach-node-note' | 'node-note-options' | 'edit' | 'add-child' | 'add-sibling' | 'add-sibling-before' | 'add-parent' | 'delete' | 'move-up' | 'move-down' | 'indent' | 'outdent' | 'copy' | 'copy-node-labels' | 'cut' | 'paste' | 'paste-after' | 'toggle-task' | 'make-step' | 'make-dated' | 'make-question' | 'source' | 'insert-template' | 'undo' | 'redo';
export interface EmbeddedEditContext {
  sourcePath?: string;
  anchor?: {left: number; top: number; right: number; bottom: number};
}
export interface MapSurfaceOptions {
  useTransformPan?: () => boolean;
  getWidthMode?: () => WidthMode;
  getNodeMaxHeight?: () => number;
  showCreationHandles?: () => boolean;
  getEditorSourcePath?: () => string | undefined;
  getHotkeys?: () => Record<string, string>;
  getCollapseOnLeft?: () => boolean;
  getArrowAcrossBranches?: () => boolean;
  onFind?: () => void;
  getRenderKey?: () => string;
  releaseMarkdown?: (el: HTMLElement) => void;
  onAction: (action: NodeAction, nodeId: string | null) => void;
  onReparent?: (nodeId: string, targetId: string) => void;
  onMoveBranches?: (nodeIds: string[], targetId: string, position: DropPosition) => void;
  onState: (state: MapViewState) => void;
  onNodeSizesChange?: (before: Record<string, NodeSize> | undefined, after: Record<string, NodeSize> | undefined) => void;
  renderMarkdown: (text: string, el: HTMLElement) => void | Promise<void>;
  renderIcon?: (element: HTMLElement, icon: string) => void;
  onEditEmbed?: (nodeId: string, link: string, frame: HTMLElement, context?: EmbeddedEditContext) => boolean;
  onPreviewImage?: (image: HTMLImageElement, event: MouseEvent) => boolean;
  onOpenLink?: (link: string, event: MouseEvent) => void;
  onHoverLink?: (event: MouseEvent, target: HTMLElement, link: string) => void;
}
export interface Step {
  order?: number[];
  nodeId: string;
  line: number;
  text: string;
  completed: boolean;
  number: number | null;
  suffix: string;
  date: string | null;
  unknownDate: boolean;
  frozen: boolean;
}
