# Changelog

## 1.0.84

### Fixed

- Background tabs no longer switch from Markdown to a map or steal focus from an open node editor. A delayed automatic switch checks that its original note is still active and leaves focus where the user moved it.

## 1.0.83

### Fixed

- Reconcile unchanged branches within their own node ranges instead of repeatedly scanning the full map after an edit. Preserve source bytes, node identities and existing matching rules.

## 1.0.82

### Fixed

- Index saved node references and label/parent matches when restoring view state. Large maps with changed identities no longer rescan every node for every folded branch. Preserve ambiguous-match safety and all existing state fields.
- Deduplicate serialized node references with a set rather than repeated linear scans.

## 1.0.81

### New features

- Create and embed Excalidraw drawings at the current node-editor cursor with a TraceView command. Uses a fresh public Excalidraw API instance, supports embedded-note editors, respects the drawing folder, and leaves map text untouched until Save.
- Guard delayed insertion against a changed draft or cursor, and translate the command into all 11 supported languages. The original Excalidraw commands remain unchanged.

## 1.0.80

### Fixed

- Keep node-address markers clear of fold buttons in horizontal maps, including larger touch buttons. Node dimensions and vertical layouts remain unchanged.

## 1.0.79

### Fixed

- Let a fresh touch tap select a node immediately after swiping. The previous swipe’s accidental-click suppression no longer swallows the next deliberate tap; the swipe itself remains protected.

## 1.0.78

### Fixed

- Wait for the newest overlapping map reload before restoring selection after a save. On slower storage, an older reload could return early and select the neighbour occupying the new node’s former line.

## 1.0.77

### New features

- Choose links or expanded embedded-note contents when copying branches. Configure 0–3 levels; 0 copies the original branch without a prompt. Heading and block embeds are supported, wiki links retain their source context, and code examples stay literal.
- Bound copy expansion to 32 references and 512,000 text characters; missing, cyclic, unreadable and oversized embeds remain links. Expansion reads notes only. Cut operations keep the exact original Markdown.
- Translate the copy dialog and depth setting into all 11 supported languages.

## 1.0.76

### New features

- Resize an existing node with its corner while editing ordinary text or an embedded note. Draft text stays open, completed dimensions survive saving or cancelling text editing, and resize steps remain in the shared Undo history. Temporary unsaved new nodes gain the corner after creation.

### Fixed

- Keep manual preview height separate from editor sizing so unused preview space does not unnecessarily restrict the editing field.

## 1.0.75

### Fixed

- Recalculate temporary clipping padding for embedded-note editors after camera movement settles. Zooming out or panning a previously clipped note into view no longer retains the old blank space above or beside its editor.

## 1.0.74

### Fixed

- Keep horizontal columns aligned after manual node resizing in Fit visible column mode. Descendants start beyond the widest visible parent in each column, while individual node sizes and the Fit node content layout remain unchanged.

## 1.0.73

### Fixed

- Honor image dimensions saved by the native editor and allow images to grow inside manually resized nodes. Compact unsized previews retain their existing height limit.

## 1.0.72

### Fixed

- Apply the embedded-note font setting to previews inside a parent node editor too. Direct preview, direct editing and editing through the parent now share the same configured font size.
- Let embedded-note editors inherit the theme text size when no custom embedded-note size is set, without changing ordinary node fonts.

## 1.0.71

### Fixed

- Keep the selected-node count badge inside its toolbar button so horizontal toolbar scrolling no longer clips the top of the number.

## 1.0.70

### New features

- Undo and redo manual node resizing, corner resets and resetting all node sizes, in chronological order with text changes. A completed resize gesture adds one history step; cancelled gestures add none. Dimensions remain device-local, and restoring sizes does not write Markdown.

## 1.0.69

### Fixed

- Give editors in small manually resized nodes room for several text lines, bounded by the available viewport. Editing no longer collapses to a one-line field after a small resize, while saved preview dimensions remain unchanged.

## 1.0.68

### Fixed

- Require selecting a node before touch corner resizing, so swiping an unselected corner moves the map instead. Hide inactive touch resize handles.
- Prevent native image dragging outside node editors, allowing a node to be moved by holding its image. Keep native image operations inside editors.
- Reserve touch long presses for node dragging instead of opening the mouse context menu; tolerate minor finger jitter before the hold activates. Mouse context menus remain available.

## 1.0.67

### Fixed

- Highlight only the new node while creating it, rather than retaining the previously selected node too.
- Keep a saved multiline node selected instead of restoring the previous selection; preserve the editor camera position.

## 1.0.66

### Improved

- Reuse map geometry while typing when the edited node keeps the same width and height. Growing editors and explicit refreshes still update the layout normally. Avoid repainting the camera when visibility checks do not move it.

## 1.0.65

### Fixed

- Mirror native cursor selections without treating cursor movement as a text edit. Home/End and selection changes no longer trigger draft text handlers and full map layout. Actual text changes still synchronize and preserve local draft recovery.

## 1.0.64

### New features

- Show bounded map previews for whole-note map embeds in ordinary Markdown Reading view and native Live Preview. Nested map references remain links, and Show embedded map previews switches previews to links only.
- Keep previews up to date when their target changes or is renamed. Limit plugin preview parsing to 256 KB and rendering to 24 nodes across four visible tree levels; larger or unavailable targets retain a link. Heading and block embeds keep native rendering.

### Improved

- Share the preview renderer between ordinary notes and map nodes, preserving corner resizing and avoiding recursive map loading.

## 1.0.63

### Improved

- Add a visible drag grip to numbered planning steps. Dragging the grip reorders a step or selected group, while dragging text and links retains native behavior.
- Add Clear selection to the planning toolbar. After a selection rectangle, keep keyboard focus in the list so Escape clears the selection without opening a map. Escape also clears selection from other list controls.

## 1.0.62

### Improved

- Keep the height chosen by manual corner resizing even when a short node leaves empty space below its content. Automatic heights still follow the content, and default maximum height still limits long nodes.

### New features

- Add Reset all node sizes to Map actions, with a confirmation dialog. Reset widths and heights for the whole map, including folded nodes, on this device while keeping note contents and folds intact.

## 1.0.61

### Fixed

- Keep a moved branch visible and selected after indenting it into a collapsed previous sibling or moving it up one level. Preserve source content, node addresses and Undo/Redo.
- Disable nesting in the previous sibling when none exists or its Markdown kind is incompatible, in the node menu and command palette.

## 1.0.60

### Fixed

- Accumulate map selection across repeated Shift-drag rectangles without needing Ctrl/Cmd. Overlapping touch rectangles retain already selected nodes instead of toggling them off.
- Finish selection mode after one completed rectangle for mouse as well as touch, retaining the selection for another pass. Cancellation restores the previous selection.

## 1.0.59

### Improved

- Group node context-menu actions by purpose and add native icons, with separate editing, creation, folding, planning, links, clipboard, movement, source and deletion sections.
- Wrap long menu labels and display compact arrow-key hints to avoid overlaps. Keyboard navigation skips disabled actions and keeps separators out of the focus order.

## 1.0.58

### Fixed

- Use the native filename basename for map view titles. Native file reload and rename no longer turn an unchanged ordinary note into a .md.md file or drop the .mindmap part of a map filename.
- Keep existing filenames and note contents intact; this fix does not automatically rename previously duplicated extensions.

## 1.0.57

### Fixed

- Let manually resized nodes show more of embedded map previews. Remove the preview’s separate compact height cap and wrap labels to use the resized width. The node’s chosen maximum height still controls scrolling.
- Resetting node dimensions restores compact preview limits. Automatic previews keep their existing bounded rendering budget.

## 1.0.56

### Added

- Rectangle selection in planning lists with Shift-drag on the list background or the selection mode button. Add to the current selection; after a rectangle, leave selection mode and keep selected items.
- Escape or pointer cancellation restores the selection from before the rectangle. Normal text selection remains available outside selection mode.

## 1.0.55

### Added

- Select planning list items with Ctrl/Cmd-click, Shift ranges, keyboard Space/Shift+Arrow, or the selection mode button. Keep normal row opening, native links and text selection.
- Apply completion, remove step numbers, or move execution order to selected items. Ctrl/Cmd+Shift+Up/Down and drag handles move selected steps together within their map.

### Improved

- Preserve selected node identities across queue edits, including Undo/Redo. Multi-map bulk actions keep an undo entry for each changed note.

## 1.0.54

### Added

- Planning list count formats: open, open/total, completed/total, or total. Use the same counts in map group headings and map filter suggestions.
- Sort map groups and filter suggestions together by count ascending, count descending, or name. Remember the chosen sort in the list view.

### Improved

- Load other map counts lazily when opening the map picker, in small batches with a compact cache. Opening a scoped planning list still reads only the selected maps. Counts respect excluded branches.

## 1.0.53

### Improved

- Resize horizontal and vertical map viewports without rebuilding every node and connector, reducing sidebar animation work on large maps. Keep SVG viewport dimensions stable between resize frames.
- Preserve full layout updates for editing, Outline, and Table views.

## 1.0.52

### Fixed

- Keep colored highlights readable and consistent between map previews and inline native editing when a theme forces black highlight text or yellow backgrounds.
- Keep native highlight color swatches inline and compact despite theme rules for ordinary images. Changes are scoped to TraceView.

## 1.0.51

### Fixed

- Respect per-node and default maximum height while editing, preventing a constrained embedded note from growing to the full viewport. Short content still uses its natural height.
- Keep unsized images in embedded map notes at their natural available width instead of theme percentage shrinkage; explicit image width attributes remain untouched.

## 1.0.50

### Improved

- Double-click images in maps to use the native Obsidian fullscreen image viewer, keeping the map open. Single clicks select the node. Older hosts without the viewer retain safe attachment opening.
- Images inside embedded notes no longer trigger editing of the enclosing note on double-click.

## 1.0.49

### Fixed

- Keep the active editing region in place when switching to a note embedded inside the current native editor. Preserve the map position and keep the new editor clear of clipping ancestors.
- Resolve nested embedded-note links relative to the file being edited, so identically named notes in other folders are not edited accidentally.

## 1.0.48

### Fixed

- Keep an embedded-note node anchored when entering or leaving inline editing, including high zoom and a node larger than the viewport. Place the editor within the visible part of the embed instead of recentering the map.
- Preserve layout coordinates across full renders and use the current camera scale for embedded-editor positions. Ignore stale editor-follow requests after editing finishes.

## 1.0.47

### Added

- Scroll overflowing selected nodes with the mouse wheel or touchpad while hovering them, including members of a multiple selection. Unselected nodes, nodes without scrollable content and the background continue to pan the map. Preserve pinch zoom and prevent map jumps at a selected note’s scroll boundary.

### Fixed

- Deliver real pointer clicks to the resize corner so a double click resets both manual dimensions. Restore the configured node-width mode and default maximum height, or automatic height when no limit is configured.

## 1.0.46

### Changed

- Disable node-creation drag handles by default on desktop while keeping them enabled on mobile. Opt in on desktop from the collapsed Advanced options section.
- Allocate creation-handle controls only while enabled and remove them immediately when disabled. Ordinary node creation shortcuts remain available.

## 1.0.45

### Added

- Choose folders directly in the planning map filter. Include Markdown tasks from that folder and descendants, including ordinary notes outside automatic map patterns.
- Match folder paths by their full prefix so similarly named neighboring folders stay excluded. Keep reads scoped to the selected folder and limit visible filter suggestions to 100.

## 1.0.44

### Added

- Configure the planning-list toolbar independently: always visible, visible on hover/focus, or hidden. A persistent menu button restores access to its display modes.
- Apply planning-toolbar preferences immediately to loaded list views without loading deferred tabs. Mobile retains its visible controls.

## 1.0.43

### Changed

- Highlight search matches in rendered Steps · Deadlines · QA labels while preserving Markdown links and formatting.
- Replace the diagonal open-node button with row hover feedback and direct row navigation. Keep text selection, link actions and keyboard Enter navigation available.

## 1.0.42

### Added

- Apply all three completed-task display modes to Deadlines: hidden, inline in date order, or a collapsible completed footer. Uncheck a completed deadline to return it to the active date list, with Undo/Redo preserved.

## 1.0.41

### Fixed

- Highlight every visible search match live while editing a node, including the search results list. Clear highlights when search closes or its query is cleared.
- Paint native-editor search matches using browser highlight ranges without changing CodeMirror DOM, draft text, selection or undo history. Provide a matching overlay for the text-editor fallback.
- Exclude live editor DOM from ordinary rendered-map text highlighting.

## 1.0.40

### Added

- Set embedded-note font size independently of ordinary map nodes and Obsidian’s global font. Apply the same size in preview and inline embedded-note editing; leave the field blank to follow the theme.
- Set a default maximum node height for horizontal and vertical maps. Short notes retain their natural height, long notes scroll, and device-local manual sizes take precedence. Blank restores automatic height.

## 1.0.39

### Added

- Resize individual nodes in horizontal and vertical maps by dragging their lower-right corner. Width reflows the content without scaling text; height limits long content with scrolling and shrinks naturally for short content.
- Save manual dimensions in device-local view state, preserving Markdown and synced files. Restore dimensions after reopening and keep them attached to node identities.
- Reset a manual size with a double click or Home on its handle; arrow keys adjust dimensions. Escape or pointer cancellation restores the previous size. Outline and Table retain their own layouts.

## 1.0.38

### Changed

- Create multiline embedded notes from one compact name-and-search prompt, with an editable generated filename and fuzzy suggestions for existing notes.
- Use the note filename as its embedded title, move the original node text into the new note without repeating it above the embed, and enter inline editing immediately. Preserve parent context when attaching an existing note.
- Open the same workflow directly from the embed toolbar button. Keep the ordinary link button separate.
- Offer multiline-note creation on Shift+Enter inside a regular node editor, ahead of the sibling shortcut. Cancel returns to the unchanged draft; normal multiline Enter remains native.

## 1.0.37

### Fixed

- Wrap long embedded-note titles within map nodes, including themes that normally keep embed titles on one line.
- Keep the embedded-note hover outline inside its frame, aligned with the existing leading border.

## 1.0.36

### Changed

- Select embedded-note nodes with a single click and edit the specific embedded note with a double click. Preserve native links and controls.
- Double-click embedded notes inside the native node editor to save the parent draft and switch to editing the embedded note. If saving fails, keep the parent draft open.

## 1.0.35

### Fixed

- Apply toolbar preferences immediately when background map tabs are deferred by Obsidian. Keep those tabs unloaded and apply the current preferences when they are activated.
- Refresh only loaded map and planning views during setting, draft and vault updates, avoiding calls to unavailable methods on deferred views.

## 1.0.34

### Fixed

- Open images and other non-Markdown attachments in their native viewers instead of forcing a Markdown editor, preventing binary attachments from being saved as text.
- Reject non-Markdown files at map opening, source mode, restored map state and guarded text writes, including queued writes.


## 1.0.33

### Fixed

- Treat automatic conversion from Markdown to map as the same native navigation visit. Back now returns to the previous file instead of reopening the current map after a native embedded-link jump; forward navigation is preserved.


## 1.0.32

### Changed

- Highlight editable embedded-note frames on hover and edit the selected frame in place. Keep the rest of the node visible and muted until editing ends.

### Fixed

- Focus the embedded-note editor rather than the entire surrounding node. Preserve the edited node position through save and subsequent preview layout instead of jumping to the top of a tall node.


## 1.0.31

### Changed

- Move the multiline-note button from the selected node corner to the node editing toolbar. Save the current draft before showing conversion and existing-note choices.
- Keep the embedded-note editing command in the command palette and remove its ambiguous node context-menu entry; click the embedded note frame to edit it directly.


## 1.0.30

### Added

- Choose how completed tasks appear in Steps: hidden, in a collapsible footer per map (default), or in their original order with muted text. Uncheck a completed task to restore it to the active list.
- Remember the chosen display mode with the queue tab state. Completed tasks retain conflict protection and queue Undo/Redo.


## 1.0.29

### Added

- Attach an existing Markdown note below the current node title, without modifying the attached file. Preserve children, anchors and Undo/Redo.
- A single corner button follows the selected node and offers conversion or choosing an existing note; it is hidden during editing and multiple selection.


## 1.0.28

### Added

- Convert a node into an embedded multiline note from its context menu or the command palette. Ask for a short title above the embed and move the original node text into a Markdown file next to the map.
- Keep children, block addresses, checkbox state, step numbers and deadlines in the map. Cancelling the title prompt creates no file; conflicting map edits prevent conversion.


## 1.0.27

### Changed

- Disable pattern syntax, map file patterns and the reset button while automatic map opening is off. Keep the saved patterns and restore the controls immediately when it is enabled.

## 1.0.26

### Added

- Edit embedded Markdown notes directly inside a map node with native Obsidian Live Preview. Enter inserts a new line; Ctrl/Cmd+Enter or the save button commits the note.
- Click an embedded note frame to edit that specific note, including nodes containing several embeds. Links and embedded controls retain their own actions.
- Preserve the parent map and its children, keep existing note line endings, and reject conflicting external edits. Cancelling a new note creates no file.

## 1.0.25

### Changed

- Group plugin settings into General, Opening notes, Planning lists, Map appearance, Navigation and Map hotkeys sections.

## 1.0.24

### Fixed

- Leave the new navigation-history shortcuts unassigned so they do not override existing branch collapse and expand shortcuts. History actions remain available in the map menu, command palette and map shortcut settings.

## 1.0.23

### Added

- Back and forward navigation now includes arrow selection and branch depth changes, with 30 in-memory view states.
- Use configurable Mod+Alt+Left and Mod+Alt+Right shortcuts, command-palette actions or the map menu to navigate view history.

## 1.0.22

### Fixed

- Defer and coalesce native draft layout until the current editor update has finished.
- Close stale autocomplete ranges before measuring the editor, preventing out-of-range position errors after text is shortened.
- Cancel queued native layout when a draft closes.

## 1.0.21

### Added

- Click a node address marker, or focus it and press Enter, to list incoming links and embedded references.
- Resolve references from Obsidian's metadata cache on demand, including same-note references and relative paths.
- Open a referring node in its map or source view and access address removal from the same menu.

## 1.0.20

### Added

- Remove a selected node's block address from its context menu or command palette after a warning.
- Restore the removed address with Undo. Confirmation defaults to Cancel and concurrent note changes prevent stale edits.

## 1.0.19

### Fixed

- Repeat the numbered-step command to remove a step number while keeping the task status, deadline, label and children. Repeat again to assign a new number.
- Apply the same numbering toggle to a selection in one undoable change.

## 1.0.18

### Fixed

- Confirm an empty new node to cancel its creation without writing a blank Markdown item.
- Clearing and confirming an existing leaf deletes it with Undo support and conflict checks.
- Clearing a parent retains its placeholder title and children.

## 1.0.17

### Added

- Optional device-local memory for the last note view, including manually opened Markdown maps. Keeps up to 500 map paths and follows renames and deletions.

### Fixed

- Automatic opening of matching notes takes priority over remembered Markdown when reopening a note.
- Explicit Open as Markdown remains active in the current tab.
- Links respect automatic opening and remembered map modes.

## 1.0.16

### Fixed

- Fit individual node widths in the vertical tree's column mode and align each generation below its tallest node.
- Rename the vertical layout to Tree.

## 1.0.15

### Fixed

- Start the planning queue with the current note and read only matching files.
- Apply map filters on Enter or when leaving the field. Clear the field for all maps, use glob patterns or /regular expressions/ to select groups.
- Ignore stale file reads when the queue filter changes.

## 1.0.14

### Fixed

- Render planning queue labels once and open their internal Markdown links relative to the source note.
- Allow selecting and copying queue text. Drag numbered steps using their reorder controls.
- Open a node by clicking its queue row while preserving text selection and interactive controls.
## 1.0.13

### Added

- Return to previous or next locations after following a node link or search result. Restore selection and collapsed branches.
- Optionally use arrow keys to continue across branches.
- Copy a node's text from its menu, or move completed child branches to the bottom.
- Show a compact preview of embedded maps one level deep. Nested maps appear as links. Turn previews off in settings.
- Open image attachments directly from the map. Large embedded tables scroll within the node.
- Add touch momentum, colored highlights and desktop toolbar visibility modes.

## 1.0.12

### Added

- A vertical tree layout with orientation-aware arrow keys, creation handles, and drop targets.
- Write multiline text in an embedded Markdown note while keeping the node title and children in the map.

## 1.0.11

### Added

- Pan the map when dragging a branch near the viewport edge.
- Add task completion and deadline buttons to the mobile toolbar.
- Switch between the map and its Markdown in the same tab, following the selected node or cursor.

### Fixed

- Dropping onto a collapsed parent keeps it collapsed and avoids jumping to the moved branch.
- Place the caret inside a new highlight in the native node editor.
- Dim completed node text, including formatted content.

## 1.0.10

### Added

- Find text in the active draft, selected nodes, or the whole map. Highlight matching text within nodes.
- Use one touch selection rectangle at a time and keep the resulting selection. A second rectangle can add or remove nodes.
- Copy selected nodes without their descendants. Paste branches collapsed by default, with a setting to keep them expanded.
- Move selected sibling branches one place up or down while preserving their children and relative order.

## 1.0.9

### Added

- Editable map and branch exclusions for Steps, Deadlines and QA.
- Markdown labels, a deadline calendar, step number removal, and Undo/Redo in the planning queue.
- Reorder numbered steps with deadlines while preserving their dates.
- Use Home and End to select the first or last sibling. Press Right to return to the child you last left with Left.

### Fixed

- Saving a parent node with an empty title keeps its children and gives it a placeholder title.
- Step rows show a single completion checkbox.

## 1.0.8 — 2026-11-23

### Bug fixes

- Keep the node editor and its confirmation buttons above the on-screen keyboard by reserving space for the controls currently displayed.

## 1.0.7 — 2026-11-23

### New features

- Create the first node in an empty map using **Add first node**, the sibling toolbar button or Enter.
- Press **Shift+Enter** to add a sibling above the selected node.
- Use the toolbar or creation handles while editing to save the current node and begin the next child, parent or sibling.

### Bug fixes

- Keep the newly saved node selected, including when inserting above another node.
- Focus the editor before adjusting its position for the visible viewport.
- Keep the current draft open when saving fails during chained creation.

## 1.0.6 — 2026-11-23

### New features

- Recover unfinished node edits on Android using device-local storage.
- Offer a **Recover local draft** button on the affected map and a command to find saved drafts.
- Resume a saved draft when its original node still matches, or read and copy its text from the recovery dialog.
- Clear a draft after saving or explicitly discarding it. Draft recovery creates no additional Markdown notes.

## 1.0.5 — 2026-11-23

### Bug fixes

- Focus **Continue editing** in the discard confirmation. Accidentally pressing Escape followed by Enter now returns to the draft.

## 1.0.4 — 2026-11-23

### New features

- Insert a Templater or core Templates template at the source Markdown line of a selected map node.
- Choose a template from the node context menu or command palette, then return to the map after insertion.
- Support multiline template output as separate branches and undo a template insertion from the map.

### Bug fixes

- Preserve existing block IDs when a plain template appends text to the selected node.
- Preserve source line endings around template edits, including repeated invocations.
- Keep the filename field stable while it is being edited.

## 1.0.3 — 2026-11-14

### Bug fixes

- Restore native editor command focus for formatting shortcuts in node drafts.
- Reacquire the editor keyboard scope after focus returns, without stacking scopes.
- Remove generic Map and Node text hover tooltips while retaining accessible labels.

## Validation and known limitations

- Version 1.0.7 passed 156 automated tests with one environment-dependent test skipped, plus a desktop Obsidian check covering empty-map creation, native-editor Shift+Enter, chained child creation and the saved Markdown.
- Android draft recovery was exercised through the Android feature path in desktop Obsidian across a renderer restart. Physical Android keyboard and viewport behavior still require device verification.
- Multi-window checks covered three windows, four map views, alternating edits, concurrent edit conflicts, linked-note renaming and wheel events. An isolated renderer crash occurred during an earlier run and did not recur in subsequent checks. Its cause remains unresolved.
- Integration with Templater and the native Markdown editor uses internal Obsidian or plugin APIs with version compatibility limits.
