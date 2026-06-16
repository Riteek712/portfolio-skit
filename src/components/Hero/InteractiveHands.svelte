<script lang="ts">
  import { onMount, onDestroy } from "svelte";

  let canvas: HTMLCanvasElement;
  let container: HTMLDivElement;
  let ctx: CanvasRenderingContext2D | null = null;
  let animationFrameId: number;

  let width = 0;
  let height = 0;

  // Mouse / Touch position
  let mouse = { x: -1000, y: -1000 };
  let isHovered = false;

  interface Particle {
    nx: number; // Normalized x inside bounds (0 to 1)
    ny: number; // Normalized y inside bounds (0 to 1)
    x: number;  // Current screen x
    y: number;  // Current screen y
    baseX: number; // Baseline screen x
    baseY: number; // Baseline screen y
    colorVal: number; // 0 (rust) to 1 (bright red)
    targetColorVal: number;
    brightness: number;
    size: number;
  }

  let particles: Particle[] = [];
  let imageLoaded = false;
  let imageWidth = 1;
  let imageHeight = 1;

  onMount(() => {
    ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Load silhouette image
    const img = new Image();
    img.src = "/assets/hands_silhouette.png";
    img.onload = () => {
      imageWidth = img.width;
      imageHeight = img.height;

      // Sample image on offscreen canvas
      const offscreen = document.createElement("canvas");
      // Use fixed width for sampling to keep particle count consistent
      const sampleW = 600;
      const sampleH = Math.round(sampleW * (img.height / img.width));
      offscreen.width = sampleW;
      offscreen.height = sampleH;

      const octx = offscreen.getContext("2d");
      if (octx) {
        octx.drawImage(img, 0, 0, sampleW, sampleH);
        const imgData = octx.getImageData(0, 0, sampleW, sampleH);
        const data = imgData.data;

        // Grid spacing step: 4 for rich density, performance is excellent
        const step = 4;
        const tempParticles: Particle[] = [];

        for (let y = 0; y < sampleH; y += step) {
          for (let x = 0; x < sampleW; x += step) {
            const idx = (y * sampleW + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const a = data[idx + 3];

            // Image has black silhouette on white background
            // Sample dark/opaque pixels
            if (a > 150 && r < 120 && g < 120 && b < 120) {
              tempParticles.push({
                nx: x / sampleW,
                ny: y / sampleH,
                x: 0,
                y: 0,
                baseX: 0,
                baseY: 0,
                colorVal: 0,
                targetColorVal: 0,
                brightness: 0.5 + Math.random() * 0.5,
                size: 2.2 + Math.random() * 1.2
              });
            }
          }
        }

        particles = tempParticles;
        imageLoaded = true;
        handleResize();
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    tick();
  });

  onDestroy(() => {
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    }
  });

  function handleResize() {
    if (!canvas || !container) return;
    width = container.clientWidth;
    height = container.clientHeight;
    canvas.width = width;
    canvas.height = height;

    if (!imageLoaded || particles.length === 0) return;

    const imgAR = imageWidth / imageHeight;

    // Full screen width end-to-end
    const renderW = width;
    const renderH = renderW / imgAR;

    const offsetX = 0;
    const offsetY = (height - renderH) / 2 - 30; // centered vertically with slight offset upward

    // Compute baseline coordinates
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.baseX = offsetX + p.nx * renderW;
      p.baseY = offsetY + p.ny * renderH;

      // Initialize position if not set
      if (p.x === 0 && p.y === 0) {
        p.x = p.baseX + (Math.random() - 0.5) * 50;
        p.y = p.baseY + (Math.random() - 0.5) * 50;
      }
    }
  }

  // Handle pointer inputs
  function handleMouseMove(e: MouseEvent) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    isHovered = true;
  }

  function handleMouseLeave() {
    mouse.x = -1000;
    mouse.y = -1000;
    isHovered = false;
  }

  function handleTouchMove(e: TouchEvent) {
    if (!canvas || e.touches.length === 0) return;
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.touches[0].clientX - rect.left;
    mouse.y = e.touches[0].clientY - rect.top;
    isHovered = true;
  }

  function handleTouchEnd() {
    mouse.x = -1000;
    mouse.y = -1000;
    isHovered = false;
  }

  // Animation Loop
  function tick() {
    if (ctx && canvas) {
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, width, height);

      const hoverRadius = width < 768 ? 70 : 110;
      const repelForce = width < 768 ? 12 : 22;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Interaction calculation
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let targetX = p.baseX;
        let targetY = p.baseY;

        if (isHovered && dist < hoverRadius && dist > 0) {
          const force = (hoverRadius - dist) / hoverRadius;
          targetX += (dx / dist) * force * repelForce;
          targetY += (dy / dist) * force * repelForce;
          p.targetColorVal = 1.0;
        } else {
          p.targetColorVal = 0.0;
        }

        // Smooth color interpolation
        p.colorVal += (p.targetColorVal - p.colorVal) * 0.12;

        // Smooth positioning
        p.x += (targetX - p.x) * 0.15;
        p.y += (targetY - p.y) * 0.15;

        // Color computation: Base dark rust red -> Hot red (#ff2525)
        const baseR = 80 * p.brightness;
        const baseG = 36 * p.brightness;
        const baseB = 36 * p.brightness;

        const hoverR = 255;
        const hoverG = 30 * p.brightness;
        const hoverB = 30 * p.brightness;

        const r = Math.round(baseR + (hoverR - baseR) * p.colorVal);
        const g = Math.round(baseG + (hoverG - baseG) * p.colorVal);
        const b = Math.round(baseB + (hoverB - baseB) * p.colorVal);

        ctx.fillStyle = `rgb(${r},${g},${b})`;
        // Render as sharp squares
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }
    }

    animationFrameId = requestAnimationFrame(tick);
  }
</script>

<!-- svelte-ignore a11y-no-static-element-interactions -->
<div
  bind:this={container}
  class="absolute inset-0 w-full h-full cursor-none overflow-hidden select-none bg-black"
  on:mousemove={handleMouseMove}
  on:mouseleave={handleMouseLeave}
  on:touchmove|passive={handleTouchMove}
  on:touchend={handleTouchEnd}
>
  <canvas bind:this={canvas} class="block w-full h-full" />
</div>

<style>
  canvas {
    pointer-events: none;
  }
</style>
