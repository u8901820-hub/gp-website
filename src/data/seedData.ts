import type {
  BlogCategory,
  BlogPost,
  BookingSettings,
  ClinicSettings,
  ConditionItem,
  FaqItem,
  GalleryItem,
  HomepageContent,
  HomeVisitArea,
  LegalPageContent,
  PackageItem,
  SeoSettings,
  ServiceItem,
  TherapistItem,
} from '../types/clinic';

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/Gautham_Srinivas_Physiotherapy_Logo_27fc15ba.png',
  hero: '/src/assets/images/hero_physio_clinic_1798110693082.jpg',
  orthopedic: '/src/assets/images/service_orthopedic_1798110695266.jpg',
  sports: '/src/assets/images/service_sports_rehab_1798110694999.jpg',
  interior: '/src/assets/images/clinic_interior_1798110693309.jpg',
  gautham: '/src/assets/images/therapist_gautham_1798110697451.jpg',
  homeVisit: '/src/assets/images/home_physio_visit_1798110698284.jpg',
};

export const DEFAULT_CLINIC_SETTINGS: ClinicSettings = {
  clinicName: 'Gautham Srinivas Physiotherapy',
  tagline: 'Move Better. Feel Better. Live Better.',
  phone: '+91 98400 00000',
  whatsapp: '+919840000000',
  email: 'care@gauthamsrinivasphysio.com',
  address: '42 Health Avenue, Rehabilitation Wing, Ground Floor',
  city: 'Bengaluru, Karnataka 560038',
  workingHoursSummary: 'Mon – Sat: 8:30 AM – 7:30 PM · Sun: Closed',
  mapsEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=77.62%2C12.95%2C77.66%2C12.99&layer=mapnik',
  mapsLink: 'https://maps.google.com/?q=Bengaluru+Physiotherapy+Clinic',
  logoUrl: BRAND_ASSETS.logo,
  socialLinks: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
    linkedin: 'https://linkedin.com',
  },
};

export const DEFAULT_BOOKING_SETTINGS: BookingSettings = {
  workingDays: [1, 2, 3, 4, 5, 6],
  startHour: '09:00',
  endHour: '19:00',
  breakStart: '13:00',
  breakEnd: '14:00',
  slotDurationMinutes: 45,
  maxPerSlot: 1,
  blockedDates: [],
};

export const DEFAULT_SEO_SETTINGS: SeoSettings = {
  siteTitle: 'Gautham Srinivas Physiotherapy | Orthopedic & Sports Rehabilitation',
  metaDescription:
    'Personalized physiotherapy, spine care, sports injury rehabilitation, post-surgical recovery, and home physiotherapy visits by Gautham Srinivas Physiotherapy.',
  canonicalBaseUrl: 'https://gauthamsrinivasphysio.com',
  ogImage: BRAND_ASSETS.hero,
  keywords:
    'physiotherapy, orthopedic rehabilitation, sports injury recovery, back pain physiotherapy, manual therapy, home physiotherapy, Gautham Srinivas',
};

export const DEFAULT_HOMEPAGE_CONTENT: HomepageContent = {
  heroEyebrow: 'Evidence-Based Physiotherapy & Rehabilitation',
  heroHeadline: 'Move Better. Feel Better. Live Better.',
  heroSubheadline:
    'Personalized one-on-one physiotherapy, spine care, and sports rehabilitation designed to restore strength, reduce pain, and return you to confident daily movement.',
  introTitle: 'Focused on the root cause of movement pain',
  introBody:
    'At Gautham Srinivas Physiotherapy, every treatment begins with a detailed biomechanical assessment. Rather than rushing through temporary modalities, we combine skilled manual therapy, progressive exercise rehabilitation, and clear patient education so your recovery lasts beyond the clinic room.',
  whyChooseTitle: 'Why patients choose our clinic',
  whyChooseItems: [
    {
      title: 'One-on-One Assessment',
      description:
        'Uninterrupted 45-minute evaluations covering posture, joint mechanics, muscle strength, and functional movement goals.',
    },
    {
      title: 'Hands-On Manual Therapy',
      description:
        'Targeted joint mobilization, soft-tissue release, and myofascial techniques tailored to your comfort and clinical stage.',
    },
    {
      title: 'Structured Recovery Plans',
      description:
        'Clear weekly milestones, guided clinic exercises, and practical home movement routines adjusted as you progress.',
    },
    {
      title: 'Clinic & Home Visit Care',
      description:
        'Consistent rehabilitation either inside our sunlit treatment studio or conveniently in your own living space.',
    },
  ],
  mission:
    'To deliver ethical, evidence-informed physiotherapy that empowers every individual to recover safely, understand their body, and move without unnecessary restriction.',
  vision:
    'To be the most trusted community rehabilitation center recognized for clinical integrity, measurable functional outcomes, and compassionate care.',
  values: [
    {
      title: 'Clinical Integrity',
      description: 'Honest prognosis, realistic timelines, and zero unnecessary treatment packages.',
    },
    {
      title: 'Patient Partnership',
      description: 'Treatment plans built around your work, sport, family life, and personal goals.',
    },
    {
      title: 'Continuous Learning',
      description: 'Methods grounded in contemporary musculoskeletal and sports rehabilitation research.',
    },
    {
      title: 'Respectful Access',
      description: 'Clear communication, punctual appointments, and accessible home-visit support.',
    },
  ],
  stats: [
    { value: '45 min', label: 'Dedicated Assessment', context: 'Initial 1-on-1 clinical evaluation' },
    { value: '18+', label: 'Clinical Services', context: 'Orthopedic, sports, neuro & spine' },
    { value: '6 Days', label: 'Weekly Availability', context: 'Monday through Saturday clinic hours' },
    { value: '100%', label: 'Personalized Plans', context: 'Tailored to each patient goal' },
  ],
  ctaHeadline: 'Ready to start your recovery plan?',
  ctaSubtext:
    'Choose your preferred specialist, view real-time open slots, and confirm your appointment online in under two minutes.',
};

export const SEED_SERVICES: Omit<ServiceItem, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'orthopedic-physiotherapy',
    slug: 'orthopedic-physiotherapy',
    title: 'Orthopedic Physiotherapy',
    category: 'Orthopedic Care',
    shortDescription:
      'Targeted assessment and rehabilitation for joint, muscle, ligament, and spine pain.',
    overview:
      'Orthopedic physiotherapy focuses on restoring healthy motion and strength to the musculoskeletal system following injury, overuse, stiffness, or degenerative joint changes.',
    symptoms: [
      'Localized or radiating joint discomfort',
      'Morning stiffness or reduced range of motion',
      'Pain with lifting, bending, climbing stairs, or prolonged sitting',
      'Weakness or sense of instability around a joint',
    ],
    causes: [
      'Repetitive mechanical strain or desk posture',
      'Acute muscle sprains or ligament injuries',
      'Age-related joint wear and cartilage changes',
      'Incomplete recovery after a prior injury',
    ],
    whoNeeds:
      'Adults experiencing neck, back, shoulder, hip, knee, or ankle discomfort, stiffness, or functional limitations during daily work or exercise.',
    treatmentApproach:
      'Each program pairs detailed manual joint mobilization with progressive load-based strengthening, flexibility work, and ergonomic adjustments.',
    benefits: [
      'Improved joint mobility and movement ease',
      'Progressive strength supporting painful tissues',
      'Clear self-management tools to lower flare-up risk',
      'Return to comfortable work, sleep, and daily activity',
    ],
    whatToExpect:
      'Your first session includes a history review, movement screen, targeted hands-on care if appropriate, and 2–4 foundational exercises to begin safely.',
    sessionFrequency: 'Typically 1–2 sessions weekly for 3–6 weeks, individualized to your findings.',
    imageUrl: BRAND_ASSETS.orthopedic,
    active: true,
    featured: true,
    order: 1,
    seoTitle: 'Orthopedic Physiotherapy | Gautham Srinivas Physiotherapy',
    seoDescription: 'Personalized orthopedic physiotherapy for joints, muscles, and spine mobility.',
  },
  {
    id: 'sports-physiotherapy',
    slug: 'sports-physiotherapy',
    title: 'Sports Physiotherapy',
    category: 'Sports Recovery',
    shortDescription:
      'Performance-driven injury rehabilitation and safe return-to-sport conditioning for active individuals.',
    overview:
      'Sports physiotherapy helps runners, gym-goers, field athletes, and weekend players recover safely from sprains, tendon pain, and overload injuries while rebuilding athletic resilience.',
    symptoms: [
      'Sharp or aching pain during running, jumping, or lifting',
      'Swelling or tightness following training sessions',
      'Reduced power, balance, or confidence on the injured side',
      'Recurring hamstring, ankle, knee, or shoulder flare-ups',
    ],
    causes: [
      'Sudden spikes in training volume or intensity',
      'Strength asymmetries or mobility restrictions',
      'Direct impact, awkward landing, or twisting events',
      'Insufficient recovery between demanding workouts',
    ],
    whoNeeds:
      'Recreational athletes, competitive players, and fitness enthusiasts aiming to return safely to training without repeat setbacks.',
    treatmentApproach:
      'We combine symptom calming strategies with objective strength progression, plyometric drills, gait or movement analysis, and phased return-to-sport benchmarks.',
    benefits: [
      'Structured load management so you stay safely active',
      'Stronger tendons, ligaments, and stabilizing muscles',
      'Objective readiness milestones prior to full play',
      'Practical warm-up and recovery guidance',
    ],
    whatToExpect:
      'Dynamic movement testing alongside sport-specific strengthening exercises performed directly in our rehabilitation floor.',
    sessionFrequency: 'Usually 1–2 sessions weekly alongside guided training modifications.',
    imageUrl: BRAND_ASSETS.sports,
    active: true,
    featured: true,
    order: 2,
    seoTitle: 'Sports Physiotherapy | Gautham Srinivas Physiotherapy',
    seoDescription: 'Athletic injury rehabilitation and safe return-to-sport physiotherapy.',
  },
  {
    id: 'back-pain-treatment',
    slug: 'back-pain-treatment',
    title: 'Back Pain Treatment',
    category: 'Spine Care',
    shortDescription:
      'Evidence-informed lumbar assessment, manual relief, and core stability training for acute and chronic back pain.',
    overview:
      'Lower and mid-back discomfort is one of the most common reasons people seek physiotherapy. Our spine care approach clarifies movement triggers and builds lasting spinal resilience.',
    symptoms: [
      'Stiffness when rising from bed or sitting for long stretches',
      'Aching across the lower back or buttock region',
      'Discomfort radiating down the leg or feeling of tightness',
      'Guarded bending or twisting movements',
    ],
    causes: [
      'Prolonged static desk sitting or driving',
      'Deconditioning of trunk and hip musculature',
      'Lifting overload or sudden awkward rotation',
      'Lumbar disc irritation or facet joint stiffness',
    ],
    whoNeeds:
      'Anyone dealing with recurring mechanical lower back pain, disc-related symptoms, desk stiffness, or postural fatigue.',
    treatmentApproach:
      'Gentle spinal mobilization, directional preference exercises, graded hip and core strengthening, and practical pacing advice.',
    benefits: [
      'Reduced daily stiffness and movement fear',
      'Stronger spinal and hip support for lifting and sitting',
      'Individualized ergonomic and micro-break habits',
      'Actionable flare-up management strategies',
    ],
    whatToExpect:
      'Thorough neurological and movement screening followed by comfortable positioning, gentle relief work, and simple daily mobility drills.',
    sessionFrequency: 'Typically 4–8 sessions depending on whether pain is acute or longstanding.',
    imageUrl: BRAND_ASSETS.hero,
    active: true,
    featured: true,
    order: 3,
  },
  {
    id: 'post-surgical-rehabilitation',
    slug: 'post-surgical-rehabilitation',
    title: 'Post-Surgical Rehabilitation',
    category: 'Rehabilitation',
    shortDescription:
      'Safe, protocol-guided recovery after ACL reconstruction, joint replacement, rotator cuff, or spine surgery.',
    overview:
      'Rehabilitation after orthopedic surgery follows structured tissue-healing milestones. We coordinate closely with your surgeon’s precautions to restore motion, swelling control, and independence.',
    symptoms: [
      'Post-operative swelling, warmth, or stiffness',
      'Difficulty walking, lifting, or bending comfortably',
      'Muscle wasting around the operated joint',
      'Hesitancy bearing full weight or climbing stairs',
    ],
    causes: [
      'Joint replacement (knee, hip, or shoulder)',
      'ACL or meniscus repair',
      'Rotator cuff or tendon repair',
      'Spinal decompression or fracture fixation',
    ],
    whoNeeds:
      'Patients preparing for upcoming surgery (prehab) or transitioning home following orthopedic procedures.',
    treatmentApproach:
      'Phase-based care progressing from gentle swelling control and range restoration to balance, gait training, and functional strength.',
    benefits: [
      'Protected early recovery respecting surgical protocols',
      'Steady restoration of joint range and walking confidence',
      'Progressive rebuilding of strength for daily independence',
      'Clear home exercise updates for family caregivers',
    ],
    whatToExpect:
      'Review of operative notes, gentle scar and swelling care, safe mobility practice, and written weekly milestones.',
    sessionFrequency: 'Commonly 2–3 sessions per week initially, tapering as strength builds.',
    imageUrl: BRAND_ASSETS.interior,
    active: true,
    featured: true,
    order: 4,
  },
  {
    id: 'neck-pain-treatment',
    slug: 'neck-pain-treatment',
    title: 'Neck Pain & Posture Correction',
    category: 'Spine Care',
    shortDescription:
      'Cervical mobility care, ergonomic coaching, and upper-back strengthening for desk and screen discomfort.',
    overview:
      'Neck stiffness, tension headaches, and shoulder tightness often respond well to gentle cervical mobilization, thoracic mobility work, and practical desk setup adjustments.',
    symptoms: [
      'Tightness turning the head while driving or working',
      'End-of-day ache between the shoulder blades',
      'Occasional tension headaches starting at the base of the skull',
      'Fatigue holding upright posture at a laptop',
    ],
    causes: [
      'Extended screen time with forward head positioning',
      'Stress-related upper-trapezius guarding',
      'Poor pillow height or laptop screen angle',
      'Reduced upper-back thoracic extension',
    ],
    whoNeeds:
      'Software professionals, students, drivers, and anyone experiencing recurring neck tension or postural fatigue.',
    treatmentApproach:
      'Soft-tissue release, gentle cervical and thoracic mobilization, deep neck flexor endurance training, and realistic workstation adjustments.',
    benefits: [
      'Easier head rotation and shoulder comfort',
      'Sustainable seated posture without rigid bracing',
      'Short desk mobility resets tailored to your workday',
    ],
    whatToExpect:
      'Gentle assessment of neck, jaw, shoulder blade, and upper back mechanics plus easy daily reset drills.',
    sessionFrequency: 'Usually 3–6 sessions over 3–5 weeks.',
    imageUrl: BRAND_ASSETS.hero,
    active: true,
    featured: false,
    order: 5,
  },
  {
    id: 'home-physiotherapy-care',
    slug: 'home-physiotherapy-care',
    title: 'Home Physiotherapy',
    category: 'Home Care',
    shortDescription:
      'Qualified physiotherapists visiting your home for seniors, post-operative patients, and mobility support.',
    overview:
      'When travel is uncomfortable or safety requires familiar surroundings, our clinicians bring structured manual therapy and mobility equipment right to your doorstep.',
    symptoms: [
      'Difficulty traveling to a clinic after surgery or illness',
      'Reduced walking balance or fear of falling at home',
      'Joint stiffness affecting bed transfers or bathroom access',
    ],
    causes: [
      'Post-surgical recovery restrictions',
      'Age-related mobility and balance decline',
      'Neurological rehabilitation needs',
    ],
    whoNeeds:
      'Older adults, recovering surgical patients, caregivers seeking guided home safety reviews, and busy professionals needing home care.',
    treatmentApproach:
      'In-home safety assessment, transfer and gait practice using your actual stairs and chairs, plus progressive balance and strength routines.',
    benefits: [
      'Zero clinic commute stress',
      'Exercises tailored directly to your home layout',
      'Hands-on caregiver coaching for safe daily assistance',
    ],
    whatToExpect:
      'Our therapist arrives with portable resistance tools and guides a calm, 45–60 minute one-on-one session.',
    sessionFrequency: 'Scheduled 2–3 times weekly or as recommended following assessment.',
    imageUrl: BRAND_ASSETS.homeVisit,
    active: true,
    featured: true,
    order: 6,
  },
  {
    id: 'manual-therapy',
    slug: 'manual-therapy',
    title: 'Manual Therapy',
    category: 'Orthopedic Care',
    shortDescription:
      'Skilled hands-on joint mobilization and soft-tissue therapy to ease stiffness and restore fluid motion.',
    overview:
      'Manual therapy uses calm, graded hand pressure to gently improve joint glide, reduce guarding, and prepare tissues for active strength exercises.',
    symptoms: ['Locked or stiff feeling joints', 'Localized muscular knots', 'Painful motion arcs'],
    causes: ['Joint capsule tightness', 'Muscle guarding following strain', 'Postural stiffness'],
    whoNeeds: 'Patients whose stiffness limits active exercise or comfortable everyday movement.',
    treatmentApproach:
      'Always combined with active exercise so newly restored movement is stabilized and maintained long-term.',
    benefits: ['Immediate comfort window for active rehab', 'Improved joint glide', 'Gentle tailored pressure'],
    whatToExpect: 'Collaborative communication ensuring pressure and range always remain comfortable.',
    sessionFrequency: 'Integrated directly into scheduled physiotherapy sessions.',
    imageUrl: BRAND_ASSETS.orthopedic,
    active: true,
    featured: false,
    order: 7,
  },
  {
    id: 'neurological-physiotherapy',
    slug: 'neurological-physiotherapy',
    title: 'Neurological & Balance Rehabilitation',
    category: 'Neurological Care',
    shortDescription:
      'Supportive movement retraining, gait practice, and balance therapy after stroke or nerve conditions.',
    overview:
      'Neurological physiotherapy helps rebuild coordination, standing balance, walking confidence, and independence following stroke, nerve injury, or balance disorders.',
    symptoms: ['Unsteady walking or balance loss', 'One-sided limb weakness', 'Fatigue during transfers'],
    causes: ['Post-stroke recovery', 'Peripheral neuropathy', 'Vestibular balance deficits'],
    whoNeeds: 'Individuals and families navigating neurological movement recovery.',
    treatmentApproach:
      'Task-specific repetition, progressive balance training, gait re-education, and functional strength building.',
    benefits: ['Safer daily mobility', 'Improved confidence standing and walking', 'Structured family support'],
    whatToExpect: 'Calm, patient-paced sessions focused on meaningful everyday tasks.',
    sessionFrequency: 'Typically 2–4 sessions weekly based on functional goals.',
    imageUrl: BRAND_ASSETS.homeVisit,
    active: true,
    featured: false,
    order: 8,
  },
];

export const SEED_CONDITIONS: Omit<ConditionItem, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'back-pain',
    slug: 'back-pain',
    title: 'Lower Back Pain',
    category: 'Pain-related conditions',
    overview:
      'Mechanical lower back pain affects most adults at some stage. Physiotherapy evaluates movement patterns, hip mobility, and spinal loading to build durable relief.',
    symptoms: ['Dull ache or tightness in the lower spine', 'Stiffness after prolonged sitting', 'Pain bending or lifting'],
    causes: ['Desk posture and low movement variety', 'Heavy or sudden lifting', 'Core and hip muscle deconditioning'],
    howPhysioHelps:
      'Targeted manual care helps calm sensitive tissues while structured movement rebuilds load tolerance and lowers flare-up frequency.',
    treatmentApproaches: ['Spinal mobilization', 'Core & hip strengthening', 'Ergonomic pacing', 'Graded walking'],
    rehabilitationInfo:
      'Most mechanical back pain responds positively to regular short walks, gentle hip hinges, and guided progressive strengthening over 4–8 weeks.',
    imageUrl: BRAND_ASSETS.orthopedic,
    active: true,
    order: 1,
  },
  {
    id: 'shoulder-pain',
    slug: 'shoulder-pain',
    title: 'Shoulder Pain & Frozen Shoulder',
    category: 'Orthopedic conditions',
    overview:
      'Shoulder stiffness, impingement, and rotator cuff irritation can make reaching overhead, dressing, or sleeping uncomfortable.',
    symptoms: ['Pain lifting the arm overhead', 'Discomfort lying on the affected side', 'Stiffness reaching behind the back'],
    causes: ['Rotator cuff tendon overload', 'Capsular stiffness (frozen shoulder)', 'Shoulder blade control weakness'],
    howPhysioHelps:
      'We restore shoulder blade coordination and gradual pain-free range before strengthening the rotator cuff.',
    treatmentApproaches: ['Gentle joint glides', 'Scapular strengthening', 'Rotator cuff conditioning'],
    rehabilitationInfo:
      'Consistency with gentle daily pendulum and wall-slide mobility exercises supports steady range gains.',
    imageUrl: BRAND_ASSETS.hero,
    active: true,
    order: 2,
  },
  {
    id: 'knee-osteoarthritis',
    slug: 'knee-osteoarthritis',
    title: 'Knee Pain & Arthritis',
    category: 'Age-related mobility conditions',
    overview:
      'Stiff or aching knees respond remarkably well to structured quadriceps, hip, and balance strengthening designed to protect joint surfaces.',
    symptoms: ['Stiffness walking stairs or rising from a chair', 'Aching after long walks', 'Mild swelling after activity'],
    causes: ['Age-related joint wear', 'Prior ligament or meniscus injury', 'Reduced leg muscle support'],
    howPhysioHelps:
      'Stronger muscles surrounding the knee absorb shock and noticeably ease day-to-day walking and stair comfort.',
    treatmentApproaches: ['Low-impact strengthening', 'Joint range exercises', 'Balance & gait coaching'],
    rehabilitationInfo:
      'Seated cycling, guided sit-to-stands, and step-down control are commonly introduced gradually.',
    imageUrl: BRAND_ASSETS.sports,
    active: true,
    order: 3,
  },
  {
    id: 'acl-sports-injury',
    slug: 'acl-sports-injury',
    title: 'Sports Sprains & ACL Recovery',
    category: 'Sports injuries',
    overview:
      'Ankle sprains, muscle pulls, and ACL injuries require progressive load testing before safely returning to cutting, pivoting, or sprinting.',
    symptoms: ['Joint swelling or bruising', 'Sense of giving way', 'Sharp pain pushing off or pivoting'],
    causes: ['Sudden direction change', 'Landing off-balance', 'Training load spikes'],
    howPhysioHelps:
      'We guide every stage from early swelling control through symmetry testing and sport-specific agility drills.',
    treatmentApproaches: ['Progressive resistance', 'Proprioceptive balance work', 'Return-to-play testing'],
    rehabilitationInfo:
      'Rehab progression follows objective strength and hop control criteria rather than guesswork.',
    imageUrl: BRAND_ASSETS.sports,
    active: true,
    order: 4,
  },
  {
    id: 'neck-posture',
    slug: 'neck-posture',
    title: 'Neck Strain & Desk Posture',
    category: 'Posture-related conditions',
    overview:
      'Screen-heavy routines frequently leave the neck and upper back fatigued. Gentle mobilization and endurance training ease tension sustainably.',
    symptoms: ['Aching upper shoulders', 'Stiffness turning to check blind spots', 'Tension headaches'],
    causes: ['Sustained laptop angle', 'Low movement breaks', 'Weak upper-back endurance'],
    howPhysioHelps:
      'We pair hands-on upper spine release with micro-break routines that fit easily into busy workdays.',
    treatmentApproaches: ['Thoracic mobility', 'Deep neck flexor conditioning', 'Desk setup review'],
    rehabilitationInfo:
      'Short 2-minute mobility breaks every hour often deliver noticeable relief alongside targeted strength work.',
    imageUrl: BRAND_ASSETS.hero,
    active: true,
    order: 5,
  },
  {
    id: 'post-operative-stiffness',
    slug: 'post-operative-stiffness',
    title: 'Post-Operative Stiffness',
    category: 'Post-operative conditions',
    overview:
      'Structured movement after joint replacement or ligament repair prevents excessive stiffness and accelerates safe independent mobility.',
    symptoms: ['Restricted joint bend or straightening', 'Swelling after standing', 'Reduced strength'],
    causes: ['Surgical tissue healing', 'Protective immobilization'],
    howPhysioHelps:
      'We align directly with surgical milestones to build safe confidence without pushing beyond healing limits.',
    treatmentApproaches: ['Protocol-led range work', 'Swelling management', 'Gait & stair training'],
    rehabilitationInfo: 'Early gentle motion paired with rest cycles lays the foundation for smoother long-term recovery.',
    imageUrl: BRAND_ASSETS.interior,
    active: true,
    order: 6,
  },
];

export const SEED_THERAPISTS: Omit<TherapistItem, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'dr-gautham-srinivas',
    slug: 'dr-gautham-srinivas',
    name: 'Dr. Gautham Srinivas',
    designation: 'Founder & Chief Physiotherapist',
    qualification: 'MPT (Orthopedics & Sports), BPT, Certified Manual Therapist',
    experience: '10+ Years Clinical Practice',
    specialization: 'Spine Care, Orthopedic & Sports Rehabilitation',
    biography:
      'Dr. Gautham Srinivas founded the clinic with a straightforward clinical philosophy: listen carefully, assess movement thoroughly, and guide patients back to strong, confident living without unnecessary interventions. He specializes in complex lower back and neck conditions, shoulder rehabilitation, and post-surgical knee recovery.',
    philosophy:
      'Lasting pain relief comes from combining calm hands-on therapy with clear patient education and progressive strength tailored to real everyday demands.',
    languages: ['English', 'Kannada', 'Tamil', 'Hindi'],
    areasOfExpertise: [
      'Spine & Disc Rehabilitation',
      'Shoulder & Knee Orthopedics',
      'Manual Therapy & Mobilization',
      'Sports Return-to-Play Rehab',
      'Post-Surgical Protocols',
    ],
    consultationTimings: 'Mon – Sat · 9:00 AM – 1:00 PM, 2:00 PM – 7:00 PM',
    imageUrl: BRAND_ASSETS.gautham,
    active: true,
    order: 1,
  },
];

export const SEED_BLOG_CATEGORIES: BlogCategory[] = [
  { id: 'physiotherapy', slug: 'physiotherapy', name: 'Physiotherapy', description: 'Clinical physiotherapy guides' },
  { id: 'pain-management', slug: 'pain-management', name: 'Pain Management', description: 'Safe movement strategies for discomfort' },
  { id: 'sports-injury', slug: 'sports-injury', name: 'Sports Injury', description: 'Recovery and injury prevention for athletes' },
  { id: 'rehabilitation', slug: 'rehabilitation', name: 'Rehabilitation', description: 'Post-surgical and mobility milestones' },
  { id: 'posture', slug: 'posture', name: 'Posture', description: 'Ergonomics and desk comfort habits' },
  { id: 'wellness', slug: 'wellness', name: 'Wellness', description: 'Active living and healthy aging' },
];

export const SEED_BLOGS: Omit<BlogPost, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'desk-posture-reset-guide',
    slug: 'desk-posture-reset-guide',
    title: 'A Practical 3-Minute Desk Reset for Neck & Upper Back Stiffness',
    shortDescription:
      'Why your next posture matters more than holding one rigid position, plus four gentle movements to relieve workday tension.',
    content: `<h2>Why rigid posture is not the real goal</h2>
<p>Many professionals worry about sitting perfectly upright for eight consecutive hours. In reality, even a textbook posture becomes uncomfortable when held completely still. Joints and muscles thrive on gentle variety.</p>
<h3>Four simple movements between meetings</h3>
<ul>
  <li><strong>Chin tucks:</strong> Gently glide your head backward without tilting down, holding 5 seconds for 6 repetitions.</li>
  <li><strong>Seated thoracic extensions:</strong> Hands behind your head, softly lift your chest toward the ceiling for 6 calm breaths.</li>
  <li><strong>Shoulder blade squeezes:</strong> Draw your shoulder blades back and slightly down, easing upper trap tension.</li>
  <li><strong>Standing hip opener:</strong> Stand up every 45–60 minutes and walk for 60 seconds to refresh circulation.</li>
</ul>
<blockquote>The best posture is always your next posture. Small frequent resets reduce far more stiffness than buying an expensive chair alone.</blockquote>
<h3>When to consult a physiotherapist</h3>
<p>If discomfort radiates into your arm, triggers recurring headaches, or lingers beyond two weeks despite movement breaks, a structured clinical assessment can identify the exact mechanical driver.</p>`,
    featuredImage: BRAND_ASSETS.hero,
    author: 'Dr. Gautham Srinivas',
    authorRole: 'Chief Physiotherapist',
    category: 'Posture',
    tags: ['Neck Pain', 'Ergonomics', 'Desk Health'],
    seoTitle: '3-Minute Desk Reset for Neck & Back Stiffness | Gautham Srinivas Physiotherapy',
    seoDescription: 'Practical physiotherapy desk exercises to relieve neck and upper back stiffness safely.',
    focusKeyword: 'desk neck pain exercises',
    publishDate: '2026-12-10',
    readingTime: '4 min read',
    status: 'Published',
    featured: true,
  },
  {
    id: 'preparing-for-knee-surgery-rehab',
    slug: 'preparing-for-knee-surgery-rehab',
    title: 'What to Expect in the First 6 Weeks After Knee or ACL Rehabilitation',
    shortDescription:
      'Understanding swelling control, gentle range milestones, and how progressive strengthening supports safer recovery.',
    content: `<h2>Milestone-based recovery keeps healing steady</h2>
<p>Every knee procedure comes with specific surgical precautions, which is why good rehabilitation emphasizes clinical milestones rather than rushing calendar dates.</p>
<h3>Key early priorities</h3>
<ol>
  <li><strong>Calm swelling and pain:</strong> Elevated rest, gentle ankle pumps, and ice as advised by your surgical team.</li>
  <li><strong>Restore full straightening:</strong> Early gentle knee extension lays the groundwork for a comfortable natural walk.</li>
  <li><strong>Awaken the quadriceps:</strong> Controlled muscle activation helps protect the healing joint.</li>
  <li><strong>Gradual gait confidence:</strong> Progressing smoothly off crutches only when strength and control allow.</li>
</ol>
<p>Bringing your discharge notes and surgeon protocol to your first physiotherapy session ensures every exercise aligns safely with your operation.</p>`,
    featuredImage: BRAND_ASSETS.sports,
    author: 'Dr. Gautham Srinivas',
    authorRole: 'Chief Physiotherapist',
    category: 'Rehabilitation',
    tags: ['Knee Rehab', 'ACL', 'Post-Surgery'],
    seoTitle: 'First 6 Weeks After Knee Rehabilitation | Gautham Srinivas Physiotherapy',
    seoDescription: 'What to expect during early knee and ACL physiotherapy rehabilitation.',
    focusKeyword: 'knee rehabilitation weeks',
    publishDate: '2026-12-04',
    readingTime: '5 min read',
    status: 'Published',
    featured: false,
  },
  {
    id: 'lower-back-pain-movement-myths',
    slug: 'lower-back-pain-movement-myths',
    title: 'Three Common Lower Back Pain Myths That Slow Recovery',
    shortDescription:
      'Evidence-informed perspective on bed rest, spinal scans, and returning safely to everyday bending and lifting.',
    content: `<h2>Understanding back recovery clearly</h2>
<p>Fear of hurting the spine often leads people to avoid movement completely. For most uncomplicated mechanical back pain, gentle movement guided by comfort helps recovery far more than prolonged bed rest.</p>
<h3>Myth 1: Strict bed rest fixes back pain</h3>
<p>More than a day or two of bed rest typically increases stiffness and muscle weakness. Short, comfortable walks maintain blood flow and ease sensitivity.</p>
<h3>Myth 2: Your spine is fragile</h3>
<p>Human spines are remarkably strong structures designed to bend, twist, and carry load when progressively conditioned.</p>
<h3>Myth 3: Pain always means structural damage</h3>
<p>Pain sensitivity reflects muscle tension, fatigue, sleep quality, stress, and load tolerance—not solely scan findings. A thorough physiotherapy exam helps put symptoms into reassuring perspective.</p>`,
    featuredImage: BRAND_ASSETS.orthopedic,
    author: 'Dr. Gautham Srinivas',
    authorRole: 'Chief Physiotherapist',
    category: 'Pain Management',
    tags: ['Back Pain', 'Spine Health', 'Patient Education'],
    seoTitle: 'Lower Back Pain Myths | Gautham Srinivas Physiotherapy',
    seoDescription: 'Clear physiotherapy answers separating common back pain myths from evidence-based care.',
    focusKeyword: 'lower back pain myths',
    publishDate: '2026-11-28',
    readingTime: '4 min read',
    status: 'Published',
    featured: false,
  },
];

export const SEED_GALLERY: GalleryItem[] = [
  { id: 'gal-clinic-floor', title: 'Main Rehabilitation Floor & Lounge', category: 'Clinic', mediaType: 'image', mediaUrl: BRAND_ASSETS.interior, order: 1, published: true },
  { id: 'gal-manual-session', title: 'Shoulder & Spine Assessment Room', category: 'Therapy', mediaType: 'image', mediaUrl: BRAND_ASSETS.hero, order: 2, published: true },
  { id: 'gal-orthopedic', title: 'Orthopedic Manual Therapy Table', category: 'Therapy', mediaType: 'image', mediaUrl: BRAND_ASSETS.orthopedic, order: 3, published: true },
  { id: 'gal-sports-band', title: 'Guided Sports Strength Training', category: 'Exercises', mediaType: 'image', mediaUrl: BRAND_ASSETS.sports, order: 4, published: true },
  { id: 'gal-home-care', title: 'Home Physiotherapy Balance Session', category: 'Therapy', mediaType: 'image', mediaUrl: BRAND_ASSETS.homeVisit, order: 5, published: true },
  { id: 'gal-dr-gautham', title: 'Dr. Gautham Srinivas — Lead Clinician', category: 'Team', mediaType: 'image', mediaUrl: BRAND_ASSETS.gautham, order: 6, published: true },
];

export const SEED_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Do I need a doctor’s referral before booking a physiotherapy appointment?',
    answer:
      'No referral is needed for an initial musculoskeletal or sports physiotherapy assessment. If you have recent X-rays, MRI reports, or post-surgical discharge notes, please bring them along.',
    category: 'Appointments',
    order: 1,
    active: true,
  },
  {
    id: 'faq-2',
    question: 'How long is the first physiotherapy session?',
    answer:
      'Your initial consultation and treatment typically lasts 45 minutes. This gives us dedicated time for your medical history, movement testing, hands-on relief if appropriate, and starter home exercises.',
    category: 'Appointments',
    order: 2,
    active: true,
  },
  {
    id: 'faq-3',
    question: 'What should I wear to my clinic visit?',
    answer:
      'Please wear comfortable, loose-fitting athletic or casual clothing that allows easy movement and visibility of the area being assessed—for example shorts for knee care or a T-shirt for shoulder treatment.',
    category: 'Preparation',
    order: 3,
    active: true,
  },
  {
    id: 'faq-4',
    question: 'Can I book a physiotherapist to visit my home?',
    answer:
      'Yes. Home physiotherapy visits are available across our listed service zones for older adults, post-surgical patients, and anyone who finds traveling to the clinic difficult.',
    category: 'Home Care',
    order: 4,
    active: true,
  },
  {
    id: 'faq-5',
    question: 'How are appointments protected against double booking?',
    answer:
      'Every time slot updates dynamically from our cloud schedule. When a patient reserves a date, time, and therapist, that slot is immediately locked so no one else can book the same window.',
    category: 'Appointments',
    order: 5,
    active: true,
  },
];

export const SEED_PACKAGES: PackageItem[] = [
  {
    id: 'initial-consultation',
    name: 'Initial Clinical Assessment',
    description: 'Comprehensive 1-on-1 evaluation, movement diagnosis, initial treatment, and starter home program.',
    price: 800,
    currency: 'INR',
    sessions: '1 Session (45 min)',
    validity: 'Single Visit',
    features: ['Detailed history & movement screen', 'Hands-on treatment if indicated', 'Written starter exercise plan'],
    active: true,
    order: 1,
  },
  {
    id: 'standard-session',
    name: 'Follow-Up Physiotherapy Session',
    description: 'Focused manual therapy and progressive rehabilitation exercise session.',
    price: 650,
    currency: 'INR',
    sessions: '1 Session (40 min)',
    validity: 'Single Visit',
    features: ['Progress reassessment', 'Manual therapy / dry needling as needed', 'Updated exercise load'],
    active: true,
    order: 2,
  },
  {
    id: 'recovery-pack-6',
    name: 'Structured Recovery Plan (6 Sessions)',
    description: 'Ideal for acute back, neck, shoulder, or sports tendon rehabilitation over 3–6 weeks.',
    price: 3600,
    currency: 'INR',
    sessions: '6 Sessions',
    validity: 'Valid for 45 Days',
    features: ['Milestone progress checks', 'Guided clinic gym access', 'Home routine video/sheet notes'],
    active: true,
    order: 3,
  },
  {
    id: 'home-physio-visit',
    name: 'Home Physiotherapy Visit',
    description: 'Senior-friendly or post-surgical rehabilitation session delivered right in your home.',
    price: 1200,
    currency: 'INR',
    sessions: '1 Home Visit (45–60 min)',
    validity: 'Single Visit',
    features: ['Portable clinic therapy tools', 'Home safety & transfer check', 'Caregiver guidance'],
    active: true,
    order: 4,
  },
];

export const SEED_HOME_AREAS: HomeVisitArea[] = [
  { id: 'area-indiranagar', name: 'Indiranagar', city: 'Bengaluru', travelNote: 'Same-day & morning slots available', active: true },
  { id: 'area-koramangala', name: 'Koramangala', city: 'Bengaluru', travelNote: 'Morning & evening home visits', active: true },
  { id: 'area-hsr', name: 'HSR Layout', city: 'Bengaluru', travelNote: 'Scheduled Mon–Sat', active: true },
  { id: 'area-domlur', name: 'Domlur & Old Airport Road', city: 'Bengaluru', travelNote: 'Priority post-surgical coverage', active: true },
];

export const DEFAULT_LEGAL_PAGES: Record<string, LegalPageContent> = {
  legal_privacy: {
    title: 'Privacy Policy',
    lastUpdated: 'December 2026',
    htmlContent: `<h2>1. Information We Collect</h2>
<p>When you book an appointment or send an enquiry through Gautham Srinivas Physiotherapy, we collect only the contact and visit information necessary to schedule and deliver your care (name, phone number, email address, preferred therapist, service, and brief reason for visit).</p>
<h2>2. How We Protect Your Data</h2>
<p>Patient booking records and enquiries are stored in a secured cloud database with strict role-based access restricted solely to authorized clinic personnel. We do not sell, rent, or trade your personal information to third parties.</p>
<h2>3. Communication</h2>
<p>We use your contact details exclusively for appointment confirmations, rescheduling updates, follow-up care communication, and responding to your enquiries.</p>
<h2>4. Contact</h2>
<p>To request updates or deletion of your contact details, please contact our clinic team directly via the Contact page.</p>`,
  },
  legal_terms: {
    title: 'Terms & Conditions',
    lastUpdated: 'December 2026',
    htmlContent: `<h2>1. Clinic Services</h2>
<p>Appointments booked online represent a requested consultation time confirmed by our clinic team. Emergency or acute life-threatening medical conditions must be directed to emergency hospital services immediately.</p>
<h2>2. Patient Responsibilities</h2>
<p>Please arrive 5–10 minutes prior to your scheduled visit and share any relevant medical history, imaging reports, or surgical precautions truthfully so your therapist can plan safe care.</p>
<h2>3. Updates to Terms</h2>
<p>Gautham Srinivas Physiotherapy may update clinic policies periodically. Updated terms are published on this page.</p>`,
  },
  legal_disclaimer: {
    title: 'Medical Disclaimer',
    lastUpdated: 'December 2026',
    htmlContent: `<h2>Educational Information Only</h2>
<p>All service descriptions, condition guides, exercise overviews, and blog articles published on this website are provided solely for general educational purposes. They do not constitute personal medical diagnosis, prescription, or a substitute for an in-person clinical evaluation by a qualified healthcare professional.</p>
<h2>No Guaranteed Outcomes</h2>
<p>Recovery timelines vary significantly between individuals depending on tissue healing, age, medical history, adherence to home programs, and daily load demands. If symptoms worsen suddenly or involve numbness, severe weakness, loss of bowel/bladder control, chest pain, or dizziness, seek urgent medical care immediately.</p>`,
  },
  legal_cancellation: {
    title: 'Cancellation & Rescheduling Policy',
    lastUpdated: 'December 2026',
    htmlContent: `<h2>Rescheduling Notice</h2>
<p>We kindly request at least <strong>4 hours’ notice</strong> prior to your scheduled slot if you need to cancel or reschedule, allowing another patient to use that time window.</p>
<h2>How to Update Your Visit</h2>
<p>Please call or message our clinic front desk with your Appointment ID (e.g., PHY-2026-00001) to reschedule seamlessly.</p>
<h2>Home Visits</h2>
<p>For home physiotherapy cancellations, please notify us at least 6 hours ahead whenever possible so clinician travel routes can be adjusted promptly.</p>`,
  },
};
