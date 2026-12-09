/**
 * GRAVITRIC — Sequential Scroll Briefing & 12-Article Insights Reader (blogs.html)
 * Pure Vanilla JS — works offline (file://) and over HTTP
 */
(function () {
  'use strict';

  const ARTICLES = [
    {
      id: 'essential-eight-guide',
      num: '01',
      category: 'Essential Eight & GRC',
      readTime: '6 min read',
      title: 'What Is the Essential Eight and How Australian SMEs Can Start Practically',
      image: './assets/images/blog-essential-eight.png',
      imageAlt: 'Eight precision-aligned brushed gold monolith blades representing the ASD Essential Eight framework',
      serviceLabel: 'Explore Cybersecurity Services',
      serviceHref: 'cybersecurity-services.html',
      summary: 'A grounded roadmap for Australian organisations adopting the Australian Signals Directorate Essential Eight without overwhelming internal teams.',
      takeaway: 'Start with Maturity Level One fundamentals: multi-factor authentication, timely patching, restricted admin privileges, and tested offline backups.',
      sections: [
        {
          heading: 'Why the Essential Eight Matters for Growing Businesses',
          body: 'Developed by the Australian Signals Directorate (ASD) and the Australian Cyber Security Centre (ACSC), the Essential Eight outlines eight mitigation strategies designed to make common cyber intrusions significantly harder and more expensive for attackers. While government agencies often mandate specific maturity levels, commercial Australian SMEs increasingly encounter Essential Eight questionnaires from enterprise procurement teams, insurers, and industry partners.'
        },
        {
          heading: 'Prioritising High-Impact Controls First',
          body: 'Trying to implement every control at Maturity Level Three overnight often leads to stalled projects. A practical approach starts by securing identity and patching gaps: enforcing phishing-resistant or app-based MFA across Microsoft 365 and VPNs, removing everyday local administrator rights from staff laptops, patching internet-facing applications within 48 hours of critical advisories, and maintaining daily backups isolated from production credentials.'
        },
        {
          heading: 'Honest Benchmarking Without Overclaiming',
          body: 'Internal readiness reviews help leadership prioritise remediation budgets clearly before deciding whether an independent formal maturity assessment is warranted. Gravitric helps Australian businesses map practical gaps and implement controls progressively.'
        }
      ],
      checklist: [
        'Audit where MFA is enforced — and locate any legacy accounts or protocols bypassing it.',
        'Separate everyday user logins from privileged administrative accounts.',
        'Establish a documented patching cadence for operating systems, browsers, and web plugins.',
        'Verify at least one backup copy cannot be deleted using daily domain credentials.'
      ]
    },
    {
      id: 'va-vs-pentest',
      num: '02',
      category: 'Testing & Recovery',
      readTime: '5 min read',
      title: 'Vulnerability Assessment vs Penetration Testing: Which Does Your Business Need?',
      image: './assets/images/blog-pentest.png',
      imageAlt: 'Obsidian prism intersecting a brushed gold beam illustrating targeted security testing',
      serviceLabel: 'Compare Assessment & Testing',
      serviceHref: 'vulnerability-assessment.html',
      summary: 'Understanding the difference in depth, scope, timing, and budget between structured vulnerability scanning and hands-on penetration testing.',
      takeaway: 'Use vulnerability assessments to establish broad visibility and fix known exposures first; reserve penetration testing for high-risk apps or partner requirements.',
      sections: [
        {
          heading: 'Breadth vs Exploitative Depth',
          body: 'A vulnerability assessment combines automated scanning with manual validation to identify known CVEs, outdated software, weak TLS configurations, and exposed administrative surfaces across your websites, cloud accounts, or network perimeter. Penetration testing goes further: an authorised tester actively attempts to chain weaknesses together, bypass authentication logic, or test how far an attacker could pivot inside a defined scope.'
        },
        {
          heading: 'When Each Engagement Delivers the Best Return',
          body: 'If your organisation has never run a structured review — or recently launched a new web platform — a vulnerability assessment immediately surfaces the low-hanging fruit that automated bots look for. Once core hygiene is remediated, or when an enterprise client requests formal adversarial testing on a custom portal or API, a scoped penetration test (delivered directly or through our vetted specialist delivery partners where required) validates resilience under realistic attack techniques.'
        }
      ],
      checklist: [
        'Confirm written scope and ownership authorisation before any testing begins.',
        'Remediate obvious patch and configuration findings before paying for manual exploitation.',
        'Include a post-remediation retest window so fixes are verified, not assumed.'
      ]
    },
    {
      id: 'email-security-mfa-dmarc',
      num: '03',
      category: 'Email & Phishing',
      readTime: '6 min read',
      title: 'Business Email Compromise in Australia: How MFA, SPF, DKIM and DMARC Help',
      image: './assets/images/blog-email.png',
      imageAlt: 'Dark architectural envelope sealed by concentric brushed gold orbital rings',
      serviceLabel: 'Explore Business Email Security',
      serviceHref: 'email-security.html',
      summary: 'Why invoice fraud and inbox takeovers continue to target Australian businesses, and the concrete tenant controls that stop spoofed domains and token theft.',
      takeaway: 'MFA alone is not enough if legacy authentication stays enabled or DMARC remains set to p=none without monitoring.',
      sections: [
        {
          heading: 'Why Inboxes Are the Primary Entry Point',
          body: 'Business Email Compromise (BEC) remains one of the costliest cyber threats reported to the ACSC by Australian organisations. Attackers rarely need sophisticated malware when a compromised mailbox lets them read invoicing threads, create hidden forwarding rules, and intercept settlement or supplier payments.'
        },
        {
          heading: 'Closing Both Takeover and Spoofing Paths',
          body: 'Defending Microsoft 365 or Google Workspace requires two complementary layers. First, lock down authentication: enforce modern MFA across every account (including shared and service mailboxes), disable legacy POP/IMAP/SMTP AUTH protocols where unused, and review conditional access policies. Second, protect your domain reputation with aligned SPF, cryptographic DKIM signing, and an enforced DMARC policy paired with reporting so nobody can impersonate your domain.'
        }
      ],
      checklist: [
        'Disable legacy basic authentication protocols across Microsoft 365 or Google Workspace.',
        'Audit mailbox forwarding rules and recent third-party OAuth app consents.',
        'Move DMARC gradually from p=none to p=quarantine or p=reject after verifying legitimate senders.'
      ]
    },
    {
      id: 'wordpress-website-hardening',
      num: '04',
      category: 'Website & Cloud',
      readTime: '5 min read',
      title: 'How Small Businesses Can Secure a WordPress or Custom Business Website',
      image: './assets/images/hero-vault.png',
      imageAlt: 'Dark obsidian glass architectural fins with brushed gold geometric security beams',
      serviceLabel: 'Explore Website Security',
      serviceHref: 'website-security.html',
      summary: 'Practical steps to protect your public shopfront from plugin exploits, brute-force logins, and silent form skimming.',
      takeaway: 'Most website compromises stem from abandoned plugins, shared admin credentials, and missing HTTP security headers — all fixable without rebuilding from scratch.',
      sections: [
        {
          heading: 'Your Website Is Exposed 24/7',
          body: 'Automated scanners continuously probe Australian business websites for vulnerable plugins, exposed staging directories, weak admin logins, and misconfigured file permissions. A single compromised contact form or injected redirect can erode customer trust and damage search rankings overnight.'
        },
        {
          heading: 'Layered Hardening That Keeps Sites Fast',
          body: 'Effective website security pairs clean architecture with disciplined maintenance: prune unused themes and plugins, enforce unique strong passwords with MFA on <code>/wp-admin</code> or CMS portals, configure TLS and modern security headers (CSP, HSTS, X-Frame-Options), place a web application firewall in front of origin servers, and keep tested off-site backups before every update.'
        }
      ],
      checklist: [
        'Remove deactivated plugins and themes rather than leaving them installed.',
        'Restrict CMS administrative access by MFA and role-based least privilege.',
        'Verify SSL/TLS redirects and security headers across all public subdomains.'
      ]
    },
    {
      id: 'backup-321-testing',
      num: '05',
      category: 'Testing & Recovery',
      readTime: '5 min read',
      title: 'Why Having Cloud Backups Is Not the Same as Having Tested Recoverable Backups',
      image: './assets/images/about-studio.png',
      imageAlt: 'Minimalist dark architectural security operations studio with warm gold ambient lighting',
      serviceLabel: 'Explore Backup & Data Protection',
      serviceHref: 'backup-data-protection.html',
      summary: 'Sync tools are not backups. Learn how immutable storage, clear RTO/RPO targets, and scheduled restore drills protect continuity.',
      takeaway: 'A backup that shares admin credentials with production — or has never completed a test restore — will fail when ransomware strikes.',
      sections: [
        {
          heading: 'The Sync Illusion & Credential Blast Radius',
          body: 'Many teams assume OneDrive, SharePoint, or automated hosting snapshots guarantee recovery. In practice, sync platforms replicate deletions and encryption changes across devices, and backups stored inside the same administrative tenant can be wiped if an attacker gains global admin privileges.'
        },
        {
          heading: 'Designing for Real Recovery Speed',
          body: 'Resilient data protection separates backup credentials from daily systems, applies immutability (write-once-read-many retention locks) to critical archives, and defines explicit Recovery Time Objectives (RTO) and Recovery Point Objectives (RPO) with leadership. Running periodic test restores proves files, databases, and SaaS mailboxes actually come back cleanly.'
        }
      ],
      checklist: [
        'Isolate backup console authentication from standard IT domain admin logins.',
        'Enable immutable retention locks for critical accounting, client, and database archives.',
        'Document and time a quarterly sample restore onto a clean test environment.'
      ]
    },
    {
      id: 'cloud-security-sme',
      num: '06',
      category: 'Website & Cloud',
      readTime: '6 min read',
      title: 'Cloud Security Essentials for Australian Businesses Using Microsoft 365, AWS or Azure',
      image: './assets/images/blog-cloud.png',
      imageAlt: 'Floating obsidian glass planes connected by brushed gold structural filaments',
      serviceLabel: 'Explore Advanced Cybersecurity',
      serviceHref: 'advanced-cybersecurity.html',
      summary: 'Navigating the shared responsibility model across SaaS and cloud infrastructure without leaving storage buckets or IAM roles over-exposed.',
      takeaway: 'Cloud providers secure the physical data centre, but identity, access policies, storage visibility, and logging remain your responsibility.',
      sections: [
        {
          heading: 'Understanding Shared Responsibility',
          body: 'Moving workloads to Microsoft 365, AWS, Azure, or Google Cloud improves agility, yet misconfigured permissions remain the leading cause of cloud data exposure. Default settings often favour convenience over least privilege — leaving broad IAM roles, public blob/S3 containers, or unmonitored guest access.'
        },
        {
          heading: 'Three Practical Cloud Controls to Review Quarterly',
          body: 'Start by auditing privileged identities and break-glass accounts; verify encryption at rest and private network boundaries for sensitive databases; and enable centralised audit logging with retention long enough to investigate anomalies.'
        }
      ],
      checklist: [
        'Eliminate standing wildcard permissions in IAM roles and service principals.',
        'Confirm public access blocks on object storage buckets unless explicitly needed for static assets.',
        'Review guest user sharing and external link expiry in Microsoft 365 / Google Drive.'
      ]
    },
    {
      id: 'human-risk-phishing-training',
      num: '07',
      category: 'Email & Phishing',
      readTime: '4 min read',
      title: 'How to Reduce Phishing Risk Without Overwhelming Your Team',
      image: './assets/images/blog-email.png',
      imageAlt: 'Dark architectural envelope sealed by concentric brushed gold orbital rings',
      serviceLabel: 'Explore Security Awareness',
      serviceHref: 'security-awareness.html',
      summary: 'Short, realistic coaching beats annual compliance slide decks for helping Australian staff spot urgent payment traps and credential lures.',
      takeaway: 'Build a blame-free reporting culture where verifying an unusual bank-detail change takes thirty seconds — not courage.',
      sections: [
        {
          heading: 'Why Generic Annual Training Falls Short',
          body: 'Employees rarely fall for phishing because they forgot a 60-minute slide deck; they click because a fake courier notice, SharePoint share, or supplier invoice arrives during a busy Tuesday afternoon. Blame-heavy training makes staff hide mistakes instead of escalating early.'
        },
        {
          heading: 'Practical Habits That Stick',
          body: 'Keep sessions under 25 minutes using real Australian workplace scenarios: out-of-band phone verification for any supplier bank change, inspecting actual sender domains rather than display names, and celebrating staff who report suspicious messages immediately.'
        }
      ],
      checklist: [
        'Mandate phone verification using a known directory number before changing supplier BSB/account details.',
        'Establish a single clear internal channel or button to report suspicious messages fast.',
        'Include executives and finance staff in short quarterly scenario refreshers.'
      ]
    },
    {
      id: 'privacy-act-ndb-readiness',
      num: '08',
      category: 'Essential Eight & GRC',
      readTime: '6 min read',
      title: 'Australian Privacy Act & Notifiable Data Breaches: Practical Security Expectations',
      image: './assets/images/blog-essential-eight.png',
      imageAlt: 'Eight brushed gold monolith blades representing Australian security governance',
      serviceLabel: 'Read Compliance & Legal Scope',
      serviceHref: 'legal.html',
      summary: 'Understanding how reasonable security steps under APP 11 intersect with practical cyber hygiene, data minimisation, and incident readiness.',
      takeaway: 'Collect only the personal information your business genuinely needs, protect it proportionally, and know who responds if an incident occurs.',
      sections: [
        {
          heading: 'Reasonable Steps Under the Privacy Act 1988',
          body: 'Australian Privacy Principle 11 (APP 11) expects APP entities to take reasonable steps to protect personal information from misuse, interference, loss, and unauthorised access. Even smaller organisations exempt from certain thresholds face contractual privacy expectations from partners and customers — alongside heightened expectations around data retention.'
        },
        {
          heading: 'Preparing Before a Potential Breach',
          body: 'Under the Notifiable Data Breaches (NDB) scheme, organisations must assess suspected eligible data breaches promptly. Having clean asset inventories, access logs, and an executive escalation contact list turns panic into structured triage. (Note: Gravitric provides technical and readiness support, not formal legal advice.)'
        }
      ],
      checklist: [
        'Map where customer IDs, tax records, and health/financial files actually reside.',
        'Purge obsolete client exports sitting in shared drives or old email inboxes.',
        'Keep an offline incident contact sheet covering IT, leadership, insurer, and legal counsel.'
      ]
    },
    {
      id: 'cyber-hygiene-checklist-australia',
      num: '09',
      category: 'Essential Eight & GRC',
      readTime: '5 min read',
      title: 'A 10-Point Cybersecurity Hygiene Checklist for Growing Australian Companies',
      image: './assets/images/hero-vault.png',
      imageAlt: 'Obsidian architectural geometry with brushed champagne gold beams',
      serviceLabel: 'Book a Baseline Check',
      serviceHref: 'contact.html',
      summary: 'Ten high-leverage operational habits any 5-to-150 person Australian business can verify this month without enterprise complexity.',
      takeaway: 'Consistent basics — MFA, patching, least privilege, DNS filtering, and tested backups — stop the vast majority of opportunistic attacks.',
      sections: [
        {
          heading: 'High-Return Foundations',
          body: 'Security posture rarely fails because a business lacked an exotic AI tool; it fails because an ex-employee login remained active, a test subdomain stayed exposed, or MFA was skipped for one executive mailbox. Reviewing ten crisp fundamentals every quarter builds measurable resilience.'
        }
      ],
      checklist: [
        '1. MFA enforced on email, accounting, CRM, hosting, and VPN.',
        '2. Offboarding checklist revokes access on the same day staff depart.',
        '3. Workstations use full-disk encryption (BitLocker / FileVault).',
        '4. Automatic OS and browser updates enabled across all endpoints.',
        '5. Separate administrator accounts used only for system changes.',
        '6. SPF, DKIM, and DMARC configured on every business domain.',
        '7. Website CMS, plugins, and TLS certificates monitored.',
        '8. Immutable or offline backups tested via actual restore drills.',
        '9. Out-of-band verification required for bank/BSB changes.',
        '10. Incident contacts and ACSC cyber.gov.au guidance bookmarked.'
      ]
    },
    {
      id: 'domain-dns-ssl-mistakes',
      num: '10',
      category: 'Website & Cloud',
      readTime: '4 min read',
      title: 'Common Website Misconfigurations: SSL, DNS, Admin Paths and Outdated Plugins',
      image: './assets/images/blog-cloud.png',
      imageAlt: 'Layered obsidian planes and brushed gold structural links',
      serviceLabel: 'Request Website Review',
      serviceHref: 'website-security.html',
      summary: 'Why forgotten subdomains, dangling CNAME records, and permissive CORS or admin panels quietly create external exposure.',
      takeaway: 'Clean DNS hygiene and locked-down registrar accounts protect both web visitors and email deliverability.',
      sections: [
        {
          heading: 'Dangling Records & Registrar Lockdowns',
          body: 'Over several years of marketing campaigns, domains accumulate forgotten CNAME records pointing to decommissioned SaaS trials or staging hosts — creating subdomain takeover risk. Protecting your domain registrar with hardware/app MFA and registrar lock is just as critical as hardening the web server itself.'
        }
      ],
      checklist: [
        'Audit DNS zone files annually and delete obsolete A/CNAME/TXT records.',
        'Enable registrar transfer lock and MFA on domain registrar accounts.',
        'Ensure staging and development sites require authentication or IP allowlisting.'
      ]
    },
    {
      id: 'post-compromise-recovery-steps',
      num: '11',
      category: 'Testing & Recovery',
      readTime: '5 min read',
      title: 'What to Do Before and After a Suspected Website or Email Compromise',
      image: './assets/images/blog-pentest.png',
      imageAlt: 'Obsidian prism and gold telemetry beam',
      serviceLabel: 'Strengthen Continuity & Backups',
      serviceHref: 'backup-data-protection.html',
      summary: 'Calm, structured containment steps for Australian businesses facing suspicious inbox rules or website tampering — plus where to escalate urgent incidents.',
      takeaway: 'Contain sessions and preserve logs first; avoid wiping evidence blindly before knowing what data or accounts were touched.',
      sections: [
        {
          heading: 'Immediate Containment Priorities',
          body: 'If an employee reports unauthorised password prompts or a website displays unexpected redirects, act methodically: revoke active sessions and refresh tokens, rotate compromised credentials from a known-clean device, inspect inbox forwarding rules, and take the affected web app into maintenance mode while preserving server logs.'
        },
        {
          heading: 'Australian Escalation Resources',
          body: 'For active cybercrime or urgent incident reporting in Australia, consult the Australian Cyber Security Centre via cyber.gov.au (ReportCyber) and notify your cyber insurer and legal advisors promptly. Remember never to transmit live passwords or secrets over unencrypted contact forms.'
        }
      ],
      checklist: [
        'Revoke active OAuth/browser sessions rather than only changing a password.',
        'Inspect mailbox rules, delegates, and recent sent items for silent tampering.',
        'Preserve logs and contact ACSC ReportCyber (cyber.gov.au) for active incidents.'
      ]
    },
    {
      id: 'secure-web-development-roi',
      num: '12',
      category: 'Website & Cloud',
      readTime: '5 min read',
      title: 'Why Secure Web Development Saves Money Compared to Fixing Breaches Later',
      image: './assets/images/about-studio.png',
      imageAlt: 'Dark architectural consultancy boardroom with gold lighting',
      serviceLabel: 'Explore Gravitric Approach',
      serviceHref: 'about-us.html',
      summary: 'Embedding input validation, least-privilege APIs, and clean dependency management during build costs a fraction of post-launch rework.',
      takeaway: 'Security by design eliminates expensive emergency patching, downtime, and reputational fallout after launch.',
      sections: [
        {
          heading: 'Shift Security Left Into Architecture',
          body: 'Retrofitting authentication checks, rate limiting, and proper database isolation after an application goes live disrupts releases and costs multiples more than designing them from day one. At Gravitric, web engineering and security advisory sit at the same table — ensuring speed, visual polish, and defensive resilience reinforce one another.'
        }
      ],
      checklist: [
        'Include security requirements and threat modelling during initial project scoping.',
        'Keep third-party dependencies lean, pinned, and audited before deployment.',
        'Separate public marketing sites from sensitive customer portal infrastructure.'
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     1. Sequential Scroll Briefing Engine (First 6 Flagship Articles)
     ------------------------------------------------------------------------ */
  const flagship = ARTICLES.slice(0, 6);
  const briefingSection = document.getElementById('sequentialBriefing');
  const stepElements = Array.from(document.querySelectorAll('.briefing-step'));
  const dotElements = Array.from(document.querySelectorAll('.briefing-dot'));

  const elCounter = document.getElementById('briefingCounter');
  const elCategory = document.getElementById('briefingCategory');
  const elTitle = document.getElementById('briefingTitle');
  const elSummary = document.getElementById('briefingSummary');
  const elTakeaway = document.getElementById('briefingTakeaway');
  const elImage = document.getElementById('briefingImage');
  const elVisualWrap = document.getElementById('briefingVisualWrap');
  const elReadBtn = document.getElementById('briefingReadBtn');
  const elPrevBtn = document.getElementById('briefingPrevBtn');
  const elNextBtn = document.getElementById('briefingNextBtn');

  let activeIndex = 0;

  function setBriefingStage(index, shouldScrollIntoView = false) {
    const clamped = Math.max(0, Math.min(flagship.length - 1, index));
    const changed = clamped !== activeIndex;
    activeIndex = clamped;
    const item = flagship[activeIndex];

    if (elCounter) elCounter.textContent = `STAGE ${item.num} / 0${flagship.length}`;
    if (elCategory) elCategory.textContent = item.category;
    if (elTitle) elTitle.textContent = item.title;
    if (elSummary) elSummary.textContent = item.summary;
    if (elTakeaway) elTakeaway.textContent = item.takeaway;
    if (elReadBtn) elReadBtn.dataset.openArticle = item.id;

    if (elImage && elImage.getAttribute('src') !== item.image) {
      if (elVisualWrap && changed) {
        elVisualWrap.classList.add('is-transitioning');
        window.setTimeout(() => {
          elImage.src = item.image;
          elImage.alt = item.imageAlt;
          elVisualWrap.classList.remove('is-transitioning');
        }, 160);
      } else {
        elImage.src = item.image;
        elImage.alt = item.imageAlt;
      }
    }

    stepElements.forEach((step, idx) => {
      step.classList.toggle('is-active', idx === activeIndex);
      step.classList.toggle('is-settled', idx < activeIndex);
    });

    dotElements.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === activeIndex);
      dot.classList.toggle('is-visited', idx < activeIndex);
      dot.setAttribute('aria-pressed', idx === activeIndex ? 'true' : 'false');
    });

    if (elPrevBtn) elPrevBtn.disabled = activeIndex === 0;
    if (elNextBtn) {
      elNextBtn.textContent = activeIndex === flagship.length - 1 ? 'Library Below ↓' : 'Next Story ↓';
    }

    if (shouldScrollIntoView && stepElements[activeIndex]) {
      stepElements[activeIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  if (briefingSection && stepElements.length) {
    setBriefingStage(0, false);

    if ('IntersectionObserver' in window) {
      const stageObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const idx = stepElements.indexOf(entry.target);
              if (idx !== -1) setBriefingStage(idx, false);
            }
          });
        },
        { threshold: 0.48, rootMargin: '-12% 0px -18% 0px' }
      );
      stepElements.forEach((el) => stageObserver.observe(el));
    }

    dotElements.forEach((dot, idx) => {
      dot.addEventListener('click', () => setBriefingStage(idx, true));
    });

    stepElements.forEach((step, idx) => {
      step.addEventListener('click', (e) => {
        if (e.target.closest('button, a')) return;
        setBriefingStage(idx, false);
      });
    });

    if (elPrevBtn) {
      elPrevBtn.addEventListener('click', () => setBriefingStage(activeIndex - 1, true));
    }
    if (elNextBtn) {
      elNextBtn.addEventListener('click', () => {
        if (activeIndex < flagship.length - 1) {
          setBriefingStage(activeIndex + 1, true);
        } else {
          document.getElementById('insightsLibrary')?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Complete 12-Article Insights Library & Filter Pills
     ------------------------------------------------------------------------ */
  const libraryGrid = document.getElementById('articlesGrid');
  const filterButtons = Array.from(document.querySelectorAll('.filter-pill'));

  function renderArticles(filterCategory = 'All') {
    if (!libraryGrid) return;
    const filtered = filterCategory === 'All'
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === filterCategory);

    libraryGrid.innerHTML = filtered.map((article, idx) => `
      <article class="card article-card" data-seq-item style="--seq-delay: ${idx * 60}ms;">
        <div class="article-card__img">
          <img src="${article.image}" alt="${article.imageAlt}" loading="lazy">
        </div>
        <div class="article-card__body">
          <div class="article-card__meta">
            <span class="mono-tag">${article.category}</span>
            <span class="mono-tag mono-tag--cyan">${article.readTime}</span>
          </div>
          <h3>${article.title}</h3>
          <p class="text-muted">${article.summary}</p>
          <div class="article-card__footer">
            <button type="button" class="btn btn-secondary btn-sm" data-open-article="${article.id}">
              Read Article
            </button>
            <a href="${article.serviceHref}" class="btn-ghost" aria-label="${article.serviceLabel}">
              Service →
            </a>
          </div>
        </div>
      </article>
    `).join('');

    // Ensure freshly rendered cards animate cleanly into view
    window.requestAnimationFrame(() => {
      libraryGrid.querySelectorAll('[data-seq-item]').forEach((card) => card.classList.add('is-revealed'));
    });
  }

  if (libraryGrid) {
    renderArticles('All');
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        renderArticles(btn.dataset.filter || 'All');
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Article Reader Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('articleModal');
  const modalClose = document.getElementById('articleModalClose');
  const modalBody = document.getElementById('articleModalBody');
  let lastFocusedEl = null;

  function openArticleModal(articleId) {
    const article = ARTICLES.find((a) => a.id === articleId);
    if (!article || !modal || !modalBody) return;
    lastFocusedEl = document.activeElement;

    const sectionsHtml = article.sections.map((sec) => `
      <div style="margin-top: 22px;">
        <h3 style="color: var(--gold-bright); margin-bottom: 8px;">${sec.heading}</h3>
        <p class="text-muted" style="line-height: 1.75;">${sec.body}</p>
      </div>
    `).join('');

    const checklistHtml = article.checklist.map((item) => `
      <li>
        <span class="check-list__icon" aria-hidden="true">✓</span>
        <span>${item}</span>
      </li>
    `).join('');

    modalBody.innerHTML = `
      <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 14px;">
        <span class="mono-tag">${article.category}</span>
        <span class="mono-tag mono-tag--cyan">${article.readTime} · Australian Guidance</span>
      </div>
      <h2 id="articleModalTitle" style="font-size: clamp(1.45rem, 2.5vw, 2.05rem); margin-bottom: 14px;">${article.title}</h2>
      <p class="lead" style="font-size: 1.05rem; margin-bottom: 20px;">${article.summary}</p>
      <div style="border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-gold); margin-bottom: 22px; aspect-ratio: 16 / 8;">
        <img src="${article.image}" alt="${article.imageAlt}" style="width: 100%; height: 100%; object-fit: cover;">
      </div>
      <div class="callout" style="margin-bottom: 20px;">
        <div class="callout__badge" aria-hidden="true">◆</div>
        <div>
          <strong style="color: var(--gold-bright); display: block; margin-bottom: 4px;">Key Practical Takeaway</strong>
          <span class="text-muted">${article.takeaway}</span>
        </div>
      </div>
      ${sectionsHtml}
      <div style="margin-top: 26px; padding: 22px; background: rgba(7, 9, 13, 0.72); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
        <h3 style="margin-bottom: 14px;">Action Checklist for Your Team</h3>
        <ul class="check-list">${checklistHtml}</ul>
      </div>
      <div style="margin-top: 26px; padding-top: 20px; border-top: 1px solid var(--border-subtle); display: flex; flex-wrap: wrap; gap: 14px; justify-content: space-between; align-items: center;">
        <p style="font-size: 0.8rem; color: var(--text-muted); margin: 0; max-width: 52ch;">
          General information only — not legal advice or a formal audit. Contact Gravitric for tailored assessment scoping.
        </p>
        <div class="btn-group">
          <a href="${article.serviceHref}" class="btn btn-secondary btn-sm">${article.serviceLabel}</a>
          <a href="contact.html" class="btn btn-primary btn-sm">Book Consultation</a>
        </div>
      </div>
    `;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeArticleModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-article]');
    if (trigger) {
      openArticleModal(trigger.dataset.openArticle);
    }
    if (e.target === modal) {
      closeArticleModal();
    }
  });

  if (modalClose) modalClose.addEventListener('click', closeArticleModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeArticleModal();
  });
})();
