<script lang="ts">
  import { onMount } from "svelte";
  import { loaderFinished } from "../lib/stores";

  let displayProgress = 0;
  let isVisible = true;

  $: paddedProgress = String(displayProgress).padStart(3, "0");

  $: statusText =
    displayProgress < 20
      ? "DEPLOYING NEURAL ENVIRONMENT..."
      : displayProgress < 45
      ? "ESTABLISHING WEBGL CHANNELS..."
      : displayProgress < 70
      ? "SAMPLING SILHOUETTE GRID..."
      : displayProgress < 90
      ? "COMPILING DYNAMIC INTERACTION..."
      : displayProgress < 100
      ? "OPTIMIZING VIEWPORT CACHES..."
      : "SYSTEM ONLINE // WELCOME.";

  onMount(() => {
    const initLoader = async () => {
      const { gsap } = await import("gsap");

      let progressObj = { val: 0 };
      gsap.to(progressObj, {
        val: 100,
        duration: 1.8,
        ease: "power2.out",
        onUpdate: () => {
          displayProgress = Math.floor(progressObj.val);
        },
        onComplete: () => {
          // Keep system online message visible for a short time
          setTimeout(() => {
            const exitTl = gsap.timeline({
              onComplete: () => {
                loaderFinished.set(true);
                isVisible = false;
              }
            });

            exitTl
              .to(".loader-header", {
                opacity: 0,
                y: -15,
                duration: 0.5,
                ease: "power2.in"
              })
              .to(
                ".loader-footer",
                {
                  opacity: 0,
                  y: 15,
                  duration: 0.5,
                  ease: "power2.in"
                },
                "<"
              )
              .to(
                ".loader-center",
                {
                  opacity: 0,
                  scale: 0.95,
                  duration: 0.6,
                  ease: "power2.inOut"
                },
                "-=0.3"
              )
              .to(
                ".loader-container",
                {
                  opacity: 0,
                  duration: 0.6,
                  ease: "power3.inOut"
                },
                "-=0.4"
              );
          }, 400);
        }
      });
    };

    initLoader();
  });
</script>

{#if isVisible}
  <div
    class="loader-container fixed inset-0 z-[9999] bg-[#070814] flex flex-col justify-between p-8 md:p-16 select-none overflow-hidden"
  >
    <!-- Digital Neon Matrix Grid Background -->
    <div
      class="absolute inset-0 opacity-[0.08] mix-blend-screen pointer-events-none"
      style="
        background-image: 
          linear-gradient(rgba(184, 130, 255, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(184, 130, 255, 0.1) 1px, transparent 1px);
        background-size: 40px 40px;
      "
    />
    
    <!-- Central Radial Violet Glow -->
    <div
      class="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(184,130,255,0.05)_0%,transparent_70%)]"
    />

    <!-- Header Panel -->
    <div
      class="loader-header flex justify-between items-center text-[9px] md:text-[10px] tracking-[0.25em] font-mono text-[#8f92b2]/60 uppercase z-10"
    >
      <div class="flex items-center gap-2">
        <span class="inline-block w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
        <span>SYSTEM_CORE : {displayProgress < 100 ? "INITIALIZING" : "ACTIVE"}</span>
      </div>
      <div>[ RITEEK RAKESH // PORTFOLIO V2 ]</div>
    </div>

    <!-- Central Progress Number and Bar -->
    <div class="loader-center flex flex-col items-center justify-center text-center z-10 flex-grow">
      <div class="relative">
        <h2
          class="text-8xl sm:text-[10rem] font-bold tracking-tighter text-white font-mono leading-none select-none text-glow"
        >
          {paddedProgress}
        </h2>
        <span class="absolute -top-1 -right-6 text-sm font-bold tracking-widest text-violet-400 font-mono">
          %
        </span>
      </div>

      <!-- Sleek Glowing Progress Line -->
      <div class="w-[200px] sm:w-[240px] h-[1px] bg-slate-800/80 relative overflow-hidden my-6 rounded-full">
        <div
          class="absolute top-0 left-0 h-full bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 shadow-[0_0_8px_#b882ff]"
          style="width: {displayProgress}%; transition: width 0.05s ease-out;"
        />
      </div>
    </div>

    <!-- Footer System Logs -->
    <div
      class="loader-footer flex flex-col sm:flex-row justify-between items-start sm:items-center text-[9px] md:text-[10px] tracking-[0.2em] font-mono text-[#8f92b2]/50 uppercase z-10 gap-2 w-full"
    >
      <div class="flex items-center min-h-[16px]">
        <span class="text-violet-400 font-bold mr-1">&gt;</span>
        <span class="text-white/80">{statusText}</span>
        <span class="inline-block w-1 h-3 bg-violet-400 ml-1 animate-[blink_1s_infinite]" />
      </div>
      <div>[ LOC_DEV // 2026 ]</div>
    </div>
  </div>
{/if}

<style>
  .text-glow {
    text-shadow: 0 0 40px rgba(184, 130, 255, 0.25);
  }

  @keyframes blink {
    0%, 100% { opacity: 0; }
    50% { opacity: 1; }
  }
</style>
