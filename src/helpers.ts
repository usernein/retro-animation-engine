import { avatarManager, getEffectManager, state } from "./avatargerador";

export function decompileAnimationShorthand(framesArray: any) {
  if (!framesArray || framesArray.length === 0) return '';

  const outputBlocks = [];
  let currentBlockStr = null;
  let repeatCount = 0;

  // Helper to format a single frame object into your shorthand block
  function serializeFrame(bodyparts) {
    return bodyparts
      .map((part) => {
        let line = `${part.id}:${part.action}`;

        // Only append modifiers if they exist and are not the default 0
        if (part.frame !== undefined && part.frame !== 0)
          line += `:frame${part.frame}`;
        if (part.dx !== undefined && part.dx !== 0) line += `:dx${part.dx}`;
        if (part.dy !== undefined && part.dy !== 0) line += `:dy${part.dy}`;
        if (part.dd !== undefined && part.dd !== 0) line += `:dd${part.dd}`;

        return line;
      })
      .join('\n');
  }

  for (const frame of framesArray) {
    const thisBlockStr = serializeFrame(frame.bodyparts);

    // If this frame perfectly matches the last one, just increment the repeat counter
    if (thisBlockStr === currentBlockStr) {
      repeatCount++;
    } else {
      // If it's different, push the previous block to our output array
      if (currentBlockStr !== null) {
        outputBlocks.push(`${currentBlockStr}\nrepeat:${repeatCount}`);
      }
      // Start tracking the new block
      currentBlockStr = thisBlockStr;
      repeatCount = 1;
    }
  }

  // Don't forget to push the very last block after the loop finishes
  if (currentBlockStr !== null) {
    outputBlocks.push(`${currentBlockStr}\nrepeat:${repeatCount}`);
  }

  // Join all blocks with a double newline for readability
  return outputBlocks.join('\n\n');
}

export function compileAnimationShorthand(input) {
  const result = [];
  const blocks = input.trim().split(/\n\s*\n/);

  let speed = null;
  const savedBlocks = {};
  const parsedBlocks = [];

  // --- PASS 1: Parse all blocks into memory ---
  for (const block of blocks) {
    const trimmedBlock = block.trim();

    // Catch the interpolation token
    if (trimmedBlock === '...') {
      parsedBlocks.push({ type: 'interpolate' });
      continue;
    }

    const lines = block.split('\n');
    let bodyparts = [];
    let repeatCount = null;
    let ignoreBlock = false;
    let blockName = null;
    let defaultParts = [];
    let hasNormalParts = false; // Tracks if we actually typed out limbs in this block

    for (let line of lines) {
      line = line.trim();
      if (!line || line.startsWith('#') || line.startsWith('//')) continue;

      // --- FIX 1: Process macros line-by-line so they can be stacked! ---
      const macroMatch = line.match(/^\{([\w-]+)\}$/);
      if (macroMatch) {
        // If we typed normal limbs before this macro in the same block, save them first
        if (hasNormalParts && !ignoreBlock) {
          const newKeyframe = {
            type: 'keyframe',
            bodyparts: [...bodyparts],
            repeatCount: repeatCount ?? speed ?? 1,
          };
          parsedBlocks.push(newKeyframe);
          if (blockName)
            savedBlocks[blockName] = JSON.parse(JSON.stringify(newKeyframe));

          bodyparts = [];
          hasNormalParts = false;
          blockName = null;
        }

        const mName = macroMatch[1];
        if (savedBlocks[mName]) {
          parsedBlocks.push(JSON.parse(JSON.stringify(savedBlocks[mName])));
        } else {
          console.warn(
            `[Animation Compiler] Warning: Macro '{${mName}}' not found.`,
          );
        }
        continue;
      }

      if (line.startsWith('name:')) {
        blockName = line.split(':')[1].trim();
        continue;
      }
      if (line.startsWith('speed:')) {
        ignoreBlock = true;
        speed = parseInt(line.split(':')[1], 10);
        continue;
      }
      if (line.startsWith('default:')) {
        defaultParts = line.split(':').slice(1);
        continue;
      }
      if (line.startsWith('repeat:')) {
        repeatCount = parseInt(line.split(':')[1], 10);
        continue;
      }

      // Parse normal body part line
      hasNormalParts = true;
      const parts = line.split(':');
      const id = parts[0];
      let action = parts[1];
      const allowedActions = "Default Move CarryItem UseItem Talk Dance Wave Respect Sit Sleep Idle Blow".split(" ");
      for (const a of allowedActions) {
        if ((action ?? "").toLowerCase() == a.toLowerCase()) {
          action = a;
          break;
        }
      }


      const partData = {
        id,
        frame: 0,
        ...(action ? { action } : {}),
        dy: 0,
        dd: 0,
        dx: 0,
      };

      function parseModifier(modifier) {
        if (!modifier) return;
        const match = modifier.match(/^(dx|dy|dz|dd|frame)([-0-9]+)$/);
        if (match) partData[match[1]] = parseInt(match[2], 10);
      }

      for (const modifier of defaultParts) parseModifier(modifier);
      for (const modifier of parts.slice(2)) parseModifier(modifier);

      bodyparts.push(partData);
    }

    // --- FIX 2: Only push the block if it actually contains body parts ---
    if (!ignoreBlock && hasNormalParts) {
      const newKeyframe = {
        type: 'keyframe',
        bodyparts,
        repeatCount: repeatCount ?? speed ?? 1,
      };
      parsedBlocks.push(newKeyframe);

      if (blockName) {
        savedBlocks[blockName] = JSON.parse(JSON.stringify(newKeyframe));
      }
    }
  }

  // --- PASS 2: Construct frames and process "..." ---
  for (let i = 0; i < parsedBlocks.length; i++) {
    const current = parsedBlocks[i];

    if (current.type === 'interpolate') {
      const prev = parsedBlocks[i - 1];
      const next = parsedBlocks[i + 1];

      if (
        !prev ||
        prev.type !== 'keyframe' ||
        !next ||
        next.type !== 'keyframe'
      )
        continue;

      let maxSteps = 1;
      for (const prevPart of prev.bodyparts) {
        const nextPart = next.bodyparts.find((p) => p.id === prevPart.id);
        if (nextPart) {
          maxSteps = Math.max(
            maxSteps,
            Math.abs(nextPart.dx - prevPart.dx),
            Math.abs(nextPart.dy - prevPart.dy),
            Math.abs(nextPart.dd - prevPart.dd),
            Math.abs(nextPart.frame - prevPart.frame),
          );
        }
      }

      for (let step = 1; step < maxSteps; step++) {
        const ratio = step / maxSteps;

        const interpolatedBodyparts = prev.bodyparts.map((prevPart) => {
          const nextPart = next.bodyparts.find((p) => p.id === prevPart.id);
          if (!nextPart) return { ...prevPart };

          return {
            ...prevPart,
            dx: Math.round(prevPart.dx + (nextPart.dx - prevPart.dx) * ratio),
            dy: Math.round(prevPart.dy + (nextPart.dy - prevPart.dy) * ratio),
            dd: Math.round(prevPart.dd + (nextPart.dd - prevPart.dd) * ratio),
            frame: Math.round(
              prevPart.frame + (nextPart.frame - prevPart.frame) * ratio,
            ),
          };
        });

        const repeats = speed ?? 1;
        for (let r = 0; r < repeats; r++) {
          result.push({
            bodyparts: JSON.parse(JSON.stringify(interpolatedBodyparts)),
          });
        }
      }
    } else {
      for (let r = 0; r < current.repeatCount; r++) {
        result.push({
          bodyparts: JSON.parse(JSON.stringify(current.bodyparts)),
        });
      }
    }
  }

  return result;
}

export function changeEffect(code: string, effect: number = null) {
  console.log("changing to ", code)
  if (!avatarManager) return console.log("avatarManager not true");

  const effectAssetDownloadManager = getEffectManager();
  if (!effectAssetDownloadManager) return console.log("effectAssetDownloadManager not true");

  if (!code.trim()) {
    const dances = [
      ...effectAssetDownloadManager._effectMap.entries(),
    ].filter((f) => f[0].startsWith('dance.')) as [
      string,
      any[],
    ][];

    for (const [, effects] of dances) {
      const animation = [...Object.values(effects[0]._animation)][0] as any;
      if (!(animation as any).originalFrames) continue;
      animation.frames = (animation as any).originalFrames;
      avatarManager.structure.registerAnimation(effects[0]._animation);
    }

    return console.log("no code");
  }

  const compiled = compileAnimationShorthand(code);
  console.log(JSON.stringify(compiled, null, 1));

  const dances = [
    ...effectAssetDownloadManager._effectMap.entries(),
  ].filter((f) => f[0].startsWith('dance.')) as [
    string,
    any[],
  ][];

  for (const [, effects] of dances) {
    const animation = [...Object.values(effects[0]._animation)][0] as any;
    if (!(animation as any).originalFrames)
      (animation as any).originalFrames = [...animation.frames];
    animation.frames = compiled;
    avatarManager.structure.registerAnimation(effects[0]._animation);
  }

  state.compiled = compiled
}
