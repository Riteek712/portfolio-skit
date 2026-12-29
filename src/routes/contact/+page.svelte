<script lang="ts">
  import { SITE_URL } from "$lib/seo";

  const pageTitle = "Contact Riteek Rakesh | AI & GTM Engineer";
  const pageDescription =
    "Get in touch with Riteek Rakesh for AI engineering, Voice AI systems, AI agents, and B2B GTM automation opportunities.";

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
</script>

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="description" content={pageDescription} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={`${SITE_URL}/contact`} />
  <meta property="og:title" content={pageTitle} />
  <meta property="og:description" content={pageDescription} />
  <meta name="twitter:url" content={`${SITE_URL}/contact`} />
  <meta name="twitter:title" content={pageTitle} />
  <meta name="twitter:description" content={pageDescription} />
</svelte:head>

<div class="pt-24 pb-12 max-w-7xl mx-auto w-full px-6 md:px-12">
  <section id="contact" class="py-12 w-full">
    <!-- Contact card -->
    <div
      class="rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 p-8 sm:p-12"
    >
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        <!-- Left card block -->
        <div
          class="lg:col-span-5 flex flex-col justify-between text-left space-y-8"
        >
          <div class="space-y-4">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-white">
              Let's Build the Future
            </h1>
            <p class="text-sm text-[#8f92b2] leading-relaxed">
              Have a complex problem that needs an architectural solution? Or
              just want to discuss the latest in systems engineering? Drop a
              message.
            </p>
          </div>

          <!-- Contact Links -->
          <div class="space-y-4">
            <!-- Email -->
            <div class="flex items-center gap-4">
              <div
                class="flex items-center justify-center w-10 h-10 rounded-lg bg-violet-500/10 text-violet-400"
              >
                <i class="fa-solid fa-envelope" />
              </div>
              <div>
                <div
                  class="text-[9px] uppercase tracking-widest font-extrabold text-[#8f92b2]"
                >
                  EMAIL
                </div>
                <a
                  href="mailto:riteek7.12@gmail.com"
                  class="text-sm text-white hover:text-violet-300 transition-colors"
                  >riteek7.12@gmail.com</a
                >
              </div>
            </div>

            <!-- Phone -->
            <div class="flex items-center gap-4">
              <div
                class="flex items-center justify-center w-10 h-10 rounded-lg bg-violet-500/10 text-violet-400"
              >
                <i class="fa-solid fa-phone" />
              </div>
              <div>
                <div
                  class="text-[9px] uppercase tracking-widest font-extrabold text-[#8f92b2]"
                >
                  PHONE
                </div>
                <a
                  href="tel:7439776780"
                  class="text-sm text-white hover:text-violet-300 transition-colors"
                  >7439776780</a
                >
              </div>
            </div>

            <!-- Location -->
            <div class="flex items-center gap-4">
              <div
                class="flex items-center justify-center w-10 h-10 rounded-lg bg-violet-500/10 text-violet-400"
              >
                <i class="fa-solid fa-location-dot" />
              </div>
              <div>
                <div
                  class="text-[9px] uppercase tracking-widest font-extrabold text-[#8f92b2]"
                >
                  LOCATION
                </div>
                <div class="text-sm text-white">Remote / India</div>
              </div>
            </div>
          </div>

          <!-- Social Projections row -->
          <div class="space-y-2">
            <div
              class="text-[9px] uppercase tracking-widest font-extrabold text-[#8f92b2]"
            >
              SOCIAL PROJECTIONS
            </div>
            <div class="flex items-center gap-4 text-[#8f92b2] text-lg">
              <a
                href="https://github.com/Riteek712"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-white transition-colors"
                aria-label="GitHub"><i class="fa-solid fa-terminal" /></a
              >
              <a
                href="https://www.linkedin.com/in/riteek-rakesh-459299208"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-white transition-colors"
                aria-label="LinkedIn"><i class="fa-solid fa-cube" /></a
              >
              <a
                href="mailto:riteek7.12@gmail.com"
                class="hover:text-white transition-colors"
                aria-label="Email"><i class="fa-solid fa-envelope" /></a
              >
            </div>
          </div>
        </div>

        <!-- Right Form Block -->
        <form
          on:submit={handleSubmit}
          class="lg:col-span-7 flex flex-col justify-between space-y-6 text-left"
        >
          <div class="space-y-4">
            <!-- Name field -->
            <div class="space-y-2">
              <label
                for="name"
                class="text-[9px] uppercase tracking-widest font-extrabold text-[#8f92b2]"
                >NAME</label
              >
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
              <label
                for="email"
                class="text-[9px] uppercase tracking-widest font-extrabold text-[#8f92b2]"
                >EMAIL</label
              >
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
              <label
                for="message"
                class="text-[9px] uppercase tracking-widest font-extrabold text-[#8f92b2]"
                >MESSAGE</label
              >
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
            <div
              class="text-xs font-bold {isError ? 'text-rose-400' : 'text-violet-400'}"
            >
              {statusMessage}
            </div>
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
</div>
