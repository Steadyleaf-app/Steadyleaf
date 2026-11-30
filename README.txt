SteadyLeaf v3 — Invest Smart. Grow Wise.
=========================================
Free Educational Financial Freedom Simulator (India & NRI)
Includes Microsoft Clarity + Cloudflare Web Analytics & Visitor Exploration Tracking

QUICK DEPLOY TO GITHUB + NETLIFY + ANDROID APK:
1. (Optional) Enable Free Analytics in `index.html` (lines 12–15):
   - Microsoft Clarity (Heatmaps, Session Replays & Custom Events):
     Sign up free at https://clarity.microsoft.com -> New Project -> copy your Project ID
     and paste it into: window.STEADYLEAF_CLARITY_ID = "YOUR_ID";
     (Tip: In Clarity Settings -> Masking, keep Strict/Balanced masking ON; SteadyLeaf also adds data-clarity-mask="true" to financial inputs.)
   - Cloudflare Web Analytics (Cookieless Traffic & Core Web Vitals):
     Sign up free at https://dash.cloudflare.com -> Web Analytics -> Add a site -> copy token
     and paste it into: window.STEADYLEAF_CLOUDFLARE_TOKEN = "YOUR_TOKEN";

2. Upload ALL files & folders from this zip (including the `netlify/` folder) to your free GitHub repo named `steadyleaf`.
3. In Netlify (https://app.netlify.com): Add new site -> Import from GitHub -> `steadyleaf`.
   - Build command: (leave blank)
   - Publish directory: .
4. (Optional) Enable Free AI Coach:
   - In Netlify -> Site configuration -> Environment variables, add `GEMINI_API_KEY` or `GROQ_API_KEY` or `ANTHROPIC_API_KEY`.
5. Convert to Android .apk:
   - Paste your live Netlify URL into https://www.pwabuilder.com -> Package for Stores -> Android -> Download .apk.

EVENTS AUTOMATICALLY TRACKED IN MICROSOFT CLARITY:
- explore_tab_home / port / track / adv / rew / fam
- onboarding_step_2..5, onboarding_completed, loaded_sample_portfolio
- used_whatif_slider (tagged by slider_name), reset_whatif_sliders
- toggled_india_tax_drag, toggled_crash_simulator, adjusted_crash_slider
- toggled_nri_mode, changed_nri_currency
- exported_pdf_report, exported_excel_report, shared_readiness_report
- completed_monthly_checkin, enabled_browser_reminders, downloaded_ics_reminder
- asked_ai_coach, filtered_ria_marketplace, opened_ria_plan_review
- redeemed_leaf_offer, joined_family_plan_waitlist, exported_encrypted_backup

SEBI NOTICE:
SteadyLeaf is strictly an educational and financial planning simulation tool. Not a SEBI-registered investment adviser.
