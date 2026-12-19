# Sources for the "IT is quiet when it works" series

Checked 2026-12-19 for the posts `this-could-have-been-100x-worse`, `the-clock-has-already-started` and `fifty-years-out-two-years-later`. This folder isn't published; it's here so the claims can be rechecked later.

Status key:
- **Confirmed:** a source says it.
- **Partly:** the source says something close, with differences noted.
- **Not public:** no source found. These stay as the author's own account.

## Post 1: This could have been 100x worse

| Claim in the post | Status | Source |
|---|---|---|
| Alberta leak: names, DOB, addresses, SINs, health care numbers posted online; 523 GB taken from a training system that held a mix of genuine and fake data | Confirmed | Edmonton Journal, Dec 17, 2026 (via [Yahoo](https://ca.news.yahoo.com/criminal-group-published-albertans-sins-210424433.html)); [alberta.ca/cybersecurity-incident](https://www.alberta.ca/cybersecurity-incident) |
| "test database having real creds" | Partly | Deputy Minister Anderson: the review found issues with "how credentials are managed in development and testing environments" (same Edmonton Journal story) |
| "open to any IP" | Not public | Not reported |
| php2shell, late October, accidentally leaked, found by AI | Partly | CVE-2026-109618/109619; the CVE numbers leaked Oct 20, fixes shipped Oct 21, and Calif "mistakenly published a video" ([PHP Foundation](https://thephp.foundation/blog/2026/10/21/todays-php-security-release-and-how-were-strengthening-php-security/)). Calif and Wiz used AI ([Tenable](https://www.tenable.com/blog/php2shell-cve-2026-109618-cve-2026-109619-frequently-asked-questions-about-critical-php-remote)). Signs of the main flaw were first spotted in 2024. |
| Alberta.ca nearly shut down | Not public | Author's sources. Public record: CyberAlberta saw unsuccessful exploitation attempts Oct 21–22 ([CyberAlberta](https://cyberalberta.ca/latest-threat-reports)); other Canadian government sites went offline ([RCI](https://ici.radio-canada.ca/rci/en/news/2294798/canadian-government-sites-among-those-offline-after-flaw-identified-in-widely-used-computer-language)) |
| AHS IT had more employees than Twitter at its peak | Author's figure | No AHS IT headcount is published. Twitter had about 7,500 ([CNBC](https://www.cnbc.com/2023/01/20/twitter-is-down-to-fewer-than-550-full-time-engineers.html)); AHS had 102,717 in total ([EY review, 2019](https://open.alberta.ca/dataset/c0724ccd-832e-41bc-90d6-a0cd16bc6954/resource/c934a00c-a766-41f5-8c69-2c2ac449eb84/download/health-ahs-review-final-report.pdf)). Profile-scraping sites estimate AHS IT at about 1,100–1,300, which is unreliable. The author says about 10,000 from working there (added 2026-12-19); the footnote presents it as first-hand. |
| OpenAI's model hacked Hugging Face | Confirmed | [Fortune](https://fortune.com/2026/07/21/openai-says-ai-models-escaped-control-hacked-hugging-face/), [TechCrunch](https://techcrunch.com/2026/07/22/how-an-openais-human-mistake-led-to-the-ai-powered-hack-on-hugging-face/) |
| FAA shutdown, first since 9/11, analog systems overloaded | Partly | Nov 13, 2026 ground stop during copper-to-fiber work ([Al Jazeera](https://www.aljazeera.com/news/2026/11/14/faa-ground-stop-lifted-why-were-us-flights-grounded-and-whats-next)). The first since 9/11 was Jan 11, 2023 ([Wikipedia](https://en.wikipedia.org/wiki/2023_FAA_system_outage)). |
| Microsoft, 1Password, big tech with billions | Confirmed | Entra Connect Health ([Help Net Security](https://www.helpnetsecurity.com/2026/11/23/microsoft-entra-connect-health-vulnerability-tenant-data/)); [1Password, Nov 2026](https://1password.com/blog/update-on-nov-2026-security-incident); Binance, $6.3B ([Nextgov](https://www.nextgov.com/cybersecurity/2026/10/fbi-involved-response-63-billion-binance-hack-linked-north-korea/416946/)) |
| Canada Computers hacked | Partly | Confirmed: a checkout skimmer, Dec 2025 – Jan 2026 ([iPhone in Canada](https://www.iphoneincanada.ca/2026/01/26/major-canada-computers-breach-customers-warned-to-cancel-cards/)). The December 2026 account takeovers are Reddit reports only. |
| AHS outage Jan 2023: whole network, 24 hours, DNS after a switch update, surgeries rescheduled | Partly | Jan 23, 2023, same-day restore, "routine maintenance change," surgeries postponed ([Global News](https://globalnews.ca/news/9436456/alberta-health-services-it-outage-network/), [rdnewsNOW](https://rdnewsnow.com/2023/01/23/ahs-network-outage-resolved-third-party-to-review-cause/)). DNS and the switch aren't public. |
| IIS shells on ~90 .gov sites, 600 government servers, 7 states took unemployment systems down, SSA cut them off | Partly | 81 government servers ([Infrawatch](https://infrawatch.com/blog/artex-us-government-servers-nemesiis)); 92 hosts at ~78 agencies ([The Hacker News](https://thehackernews.com/2026/12/self-spreading-worm-exploits-critical.html)). About 600 counts shells across all sectors. The unemployment attacks began Dec 4, before the IIS flaw was public ([AP](https://abcnews.com/US/wireStory/ai-attacks-hit-17-states-unemployment-systems-7-138804384)). SSA suspended connections Dec 12 ([NBC/AP](https://www.nbcnews.com/tech/tech-news/social-security-administration-cuts-computer-connections-states-protec-rcna614271)). |
| Therac-25, 1970s, one programmer | Partly | One programmer, code from the 1970s; accidents 1985–87 ([Leveson & Turner](https://web.mit.edu/6.033/2004/wwwdocs/papers/Side_bar_1.html)) |
| Bill Gates "lazy person" | Misattributed | [Quote Investigator](https://quoteinvestigator.com/2014/02/26/lazy-job/) |
| Phone use / people don't enjoy social media; the Lemonade Stand | Confirmed | [Pew, Sept 2026](https://www.pewresearch.org/short-reads/2026/09/01/about-half-of-americans-say-they-spend-too-much-time-on-their-smartphone/); [Verasight](https://reports.verasight.io/r/thompson-leisure-regret); [Lemonade Stand ep. 093](https://www.youtube.com/watch?v=5UBMv7VfQwk), segment at 1:28:19 |
| ThePrimeagen/Theo video on cyberattacks shrinking from news cycles to murmurs | Not found | Candidates: The Standup "Security Is Getting SCARY" (about Oct 30, 2026); Theo "Even The NSA Got Involved" (Oct 22, 2026). Neither confirmed; left out of the post. |

## Post 2: The clock has already started

| Claim | Status | Source |
|---|---|---|
| NSA "screaming" to move to post-quantum | Confirmed | Joint statement, Dec 2, 2026 ([CISA](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)); [CNSA 2.0 FAQ v2.2](https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0__FAQ_v2.2.PDF), Oct 2026 |
| State actors collecting encrypted data now | Confirmed | [Canada's National Cyber Threat Assessment 2027–2028](https://www.cyber.gc.ca/sites/default/files/national-cyber-threat-assessment-2027-2028.pdf). Counterpoint: [Europol](https://www.europol.europa.eu/cms/sites/default/files/documents/Harvest-now-decrypt-later.pdf) finds no clear evidence of exploitation at scale. |
| "China DNS hijacking" | Replaced | No good DNS source. Used Salt Typhoon instead: [CISA AA25-239A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-239a); [Cyber Centre bulletin](https://www.cyber.gc.ca/en/guidance/cyber-threat-bulletin-prc-cyber-actors-target-telecommunications-companies-global-cyberespionage-campaign) |
| Cisco/Dell won't update old gear | Partly | [Cisco roadmap](https://www.cisco.com/c/dam/en_us/about/doing_business/trust-center/docs/quantum-safe-communications-roadmap.pdf): software PQC on current platforms, quantum-safe products are new hardware. NSA: "may require a hardware refresh." Canada: some legacy systems need "a full system replacement" ([ITSM.40.001](https://www.cyber.gc.ca/sites/default/files/itsm.40.001-e.pdf)). Nothing found from Dell. |
| 5–9 years + up to 2 | Opinion | For comparison: [GRI survey](https://8928696.fs1.hubspotusercontent-na1.net/hubfs/8928696/evolutionQ_GRI-Quantum_Threat_Timeline_report-2025.pdf), 28–49% within 10 years and ~51–70% within 15; [Gidney 2025](https://arxiv.org/abs/2505.15917) |

## Post 3: Fifty years out, two years later

| Claim | Status | Source |
|---|---|---|
| Anthropic's internal Model 7 | Confirmed | [Anthropic, Dec 10, 2026](https://www.anthropic.com/news/risk-report-updates). "Likely never released" is the author's view; Anthropic hasn't said. |
| Interview on Hoog, ex-OpenAI/Anthropic | Confirmed | "What did the Anthropic Whistleblower See?", Hoog, Nov 17, 2026, with Jacob Coxon ([YouTube](https://www.youtube.com/watch?v=JDPbo7WOU4M)) |
| "50 years out" sequence: high-school math → olympiad → Millennium problems | Partly | In the interview (around 11:05) the 2022 benchmark is an IMO medal, then a Millennium Prize problem; no high-school step. [AlphaProof silver, 2024](https://deepmind.google/discover/blog/ai-solves-imo-problems-at-silver-medal-level/); [Deep Think gold, 2025](https://deepmind.google/discover/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/); [Navier–Stokes, Quanta](https://www.quantamagazine.org/ai-has-solved-one-of-maths-1-million-millennium-prize-problems-20260908/); [Clay](https://www.claymath.org/news/navier-stokes-announcement/): "apparently been settled" |
