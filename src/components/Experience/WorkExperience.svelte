<script lang="ts">
  const timeline = [
    {
      years: "2022 — PRESENT",
      role: "Senior Systems Architect",
      company: "Global Nexus Cloud",
      description: "Spearheaded the migration of legacy monolith architectures into distributed microservices using Rust and K8s. Reduced infrastructure latency by 45% while managing a team of 12 engineers.",
      tags: ["KUBERNETES", "RUST", "GRPC"]
    },
    {
      years: "2018 — 2022",
      role: "Full-Stack Engineer",
      company: "Synth Analytics",
      description: "Built real-time data visualization dashboards for Fortune 500 clients. Optimized React rendering cycles and implemented robust TypeScript patterns across the frontend ecosystem.",
      tags: ["REACT", "TYPESCRIPT", "D3.JS"]
    },
    {
      years: "2017 — 2019",
      role: "Software Developer",
      company: "Vertex Solutions",
      description: "Developed core API services for a high-traffic e-commerce platform. Focused on database optimization and implementing CI/CD pipelines that reduced deployment time by 60%.",
      tags: ["NODE.JS", "POSTGRESQL", "DOCKER"]
    }
  ];

  let name = "";
  let email = "";
  let message = "";
  let statusMessage = "";
  let isError = false;
  let isSubmitting = false;

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      isError = true;
      statusMessage = "Please fill in all fields.";
      return;
    }

    isSubmitting = true;
    isError = false;
    statusMessage = "";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message })
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        isError = true;
        statusMessage = data.error || "Failed to send message.";
        return;
      }

      statusMessage = "Message Transmitted Successfully!";
      name = "";
      email = "";
      message = "";
      setTimeout(() => {
        statusMessage = "";
      }, 4000);
    } catch {
      isError = true;
      statusMessage = "Network error. Please try again.";
    } finally {
      isSubmitting = false;
    }
  }

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (!name || !email || !message) {
      statusMessage = "Please fill in all fields.";
      return;
    }
    // Simulate API call
    statusMessage = "Message Transmitted Successfully!";
    name = "";
    email = "";
    message = "";
    setTimeout(() => {
      statusMessage = "";
    }, 4000);
  }
</script>

<section id="experience" class="py-24 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-violet-500/5">
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
    <!-- Left Column: Title & Intro -->
    <div class="lg:col-span-4 space-y-4 text-left lg:sticky lg:top-28">
      <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
        Professional <br />
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">Timeline</span>
      </h2>
      <p class="text-sm sm:text-base text-[#8f92b2] leading-relaxed">
        A curated history of technical leadership, architectural decision-making, and high-impact engineering across the stack.
      </p>
    </div>

    <!-- Right Column: Timeline Path -->
    <div class="lg:col-span-8 relative pl-8 border-l border-violet-500/10 space-y-12">
      {#each timeline as item}
        <div class="relative text-left space-y-4">
          <!-- Timeline Node dot -->
          <span class="absolute -left-[37px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-slate-950 bg-violet-400 shadow-md shadow-violet-400/50"></span>

          <!-- Timeline content -->
          <div class="space-y-2">
            <span class="text-[10px] tracking-widest font-extrabold text-pink-400 uppercase">{item.years}</span>
            <h3 class="text-xl font-bold text-white leading-snug">{item.role}</h3>
            <div class="text-sm font-semibold text-violet-300">{item.company}</div>
          </div>

          <p class="text-sm text-[#8f92b2] leading-relaxed max-w-2xl">{item.description}</p>

          <!-- Timeline tags -->
          <div class="flex flex-wrap gap-2 pt-2">
            {#each item.tags as tag}
              <span class="text-[8px] font-extrabold tracking-widest text-[#8f92b2] bg-slate-900/40 border border-violet-500/5 px-2 py-0.5 rounded uppercase">{tag}</span>
            {/each}
          </div>
        </div>
      {/each}
    </div>
  </div>

  <!-- Contact card ("Let's Build the Future") -->
  <div id="contact" class="mt-24 rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 p-8 sm:p-12">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
      <!-- Left card block -->
      <div class="lg:col-span-5 flex flex-col justify-between text-left space-y-8">
        <div class="space-y-4">
          <h3 class="text-2xl sm:text-3xl font-extrabold text-white">Let's Build the Future</h3>
          <p class="text-sm text-[#8f92b2] leading-relaxed">
            Have a complex problem that needs an architectural solution? Or just want to discuss the latest in systems engineering? Drop a message.
          </p>
        </div>

        <!-- Contact Links -->
        <div class="space-y-4">
          <!-- Email -->
          <div class="flex items-center gap-4">
            <div class="flex items-center justify-center w-10 h-10 rounded-lg bg-violet-500/10 text-violet-400">
              <i class="fa-solid fa-envelope" />
            </div>
            <div>
              <div class="text-[9px] uppercase tracking-widest font-extrabold text-[#8f92b2]">EMAIL</div>
              <a href="mailto:riteek7.12@gmail.com" class="text-sm text-white hover:text-violet-300 transition-colors">riteek7.12@gmail.com</a>
            </div>
          </div>

          <!-- Location -->
          <div class="flex items-center gap-4">
            <div class="flex items-center justify-center w-10 h-10 rounded-lg bg-violet-500/10 text-violet-400">
              <i class="fa-solid fa-location-dot" />
            </div>
            <div>
              <div class="text-[9px] uppercase tracking-widest font-extrabold text-[#8f92b2]">LOCATION</div>
              <div class="text-sm text-white">Remote / San Francisco, CA</div>
            </div>
          </div>
        </div>

        <!-- Social Projections row -->
        <div class="space-y-2">
          <div class="text-[9px] uppercase tracking-widest font-extrabold text-[#8f92b2]">SOCIAL PROJECTIONS</div>
          <div class="flex items-center gap-4 text-[#8f92b2] text-lg">
            <a href="https://github.com/Riteek712" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors" aria-label="GitHub"><i class="fa-solid fa-terminal" /></a>
            <a href="https://www.linkedin.com/in/riteek-rakesh-459299208" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors" aria-label="LinkedIn"><i class="fa-solid fa-cube" /></a>
            <a href="https://x.com/RiteekRakesh" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors" aria-label="Twitter"><i class="fa-solid fa-at" /></a>
          </div>
        </div>
      </div>

      <!-- Right Form Block -->
      <form on:submit={handleSubmit} class="lg:col-span-7 flex flex-col justify-between space-y-6 text-left">
        <div class="space-y-4">
          <!-- Name field -->
          <div class="space-y-2">
            <label for="name" class="text-[9px] uppercase tracking-widest font-extrabold text-[#8f92b2]">NAME</label>
            <input
              type="text"
              id="name"
              bind:value={name}
              placeholder="John Doe"
              class="w-full bg-[#070814]/60 border border-violet-500/15 focus:border-violet-500/40 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors"
              required
            />
          </div>

          <!-- Email field -->
          <div class="space-y-2">
            <label for="email" class="text-[9px] uppercase tracking-widest font-extrabold text-[#8f92b2]">EMAIL</label>
            <input
              type="email"
              id="email"
              bind:value={email}
              placeholder="john@company.com"
              class="w-full bg-[#070814]/60 border border-violet-500/15 focus:border-violet-500/40 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors"
              required
            />
          </div>

          <!-- Message field -->
          <div class="space-y-2">
            <label for="message" class="text-[9px] uppercase tracking-widest font-extrabold text-[#8f92b2]">MESSAGE</label>
            <textarea
              id="message"
              bind:value={message}
              rows="4"
              placeholder="How can I help you?"
              class="w-full bg-[#070814]/60 border border-violet-500/15 focus:border-violet-500/40 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors resize-none"
              required
            ></textarea>
          </div>
        </div>

        {#if statusMessage}
          <div class="text-xs font-bold {isError ? 'text-rose-400' : 'text-violet-400'}">{statusMessage}</div>
        {/if}

        <button
          type="submit"
          disabled={isSubmitting}
          class="w-full py-4 rounded-xl bg-violet-400 hover:bg-violet-300 disabled:opacity-50 disabled:cursor-not-allowed text-xs font-bold tracking-widest text-[#070814] hover:shadow-lg active:scale-[0.98] transition-all duration-200 uppercase"
        >
          {isSubmitting ? "TRANSMITTING..." : "TRANSMIT MESSAGE"}
        </button>
      </form>
    </div>
  </div>
</section>