export interface BlogPost {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  readTime: string;
  tag: string;
  author: string;
  authorRole: string;
  content: Section[];
}

interface Section {
  type: "paragraph" | "heading" | "subheading" | "list" | "callout";
  text?: string;
  items?: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "why-your-gums-bleed",
    date: "Feb 2026",
    title: "Why Your Gums Bleed — and When to Worry",
    excerpt:
      "Bleeding gums are common, but they're not normal. Understanding the difference can save you years of complex treatment.",
    readTime: "5 min",
    tag: "Periodontics",
    author: "Dr. Kanwal",
    authorRole: "In-house Periodontist",
    content: [
      {
        type: "paragraph",
        text: "If your gums bleed when you brush or floss, you might have told yourself it's normal. It isn't. Healthy gums do not bleed — full stop. Bleeding is your body's way of telling you that something is wrong, and ignoring the signal is one of the most common reasons patients end up needing complex gum treatment years later.",
      },
      {
        type: "heading",
        text: "The most common cause: gingivitis",
      },
      {
        type: "paragraph",
        text: "Gingivitis is inflammation of the gum tissue, almost always caused by plaque build-up along the gumline. When plaque isn't removed through thorough daily brushing and flossing, the bacteria in it trigger an immune response. The gums become inflamed, swollen, and — critically — fragile enough to bleed at the slightest contact.",
      },
      {
        type: "paragraph",
        text: "The good news about gingivitis is that it is entirely reversible. With a professional clean to remove calculus (hardened plaque that can't be brushed away) and a commitment to improved home care, most patients see complete resolution within two to three weeks.",
      },
      {
        type: "heading",
        text: "When it's more than gingivitis",
      },
      {
        type: "paragraph",
        text: "If gingivitis goes untreated, the infection can spread below the gumline into the bone and ligaments that anchor your teeth. This is periodontitis — a chronic, destructive condition that, unlike gingivitis, cannot be fully reversed. It can only be arrested and managed.",
      },
      {
        type: "paragraph",
        text: "Periodontitis is also the leading cause of tooth loss in adults over 40. More concerning still, research now links chronic gum disease to systemic conditions including cardiovascular disease, poorly controlled diabetes, and adverse pregnancy outcomes.",
      },
      {
        type: "subheading",
        text: "Signs that warrant prompt attention",
      },
      {
        type: "list",
        items: [
          "Gums that bleed during brushing, flossing, or eating",
          "Gums that look red, swollen, or pulled away from the teeth",
          "Persistent bad breath that doesn't resolve with brushing",
          "Teeth that feel loose or have shifted position",
          "Pain when chewing",
          "Visible pus around a tooth or gum",
        ],
      },
      {
        type: "heading",
        text: "Other causes of gum bleeding",
      },
      {
        type: "paragraph",
        text: "While gum disease accounts for the majority of cases, bleeding gums can occasionally point to other issues. Blood thinners (such as aspirin or warfarin) reduce the blood's ability to clot and can cause easier bleeding. Vitamin C and K deficiencies, hormonal changes during pregnancy (pregnancy gingivitis is very common), and certain systemic illnesses can also be contributing factors.",
      },
      {
        type: "paragraph",
        text: "If your gums bleed and you have a known medical condition or take regular medication, mention this to your dentist. A thorough examination will determine whether the cause is local (gum disease) or requires coordination with your physician.",
      },
      {
        type: "heading",
        text: "What we recommend",
      },
      {
        type: "paragraph",
        text: "Don't stop flossing because your gums bleed. This is a very common misconception. Avoiding flossing allows more plaque to accumulate, which will make the bleeding worse. Instead, floss gently but consistently every day — in most cases, bleeding will reduce significantly within a week as the inflammation settles.",
      },
      {
        type: "callout",
        text: "If you notice bleeding that persists for more than two weeks of improved home care, or if it is accompanied by pain or swelling, book an appointment. Early intervention in gum disease is straightforward. Late intervention is not.",
      },
    ],
  },
  {
    slug: "teeth-whitening-professional-vs-at-home",
    date: "Jan 2026",
    title: "The Truth About Teeth Whitening: Professional vs. At-Home",
    excerpt:
      "From charcoal toothpaste to in-office laser — we break down what actually works and what can harm your enamel.",
    readTime: "7 min",
    tag: "Aesthetics",
    author: "Dr. Madhureema Chopra",
    authorRole: "Director & Specialist Endodontist",
    content: [
      {
        type: "paragraph",
        text: "Teeth whitening is one of the most searched dental topics online — and also one of the most misunderstood. The market is flooded with charcoal powders, LED kits, whitening strips, oil pulling rituals, and celebrity-endorsed serums, each promising a Hollywood smile. Some are mildly effective. Some are inert. And some can cause real, irreversible damage.",
      },
      {
        type: "paragraph",
        text: "Here is what the clinical evidence actually says.",
      },
      {
        type: "heading",
        text: "How teeth whitening works",
      },
      {
        type: "paragraph",
        text: "Genuine tooth whitening involves a chemical process in which peroxide (either hydrogen peroxide or carbamide peroxide) penetrates the enamel and dentine to break apart the chromogen molecules that cause staining. The result is a lighter tooth colour — not surface cleaning, but actual change within the tooth structure.",
      },
      {
        type: "paragraph",
        text: "This is important to understand because products that don't contain peroxide cannot whiten teeth. They can only clean the surface — which may improve appearance if the staining is extrinsic (caused by coffee, tea, or tobacco), but will make no difference to intrinsic discolouration.",
      },
      {
        type: "heading",
        text: "Charcoal toothpaste: the verdict",
      },
      {
        type: "paragraph",
        text: "Activated charcoal has been heavily marketed as a natural whitening solution. The evidence does not support this. Studies have found charcoal toothpaste to be no more effective at whitening than regular toothpaste, and its abrasive nature poses a risk to enamel with repeated use. Enamel, once worn away, does not regenerate.",
      },
      {
        type: "paragraph",
        text: "Most charcoal toothpastes also lack fluoride, which means they provide no protection against decay. We do not recommend them.",
      },
      {
        type: "heading",
        text: "Over-the-counter whitening strips",
      },
      {
        type: "paragraph",
        text: "Whitening strips containing low concentrations of hydrogen peroxide (typically 3–10%) can produce modest results with consistent use. They are a reasonable option for those with mild discolouration and healthy teeth with no restorations. Their limitations are real, though: uneven coverage, sensitivity with prolonged use, and results that plateau quickly.",
      },
      {
        type: "heading",
        text: "Professional take-home whitening",
      },
      {
        type: "paragraph",
        text: "Custom-fitted whitening trays made from impressions of your teeth hold a higher-concentration carbamide peroxide gel precisely against the tooth surface. Compared to strips, the fit ensures even coverage, and the higher active concentration produces more significant and more consistent results.",
      },
      {
        type: "paragraph",
        text: "Most patients achieve their desired shade within two to three weeks of nightly wear. Sensitivity, if it occurs, is typically mild and resolves after treatment.",
      },
      {
        type: "heading",
        text: "In-office whitening",
      },
      {
        type: "paragraph",
        text: "In-clinic treatment uses high-concentration hydrogen peroxide (25–40%), sometimes activated with a light or laser to accelerate the process. Results are immediate — most patients leave with teeth that are six to eight shades lighter after a single appointment.",
      },
      {
        type: "paragraph",
        text: "The tradeoff is a higher likelihood of post-treatment sensitivity, usually lasting 24–48 hours. For patients who want maximum results as quickly as possible, in-office whitening is the most effective option available.",
      },
      {
        type: "heading",
        text: "A few important caveats",
      },
      {
        type: "list",
        items: [
          "Whitening does not affect crowns, veneers, or composite fillings — these will remain their original shade while natural teeth lighten around them.",
          "Active tooth decay or gum disease must be treated before any whitening is undertaken.",
          "Whitening effects are not permanent. Maintenance treatments are typically needed every 12–18 months.",
          "Bleaching during pregnancy is not recommended.",
        ],
      },
      {
        type: "callout",
        text: "The safest and most effective path to a whiter smile begins with a consultation — not a product. We assess your tooth shade, identify the cause of discolouration, check for any existing restorations, and recommend the approach most likely to give you the result you're after without compromising your enamel.",
      },
    ],
  },
  {
    slug: "dental-implants-complete-guide",
    date: "Dec 2025",
    title: "Dental Implants: A Complete Guide for First-Time Patients",
    excerpt:
      "Everything you need to know — from candidacy and the surgical process to recovery timelines and long-term maintenance.",
    readTime: "10 min",
    tag: "Implants",
    author: "Dr. Sanchit Goyal",
    authorRole: "Oral & Maxillofacial Surgeon",
    content: [
      {
        type: "paragraph",
        text: "A dental implant is the closest thing modern dentistry has to a natural tooth. It replaces both the root and the crown, functions without involving adjacent teeth, and — with proper care — can last a lifetime. Yet for many patients, the prospect of implant surgery feels overwhelming. This guide walks through the entire process plainly and honestly.",
      },
      {
        type: "heading",
        text: "What is a dental implant?",
      },
      {
        type: "paragraph",
        text: "An implant is a small titanium screw placed into the jawbone to act as an artificial root. Over a period of weeks to months, the bone fuses to the titanium surface through a process called osseointegration. Once this integration is complete, a ceramic crown — indistinguishable in appearance from a natural tooth — is attached on top.",
      },
      {
        type: "heading",
        text: "Are you a candidate?",
      },
      {
        type: "paragraph",
        text: "Most adults with one or more missing teeth are potential candidates, but a thorough assessment is essential before any planning begins. Key factors we evaluate include:",
      },
      {
        type: "list",
        items: [
          "Bone volume and density — sufficient bone is needed to anchor the implant. Where bone loss has occurred, grafting procedures can often be used to rebuild the site before implant placement.",
          "Gum health — active periodontal disease must be treated and stabilised before implant surgery.",
          "Systemic health — conditions such as uncontrolled diabetes, autoimmune disorders, or a history of bisphosphonate medication require careful evaluation.",
          "Smoking — heavy smoking significantly increases the risk of implant failure and is a relative contraindication. We discuss this candidly with all patients who smoke.",
        ],
      },
      {
        type: "heading",
        text: "The treatment process",
      },
      {
        type: "subheading",
        text: "Stage 1: Planning",
      },
      {
        type: "paragraph",
        text: "Modern implant planning uses 3D CBCT (cone beam CT) imaging to map the precise anatomy of your jaw — the location of nerves, sinuses, and the exact quality and quantity of bone at the implant site. This eliminates guesswork and allows us to plan the position, angle, and depth of the implant with surgical precision before we ever enter the operating room.",
      },
      {
        type: "subheading",
        text: "Stage 2: Implant placement",
      },
      {
        type: "paragraph",
        text: "The surgery itself is performed under local anaesthesia and, for anxious patients, can be combined with IV sedation or general anaesthesia. Most patients are surprised at how little discomfort they experience during the procedure. Post-operative soreness is typically well managed with standard analgesics and usually resolves within three to five days.",
      },
      {
        type: "subheading",
        text: "Stage 3: Healing (osseointegration)",
      },
      {
        type: "paragraph",
        text: "The implant is left to integrate with the bone. This period typically takes eight to twelve weeks in the lower jaw and four to six months in the upper jaw, where bone density is lower. In some cases — where bone quality is excellent — the crown can be placed much sooner.",
      },
      {
        type: "subheading",
        text: "Stage 4: Crown placement",
      },
      {
        type: "paragraph",
        text: "Once integration is confirmed, impressions or a digital scan are taken and a custom ceramic crown is fabricated. The crown is matched carefully to the colour and shape of your adjacent teeth and permanently fixed to the implant.",
      },
      {
        type: "heading",
        text: "Recovery and what to expect",
      },
      {
        type: "paragraph",
        text: "The day after surgery, expect some swelling and tenderness. Ice packs applied in 20-minute intervals in the first 24 hours help significantly. Eat soft food for the first week. Most patients are back to normal activities the following day and return to work within 24–48 hours.",
      },
      {
        type: "list",
        items: [
          "Day 1–3: Swelling peaks then begins to subside. Take prescribed analgesics as directed.",
          "Week 1: Soft diet, gentle rinsing with warm salt water, no strenuous exercise.",
          "Week 2: Most external signs of surgery have resolved. Normal brushing can resume, avoiding the implant site.",
          "Weeks 8–24: Osseointegration occurring. No symptoms; routine check-up appointments.",
        ],
      },
      {
        type: "heading",
        text: "Long-term maintenance",
      },
      {
        type: "paragraph",
        text: "Implants cannot get cavities, but the gum and bone around them are still susceptible to infection (peri-implantitis) if plaque is allowed to accumulate. Twice-daily brushing, daily flossing or use of an interdental brush, and regular professional cleanings are as important for implant longevity as they are for natural teeth.",
      },
      {
        type: "callout",
        text: "With good oral hygiene and regular check-ups, implants have a documented 15-year survival rate of over 95%. They are the most reliable tooth-replacement solution available — and for the vast majority of patients, well worth the investment.",
      },
    ],
  },
  {
    slug: "overcoming-dental-anxiety",
    date: "Nov 2025",
    title: "How to Overcome Dental Anxiety: A Compassionate Approach",
    excerpt:
      "Fear of the dentist affects nearly 40% of adults. Here are evidence-based strategies we use at Radiance to help anxious patients feel safe.",
    readTime: "6 min",
    tag: "Wellbeing",
    author: "Dr. Madhureema Chopra",
    authorRole: "Director & Specialist Endodontist",
    content: [
      {
        type: "paragraph",
        text: "Dental anxiety is not a character flaw. It is an extremely common, well-documented response that affects roughly 36% of adults to some degree — and for around 12%, it is severe enough to be classified as dental phobia. The result, in both cases, is the same: avoidance of care, and a cycle in which problems that would have been simple to treat become complex, expensive, and sometimes irreversible.",
      },
      {
        type: "paragraph",
        text: "At Radiance, we have built our practice deliberately around the kind of environment and approach that helps anxious patients feel safe. Here is what we have learned.",
      },
      {
        type: "heading",
        text: "Where dental anxiety comes from",
      },
      {
        type: "paragraph",
        text: "Most dental anxiety has roots in one of three places: a previous painful or frightening experience, a sense of helplessness or loss of control during treatment, or vicarious learning (hearing or reading about someone else's bad experience). Understanding the origin of your own anxiety is often the first step toward managing it.",
      },
      {
        type: "heading",
        text: "What helps — evidence-based strategies",
      },
      {
        type: "subheading",
        text: "Tell your dentist",
      },
      {
        type: "paragraph",
        text: "This sounds obvious, but many patients don't disclose their anxiety out of embarrassment. Telling your dentist changes everything. It allows the whole appointment to be structured differently — more explanation, more breaks, more control in your hands. We take every disclosure seriously and adjust our approach accordingly.",
      },
      {
        type: "subheading",
        text: "Establish a stop signal",
      },
      {
        type: "paragraph",
        text: "One of the most powerful tools for reducing procedural anxiety is simply having a way to pause. Agreeing on a stop signal — usually raising a hand — before treatment begins gives patients back a sense of control. Research consistently shows that the mere availability of a stop signal reduces anxiety, even in patients who rarely use it.",
      },
      {
        type: "subheading",
        text: "Ask for a walk-through before anything begins",
      },
      {
        type: "paragraph",
        text: "Fear of the unknown amplifies anxiety significantly. At Radiance, we always explain what we're going to do before we do it — what you'll feel, what sounds you'll hear, how long each step will take. For very anxious patients, we often begin with an appointment that involves no treatment at all: just a chance to meet the team, see the space, and ask questions in a low-stakes setting.",
      },
      {
        type: "subheading",
        text: "Distraction techniques",
      },
      {
        type: "paragraph",
        text: "Listening to a familiar playlist or podcast during treatment occupies the prefrontal cortex and meaningfully reduces the perception of discomfort and time. Patients who listen to their own music during procedures consistently report lower anxiety scores. Bring your earphones.",
      },
      {
        type: "subheading",
        text: "Conscious sedation",
      },
      {
        type: "paragraph",
        text: "For patients with moderate to severe anxiety, conscious sedation — typically oral sedation or inhalation sedation (nitrous oxide / 'laughing gas') — can make treatment possible where it otherwise wouldn't be. The patient remains conscious and responsive but feels profoundly relaxed and has little or no memory of the procedure afterward.",
      },
      {
        type: "heading",
        text: "For those who haven't been in years",
      },
      {
        type: "paragraph",
        text: "One of the most common things we hear from anxious patients is that they've avoided the dentist for so long that they're now embarrassed about the state of their teeth — which makes them even more reluctant to come in. We want to be direct about this: we do not judge. The only thing we care about is where we go from here.",
      },
      {
        type: "paragraph",
        text: "Many patients who haven't attended for five or ten years are in better shape than they feared. And for those who do need significant work, knowing about it and having a clear plan is always better than not knowing.",
      },
      {
        type: "callout",
        text: "Our first consultations are 45 minutes long. There is no clinical pressure and no commitment to treatment. It is simply a conversation — a chance for us to understand your situation and for you to decide whether you feel comfortable in our hands.",
      },
    ],
  },
];
