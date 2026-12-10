(function () {
  window.JEXORA_RICH_BLOGS = window.JEXORA_RICH_BLOGS || {};

  const TOC_ITEMS = [
    { id: 'step-1-keyword-research', label: '1. Master Keyword Research and Search Intent' },
    { id: 'step-2-on-page-seo', label: '2. Nail Your On-Page SEO Fundamentals' },
    { id: 'step-3-local-seo', label: '3. Dominate with Local SEO for Small Businesses' },
    { id: 'step-4-people-first-content', label: '4. Publish Helpful, People-First Content' },
    { id: 'step-5-technical-seo-speed', label: '5. Fix Technical SEO and Page Speed' },
    { id: 'step-6-backlinks-internal-links', label: '6. Build Quality Backlinks and Internal Links' },
    { id: 'step-7-track-progress', label: '7. Track Progress and Know When to Get Help' },
    { id: 'faqs-google-ranking', label: 'Frequently Asked Questions (FAQs)' },
  ];

  const LOCAL_SEO_TABLE = [
    {
      step: 'Claim & Verify Google Business Profile',
      why: 'Controls how your business appears on Google Maps and local search results.',
      impact: 'Critical',
      badgeCls: 'bg-[#FEE2E2] text-[#B91C1C] border-[#FCA5A5]',
    },
    {
      step: 'Maintain NAP Consistency',
      why: 'Your Name, Address, and Phone number must match 100% across your site, Yelp, Facebook, and directories.',
      impact: 'High',
      badgeCls: 'bg-[#DBEAFE] text-[#1D58C8] border-[#93C5FD]',
    },
    {
      step: 'Collect & Respond to Reviews',
      why: "Regular 5-star reviews build customer trust and signal prominence to Google's local algorithm.",
      impact: 'Critical',
      badgeCls: 'bg-[#FEE2E2] text-[#B91C1C] border-[#FCA5A5]',
    },
    {
      step: 'Create Location-Specific Pages',
      why: 'If you serve multiple cities, dedicate a unique page with local details to each service area.',
      impact: 'Medium–High',
      badgeCls: 'bg-[#E0F2FE] text-[#0369A1] border-[#7DD3FC]',
    },
  ];

  const FAQS = [
    {
      q: '1. How long does it take to get my website on top of Google search?',
      a: "Typically, it takes 3 to 6 months to start seeing noticeable improvements in organic rankings and traffic, depending on your industry competition and your website's current health. Less competitive local keywords can sometimes rank within a few weeks once your Google Business Profile and on-page SEO are properly optimized.",
    },
    {
      q: '2. Can I do SEO myself, or do I need SEO services for small businesses?',
      a: 'You can definitely handle the basics yourself—such as setting up your Google Business Profile, asking customers for reviews, writing helpful blog posts, and optimizing page titles. However, if you are in a competitive market or lack the time for technical fixes and link building, hiring vetted SEO services for small businesses often delivers a faster and stronger return on investment.',
    },
    {
      q: '3. What is the fastest way to improve local search rankings?',
      a: 'The fastest way to improve local search rankings is to fully optimize your Google Business Profile. Choose the most accurate primary business category, upload high-quality photos of your business and work, fill out all services and hours, and consistently gather authentic customer reviews while replying to every single one.',
    },
    {
      q: '4. Do I need to pay Google Ads to rank higher in organic search?',
      a: 'No. Paying for Google Ads places your website in the sponsored section at the top of the page, which stops the moment you pause your budget. Organic rankings are earned through relevance, authority, and user experience—and Google does not give organic ranking boosts just because you run paid ads.',
    },
    {
      q: '5. How often should a small business publish new blog content?',
      a: 'Consistency matters far more than daily volume. Publishing 2 to 4 well-researched, genuinely helpful articles per month that answer specific customer questions is plenty for most small businesses to build steady authority and climb search rankings over time.',
    },
  ];

  function renderRichContent(post) {
    const shareUrl = encodeURIComponent('https://jexorasolutions.com/blog/' + post.slug + '/');
    const shareTitle = encodeURIComponent(post.title);

    return `
      <!-- Introduction -->
      <div class="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
        <p>
          Getting your business noticed online can feel like an uphill battle when big brands dominate the search results. However, learning <strong>how to get your website on top of Google search</strong> does not require a massive corporate budget—it requires a focused, smart strategy tailored to how real customers search today.
        </p>
        <p>
          Whether you run a local bakery, a law firm, or a boutique agency, mastering <strong>local SEO for small businesses</strong> puts your brand directly in front of high-intent buyers actively looking for your products or services. Below is a step-by-step blueprint featuring proven <strong>Google ranking tips for small businesses</strong> to help you climb to Page 1 and stay there.
        </p>
      </div>

      <!-- Table of Contents -->
      <nav id="blog-toc" aria-label="Table of Contents" class="bg-[#F2F7FF] border border-[#D5E3F8] border-t-4 border-t-[#1D58C8] p-6 sm:p-7 shadow-sm">
        <div class="flex items-center justify-between gap-4 pb-4 border-b border-[#D5E3F8]">
          <div>
            <p class="ds-eyebrow-dark">QUICK NAVIGATION</p>
            <p class="text-lg font-bold text-[#0E2A6E] mt-0.5">Table of Contents</p>
          </div>
          <span class="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4B638C] bg-white border border-[#D5E3F8] px-3 py-1">7-Step Blueprint</span>
        </div>
        <ol class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
          ${TOC_ITEMS.map(
            (item, idx) => `
            <li>
              <a href="#${item.id}" data-toc-link="${item.id}" class="toc-anchor flex items-start gap-2.5 py-1 px-2 rounded transition-colors text-[#0F2557] hover:text-[#1D58C8] hover:bg-white">
                <span class="text-[11px] font-bold text-[#1D58C8] bg-white border border-[#D5E3F8] w-6 h-6 flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
                <span class="font-medium leading-snug">${item.label}</span>
              </a>
            </li>
          `
          ).join('')}
        </ol>
      </nav>

      <!-- Visual 1: 7-Step Google Ranking Roadmap -->
      <figure class="my-6 border border-[#D5E3F8] bg-white shadow-md overflow-hidden">
        <img src="/assets/blog-google-ranking-7-pillars-visual.svg?v=20261210" alt="7-step SEO roadmap showing how small businesses get their website on top of Google search" width="1200" height="720" loading="lazy" decoding="async" class="w-full h-auto block" />
        <figcaption class="px-4 py-3 text-xs text-[#4B638C] bg-[#F2F7FF] border-t border-[#D5E3F8]">
          The 7-step blueprint combining keyword intent, on-page fundamentals, Local SEO, E-E-A-T content, technical speed, backlinks, and analytics.
        </figcaption>
      </figure>

      <!-- Step 1 -->
      <section id="step-1-keyword-research" class="scroll-mt-28 space-y-4">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#0E2A6E]">1. Master Keyword Research and Search Intent</h2>
        <p class="text-sm sm:text-base text-[#334155] leading-relaxed">
          Before writing a single word of content, you need to know the exact phrases your customers type into Google. Many small businesses make the mistake of targeting broad, ultra-competitive terms (like "shoes" or "plumbing"). Instead, focus on <strong>long-tail keywords</strong>—specific, multi-word phrases that show clear buying intent.
        </p>
        <ul class="space-y-3 text-sm sm:text-base text-[#334155]">
          <li class="bg-[#F2F7FF] border-l-4 border-[#1D58C8] p-4"><strong class="text-[#0E2A6E]">Target Local &amp; Niche Phrases:</strong> Instead of "marketing agency," target "affordable digital marketing agency in Austin."</li>
          <li class="bg-[#F2F7FF] border-l-4 border-[#00B8FF] p-4"><strong class="text-[#0E2A6E]">Understand Search Intent:</strong> Ask yourself why someone is searching that term. Are they looking for quick information (informational intent) or ready to hire someone right now (transactional intent)? Build pages that directly satisfy that specific need.</li>
          <li class="bg-[#F2F7FF] border-l-4 border-[#1D58C8] p-4"><strong class="text-[#0E2A6E]">Analyze Your Competitors:</strong> Search your main services on Google, look at the top three organic results, and note what topics, headings, and questions they cover.</li>
        </ul>
      </section>

      <!-- Step 2 -->
      <section id="step-2-on-page-seo" class="scroll-mt-28 space-y-4">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#0E2A6E]">2. Nail Your On-Page SEO Fundamentals</h2>
        <p class="text-sm sm:text-base text-[#334155] leading-relaxed">
          On-page SEO tells Google's crawlers what your page is about and why it deserves to rank. Implementing these small business SEO tips on every page of your site creates an immediate foundation for visibility:
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-white border border-[#D5E3F8] border-t-4 border-t-[#1D58C8] p-5 space-y-2 shadow-sm">
            <h3 class="text-base font-bold text-[#0E2A6E]">Title Tags</h3>
            <p class="text-xs sm:text-sm text-[#4B638C] leading-relaxed">Place your primary keyword near the beginning of your page title, keeping it under 60 characters so it doesn't get cut off in search results.</p>
          </div>
          <div class="bg-white border border-[#D5E3F8] border-t-4 border-t-[#00B8FF] p-5 space-y-2 shadow-sm">
            <h3 class="text-base font-bold text-[#0E2A6E]">Meta Descriptions</h3>
            <p class="text-xs sm:text-sm text-[#4B638C] leading-relaxed">Write a compelling 150–155 character summary with a clear call to action to boost your click-through rate (CTR).</p>
          </div>
          <div class="bg-white border border-[#D5E3F8] border-t-4 border-t-[#1D58C8] p-5 space-y-2 shadow-sm">
            <h3 class="text-base font-bold text-[#0E2A6E]">Header Hierarchy (H1, H2, H3)</h3>
            <p class="text-xs sm:text-sm text-[#4B638C] leading-relaxed">Use only one H1 tag per page (your main headline). Break up your content using H2 and H3 subheadings sprinkled naturally with secondary keywords.</p>
          </div>
          <div class="bg-white border border-[#D5E3F8] border-t-4 border-t-[#00B8FF] p-5 space-y-2 shadow-sm">
            <h3 class="text-base font-bold text-[#0E2A6E]">Image Optimization</h3>
            <p class="text-xs sm:text-sm text-[#4B638C] leading-relaxed">Compress large image files so they load fast, and write descriptive Alt Text explaining what the image shows for both accessibility and image search rankings.</p>
          </div>
        </div>

        <!-- Visual 2: On-Page SEO Anatomy & Google SERP Snippet -->
        <figure class="my-6 border border-[#D5E3F8] bg-white shadow-md overflow-hidden rounded-lg">
          <img src="/assets/blog-onpage-seo-anatomy-visual.jpg" alt="Visual blueprint showing On-Page SEO anatomy: title tag under 60 characters, meta description, H1 to H3 heading hierarchy, and image optimization" width="1200" height="640" loading="lazy" decoding="async" class="w-full h-auto block" />
          <figcaption class="px-4 py-3 text-xs text-[#4B638C] bg-[#F2F7FF] border-t border-[#D5E3F8]">
            Anatomy of a Page-1 optimized small business page: crisp title tag, compelling meta description, logical H1–H3 structure, and compressed images with descriptive Alt text.
          </figcaption>
        </figure>
      </section>

      <!-- Step 3 -->
      <section id="step-3-local-seo" class="scroll-mt-28 space-y-5">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#0E2A6E]">3. Dominate with Local SEO for Small Businesses</h2>
        <p class="text-sm sm:text-base text-[#334155] leading-relaxed">
          If you serve customers in a specific city, neighborhood, or region, <strong>local SEO for small businesses</strong> is your single highest-ROI marketing channel. Nearly half of all Google searches have local intent, and appearing in the "Local Map Pack" (the top three map listings) drives massive foot traffic and phone calls.
        </p>

        <div class="space-y-3">
          <h3 class="text-lg font-bold text-[#0E2A6E]">Quick Local SEO Action Checklist</h3>
          <div class="overflow-x-auto border border-[#D5E3F8] shadow-sm">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr class="bg-[#0E2A6E] text-white">
                  <th class="px-4 py-3.5 font-bold uppercase tracking-[0.08em] text-[11px]">Action Step</th>
                  <th class="px-4 py-3.5 font-bold uppercase tracking-[0.08em] text-[11px]">Why It Matters</th>
                  <th class="px-4 py-3.5 font-bold uppercase tracking-[0.08em] text-[11px]">Impact Level</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#D5E3F8] bg-white">
                ${LOCAL_SEO_TABLE.map(
                  (row, i) => `
                  <tr class="${i % 2 === 1 ? 'bg-[#F2F7FF]/60' : 'bg-white'}">
                    <td class="px-4 py-3.5 font-bold text-[#0E2A6E]">${row.step}</td>
                    <td class="px-4 py-3.5 text-[#334155] leading-relaxed">${row.why}</td>
                    <td class="px-4 py-3.5 whitespace-nowrap">
                      <span class="inline-flex px-2.5 py-1 text-[11px] font-bold border rounded-full ${row.badgeCls}">${row.impact}</span>
                    </td>
                  </tr>
                `
                ).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Visual 2: Local Map Pack Drivers -->
        <figure class="my-6 border border-[#D5E3F8] bg-white shadow-md overflow-hidden">
          <img src="/assets/blog-local-map-pack-checklist-visual.svg?v=20261210" alt="Visual guide to the four high-impact drivers of Google Local Map Pack rankings for small businesses" width="1200" height="640" loading="lazy" decoding="async" class="w-full h-auto block" />
          <figcaption class="px-4 py-3 text-xs text-[#4B638C] bg-[#F2F7FF] border-t border-[#D5E3F8]">
            Verified Google Business Profile, authentic reviews, NAP consistency, and fast mobile speed work together to unlock Google Local Map Pack rankings.
          </figcaption>
        </figure>
      </section>

      <!-- Step 4 -->
      <section id="step-4-people-first-content" class="scroll-mt-28 space-y-4">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#0E2A6E]">4. Publish Helpful, People-First Content</h2>
        <p class="text-sm sm:text-base text-[#334155] leading-relaxed">
          Google's algorithm rewards websites that demonstrate <strong>E-E-A-T</strong> (Experience, Expertise, Authoritativeness, and Trustworthiness). Thin, generic pages written solely to stuff keywords will no longer rank.
        </p>
        <p class="text-sm sm:text-base text-[#334155] leading-relaxed">To improve local search rankings and organic visibility:</p>
        <ul class="space-y-3 text-sm sm:text-base text-[#334155]">
          <li class="bg-[#F2F7FF] border border-[#D5E3F8] p-4"><strong class="text-[#0E2A6E]">Answer Real Customer Questions:</strong> Turn the most common questions your sales or support team hears into detailed blog posts and service guides.</li>
          <li class="bg-[#F2F7FF] border border-[#D5E3F8] p-4"><strong class="text-[#0E2A6E]">Go Deeper Than Competitors:</strong> Include real-world examples, pricing breakdowns, checklists, and clear step-by-step instructions.</li>
          <li class="bg-[#F2F7FF] border border-[#D5E3F8] p-4"><strong class="text-[#0E2A6E]">Update Old Content:</strong> Revisit your older blog posts every 6 to 12 months to refresh outdated statistics, add new insights, and keep your pages relevant.</li>
        </ul>
      </section>

      <!-- Step 5 -->
      <section id="step-5-technical-seo-speed" class="scroll-mt-28 space-y-4">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#0E2A6E]">5. Fix Technical SEO and Page Speed</h2>
        <p class="text-sm sm:text-base text-[#334155] leading-relaxed">
          Even the best content won't rank if search engines struggle to crawl your site or if visitors bounce because a page takes too long to load. Follow these essential Google ranking tips for small businesses to keep your site technically healthy:
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="bg-white border border-[#D5E3F8] p-5 space-y-1.5">
            <h3 class="text-base font-bold text-[#0E2A6E]">Prioritize Mobile-First Design</h3>
            <p class="text-xs sm:text-sm text-[#4B638C] leading-relaxed">Google indexes the mobile version of your website first. Test your site on a smartphone to ensure buttons are easy to tap and text is readable without zooming.</p>
          </div>
          <div class="bg-white border border-[#D5E3F8] p-5 space-y-1.5">
            <h3 class="text-base font-bold text-[#0E2A6E]">Improve Core Web Vitals</h3>
            <p class="text-xs sm:text-sm text-[#4B638C] leading-relaxed">Compress images into modern formats (like WebP), enable browser caching, and minimize heavy scripts so pages load in under 2.5 seconds.</p>
          </div>
          <div class="bg-white border border-[#D5E3F8] p-5 space-y-1.5">
            <h3 class="text-base font-bold text-[#0E2A6E]">Secure Your Site with HTTPS</h3>
            <p class="text-xs sm:text-sm text-[#4B638C] leading-relaxed">Ensure your SSL certificate is active so visitors see the padlock icon in their browser bar.</p>
          </div>
          <div class="bg-white border border-[#D5E3F8] p-5 space-y-1.5">
            <h3 class="text-base font-bold text-[#0E2A6E]">Submit an XML Sitemap</h3>
            <p class="text-xs sm:text-sm text-[#4B638C] leading-relaxed">Connect your website to <a href="https://support.google.com/webmasters/" target="_blank" rel="noopener noreferrer" class="text-[#1D58C8] font-semibold underline underline-offset-2 hover:text-[#0E2A6E]">Google Search Console</a> (a free tool from Google) and submit your sitemap so new pages get indexed quickly.</p>
          </div>
        </div>

        <!-- Visual 4: Core Web Vitals & Technical SEO Dashboard -->
        <figure class="my-6 border border-[#D5E3F8] bg-white shadow-md overflow-hidden rounded-lg">
          <img src="/assets/blog-core-web-vitals-speed-visual.jpg" alt="Technical SEO and Core Web Vitals dashboard highlighting page speed under 2.5 seconds, mobile-first design, HTTPS SSL security, and XML sitemap indexing" width="1200" height="640" loading="lazy" decoding="async" class="w-full h-auto block" />
          <figcaption class="px-4 py-3 text-xs text-[#4B638C] bg-[#F2F7FF] border-t border-[#D5E3F8]">
            The four technical SEO pillars every small business website needs: sub-2.5s Core Web Vitals speed, mobile-first layout, active HTTPS security, and XML sitemap submission.
          </figcaption>
        </figure>
      </section>

      <!-- Step 6 -->
      <section id="step-6-backlinks-internal-links" class="scroll-mt-28 space-y-4">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#0E2A6E]">6. Build Quality Backlinks and Internal Links</h2>
        <p class="text-sm sm:text-base text-[#334155] leading-relaxed">
          Links act as "votes of confidence" on the internet. Knowing how to rank a small business on Google means building both internal pathways on your site and external authority from reputable websites.
        </p>
        <ul class="space-y-3 text-sm sm:text-base text-[#334155]">
          <li class="bg-[#F2F7FF] border-l-4 border-[#1D58C8] p-4"><strong class="text-[#0E2A6E]">Smart Internal Linking:</strong> Link from your high-traffic blog posts to your core service pages—such as <a href="/services#seo-optimization" data-link class="text-[#1D58C8] font-semibold underline underline-offset-2 hover:text-[#0E2A6E]">SEO Optimization</a>, <a href="/services#aeo-geo-optimization" data-link class="text-[#1D58C8] font-semibold underline underline-offset-2 hover:text-[#0E2A6E]">AEO &amp; GEO AI Search</a>, and <a href="/services#website-landing-page-design" data-link class="text-[#1D58C8] font-semibold underline underline-offset-2 hover:text-[#0E2A6E]">Website Design</a>—using descriptive anchor text. This helps visitors navigate your site and distributes ranking authority across your pages.</li>
          <li class="bg-[#F2F7FF] border-l-4 border-[#00B8FF] p-4"><strong class="text-[#0E2A6E]">Earn Local Backlinks:</strong> Partner with neighboring businesses, sponsor a local youth sports team or charity event, join your local Chamber of Commerce, and get featured in local online news outlets. Each local mention builds powerful geographic relevance.</li>
        </ul>
      </section>

      <!-- Step 7 -->
      <section id="step-7-track-progress" class="scroll-mt-28 space-y-5">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#0E2A6E]">7. Track Progress and Know When to Get Help</h2>
        <p class="text-sm sm:text-base text-[#334155] leading-relaxed">
          SEO is a compounding, long-term investment rather than an overnight switch. Use <a href="https://support.google.com/webmasters/" target="_blank" rel="noopener noreferrer" class="text-[#1D58C8] font-semibold underline underline-offset-2 hover:text-[#0E2A6E]">Google Search Console</a> to monitor which keywords bring impressions and clicks, and <a href="https://support.google.com/analytics/" target="_blank" rel="noopener noreferrer" class="text-[#1D58C8] font-semibold underline underline-offset-2 hover:text-[#0E2A6E]">Google Analytics</a> to see which pages generate actual leads or sales.
        </p>
        <p class="text-sm sm:text-base text-[#334155] leading-relaxed">
          If your schedule is already packed running day-to-day operations, partnering with professional <a href="/services#seo-optimization" data-link class="text-[#1D58C8] font-semibold underline underline-offset-2 hover:text-[#0E2A6E]">SEO services for small businesses</a> can accelerate your timeline. A dedicated specialist handles technical audits, local citation building, content creation, and link outreach while you focus on serving your customers. You can also explore our full guide on <a href="/blog/digital-marketing-services-for-small-businesses" data-link class="text-[#1D58C8] font-semibold underline underline-offset-2 hover:text-[#0E2A6E]">Digital Marketing Services for Small Businesses</a>.
        </p>

        <!-- JEXORA SOLUTIONS Branded CTA with Contact Details -->
        <div class="bg-[#0E2A6E] text-white border-t-4 border-[#00B8FF] p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
          <div class="space-y-2 max-w-xl">
            <p class="ds-eyebrow">JEXORA SOLUTIONS · SEO &amp; LOCAL GROWTH</p>
            <h3 class="text-2xl font-bold text-white">Want Your Small Business on Page 1 of Google?</h3>
            <p class="text-xs sm:text-sm text-white/80 leading-relaxed">
              Get a free technical SEO, Local Map Pack, and keyword audit from JEXORA SOLUTIONS.
            </p>
            <p class="text-xs sm:text-sm text-[#7DD8FF] pt-1 font-semibold">
              Call / WhatsApp: <a href="https://wa.me/917427837194" target="_blank" rel="noopener noreferrer" class="underline hover:text-white">+91 74278 37194</a> · Website: <a href="https://jexorasolutions.com/" class="underline hover:text-white">jexorasolutions.com</a>
            </p>
          </div>
          <a href="/contact?service=SEO%20Optimization" data-link class="ds-btn-gradient px-6 py-3.5 shrink-0">
            <span>GET FREE SEO AUDIT</span>
          </a>
        </div>
      </section>

      <!-- FAQs -->
      <section id="faqs-google-ranking" class="scroll-mt-28 space-y-5">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#0E2A6E]">Frequently Asked Questions (FAQs)</h2>
        <div class="space-y-3">
          ${FAQS.map(
            (item) => `
            <details class="group bg-[#F2F7FF] border border-[#D5E3F8] open:bg-white open:border-[#1D58C8] transition-colors">
              <summary class="cursor-pointer list-none px-5 py-4 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#0E2A6E]">
                <span>${item.q}</span>
                <span class="text-[#1D58C8] font-bold text-lg leading-none shrink-0 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <div class="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#334155] leading-relaxed border-t border-[#D5E3F8]/70">
                ${item.a}
              </div>
            </details>
          `
          ).join('')}
        </div>
      </section>

      <!-- Share & Author Bio -->
      <div class="pt-6 border-t border-[#D5E3F8] space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <span class="text-xs font-bold uppercase tracking-[0.16em] text-[#4B638C]">Share This Guide</span>
          <div class="flex flex-wrap items-center gap-2">
            <a href="https://wa.me/?text=${shareTitle}%20${shareUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold px-3.5 py-2 border border-[#D5E3F8] bg-[#F2F7FF] text-[#0E2A6E] hover:border-[#1D58C8] hover:text-[#1D58C8] transition-colors">WhatsApp</a>
            <a href="https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold px-3.5 py-2 border border-[#D5E3F8] bg-[#F2F7FF] text-[#0E2A6E] hover:border-[#1D58C8] hover:text-[#1D58C8] transition-colors">LinkedIn</a>
            <a href="https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold px-3.5 py-2 border border-[#D5E3F8] bg-[#F2F7FF] text-[#0E2A6E] hover:border-[#1D58C8] hover:text-[#1D58C8] transition-colors">X / Twitter</a>
            <button type="button" id="blog-copy-link-btn" class="text-xs font-bold px-3.5 py-2 border border-[#D5E3F8] bg-white text-[#1D58C8] hover:bg-[#1D58C8] hover:text-white transition-colors">Copy Link</button>
          </div>
        </div>

        <aside aria-label="About the Author" class="bg-[#F2F7FF] border border-[#D5E3F8] p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-5">
          <div class="w-14 h-14 bg-white border border-[#D5E3F8] p-2 flex items-center justify-center shrink-0">
            <img src="/assets/jexora-logo.png" alt="JEXORA SOLUTIONS Editorial Team" width="56" height="56" loading="lazy" class="w-full h-full object-contain" />
          </div>
          <div class="space-y-1.5">
            <p class="ds-eyebrow-dark">ABOUT THE AUTHOR</p>
            <h3 class="text-lg font-bold text-[#0E2A6E]">JEXORA SOLUTIONS Editorial Team</h3>
            <p class="text-xs sm:text-sm text-[#4B638C] leading-relaxed">
              The SEO and digital marketing specialists at JEXORA SOLUTIONS help small businesses worldwide grow organic search visibility, Local Map Pack rankings, and qualified enquiries.
            </p>
            <p class="text-[11px] font-semibold text-[#4B638C] pt-1">
              Published: <time datetime="2026-12-10">December 10, 2026</time> · Last Updated: <time datetime="2026-12-10">December 10, 2026</time>
            </p>
          </div>
        </aside>
      </div>
    `;
  }

  window.JEXORA_RICH_BLOGS['how-to-get-website-on-top-of-google-search'] = {
    tocItems: TOC_ITEMS,
    renderHtml: renderRichContent,
  };
})();
