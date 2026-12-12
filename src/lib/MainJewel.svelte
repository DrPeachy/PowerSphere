<script lang="ts">
  import { mountLiquidGlass } from "./glassGl";
  import { resolveGlyph } from "./jewel";

  let {
    sphereStyle = "glass",
    glyph = null,
  }: {
    sphereStyle?: string | null;
    glyph?: string | null;
  } = $props();

  let mark = $derived(resolveGlyph(sphereStyle ?? "glass", glyph));
  let canvas = $state<HTMLCanvasElement | null>(null);

  $effect(() => {
    const node = canvas;
    const glass = !sphereStyle || sphereStyle === "glass";
    if (!node || !glass) return;
    return mountLiquidGlass(node);
  });
</script>

<div class="body glass" class:on={sphereStyle === "glass" || !sphereStyle}>
  <i class="layer caus"></i>
  <i class="layer rim"></i>
  <i class="layer spec"></i>
  <i class="layer spec-soft"></i>
  <i class="layer caustic"></i>
  <i class="layer lip-shadow"></i>
  <canvas bind:this={canvas} class="glass-gl" aria-hidden="true"></canvas>
</div>
<div class="body pearl" class:on={sphereStyle === "pearl"}>
  <i class="layer iri"></i>
  <i class="layer spec"></i>
</div>
<div class="body jade" class:on={sphereStyle === "jade"}>
  <i class="layer glow"></i>
  <i class="layer spec"></i>
</div>
<div class="body obsidian" class:on={sphereStyle === "obsidian"}>
  <i class="layer halo"></i>
  <i class="layer gloss"></i>
</div>
<div class="body titanium" class:on={sphereStyle === "titanium"}>
  <i class="layer sheen"></i>
  <i class="layer rim"></i>
</div>
<div class="body mercury" class:on={sphereStyle === "mercury"}>
  <i class="layer reflect"></i>
  <i class="layer spec"></i>
</div>

<div class="sigil plus" class:on={mark === "plus"}>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path class="arm" pathLength="1" d="M12 12V4.8" />
    <path class="arm" pathLength="1" d="M12 12V19.2" />
    <path class="arm" pathLength="1" d="M12 12H4.8" />
    <path class="arm" pathLength="1" d="M12 12H19.2" />
  </svg>
</div>
<div class="sigil dots" class:on={mark === "dots"} aria-hidden="true">
  <i></i><i></i><i></i><i></i>
</div>
<div class="sigil petals" class:on={mark === "petals"} aria-hidden="true">
  <i class="petal p1"></i>
  <i class="petal p2"></i>
  <i class="petal p3"></i>
  <i class="petal p4"></i>
</div>
<div class="sigil compass" class:on={mark === "compass"} aria-hidden="true">
  <svg viewBox="0 0 24 24">
    <path
      class="star"
      d="M12 3.2 C12.55 8.6 15.4 11.45 20.8 12 C15.4 12.55 12.55 15.4 12 20.8 C11.45 15.4 8.6 12.55 3.2 12 C8.6 11.45 11.45 8.6 12 3.2 Z"
    />
    <circle class="star-core" cx="12" cy="12" r="1.35" />
  </svg>
</div>
