# OBS Chess Board

**[Download OBS Chess Board with Glass Green and Glass Wood](https://github.com/understandingothers789-pixel/OBS-Chess-Board/raw/refs/heads/main/downloads/OBS-Chess-Board.zip)**

Save the ZIP file, extract it, and double-click `obs-chess-board.html` inside to open the board in Chrome or Edge. The board runs offline.

## Make your first short

1. Click **First position → Load timed puzzle**, then **Play sequence**. The nine-second knight-fork example shows a question, a countdown, the fork, and the queen capture. Save your draft before loading it. For your own tactic, choose **Paste FEN or PGN** and load the position or game. For a FEN, play the solution on the board.
2. Click **Nf6+** or a move of your own. In **Shorts effects**, click **Countdown**, **Comet**, **Attacks**, or **Badge** to apply and preview it on that move. Edit the question under the countdown and set the answer caption to **On landing**. Replay the move to check that the question and answer make sense with the sound off.
3. Click **Open capture view**. In OBS, add a **Window Capture** of **OBS Chess Board — Capture**. Start and stop recording in OBS and play or step through the moves in the editor. See [V5.67 portrait setup](#record-with-the-v567-obs-scene) for the crop and placement.
4. Click **Save project** to keep an editable `.obsboard.json` with your marks, captions, and custom art.

### Shorts effects

Choose a move in **Moves & puzzle**. The **Shorts effects** panel appears below the move list and at the top of **Marks & effects**. Click a button to apply and preview an effect. Click it again to turn it off. A star in the move list identifies moves with these effects.

| Control | What viewers see |
| --- | --- |
| **Countdown** | A one- to five-second timer on an empty square and a shrinking border. The timer runs before the move’s hint, hold and meme. Enter a question in **Top caption until landing**. In **Captions**, set the answer to **On landing**. Choose outside captions to leave every square visible. |
| **Motion** | Choose **Spin** to turn a piece once in the plane of the board, or **Flip** to see the side of a 3D piece. Selecting a motion previews it on the current move. |
| **Comet** | A tapering trail follows the piece through its actual slide, jump or flip and disappears on landing. |
| **Attacks** | Animated arrows and brackets pick out up to two attacked pieces, prioritizing the king and queen. Discovered checks start at the checking piece. With no targets, **Move trace** shows the path just played. The lines describe attacks, including attacks by pinned pieces. They do not predict the best reply. |
| **Badge** | A symbol pops onto the upper right of the destination. Both move squares take its color. Pick `!!`, `!`, `!?`, `?!`, `?` or `??` yourself. The board does not score the move. |

New moves take 0.5 seconds by default, with 50 ms before, 400 ms in motion and 50 ms after. Countdown, overlays and follow-up effects can extend this. Existing projects and the timed puzzle keep their authored timing.

**Accent** sets the timer, trail and arrow color. **Reveal** sets how long the lines and badge stay up. A longer reveal extends short moves without changing the saved after hold. **Replay move** includes the full countdown. When you change a trail, line or badge, playback skips straight to the motion. Click the **Shorts** timeline row to inspect a frame. The effects are saved in projects and Move Looks. Attack lines update to match each new position.

For a quiet lesson, try **Countdown** and **Attacks** alone. For a fast capture, try **Comet** with a short badge reveal. When fitting a recording range to a target length, the countdown scales with the rest of the sequence.

## Edit and navigate a game

1. The editable knight fork opens on first launch. Later launches recover the last local draft. Stepping through moves saves the position separately so embedded media is only written when that media changes. Try **Reveal hint**, then **Reveal solution**. For your own puzzle, choose **Paste FEN or PGN**, paste a position and play the solution on the board. You can also open **Position editor** to place pieces yourself.
2. Click a move and use the drawing toolbar below the board. Right-drag between squares to draw an arrow or right-click a square to mark it. Open **Marks & effects** to fine-tune its color, opacity, and timing. For a meme before the move, choose **Starting square** and **Before move**.
3. Choose a motion and an optional follow-up. Open **Marks & effects** to keep the preview visible while scrolling the inspector. Use **Play this move**, click a track to preview its cue, or drag the playhead to inspect a frame. **Fine-tune timing and motion** includes the before and after holds for leaving room to narrate. A mark assigned to **On landing** or **After move** gets a brief display window even when the after hold is zero.
4. Click **Open capture view**, then step or play from the editor. The capture window follows the editor, including appearance, hints, playback and pauses. If the browser blocks the popup, use **Board only** in a regular browser window and press Esc to return to editing.
5. **Save project** stores all authored variations and visuals, including the local media. PGN import keeps main lines and nested variations. To revisit a branch, select its parent position and choose the continuation under **Variations**.

After you paste a PGN, click any move in the numbered White and Black columns. The current move stays visible as you navigate. Scroll down over the board to advance a move and scroll up to go back. The wheel works in the editor and the capture window. Use Left or Right outside the board to step through the active line. Tab onto the board, then use the arrow keys to move square focus and Enter to select. **Pick square on board** focuses the current anchor so you can reposition it with the keyboard. On wide screens, use **Move panel** to place the tools and moves on either side. Space plays or pauses. Ctrl+Z undoes edits and Ctrl+Shift+Z redoes them. The board accepts clicks and drags for moves.

### Board appearance and drawing

**Appearance** includes square palettes, six finishes, custom colors, and ready-made board looks. In **Piece library**, filter by source and pick **White**, **Black**, or **Both** before choosing an artwork card. Open **Full set and credits** to inspect all twelve pieces, see the artist, and follow the source link. The Lichess sets include Cburnett, Merida, Chessnut, Fantasy, RhosGFX, Spatial, and Kiwen Suwi. Firi comes from PyChess Variants. New PGNs keep your current appearance. [Artwork credits](obs-board/PIECE-ARTWORK-NOTICE.txt)

Projects saved with Chess.com’s Neo setting open with Cburnett artwork. The release uses Cburnett as the default and as the fallback for missing local assets or unavailable depth rendering. Embedded custom artwork stays with the project. [Neo provenance and compatibility](obs-board/NEO-ARTWORK-NOTICE.txt)

Choose **Appearance → Creator looks → Glass Green** or **Glass Wood** to apply the translucent Glass pieces to both sides. To keep your own square colors, select **Glass** in **Piece library**. [Preview Glass Wood after 1.e4 from Black’s side](docs/glass-wood.png). [See all twelve Glass pieces up close](docs/glass-pieces.png).

Choose **Appearance → Creator looks → Laurel Court** for ivory and evergreen pieces with gold detailing on sandstone squares. To use the pieces on your current board, choose **Laurel Court** in **Piece library**.

Choose **Appearance → Creator looks → Moss Terrace** for a 43° view with ivory and midnight pieces on a muted green board. The **Terrace** board finish applies the same angle to other artwork. Select **Flat** to return to a top-down view. Moss Terrace and Jade Vault share the new carved knight profile.

In **Appearance → Creator looks**, select **Jade Vault** for faceted gold and obsidian pieces on beveled jade squares or **Candy Club** for rounded vanilla and blueberry pieces on raised peach and coral tiles. Both 3D looks set the board and both sides at once. You can then customize either side in **Piece library**.

Under **Creator looks**, **Pixel Arena** pairs original mint-and-berry pixel pieces with a violet board. **Pocket Board** pairs neverRare’s minimalist Kiwen Suwi artwork with a peach board. **Neon Tactics** pairs a slate board with the icy blue and copper **Ice & Ember** finish on the original 3D Staunton pieces. Each piece set and palette can also be chosen separately. The Lichess catalog includes a pixel-art set and Kiwen Suwi. [Lichess Pixel set](https://github.com/lichess-org/lila/tree/63b61af64fcb1e58e0f35c0c742b242ed22d58f3/public/piece/pixel) · [Kiwen Suwi source](https://github.com/neverRare/kiwen-suwi/tree/7e8f3e473f43474baeebed01e76f054cb06c0100)

Open **Site references** to see the Take Take Take iOS screenshot and the Chess24 community artwork archive. Try **Broadcast Lavender** with Cburnett or **Archive Walnut** with Spatial for offline looks based on those board references. The cards show the bundled artwork used by the offline looks. The links open the source artwork and screenshots in your browser. [Take Take Take screenshot](https://github.com/srikanthamsa/snse/blob/aa777cbd4535779c35f96cbe7a846473cc2ccc0a/Resources/Fixtures/taketaketake-start.png) · [Chess24 community archive](https://github.com/orklann/chess24/tree/e16ff38bfa26042d3e7c5733e973434c35b4a59e)

**Import local piece pack** takes twelve local PNG, JPEG, WebP, or GIF files named `wK`, `wQ`, `wR`, `wB`, `wN`, `wP` and their Black counterparts, with image extensions. Import applies the pack to White and respects any explicit Black choice. The set cards or **Black piece set** can then apply the pack to Black.

Classic Blue, Ocean Blue, Lavender, and Maple use colors from Lichess’s published board theme definitions. [Lichess palette reference](https://github.com/lichess-org/lila/blob/63b61af64fcb1e58e0f35c0c742b242ed22d58f3/ui/lib/css/theme/board/_boards.scss)

In **Appearance → Piece artwork**, **Studio Ink** is a clean 2.5D set for lessons and **Tactics Rim** adds a warmer face and a bolder edge for featured tactics. **Edge thickness** changes the depth of both 2.5D sets. **Staunton 3D** uses six sculpted models, with a fixed orthographic camera and distinct light and dark finishes. White and Black can use different sets, and earlier projects keep their saved set selections. Open **Compare the knight flip in 9:16** to replay the same move with flat, illustrated depth, and sculpted pieces.

With depth pieces selected, **Flip** turns the piece to show its side and back. A partial turn eases back to the resting pose, and **Soft landing** gives the piece a small sway. For a short, mark the starting square **Before move** and choose one follow-up for the destination, such as **Target ring**. Preview it in the capture window at phone size to check whether the tactic reads with the sound off.

Pick a swatch or custom color in the drawing toolbar. Right-drag to draw an arrow. Right-click to fill or outline one square, depending on **Right-click square**. Hold **Shift** for red or **Ctrl** / **⌘** for blue. To cover several squares, choose **Fill squares** or **Draw boxes** under **Left button**, then drag between opposite corners. Press **Esc** to cancel a drag. Repeat a mark in the same color to remove it or in a different color to recolor it. Marks belong to the visible position, including when you draw on a paused preview, and appear in the OBS capture window.

## Reaction GIFs and effects

Choose a move, open **Marks & effects**, then click **Reaction GIFs → Browse reaction GIFs**. The eight built-in reactions include **Oh no, my queen**, **Brilliant !!**, **Holy hell**, **Facepalm**, **Find the move**, **Good game**, **Checkmate** and **Flagged**. Hover a tile for a quick look and click it to place and preview the GIF. The queen and puzzle prompts fill the starting square and lengthen short before-move holds to 0.7 seconds. The others start on landing. Expand the overlay to adjust placement, phase, delay, length and fade. Use **Add overlay image** for your own GIFs and still images.

### Choose how a meme sits on a square

Select a move and open **Marks & effects → Reaction GIFs**. Choose **New meme style** before adding a local image or GIF. Open an existing overlay to change its **Square style**.

- **Replace piece** clips the artwork to one square and hides the piece once that overlay is ready to display. The piece returns when the overlay ends. During playback, GIFs keep showing completed frames while the decoder catches up.
- **Spill past square** extends the artwork into neighboring squares. Adjust **Spill size**, **Horizontal spill offset**, and **Vertical spill offset**. Use **Hide piece during spill** if you want the graphic to replace the piece. The editor outlines the anchor square, artwork, and capture boundary while you pause on the overlay. Transparent GIFs and PNGs let the board show through around the artwork.
- **Layer on top** keeps the original square overlay behavior. Existing saved overlays still open with their original placement.

New GIF uploads play one cycle by default, up to 12 seconds. A before-move square meme extends the effective hold if it needs more time to finish. Trimming or deleting it removes the extra time while preserving the authored **Before hold**. Older projects keep their previously saved hold values. Click **Play this move** to watch the whole sequence. The board’s outer edge crops any spillover. GIFs have no audio, so use OBS for sound effects.

Use **Pick square on board** in the overlay to place it directly on a square. The visual timeline has rows for motion, memes, and the follow-up effect. Drag a meme or follow-up to adjust its phase offset, or drag the handle at the right edge to trim it. The handle also accepts Left and Right arrows in 10 ms steps. **Preview size** adjusts the workspace preview. The separate capture window shows the board at its own size.

**Ghost trail** is a main motion that leaves fading copies of the travelling piece. **Board ripple**, **Impact streaks**, **Target lock**, **Capture sparks**, **Spotlight** and **Confetti** are follow-ups that you can combine with any motion. Choose one to preview it on the board. Adjust color, spread, intensity, delay and duration under **Fine-tune timing and motion**.

The reaction art is original. The queen and en passant ideas draw on public community examples, and the set includes general chess reactions. [Queen blunder reference](https://github.com/gvkunchev/BotezGambitDetector) · [En passant reference](https://github.com/Minimal-Alexi/Chess-Engine-API/issues/8)

## Add capture captions

Select a move or the starting position, then open **Marks & effects → Captions**. Enter a **Top caption**, a **Bottom caption**, or both. Choose **Whole move**, **Before move**, or **On landing** for timed playback. A narration cue can be copied into the bottom caption with one click.

**Inside board edges** fits an existing square capture. **Bands above and below board** reserves two stable text areas and makes the square board smaller within the capture window. Choose the layout before framing the source in OBS. Keep captions short for easier reading on a phone.

## Reuse a Move Look

In **Marks & effects → Move animation → Move Looks**, name and save a move’s motion, marks, follow-up effect, and memes. Select the saved look to apply it to one move or an explicitly selected recording range. Marks tied to the source move’s start and landing squares follow the new move. Fixed overlay squares stay fixed. The action can be undone, and the destination move keeps its captions and narration cue.

The library and any images it needs are embedded in **Save project**. Pasting another PGN or FEN carries the current look library into the new game.

## Record with the V5.67 OBS scene

1. In OBS, duplicate **01 | Shorts - Board + Facecam** and keep its **1080 × 1920** portrait canvas.
2. Open the board’s capture window. In the duplicate scene, add a **Window Capture** source and select **OBS Chess Board — Capture**. Resize the browser window toward a square, then crop away browser borders and any black margins. Reset or recalibrate the previous website source’s crop and zoom for this window.
3. In **Edit Transform**, fit the cropped board to **752 × 752** at **X 164, Y 334**. Keep the facecam at **752 × 423**, **X 164, Y 1209**, and keep the existing mic and camera sources.
4. Start recording in OBS. Step through the puzzle in the editor, click **Play sequence**, or open **Moves & puzzle → Record range** to set inclusive start and end moves. Check the runtime, add optional narration notes, and use **Replay range**. The downloadable cue sheet lists times relative to the start of the range. The capture window reconnects to the editor after a refresh. When it loses contact, it shows a disconnected message instead of continuing to display a frozen position. Use **Reconnect capture** in the editor to reattach.

In **Record range → Fit to length**, choose 15, 30, or 60 seconds, or enter a custom target from 1 to 600 seconds. **Replay range** scales playback and the cue sheet together while preserving the authored timeline. **Use original timing** clears the target.

| Source | X | Y | Width | Height |
| --- | ---: | ---: | ---: | ---: |
| Board | 164 | 334 | 752 | 752 |
| Facecam | 164 | 1209 | 752 | 423 |

## Transfer chess data to Chess Animation Studio

**Copy FEN** takes the visible position. If the clipboard is unavailable, the board opens a read-only copy dialog with the FEN selected. **Export PGN** saves the active line and includes setup tags for custom starting positions. PGN import keeps nested variations. PGN export uses the line you selected. Use the saved `.obsboard.json` project for alternate lines, marks, motion, overlays and custom artwork. Chess Animation Studio can use the FEN and PGN through its existing import workflow. A future Studio frame adapter can use the following browser API.

- `window.obsChessBoard.getTimeline()` returns the active line’s duration in milliseconds and the `id`, `san`, `start` and `end` of each move.
- `window.obsChessBoard.getRecordingRange()` returns the authored start and end, fitted duration, and playback speed for the current range.
- `window.obsChessBoard.renderAt(ms)` pauses at a clamped time in the active line. Allow the browser to paint the next frame before taking a screenshot. When seeking into an image overlay for the first time, allow its image to load and the GIF frames to decode. The capture popup receives the same seek.
- GIF frame seeking uses the browser’s `ImageDecoder` to load frames on demand. Browsers without that decoder show a still preview. Current Chrome or Edge supports frame-accurate playback. Local images are limited to 4 MiB each and projects to 20 million characters of embedded image data.

## Build and verify

Use Node.js 22 or later. From the repository root, run:

```sh
npm ci
npm run build
npm test
npx playwright install chromium
npm run test:smoke
```

The build type-checks the board and writes `obs-board/obs-chess-board.html`. The browser smoke test opens that file with networking disabled and checks the editor and its capture window. Set `CHROMIUM_PATH` to use an installed test browser, or `OBS_BOARD_ELECTRON_PATH` to run the suite with a compatible Electron executable. Test screenshots and downloaded projects go to `test-results/obs-board/` by default.

The [pre-Shorts fixture](obs-board/fixtures/pre-shorts-fork.obsboard.json) was exported from Studio commit `97d6b14f3d4323326c83855b324133e2a3b29dfa` with a synthetic local piece pack, a legacy Neo selection for Black, move marks, captions, and a square-replacement GIF. The smoke test opens and saves it with the new build.

To regenerate the original reaction stickers, run `python obs-board/reactions/generate.py` with Pillow and DejaVu Sans installed. The HTML embeds the project license, artwork credits, and [third-party notices](docs/THIRD_PARTY.md).

## Migration history

The standalone board came from `obs-board/` on Chess Animation Studio’s [`feature/obs-board` branch](https://github.com/understandingothers789-pixel/Chess-Animation-Studio/tree/feature/obs-board) at [`5c790e85e6c5d45a9d8f8d855ec4c99fb6cf108b`](https://github.com/understandingothers789-pixel/Chess-Animation-Studio/commit/5c790e85e6c5d45a9d8f8d855ec4c99fb6cf108b). The 17 imported board commits retain their authors, dates, and original SHAs in `Source-commit` trailers. The destination’s original commit remains in `main` history. The particle helper, artwork, and licenses used by the board are included in this repository.

## Desktop implementation

The browser build uses the shared project model and playback clock. Draft storage, capture-session bookkeeping, and GIF decoding live in dedicated modules. A future Electron package can reuse the renderer and project files, provide native draft storage, and host the clean capture view in a dedicated window. The current release opens as a self-contained HTML file.

The preview and capture window follow the browser’s animation frames. The editor clock and timeline cursor refresh ten times per second during playback. Small move edits send just the changed positions to the capture window. System clock corrections leave an active recording’s timing intact. An overlay upload stays attached to the move selected when the file was chosen, so you can keep navigating during the import.

If another editor tab saves a newer draft, the older tab shows a draft conflict. **Save project** exports that tab’s own edits as a file. Reloading after saving the file opens the newest browser draft.

When you choose project files in quick succession, the newest selection takes precedence. Changing the duration of an earlier move preserves the frame of your paused preview as the move shifts on the timeline.

The depth sets are original meshes bundled in the HTML. The shared Canvas renderer uses depth testing and caches orthographic poses. It runs offline without WebGL. If Canvas depth rendering is unavailable, the editor shows a message and both windows use their flat fallback artwork.
