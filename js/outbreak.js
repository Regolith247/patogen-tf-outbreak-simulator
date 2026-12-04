/* PATHOGEN·TF outbreak console.
   The observation text is the existing v3.2 case file. */
(function (root) {
  "use strict";

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  let rand = Math.random;
  function pick(arr) {
    return arr[Math.floor(rand() * arr.length)];
  }
  function rng(lo, hi) {
    return Math.floor(rand() * (hi - lo + 1)) + lo;
  }
  function pickN(arr, n) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy.slice(0, n);
  }
  function withSeed(seed, fn) {
    const prev = rand;
    rand = mulberry32(seed >>> 0);
    try { return fn(); }
    finally { rand = prev; }
  }

  const LOCATIONS = [
    "Seattle, WA", "Austin, TX", "Miami, FL", "Chicago, IL", "Denver, CO", 
    "Portland, OR", "Atlanta, GA", "Phoenix, AZ", "Boston, MA", "Nashville, TN", 
    "Detroit, MI", "Las Vegas, NV", "Minneapolis, MN", "San Diego, CA", 
    "Richmond, VA", "Salt Lake City, UT", "Kansas City, MO", "Charlotte, NC", 
    "Pittsburgh, PA", "Albuquerque, NM", "Boise, ID", "Memphis, TN", 
    "Louisville, KY", "Tucson, AZ"
  ];

  const ETHNICITIES = [
    { label: "East Asian",        skinHint: "cool ivory to warm beige",  hairHint: "jet black, pin-straight",    eyeHint: "dark brown",       clue1: "bone structure narrowing",       clue2: "epicanthal fold beginning" },
    { label: "South Asian",       skinHint: "warm golden to deep brown", hairHint: "thick black, slight wave",   eyeHint: "dark brown",       clue1: "skin deepening in warmth",       clue2: "hairline thickening dramatically" },
    { label: "Black / African",   skinHint: "medium to deep mahogany",   hairHint: "tightly coiled, dense",      eyeHint: "dark brown",       clue1: "hair coiling into tight spirals", clue2: "skin richening in melanin" },
    { label: "Latino / Hispanic", skinHint: "warm olive to caramel",     hairHint: "dark brown, loose wave",     eyeHint: "brown to hazel",   clue1: "olive warmth spreading",         clue2: "facial angles softening" },
    { label: "Middle Eastern",    skinHint: "warm olive to deep tan",    hairHint: "dark brown, thick and wavy", eyeHint: "brown to green",   clue1: "nose bridge restructuring",      clue2: "eyes deepening and widening" },
    { label: "Caucasian",         skinHint: "pale ivory to pink-beige",  hairHint: "variable color and texture", eyeHint: "variable",         clue1: "freckles fading or appearing",   clue2: "jaw reshaping westward" },
    { label: "East European",     skinHint: "pale ivory with pink tone", hairHint: "light to medium brown",     eyeHint: "grey or blue-green",clue1: "cheekbones rising sharply",     clue2: "eye color lightening" },
    { label: "Mixed Heritage",    skinHint: "ambiguous warm tone",       hairHint: "soft wave, uncertain shade", eyeHint: "uncertain",        clue1: "features resist classification", clue2: "pigmentation inconsistent across body" },
  ];

  const BODY_TYPES_F = [
    { label: "Slender Hourglass",   bust: [84,90],  waist: [58,64],  hips: [88,94]  },
    { label: "Athletic",            bust: [86,92],  waist: [64,70],  hips: [90,96]  },
    { label: "Soft Hourglass",      bust: [90,100], waist: [66,74],  hips: [94,104] },
    { label: "Pear",                bust: [82,88],  waist: [62,68],  hips: [94,106] },
    { label: "Full Figured",        bust: [96,108], waist: [74,86],  hips: [100,114]},
    { label: "Petite Athletic",     bust: [80,86],  waist: [60,66],  hips: [84,90]  },
  ];

  const BODY_TYPES_M = [
    { label: "Lean Muscular",    height: [170,182] },
    { label: "Stocky / Broad",   height: [170,184] },
    { label: "Tall and Rangy",   height: [182,194] },
    { label: "Average Build",    height: [168,180] },
    { label: "Heavy Set",        height: [168,184] },
    { label: "Compact Athletic", height: [165,178] },
  ];

  const HAIR_TEXTURES_F = ["pin-straight","loosely wavy","soft wave","tightly wavy","lightly curled","deeply curled"];
  const HAIR_TEXTURES_M = ["cropped and straight","short with natural wave","tight coil","coarse and textured","thick and straight"];
  const HAIR_LENGTHS_F  = ["chin-length","shoulder-length","mid-back","waist-length","long — past the hips"];
  const HAIR_COLORS     = ["jet black","deep brown","dark auburn","chestnut","warm brown","dirty blonde","ash blonde","copper red","strawberry blonde","platinum","silver-white","honey blonde"];
  const EYE_COLORS      = ["dark brown","medium brown","hazel-green","cool grey","pale blue","amber","dark green","blue-grey","heterochromatic"];
  const SKIN_TONES      = ["pale ivory","cool porcelain","warm beige","light tan","warm olive","golden tan","medium brown","deep caramel","rich mahogany","dark umber"];

  const PROFESSIONS_F = ["Nurse / Healthcare Worker","Elementary School Teacher","Graphic Designer","Social Media Coordinator","Cosmetologist","Administrative Assistant","Physical Therapist","Real Estate Agent","Yoga Instructor","Veterinary Technician","Early Childhood Educator","Medical Receptionist"];
  const PROFESSIONS_M = ["Construction Foreman","Software Engineer","Electrician","Truck Driver","Financial Analyst","Firefighter","Mechanical Engineer","Logistics Coordinator","HVAC Technician","Security Contractor","Civil Engineer","Systems Administrator"];

  const PERSONALITY_DRIFTS_F = [
    ["more verbally expressive", "emotionally attentive to others"],
    ["conflict-avoidant", "cooperative by default"],
    ["more appearance-conscious", "attuned to social dynamics"],
    ["nurturing under pressure", "detail-focused in daily tasks"],
    ["more patient", "less prone to impulsive action"],
  ];
  const PERSONALITY_DRIFTS_M = [
    ["more taciturn", "physically assertive in social settings"],
    ["competitive by instinct", "less likely to seek consensus"],
    ["task-oriented over relational", "reduced small-talk impulse"],
    ["risk-seeking", "direct in communication"],
    ["protectively territorial", "less emotionally expressive verbally"],
  ];

  const SEX_TRAITS_LOST_MALE   = ["spontaneous arousal response","territorial aggression reflex","muscle mass retention efficiency","androgenic focus bursts","physical dominance posturing","high baseline pain threshold"];
  const SEX_TRAITS_LOST_FEMALE = ["cyclical hormonal rhythm","breast and nipple sensitivity","tactile receptive sensitivity","maternal bonding instinct","estrogen-mediated social bonding","receptive erotic orientation wiring"];
  const SEX_TRAITS_GAINED_F    = ["full-body tactile sensitivity","cyclical hormonal fluctuation","lactation pathway activation","estrogen social bonding circuits","heightened pain tolerance (labor-adapted)","receptive sexual orientation"];
  const SEX_TRAITS_GAINED_M    = ["androgen output surge","libido-aggression overlap","spontaneous physical arousal","penetrative sexual orientation","dominance spatial instinct","reduced empathic processing overhead"];

  const TALENT_LOST_MALE   = ["systems engineering intuition","physical trade proficiency","long-range competitive strategy","command-level authority projection","abstract 3D spatial reasoning","high-risk financial decision-making"];
  const TALENT_LOST_FEMALE = ["multi-task coordination under stress","detail-oriented emotional triage","collaborative conflict resolution","aesthetic sensory discrimination","non-verbal social orchestration","nurture-based caregiving instinct"];
  const TALENT_GAINED_F    = ["empathic social attunement","organizational domestic multitasking","aesthetic curation and detail","verbal nuance and tone-reading","caregiving instinct under pressure","social network maintenance"];
  const TALENT_GAINED_M    = ["load-bearing physical trade work","mechanical fault-finding","risk tolerance in zero-sum decisions","hierarchical team command","blunt-force negotiation","rapid threat-response and spatial tactics"];

  const HAIR_ONSET = [
    (fi) => `Hair at the roots has shifted to an unmistakable ${fi.hair.color}. The shaft is restructuring — not thinning, but realigning at the follicular level. Texture trending ${fi.hair.texture}. Scalp reports persistent warmth. The subject cannot stop touching it.`,
    (fi) => `Follicle activity is anomalous across the entire scalp. Hair is growing faster than baseline — the subject has woken twice to find significantly more length on the pillow. Color darkening from root outward: ${fi.hair.color}. Texture shifting toward ${fi.hair.texture}. The change is visible from across the room.`,
    (fi) => `Scalp biopsy confirms structural mutation at the follicular stem cell level. Hair is now ${fi.hair.color} at the root, with prior color visible only at the tips. Texture: ${fi.hair.texture}. The subject ran their fingers through it during interview and went quiet for several seconds.`,
    (fi) => `The hair has begun to grow with an urgency that is difficult to document clinically. What the subject reported as a "pressure in the scalp" has resolved into accelerated follicular production. The color — ${fi.hair.color} — is now consistent from root to mid-shaft. Texture: ${fi.hair.texture}.`,
  ];
  const HAIR_ESCALATION = [
    (fi) => `Hair length has increased by ${rng(4,10)} centimeters in ${rng(4,8)} days. This is not growth. This is colonization. Color has fully committed to ${fi.hair.color}. Texture: ${fi.hair.texture}. The weight of it is already changing how the subject holds their head.`,
    (fi) => `Hair is now approaching the projected endpoint: ${fi.hair.color}, ${fi.hair.texture}, length progressing toward ${fi.hair.length}. The subject braided it this morning without being aware they knew how. They found this disturbing.`,
    (fi) => `Full follicular endpoint reached. ${fi.hair.color}, ${fi.hair.texture}, ${fi.hair.length}. The subject spent an extended period at the bathroom mirror running their hands through it. When asked what they were doing, they said they were "checking if it was real." It is.`,
  ];
  const SKIN_ONSET = [
    (fi) => `Skin conductivity has shifted measurably. The subject describes clothing as "feeling different" — seams and textures that were previously ignorable now register with unusual clarity. Sweat gland distribution is reorganizing. Pigmentation trending toward ${fi.ethnicity.skinHint}. The subject's hands look like someone else's.`,
    (fi) => `Dermal layer reporting hypersensitivity across non-sun-exposed areas. The subject flinched when a technician touched their forearm during calibration — normal pressure, abnormal response. Melanin distribution being rewritten. Tone shifting toward ${fi.ethnicity.skinHint}.`,
    (fi) => `Pore diameter decreasing across most of the body surface. Skin is becoming finer, softer — noticeably so to the touch. The subject described washing their face as "strange, like touching someone I don't know." Pigmentation: drifting toward ${fi.ethnicity.skinHint}.`,
    (fi) => `The subject's skin no longer matches their intake photographs in color or texture. Dermal surface has refined significantly. Sebaceous output reorganizing. The warmth profile suggests ${fi.ethnicity.skinHint}. A technician remarked unprompted that the subject looked "different." The subject did not respond.`,
  ];
  const SKIN_ESCALATION = [
    (fi) => `Pigmentation at endpoint: ${fi.ethnicity.skinHint}. Body hair reorganizing — thinner and lighter in some regions, absent in others. The skin now responds to light touch with sensitivity that reads as close to erogenous on standard tactile mapping. The subject is aware of this. They have not commented on it.`,
    (fi) => `Full-body epidermal restructure is complete. Skin tone: ${fi.ethnicity.skinHint}. Surface sensitivity has tripled from baseline. The subject pulled their sleeve down during interview when they noticed a technician watching. Every nerve ending on this subject has been retuned.`,
    (fi) => `The skin is no longer the subject's original skin in any meaningful biological sense. Tone: ${fi.ethnicity.skinHint}. Sensitivity: dramatically elevated across the full body surface — the subject described even ambient airflow as "too much to ignore." They are learning to live inside a body that feels everything.`,
  ];
  const FACE_ONSET = [
    (fi) => `Facial identification software fails to match this subject to intake records at standard threshold. Measurement delta now ${rng(4,9)}% across all planes. ${fi.ethnicity.clue1}. The subject asked to use the restroom during imaging and stood at the mirror for four minutes before returning.`,
    (fi) => `Bone density scans confirm active remodeling: zygomatic arches, mandible, and orbital rim all in flux. ${fi.ethnicity.clue1}. The subject's face is in the process of belonging to someone else. They are watching it happen from the inside.`,
    (fi) => `Mirrors have become a documented point of distress. The subject said: "It's me, but the proportions are wrong." They are wrong — but they are wrong in a specific direction. ${fi.ethnicity.clue1}. Eye shape has begun to shift. ${fi.eye} coloration emerging at the iris boundary.`,
    (fi) => `Lip volume has changed. Nose cartilage is softening or firming depending on endpoint direction. ${fi.ethnicity.clue1}. The subject has started angling their face away from cameras. They are aware something is consolidating in their features and they are not ready to see the result.`,
  ];
  const FACE_ESCALATION = [
    (fi) => `Facial transformation is at endpoint. ${fi.ethnicity.clue2}. Eyes: ${fi.eye}. Nose bridge, jaw, brow — all restructured. No biometric system would connect this face to the subject's prior identity. The subject looked at their reflection for a long time this morning. They did not appear distressed. That is new.`,
    (fi) => `Full facial recomposition confirmed on imaging. ${fi.ethnicity.clue2}. Eyes now ${fi.eye}. The face that looked back from the mirror this morning is not the face that arrived at intake. The subject touched their own jaw, then their cheekbones, then their lips. They said nothing. They did not need to.`,
    (fi) => `The face is done. ${fi.ethnicity.clue2}. Iris color: ${fi.eye}. Every surface measurement has converged on endpoint values. The subject is, by any visual metric, a stranger. When shown their intake photograph, they took 6.1 seconds to identify it as themselves. Their expression during those seconds was unreadable.`,
  ];
  const SKELETAL_ONSET_F = [
    (fi) => `The pelvis is widening. The subject reported waking up sore in the hip joints — this is consistent with active remodeling. Gait has shifted: the weight distribution is different, the hips beginning to carry the body differently. Rib cage narrowing by ${rng(1,3)}cm. Waist definition increasing without any change in body fat.`,
    (fi) => `Bone remodeling is underway throughout the axial skeleton. Shoulders have pulled in slightly — the subject noticed when a jacket that previously fit now gapes at the shoulder seams. Lumbar curvature increasing. The body is reorienting its center of gravity downward and outward. Height: dropping ${rng(1,4)}cm from baseline. The subject feels smaller. They are.`,
    (fi) => `The hips are the loudest thing happening to this subject right now. Active widening confirmed radiologically. The subject said: "I'm walking differently and I can't make myself stop." Correct. The new skeletal structure is asserting its own physics. Waist narrowing relative to hip expansion. The silhouette is changing.`,
  ];
  const SKELETAL_ONSET_M = [
    (fi) => `Shoulder width is expanding — clavicular remodeling confirmed. The subject's shirts are tighter across the upper back. Jaw angle sharpening. Brow ridge beginning to project. Hands and wrists thickening in ways the subject keeps noticing and looking away from.`,
    (fi) => `Skeletal mass is rising. The subject's center of gravity is climbing. Height increase: +${rng(2,5)}cm — they are not used to reaching differently, to standing differently, to taking up more vertical space. Pelvis narrowing. The body is becoming a different kind of architecture.`,
    (fi) => `The frame is restructuring toward a wider, heavier geometry. Shoulder-to-hip ratio shifting sharply. The subject accidentally broke a glass by gripping it too hard this morning. They stood at the sink looking at their hands for a while before cleaning it up.`,
  ];
  const SKELETAL_CONFIRM_F = [
    (fi) => `Skeletal transformation complete. Height: ${fi.height}. Hip circumference: ${fi.hips}cm. The shoulder-to-hip ratio has fully feminized. The body now moves with a different center of mass — the subject is still learning to inhabit it, still occasionally surprised by doorways, by how their hips brush past things they used to clear without thought.`,
    (fi) => `Bone structure at endpoint. Height: ${fi.height}. Hips: ${fi.hips}cm. Waist: ${fi.waist}cm. The curvature is complete. The subject stood in profile in front of the observation window this morning. They stayed there for a while. Their expression was something between grief and recognition.`,
  ];
  const SKELETAL_CONFIRM_M = [
    (fi) => `Skeletal masculinization confirmed. Height: ${fi.height}. Shoulder width: ${rng(46,54)}cm. The frame has settled into its new geometry — broad, dense, the center of gravity high and forward. The subject has started taking up more space in rooms without appearing to notice.`,
    (fi) => `Bone structure at endpoint. Height: ${fi.height}. The body now reads as unambiguously male by any radiological or visual metric. The subject rolled up their sleeves during our last interview and looked at their forearms for a moment. Then they rolled them back down and changed the subject.`,
  ];
  const HORMONAL_ONSET = [
    (fi) => fi.targetGender === 'Female' ? `Estradiol has crossed the clinical feminization threshold. The subject is experiencing breast tenderness so acute they've been sleeping on their back. Body temperature is dysregulated — hot in unfamiliar patterns, sensitive in unfamiliar places. The chest is no longer flat. This cannot be hidden by morning.` : `Testosterone has surpassed 900 ng/dL. Sebaceous output has doubled — the subject's skin is oilier than intake. Appetite has increased dramatically and the subject is eating accordingly. They described a new aggression as "not anger exactly — more like gravity. Like everything has a direction now and I know which way to push."`,
    (fi) => fi.targetGender === 'Female' ? `The pituitary has been overwritten. Estrogen is being secreted at rates consistent with the second trimester of pregnancy. The subject's nipples are visibly darkening and tender to any contact. Breast tissue is accumulating beneath them — already noticeable through a standard shirt. The subject has requested loose clothing. Request granted.` : `The hypothalamus has been commandeered. Androgen production is operating at roughly 140% of normal male baseline. The subject's jaw is broader than it was four days ago. Body hair emerging across the chest and forearms. The subject's voice has begun dropping. They speak less now. When they do, it sounds different.`,
    (fi) => fi.targetGender === 'Female' ? `Hormonal cascade is actively reshaping the body's priorities. The subject's chest is swelling — documented at ${rng(2,5)}cm increase in circumference since intake. Nipple sensitivity described as "impossible to ignore." The subject has started wearing two shirts. They know what's happening. They haven't said it out loud yet.` : `Androgen flood ongoing. The subject's sex drive has restructured completely — described as "physical and immediate in a way it never was before." Facial hair growth accelerating. The subject shaved for the first time this morning and stood at the sink afterward looking at themselves. They did not look distressed.`,
  ];
  const HORMONAL_ESCALATION = [
    (fi) => fi.targetGender === 'Female' ? `Estradiol at ${rng(280,580)} pg/mL. LH/FSH within female reference range. The subject's breasts are now at their projected endpoint size — the subject has, as of this morning, stopped trying to compress them. The body has won this particular negotiation. The endocrine system belongs to someone else now.` : `Testosterone confirmed at ${rng(650,1050)} ng/dL. DHT elevated, consistent with full androgenization. The subject's voice has dropped to its endpoint register. They have started correcting technicians who address them in ways inconsistent with their current presentation. The hormonal rewrite is complete.`,
    (fi) => fi.targetGender === 'Female' ? `Full feminization confirmed hormonally. Estrogen dominant. The subject's body is cycling — temperature, appetite, sensitivity — in patterns consistent with a female endocrine baseline. They described their chest as "finally the right weight" and then went quiet, apparently surprised by what they'd said.` : `Hormonal endpoint reached. Full androgen dominance. The subject's physical presence has changed in ways that are difficult to quantify but impossible to miss. They are louder in a room. Larger. The endocrine system has been comprehensively rewritten and the subject is beginning to feel like it was always supposed to be this way.`,
  ];
  const VOICE_ONSET = [
    (fi) => `The subject's voice cracked mid-sentence during the morning interview. They stopped speaking for a moment, then continued in a slightly different register. When asked about it afterward, they said it sounded "like a stranger talking from inside my mouth." Laryngeal tissue is actively remodeling. Projected endpoint: ${fi.voice}.`,
    (fi) => `Vocal fold mass is changing. The subject cannot access registers available to them 48 hours ago — some are gone, some are new. They have been speaking in a narrow band, avoiding the edges of their range as if afraid of what they'll find there. Endpoint trajectory: ${fi.voice}.`,
    (fi) => `The subject asked not to be recorded during the last session. When pressed, they said: "I don't want to hear it played back." The voice is changing audibly between sessions. Laryngoscopy confirms active remodeling of the vocal folds. Projected endpoint: ${fi.voice}.`,
  ];
  const VOICE_CONFIRM = [
    (fi) => `Voice has stabilized. ${fi.voice}. The subject spent part of this morning's session speaking quietly to themselves — appearing to test the sound, to feel how it sat in the chest. "It doesn't sound like me," they said finally. Then: "It sounds like someone I might become."`,
    (fi) => `Vocal endpoint confirmed: ${fi.voice}. The subject answered a phone call from a family member during observation. The family member did not recognize them. The call ended quickly. The subject sat quietly for several minutes afterward.`,
    (fi) => `Voice endpoint reached: ${fi.voice}. The subject read aloud from the observation log at a technician's request. Every word was audibly unfamiliar to them. They finished reading, set down the page, and said: "I don't know who that belongs to." They meant the voice. They may have meant more than that.`,
  ];
  const NEURO_ONSET = [
    (fi) => `Cognitive mapping is shifting in documented ways. Tasks the subject performed automatically now require deliberate effort — their handwriting has changed in character, not just style. New instincts are online without any apparent learning curve: ${fi.personalityDrift[0]}. The brain is being rewritten and the subject is conscious inside the process.`,
    (fi) => `EEG shows altered alpha-wave activity during social processing tasks. The subject is parsing interpersonal situations differently — reading faces with a new kind of attention, noticing things they say they didn't notice before. ${fi.personalityDrift[0]}. They described the experience as "seeing the same room in a different light."`,
    (fi) => `The subject's emotional processing has rerouted. They cried during a routine questionnaire this morning — not from distress, they said, but because the question about family "hit differently." Old emotional patterns are accessible but feel like costumes. New ones feel like skin. ${fi.personalityDrift[0]}.`,
    (fi) => `The subject has started doing things they cannot explain. Reorganizing their space. Noticing different details in conversation. Responding to strangers differently than they did at intake. ${fi.personalityDrift[0]}. When asked if they felt like themselves, they said: "I feel like someone who might have always been there."`,
  ];
  const NEURO_ESCALATION = [
    (fi) => `Neuroplasticity endpoint approaching. The subject is now demonstrably ${fi.personalityDrift[0]} and ${fi.personalityDrift[1]}. Prior aptitudes feel distant — the subject attempted a task they once described as effortless and found it genuinely difficult. New capabilities feel native. Identity retention estimated at ${fi.retention}%.`,
    (fi) => `The subject's prior personality is detectable only in fragments — in hesitations, in moments of apparent confusion at their own responses. Dominant behavioral profile: ${fi.personalityDrift[0]}, ${fi.personalityDrift[1]}. They are ${fi.retention}% the person who walked in. The rest is someone new, and they are beginning to prefer it.`,
    (fi) => `Neurological TF reaching completion. The subject laughed at something today that they said they "wouldn't have found funny before." They paused after saying it. Then they laughed again. Identity retention: ${fi.retention}%. The person arriving at the endpoint is not entirely different from the person who entered — but the overlap is narrowing.`,
  ];
  const REPRODUCTIVE_F = [
    (fi) => `Internal organ restructuring confirmed on imaging. Uterine tissue is developing in the pelvic cavity — uninvited, complete in intent, ${rng(55,85)}% structural. Ovarian precursor tissue detected bilaterally. The subject did not ask what the imaging showed. We did not volunteer it. They know something significant is being documented.`,
    (fi) => `The pelvic cavity has reorganized. Uterus, cervix, ovarian structures — all present, all developing. The subject described a "pressure low down that feels like it's supposed to be there." It is. The reproductive system is completing itself on a schedule that is not the subject's to determine. Functional capacity is projected within days.`,
    (fi) => `The subject asked today, directly: "Is it finished?" We confirmed that the reproductive system is at ${rng(75,95)}% structural completion. They nodded slowly. "I've been feeling it," they said. "It's heavy. Not painful. Just — present." They placed a hand on their lower abdomen. They left it there for a while.`,
  ];
  const REPRODUCTIVE_M = [
    (fi) => `External anatomy has restructured completely. Testicular tissue is present and functional — spermatogenic activity is initiating. The subject's prior anatomy has been fully absorbed. When asked how they felt, they said: "Solid. Like I've been half-built for a long time and something just finished the job."`,
    (fi) => `Prostate tissue has developed. Testicular descent confirmed. Spermatogenesis initiated — the subject is now reproductively capable in the new configuration. The subject touched the outside of their thigh during this morning's session and stopped, appearing surprised by the muscle density there. Small discoveries. They compound.`,
    (fi) => `Reproductive restructuring is complete. The subject is biologically male in every structural sense now. They requested privacy during the anatomical confirmation examination. When they emerged, they said only: "Okay." They sat down. Their posture was different — settled in a way it hasn't been since intake.`,
  ];

  const SECONDARY_SYMPTOMS = {
    hair: ["Subject has begun running fingers through hair during interviews — involuntary, habitual, new","Found gathering and smoothing their hair without apparent awareness","Purchased unfamiliar hair products — cannot account for knowing which ones to choose","Woke to find the pillow covered in shed strands of prior color — kept one, placed it in a folder","Avoids reflections but lingers when catching one unexpectedly"],
    skin: ["Pulls sleeves down when a technician approaches — protecting the skin's new sensitivity","Described wearing their own clothes as 'wearing someone else's clothes but they fit perfectly'","Cold sensitivity newly documented — subject did not used to feel temperature this acutely","Reported that a handshake this morning left an impression that lasted several minutes","Has started applying lotion — was not a practice at intake"],
    face: ["Avoids mirrors entirely — turned the one in their quarters to face the wall","Photographed their own face this morning using a phone camera — deleted the photos, then undeleted them","Asked a technician if they 'looked different' — technician said yes — subject went quiet","Has stopped using their prior name when referring to themselves in the third person","Washed face during observation, dried it slowly, stood holding the towel against their face afterward"],
    skeletal: ["Gait has changed — the subject appears unaware but technicians have noted it consistently","Bumped their hip on a doorframe that they've navigated without incident for two weeks — new geometry","Old shoes no longer fit correctly — arch has shifted","Sat down and then sat differently — adjusted posture in a way they'd never done at intake","Noted their hands look 'wider' or 'narrower' — keeps checking"],
    hormonal: ["Dressed in layered clothing despite ambient warmth — concealing chest changes","Refused to make eye contact during hormonal confirmation discussion","Described crying watching a video of animals — 'I don't cry at those.' They do now","Ate three times more than at intake, appeared embarrassed, then did not appear embarrassed","Described a new hunger that isn't food — 'something physical and warm and I don't have words for it yet'"],
    voice: ["Refuses to speak above a whisper during sessions — managing the change in real time","Has stopped answering the observation room phone — heard their own voice played back once and didn't pick up again","Hummed to themselves and stopped abruptly when they recognized the sound","Asked technician to speak louder, then realized they were the one speaking quietly","Cleared their throat six times in a single session — testing, adjusting, testing again"],
    neuro: ["New attractions emerging — subject has not named them directly but has started watching certain people differently","Completed a puzzle type they previously found tedious in eleven minutes — appeared unsettled by this","Laughed at something unfamiliar to them — paused — laughed again","Referred to a prior memory as 'something that happened to someone like me'","Has begun arranging their space differently — not asked to, not consciously — it's just happening"],
    reproductive: ["Subject placed hand on lower abdomen during unrelated conversation — held it there","Asked an oblique question about 'how long until the changes are complete' — did not specify which changes","Went still during anatomical assessment — not resistant, just very quiet","Requested additional time alone following the pelvic imaging session","Described a new awareness of their own body as 'like a room I've never been in that somehow has all my furniture'"]
  };

  const PSYCH_CONSEQUENCES = [
    "The subject described it as 'like watching someone else move into your house before you've left.'",
    "Asked whether they still feel like themselves: 'Less every day. But I'm not sure that's the wrong direction.'",
    "The subject has stopped correcting people who use unfamiliar pronouns. This is a documented behavioral shift from intake.",
    "Interview was terminated early. Subject was found holding their own hand and looking at it. They did not appear distressed.",
    "Subject requested the mirror be removed from their room. 'Not because it upsets me,' they said. 'Because I keep losing time looking at it.'",
    "Journals recovered from the subject's quarters show handwriting that changes character mid-sentence on the same page.",
    "Close contacts have reported the subject seems 'easier to be around.' The subject found this report distressing in ways they could not articulate.",
    "When shown their intake photograph, the subject took 5.8 seconds to identify the image as themselves. Then they said: 'Was.'",
    "The subject has begun responding to a name they were not given. When made aware, they appeared startled — and then didn't correct it.",
    "'I know what's happening,' the subject said. 'I just don't know how to stop wanting to let it continue.'",
    "Subject described the sensation as 'like something enormous settling into exactly the space it was always supposed to occupy.'",
    "During the evening check-in, the subject said unprompted: 'I think I'm going to be fine.' This was not said with distress. This was said with something closer to relief.",
    "The subject has begun sleeping differently — on their side, curled inward. Technicians note this is new. They note it without comment.",
    "'It's not loss,' they said during debriefing. 'It's more like translation. I'm the same sentence in a different language.'",
    "Subject stood at the observation window this morning, backlit, and did not move for eleven minutes. When asked what they were doing: 'Getting used to the shape of things.'"
  ];

  const TRANSITION_WEIGHTS = {
    hair:         { skin: 50, face: 30, skeletal: 10, hormonal: 10 },
    skin:         { face: 40, hormonal: 30, hair: 20, skeletal: 10 },
    face:         { skeletal: 40, voice: 30, skin: 20, neuro: 10 },
    skeletal:     { hormonal: 40, reproductive: 20, face: 20, neuro: 20 },
    hormonal:     { reproductive: 40, neuro: 30, voice: 20, skeletal: 10 },
    voice:        { neuro: 50, face: 30, hormonal: 20 },
    neuro:        { reproductive: 40, hormonal: 30, skin: 20, face: 10 },
    reproductive: { neuro: 40, hormonal: 40, skeletal: 20 }
  };

  const DOMAIN_LABELS = {
    hair: "INTEGUMENTARY — HAIR",
    skin: "INTEGUMENTARY — SKIN",
    face: "CRANIOFACIAL",
    skeletal: "SKELETAL / STRUCTURAL",
    hormonal: "ENDOCRINE",
    voice: "LARYNGEAL / VOCAL",
    neuro: "NEUROLOGICAL",
    reproductive: "REPRODUCTIVE"
  };

  const DOMAIN_ORDER = ["hair", "skin", "face", "skeletal", "voice", "hormonal", "neuro", "reproductive"];

  const MONSTER_NOTES = [
    "Imaging flagged a structural anomaly outside modeled parameters. Logged separately from the expected rewrite.",
    "A non-standard mutation is riding alongside this stage. It is not resolving on the projected schedule.",
    "Containment notes a morphological deviation that does not match the endpoint model."
  ];

  const ETHNICITY_ALIASES = [
    [/east asian|korean|japanese|chinese|taiwan|viet|filipino|khmer|thai/, "East Asian"],
    [/south asian|indian|pakistani|bengali|sri lank|nepali|desi/, "South Asian"],
    [/black|african|afro|haitian|jamaican|nigerian|ethiopian/, "Black / African"],
    [/latin|hispanic|mexican|puerto|cuban|colombian|brazilian|dominican/, "Latino / Hispanic"],
    [/middle east|arab|persian|iran|turkish|kurd|levant|egyptian|lebanese/, "Middle Eastern"],
    [/east europ|slavic|russian|polish|ukrain|balkan|romanian|hungarian/, "East European"],
    [/mixed|biracial|multiracial|multi-racial|hapa/, "Mixed Heritage"],
    [/caucasian|white|european|irish|german|french|italian|nordic|scandinavian/, "Caucasian"]
  ];

  const REFERENCE_CASES = [
    { id: "PTF-10051", name: "Morgan", origGender: "Male", newGender: "Female", isMonster: false, isPregnant: false, isRapid: false, loc: "Seattle, WA", profession: "Mechanical Engineer", status: "CONTAINED", at: "2026-06-02T18:10:00Z" },
    { id: "PTF-10050", name: "Riley", origGender: "Female", newGender: "Male", isMonster: false, isPregnant: false, isRapid: false, loc: "Austin, TX", profession: "Social Media Coordinator", status: "CONTAINED", at: "2026-06-01T15:40:00Z" },
    { id: "PTF-10049", name: "Taylor", origGender: "Male", newGender: "Female", isMonster: false, isPregnant: false, isRapid: true, loc: "Miami, FL", profession: "Administrative Assistant", status: "MONITORING", at: "2026-05-30T11:05:00Z" },
    { id: "PTF-10048", name: "Sam", origGender: "Female", newGender: "Male", isMonster: true, isPregnant: false, isRapid: false, loc: "Chicago, IL", profession: "Software Engineer", status: "CRITICAL / AT LARGE", at: "2026-05-28T09:20:00Z" },
    { id: "PTF-10047", name: "Jordan", origGender: "Male", newGender: "Female", isMonster: false, isPregnant: false, isRapid: false, loc: "Portland, OR", profession: "Physical Therapist", status: "UNRESPONSIVE", at: "2026-05-26T21:15:00Z" }
  ];

  const TICKER_POOL = [
    { sev: "HIGH", msg: "NEW CASE — PORTLAND OR — SUBJECT: MALE, 34 — VECTOR: AIRBORNE — STATUS: AT LARGE" },
    { sev: "MED", msg: "CASE UPDATE PTF-10031 — SEATTLE WA — CONTAINMENT CONFIRMED — TF 100% COMPLETE" },
    { sev: "HIGH", msg: "MUTATION ANOMALY — CHICAGO IL — UNSTABLE STRAIN Ω — QUARANTINE IN EFFECT" },
    { sev: "LOW", msg: "ADVISORY: PATHOGEN DETECTED IN MUNICIPAL WATER SUPPLY — DENVER CO — BOIL ORDER ISSUED" },
    { sev: "HIGH", msg: "SUBJECT AT LARGE — NASHVILLE TN — F→M TF — LAST SEEN DOWNTOWN — DO NOT APPROACH" },
    { sev: "MED", msg: "CLUSTER IDENTIFIED — MIAMI FL — 7 CONFIRMED SUBJECTS — EPIDEMIOLOGICAL TRACE UNDERWAY" },
    { sev: "LOW", msg: "MONITORING UPDATE — PTF-10019 — BOSTON MA — IDENTITY INTEGRATION AT 78%" },
    { sev: "HIGH", msg: "CONTAINMENT BREACH — PHOENIX AZ — NON-STANDARD MUTATION — LEVEL 4 DISPATCHED" },
    { sev: "MED", msg: "NEW CASE — AUSTIN TX — FEMALE, 27 — INFECTION SITE: CHEST — QUARANTINE VOLUNTARY" },
    { sev: "LOW", msg: "STRAIN Δ-7 NOW CONFIRMED IN 14 US STATES — VECTOR ANALYSIS ONGOING" },
    { sev: "HIGH", msg: "URGENT: FIRST RESPONDER INFECTED — LAS VEGAS NV — SECONDARY EXPOSURE RISK" }
  ];

  const STATUS_POOL = ["CONTAINED", "CONTAINED", "MONITORING", "QUARANTINED", "COOPERATING", "AT LARGE"];
  const WIDE_DOSSIER = new Set(["personality_drift", "voice_profile", "reproductive_status", "hormonal_status", "ethnicity_hint", "hair_length"]);
  const STORAGE_LOG = "ptf-case-log-v1";
  const STORAGE_SEQ = "ptf-case-seq-v1";
  const STORAGE_MUTE = "ptf-mute";

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function validateIntake(name, age) {
    if (!name) return { message: "A designation is required.", field: "name" };
    if (name.length > 48) return { message: "Designation has to be 48 characters or fewer.", field: "name" };
    if (!Number.isInteger(age) || age < 18 || age > 60) {
      return { message: "Age has to be a whole number from 18 to 60.", field: "age" };
    }
    return null;
  }

  function resolveEthnicity(input) {
    const raw = (input || "").trim();
    if (!raw) return pick(ETHNICITIES);
    const q = raw.toLowerCase();
    const exact = ETHNICITIES.find((entry) => entry.label.toLowerCase() === q);
    if (exact) return { ...exact, sourceLabel: exact.label };
    for (const [re, label] of ETHNICITY_ALIASES) {
      if (re.test(q)) {
        const base = ETHNICITIES.find((entry) => entry.label === label);
        return { ...base, label: raw, sourceLabel: base.label };
      }
    }
    const base = pick(ETHNICITIES);
    return { ...base, label: raw, sourceLabel: base.label };
  }

  function ancestryKey(ethnicity) {
    return ethnicity.sourceLabel || ethnicity.label;
  }

  function calculateBraSize(bustCm, waistCm) {
    const bustIn = bustCm / 2.54;
    const waistIn = waistCm / 2.54;
    // Underbust sits between the waist and the bust. Halving the waist
    // measurement (the previous formula) pushed ordinary builds into the top cups.
    const underbustIn = waistIn + (bustIn - waistIn) * 0.42;
    let band = Math.round(underbustIn / 2) * 2;
    band = Math.min(44, Math.max(28, band));
    const diff = Math.max(0, Math.round(bustIn - band));
    const cups = ["AA", "A", "B", "C", "D", "DD", "E", "F", "G", "H"];
    return `${band}${cups[Math.min(diff, cups.length - 1)]}`;
  }

  function buildFinalIdentity(origGender, origAge, ethnicityInput) {
    const targetGender = origGender === "Male" ? "Female" : "Male";
    const isFem = targetGender === "Female";
    const ethnicity = resolveEthnicity(ethnicityInput);
    const ancestry = ancestryKey(ethnicity);
    const hairColor = ancestry.includes("East Asian") || ancestry.includes("South Asian") || ancestry.includes("Black")
      ? pick(["jet black", "deep brown"])
      : pick(HAIR_COLORS);
    const hairTexture = isFem ? pick(HAIR_TEXTURES_F) : pick(HAIR_TEXTURES_M);
    const hairLength = isFem ? pick(HAIR_LENGTHS_F) : "short, freshly restructured";
    const eyeColor = ancestry.includes("East Asian") || ancestry.includes("South Asian") || ancestry.includes("Black")
      ? "dark brown"
      : pick(EYE_COLORS);
    const skinTone = pick(SKIN_TONES);
    const apparentAge = Math.max(18, Math.min(50, origAge + rng(-8, 6)));
    const retention = rng(38, 72);
    const isPregnant = isFem && rand() < 0.08;
    const isMonster = rand() < 0.12;
    const isRapid = rand() < 0.09;
    const personalityDrift = pick(isFem ? PERSONALITY_DRIFTS_F : PERSONALITY_DRIFTS_M);
    const profession = pick(isFem ? PROFESSIONS_F : PROFESSIONS_M);

    let height, bust, waist, hips, bra, bodyTypeLabel;
    if (isFem) {
      const bt = pick(BODY_TYPES_F);
      bodyTypeLabel = bt.label;
      bust = rng(bt.bust[0], bt.bust[1]);
      waist = rng(bt.waist[0], bt.waist[1]);
      hips = rng(bt.hips[0], bt.hips[1]);
      bra = calculateBraSize(bust, waist);
      height = `${rng(152, 170)} cm`;
    } else {
      const bt = pick(BODY_TYPES_M);
      bodyTypeLabel = bt.label;
      height = `${rng(bt.height[0], bt.height[1])} cm`;
      bust = waist = hips = bra = null;
    }

    const voice = isFem
      ? pick(["Higher — full octave above original", "Noticeably softer, slightly breathy", "Unexpectedly melodic", "Higher with an edge of husk", "Soft, significantly reduced in projection"])
      : pick(["Dropped sharply — full register lower", "Deep and chest-heavy", "Unusually resonant", "Rough — still settling", "Commanding low register"]);
    const sexLost = pickN(origGender === "Male" ? SEX_TRAITS_LOST_MALE : SEX_TRAITS_LOST_FEMALE, 2);
    const sexGained = pickN(isFem ? SEX_TRAITS_GAINED_F : SEX_TRAITS_GAINED_M, 2);
    const talentLost = pickN(origGender === "Male" ? TALENT_LOST_MALE : TALENT_LOST_FEMALE, 2);
    const talentGained = pickN(isFem ? TALENT_GAINED_F : TALENT_GAINED_M, 2);

    return {
      origGender, targetGender, origAge, apparentAge, ethnicity,
      hair: { color: hairColor, texture: hairTexture, length: hairLength },
      eye: eyeColor, skin: skinTone, height, bodyTypeLabel, bust, waist, hips, bra,
      voice, personalityDrift, profession, retention,
      sexLost, sexGained, talentLost, talentGained,
      isPregnant, isMonster, isRapid
    };
  }

  function getNextDomain(currentDomain, context, usedDomains, stageIndex, totalStages) {
    if (!currentDomain) return pick(["hair", "skin", "skeletal"]);

    const weights = { ...TRANSITION_WEIGHTS[currentDomain] };
    if (context.targetGender === "Female") {
      if (weights.hormonal) weights.hormonal *= 1.5;
      if (weights.reproductive) weights.reproductive *= 1.2;
    } else {
      if (weights.skeletal) weights.skeletal *= 1.5;
      if (weights.voice) weights.voice *= 1.5;
    }
    if (context.isPregnant && weights.reproductive) weights.reproductive *= 3;
    if (context.isRapid && weights.neuro) weights.neuro *= 1.5;
    if (context.isMonster) {
      if (weights.skeletal) weights.skeletal *= 2;
      if (weights.face) weights.face *= 2;
    }

    const late = stageIndex >= Math.floor(totalStages * 0.45);
    for (const dom of Object.keys(TRANSITION_WEIGHTS)) {
      if (usedDomains.has(dom)) {
        if (weights[dom]) weights[dom] *= 0.12;
      } else if (late) {
        weights[dom] = (weights[dom] || 6) * 2.4;
      }
    }

    let totalWeight = 0;
    for (const dom in weights) totalWeight += weights[dom];
    if (totalWeight <= 0) return pick(Object.keys(TRANSITION_WEIGHTS));

    let random = rand() * totalWeight;
    let chosen = null;
    for (const dom in weights) {
      chosen = dom;
      if (random < weights[dom]) return dom;
      random -= weights[dom];
    }
    return chosen;
  }

  function makeStage(domain, index, usedDomains, fi) {
    const tier = index < 2 ? 1 : index < 4 ? 2 : index < 7 ? 3 : 4;
    const isRepeat = usedDomains.has(domain);
    const secondary = pick(SECONDARY_SYMPTOMS[domain]);
    const psych = pick(PSYCH_CONSEQUENCES);
    let primary;
    switch (domain) {
      case "hair": primary = isRepeat ? pick(HAIR_ESCALATION)(fi) : pick(HAIR_ONSET)(fi); break;
      case "skin": primary = isRepeat ? pick(SKIN_ESCALATION)(fi) : pick(SKIN_ONSET)(fi); break;
      case "face": primary = isRepeat ? pick(FACE_ESCALATION)(fi) : pick(FACE_ONSET)(fi); break;
      case "skeletal":
        primary = isRepeat
          ? (fi.targetGender === "Female" ? pick(SKELETAL_CONFIRM_F)(fi) : pick(SKELETAL_CONFIRM_M)(fi))
          : (fi.targetGender === "Female" ? pick(SKELETAL_ONSET_F)(fi) : pick(SKELETAL_ONSET_M)(fi));
        break;
      case "hormonal": primary = isRepeat ? pick(HORMONAL_ESCALATION)(fi) : pick(HORMONAL_ONSET)(fi); break;
      case "voice": primary = isRepeat ? pick(VOICE_CONFIRM)(fi) : pick(VOICE_ONSET)(fi); break;
      case "neuro": primary = isRepeat ? pick(NEURO_ESCALATION)(fi) : pick(NEURO_ONSET)(fi); break;
      case "reproductive": primary = fi.targetGender === "Female" ? pick(REPRODUCTIVE_F)(fi) : pick(REPRODUCTIVE_M)(fi); break;
      default: primary = "";
    }
    const anomaly = fi.isMonster && tier >= 3 ? pick(MONSTER_NOTES) : "";
    return { domain, tier, primary, secondary, psych, anomaly };
  }

  function buildStageSequence(finalIdentity) {
    const fi = finalIdentity;
    const stages = [];
    const usedDomains = new Set();
    let currentDomain = null;
    const totalStages = rng(8, 10);

    for (let i = 0; i < totalStages; i++) {
      currentDomain = getNextDomain(currentDomain, fi, usedDomains, i, totalStages);
      stages.push(makeStage(currentDomain, i, usedDomains, fi));
      usedDomains.add(currentDomain);
    }

    for (const dom of DOMAIN_ORDER) {
      if (usedDomains.has(dom)) continue;
      if (stages.length < 12) {
        stages.push(makeStage(dom, stages.length, usedDomains, fi));
        usedDomains.add(dom);
        continue;
      }
      const repeatAt = stages.findIndex((stage, index) => stages.some((other, otherIndex) => otherIndex !== index && other.domain === stage.domain));
      if (repeatAt === -1) break;
      const removed = stages[repeatAt].domain;
      stages[repeatAt] = makeStage(dom, repeatAt, usedDomains, fi);
      if (!stages.some((stage) => stage.domain === removed)) usedDomains.delete(removed);
      usedDomains.add(dom);
    }
    return stages;
  }

  function simulate(seed, origGender, origAge, ethnicityInput) {
    return withSeed(seed, () => {
      const fi = buildFinalIdentity(origGender, origAge, ethnicityInput);
      const stages = buildStageSequence(fi);
      return { fi, stages };
    });
  }

  const DOMAIN_REVEALS = {
    hair: ["hair_color", "hair_texture", "hair_length"],
    skin: ["skin_tone", "ethnicity_hint"],
    face: ["eye_color", "ethnicity_confirmed"],
    skeletal: ["height", "body_type"],
    hormonal: ["hormonal_status"],
    voice: ["voice_profile", "gender_confirmed"],
    neuro: ["personality_drift", "identity_retention"],
    reproductive: ["reproductive_status", "pregnancy_flag"]
  };

  let dossierState = {};

  function initDossier(fi) {
    const isFem = fi.targetGender === "Female";
    dossierState = {
      hair_color: { label: "Hair Color", val: fi.hair.color, state: "redacted" },
      hair_texture: { label: "Hair Texture", val: fi.hair.texture, state: "redacted" },
      hair_length: { label: "Hair Length", val: fi.hair.length, state: "redacted" },
      skin_tone: { label: "Skin Tone", val: fi.skin, state: "redacted" },
      ethnicity_hint: { label: "Ancestry Signal", val: fi.ethnicity.skinHint, state: "redacted" },
      eye_color: { label: "Eye Color", val: fi.eye, state: "redacted" },
      ethnicity_confirmed: { label: "Ethnicity", val: fi.ethnicity.label, state: "redacted" },
      height: { label: "Height", val: fi.height, state: "redacted" },
      body_type: { label: "Body Architecture", val: fi.bodyTypeLabel, state: "redacted" },
      hormonal_status: { label: "Hormonal Status", val: `${fi.targetGender} — full ${fi.targetGender === "Female" ? "estrogen" : "androgen"} dominance`, state: "redacted" },
      voice_profile: { label: "Voice Profile", val: fi.voice, state: "redacted" },
      gender_confirmed: { label: "Gender Endpoint", val: fi.targetGender.toUpperCase(), state: "redacted" },
      personality_drift: { label: "Behavioral Drift", val: fi.personalityDrift.join(" / "), state: "redacted" },
      identity_retention: { label: "Identity Retention", val: `${fi.retention}%`, state: "redacted" },
      reproductive_status: { label: "Reproductive System", val: isFem ? "Female — internal organs restructuring" : "Male — spermatogenesis initiated", state: "redacted" },
      pregnancy_flag: { label: "Secondary Condition", val: fi.isPregnant ? "VIRAL PREGNANCY CONFIRMED" : "None detected", state: "redacted" }
    };
  }

  function unlockDossierDomain(domain) {
    const fields = DOMAIN_REVEALS[domain] || [];
    const partialFields = ["ethnicity_hint", "ethnicity_confirmed", "hormonal_status"];
    const changed = [];
    for (const key of fields) {
      const field = dossierState[key];
      if (!field || field.state === "confirmed") continue;
      const prev = field.state;
      if (partialFields.includes(key) && prev === "redacted") field.state = "partial";
      else field.state = "confirmed";
      if (field.state !== prev) changed.push(key);
    }
    return changed;
  }

  function confirmAllDossier() {
    const changed = [];
    for (const [key, field] of Object.entries(dossierState)) {
      if (field.state !== "confirmed") {
        field.state = "confirmed";
        changed.push(key);
      }
    }
    return changed;
  }

  function timeLabel(index, isRapid) {
    const rapid = ["HR 1–6", "HR 6–18", "HR 18–36", "DAY 2–3", "DAY 3–4", "DAY 4–5", "DAY 5–6", "DAY 6–7", "DAY 7–9", "DAY 9–12", "DAY 12–14", "DAY 14–16"];
    const slow = ["DAY 1–2", "DAY 3–4", "WEEK 1", "WEEK 1–2", "WEEK 2", "WEEK 2–3", "WEEK 3", "WEEK 3–4", "WEEK 4", "WEEK 4–5", "WEEK 5–6", "WEEK 6–7"];
    return isRapid ? (rapid[index] || `DAY ${index * 2}`) : (slow[index] || `WEEK ${index + 1}`);
  }

  const api = {
    escapeHtml,
    validateIntake,
    resolveEthnicity,
    calculateBraSize,
    buildFinalIdentity,
    buildStageSequence,
    simulate,
    withSeed,
    DOMAIN_LABELS,
    DOMAIN_ORDER
  };
  root.PathogenTF = api;

  if (typeof document === "undefined") return;

  const $ = (id) => document.getElementById(id);
  let currentStages = [];
  let currentIndex = 0;
  let activeFI = null;
  let activeCase = null;
  let audioCtx = null;
  let toastTimer = 0;
  let infectLock = false;

  function reducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function loadLog() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_LOG) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveLog(entries) {
    localStorage.setItem(STORAGE_LOG, JSON.stringify(entries.slice(0, 40)));
  }

  function nextCaseId() {
    let n = Number(localStorage.getItem(STORAGE_SEQ) || "10052");
    if (!Number.isFinite(n) || n < 10052) n = 10052;
    localStorage.setItem(STORAGE_SEQ, String(n + 1));
    return `PTF-${String(n).padStart(5, "0")}`;
  }

  function formatStamp(value) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    const p = (n) => String(n).padStart(2, "0");
    return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())} ${p(date.getHours())}:${p(date.getMinutes())}`;
  }

  function toneFor(status, isMonster) {
    if (isMonster || /AT LARGE|CRITICAL/.test(status)) return "danger";
    if (status === "QUARANTINED" || status === "UNRESPONSIVE") return "warn";
    return "ok";
  }

  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function sfx(kind) {
    if ($("mute-btn").getAttribute("aria-pressed") === "true") return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const play = (freq, dur, type, gainVal, delay) => {
        const t = audioCtx.currentTime + delay;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(gainVal, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      };
      if (kind === "infect") {
        play(180, 0.12, "square", 0.03, 0);
        play(440, 0.16, "square", 0.022, 0.09);
      } else if (kind === "advance") play(660, 0.05, "square", 0.018, 0);
      else if (kind === "complete") {
        play(330, 0.14, "triangle", 0.03, 0);
        play(494, 0.16, "triangle", 0.028, 0.1);
        play(660, 0.22, "triangle", 0.026, 0.2);
      } else if (kind === "error") play(96, 0.16, "sawtooth", 0.02, 0);
      else play(520, 0.04, "square", 0.014, 0);
    } catch {
      /* Audio is a hook, not a dependency. */
    }
  }

  function flash() {
    document.body.classList.add("is-infecting");
    setTimeout(() => document.body.classList.remove("is-infecting"), 460);
  }

  function clearInvalid() {
    for (const id of ["name", "age"]) {
      $(id).removeAttribute("aria-invalid");
    }
    $("form-error").hidden = true;
  }

  function showError(error) {
    const el = $("form-error");
    el.hidden = false;
    el.textContent = error.message;
    const field = $(error.field);
    field.setAttribute("aria-invalid", "true");
    field.focus();
    sfx("error");
  }

  function renderDossier(newlyRevealed) {
    const revealed = new Set(newlyRevealed || []);
    const grid = $("dossier-grid");
    grid.replaceChildren();
    let confirmed = 0;
    let total = 0;
    for (const [key, field] of Object.entries(dossierState)) {
      total += 1;
      if (field.state === "confirmed") confirmed += 1;
      const wrap = document.createElement("div");
      wrap.className = "dossier-field" + (WIDE_DOSSIER.has(key) ? " wide" : "");
      const keyEl = document.createElement("div");
      keyEl.className = "dossier-key";
      keyEl.textContent = field.label;
      const valEl = document.createElement("div");
      valEl.className = "dossier-val " + field.state + (revealed.has(key) ? " just-revealed" : "");
      if (field.state === "redacted") valEl.textContent = "\u00a0";
      else if (field.state === "partial") valEl.textContent = "~ " + field.val;
      else valEl.textContent = field.val;
      wrap.append(keyEl, valEl);
      grid.append(wrap);
    }
    const pct = total ? Math.round((confirmed / total) * 100) : 0;
    $("dossier-completion").textContent = `${pct}% RESOLVED`;
  }

  function renderCurrentStage() {
    const container = $("stages");
    const total = currentStages.length;
    const s = currentStages[currentIndex];
    container.replaceChildren();

    const current = document.createElement("article");
    current.className = `stage-item tier-${s.tier} current`;
    current.innerHTML = stageBody(s, currentIndex, total, true);
    container.append(current);

    if (currentIndex < total - 1) {
      const bar = document.createElement("div");
      bar.className = "advance-bar";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-advance";
      btn.setAttribute("aria-keyshortcuts", "Enter ArrowRight");
      const next = currentStages[currentIndex + 1];
      btn.textContent = `Advance — ${DOMAIN_LABELS[next.domain]} ›`;
      btn.addEventListener("click", () => {
        currentIndex += 1;
        if (currentIndex < currentStages.length - 1) sfx("advance");
        renderCurrentStage();
      });
      bar.append(btn);
      container.append(bar);
    }

    const priorHost = $("prior");
    priorHost.replaceChildren();
    if (currentIndex > 0) {
      const prior = document.createElement("div");
      prior.className = "prior-label";
      prior.textContent = "Prior observations";
      priorHost.append(prior);
      for (let i = currentIndex - 1; i >= 0; i--) {
        const past = currentStages[i];
        const summary = document.createElement("button");
        summary.type = "button";
        summary.className = "stage-summary";
        summary.setAttribute("aria-expanded", "false");
        summary.innerHTML = `<span>${escapeHtml(timeLabel(i, activeFI.isRapid))} · Stage ${i + 1} / ${total}</span><span class="stage-domain domain-${past.domain}">${escapeHtml(DOMAIN_LABELS[past.domain])}</span>`;
        const body = document.createElement("div");
        body.className = "stage-item past tier-" + past.tier;
        body.hidden = true;
        body.innerHTML = stageBody(past, i, total, false);
        summary.addEventListener("click", () => {
          const willOpen = body.hidden;
          body.hidden = !willOpen;
          summary.setAttribute("aria-expanded", String(willOpen));
        });
        priorHost.append(summary, body);
      }
    }

    const pct = Math.round(((currentIndex + 1) / total) * 100);
    $("progress-pct").textContent = pct + "%";
    $("progress-fill").style.width = pct + "%";
    $("progress-bar").setAttribute("aria-valuenow", String(pct));
    $("stage-hint").hidden = currentIndex > 0;

    const changed = unlockDossierDomain(s.domain);
    let reconciled = [];
    if (currentIndex === total - 1) {
      reconciled = confirmAllDossier();
      renderDossier(changed.concat(reconciled));
      renderFinalStats(reconciled.length);
      sfx("complete");
      const stamp = document.querySelector(".case-stamp");
      stamp?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "nearest" });
    } else {
      renderDossier(changed);
      $("extra-stats").replaceChildren();
    }
    $("dossier-panel").hidden = false;

    if (currentIndex > 0 && currentIndex < total - 1) {
      current.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "nearest" });
    }
  }

  function stageBody(stage, index, total, includePsych) {
    const anomaly = stage.anomaly ? `<div class="stage-anomaly">${escapeHtml(stage.anomaly)}</div>` : "";
    const psych = includePsych && index >= 2 ? `<div class="stage-psych">${escapeHtml(stage.psych)}</div>` : "";
    return `<div class="stage-label">${escapeHtml(timeLabel(index, activeFI.isRapid))} — Stage ${index + 1} / ${total}</div><span class="stage-domain domain-${stage.domain}">${escapeHtml(DOMAIN_LABELS[stage.domain])}</span><div class="stage-text">${escapeHtml(stage.primary)}</div><div class="stage-secondary">${escapeHtml(stage.secondary)}</div>${psych}${anomaly}`;
  }

  function traitRows(items, sign, tag) {
    return items.map((item) => `<div class="neuro-shift-row"><span class="shift-sign ${sign === "+" ? "gained" : "lost"}">${sign === "+" ? "+" : "−"}</span><span>${escapeHtml(item)}</span><span class="shift-domain-tag">${tag}</span></div>`).join("");
  }

  function renderFinalStats(reconciledCount) {
    const fi = activeFI;
    const breach = fi.isMonster;
    const resolution = breach ? "UNSTABLE — CONTAINMENT BREACH" : "STABLE — TF ENDPOINT REACHED";
    const retentionColor = fi.retention < 50 ? "var(--accent2)" : fi.retention < 65 ? "var(--accent3)" : "var(--accent)";
    const bits = [];
    bits.push(`<div class="case-stamp${breach ? " breach" : ""}"><h3>CASE CLOSED</h3><p>${escapeHtml(resolution)}. ${reconciledCount ? "Residual imaging reconciled the dossier fields that had not repeated on their own. " : ""}The file below is the endpoint.</p></div>`);
    bits.push(`<div class="stat-cell wide"><div class="stat-key">Case resolution</div><div class="stat-val" style="color:${breach ? "var(--danger)" : "var(--accent)"}">${escapeHtml(resolution)}</div></div>`);
    bits.push(`<div class="stat-cell"><div class="stat-key">Apparent age</div><div class="stat-val">${fi.apparentAge}</div></div>`);
    bits.push(`<div class="stat-cell"><div class="stat-key">Projected occupation shift</div><div class="stat-val">${escapeHtml(fi.profession)}</div></div>`);
    if (fi.targetGender === "Female" && fi.bust) {
      bits.push(`<div class="stat-cell wide"><div class="stat-key">Final measurements</div><div class="stat-val">${fi.bust}cm / ${fi.waist}cm / ${fi.hips}cm — ${escapeHtml(fi.bra)}</div></div>`);
    }
    bits.push(`<div class="stat-cell wide"><div class="stat-key">Identity retention</div><div class="stat-val">${fi.retention}%</div><div class="retention-track"><div class="retention-fill" style="width:${fi.retention}%;background:${retentionColor}"></div></div></div>`);
    if (fi.isPregnant) {
      bits.push(`<div class="preg-panel"><div class="preg-title">// Secondary condition — viral pregnancy</div><div>Pregnancy confirmed alongside TF endpoint. Specialist case sub-file opened.</div></div>`);
    }
    if (breach) {
      bits.push(`<div class="horror-warning">☣ MUTATION VARIANT — STRUCTURAL ANOMALIES BEYOND MODELED PARAMETERS — ESCALATE IMMEDIATELY</div>`);
    }
    bits.push(`<div class="neuro-panel"><div class="neuro-title">// Neuroplasticity final log</div><div class="neuro-group">▸ Biological / sex traits</div>${traitRows(fi.sexLost, "-", "SEX")}${traitRows(fi.sexGained, "+", "SEX")}<div class="neuro-group">▸ Aptitude / employment traits</div>${traitRows(fi.talentLost, "-", "TALENT")}${traitRows(fi.talentGained, "+", "TALENT")}</div>`);
    bits.push(`<div class="end-actions"><button type="button" data-action="copy-report">Copy case report</button><button type="button" data-action="copy-link">Copy case link</button><button type="button" data-action="new-subject">New subject</button></div>`);
    $("extra-stats").innerHTML = bits.join("");
    document.title = `${activeCase.name} — case closed — PATHOGEN TF`;
  }

  function caseReport() {
    const fi = activeFI;
    const lines = [
      "PATHOGEN·TF CASE REPORT",
      `Designation: ${activeCase.name}`,
      `Intake: ${fi.origGender}, ${fi.origAge}`,
      `Ethnicity noted: ${activeCase.eth || "(strain assigned) " + fi.ethnicity.label}`,
      `Location: ${activeCase.loc}`,
      `Course: ${fi.isRapid ? "RAPID ONSET" : "STANDARD"}`,
      `Seed: ${activeCase.seed.toString(36)}`,
      ""
    ];
    currentStages.forEach((stage, index) => {
      lines.push(`${timeLabel(index, fi.isRapid)} — STAGE ${index + 1} / ${currentStages.length} — ${DOMAIN_LABELS[stage.domain]}`);
      lines.push(stage.primary);
      lines.push(stage.secondary);
      if (index >= 2) lines.push(stage.psych);
      if (stage.anomaly) lines.push(stage.anomaly);
      lines.push("");
    });
    lines.push(fi.isMonster ? "RESOLUTION: UNSTABLE — CONTAINMENT BREACH" : "RESOLUTION: STABLE — TF ENDPOINT REACHED");
    lines.push(`Apparent age: ${fi.apparentAge}`);
    lines.push(`Occupation shift: ${fi.profession}`);
    lines.push(`Identity retention: ${fi.retention}%`);
    if (fi.targetGender === "Female" && fi.bust) lines.push(`Measurements: ${fi.bust}cm / ${fi.waist}cm / ${fi.hips}cm — ${fi.bra}`);
    if (fi.isPregnant) lines.push("Secondary condition: viral pregnancy confirmed");
    lines.push(`Endpoint gender: ${fi.targetGender}`);
    lines.push(`Ethnicity: ${fi.ethnicity.label}`);
    return lines.join("\n");
  }

  function shareUrl() {
    if (!activeCase) return "";
    const url = new URL(location.href);
    url.search = "";
    url.hash = "";
    url.searchParams.set("case", activeCase.seed.toString(36));
    url.searchParams.set("name", activeCase.name);
    url.searchParams.set("sex", activeCase.origGender);
    url.searchParams.set("age", String(activeCase.age));
    if (activeCase.eth) url.searchParams.set("eth", activeCase.eth);
    return url.toString();
  }

  function writeShareUrl() {
    if (!activeCase) return;
    const url = shareUrl();
    history.replaceState(null, "", url);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-999px";
      document.body.append(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch { ok = false; }
      area.remove();
      return ok;
    }
  }

  function renderCard(entry) {
    const card = document.createElement("article");
    card.className = "community-card";
    const tone = toneFor(entry.status, entry.isMonster);
    const flags = [
      entry.isRapid ? '<span class="flag flag-rapid">⚡ Rapid onset</span>' : "",
      entry.isMonster ? '<span class="flag flag-monster">⚠ Mutation flagged</span>' : "",
      entry.isPregnant ? '<span class="flag flag-preg">◈ Secondary condition</span>' : ""
    ].join("");
    card.innerHTML = `<div class="c-top"><div class="c-id">${escapeHtml(entry.id)}</div><div class="c-status" data-tone="${tone}">● ${escapeHtml(entry.status)}</div></div><div class="c-name">${escapeHtml(entry.name)}</div><div class="c-origin">${escapeHtml(entry.profession)} · ${escapeHtml(entry.loc)}</div><div class="c-split"><div><div class="c-k">Pre-TF</div><div class="c-pre">${escapeHtml(entry.origGender.toUpperCase())}</div></div><div><div class="c-k">Post-TF</div><div class="c-post">${escapeHtml(entry.newGender.toUpperCase())}</div></div></div><div class="c-foot">Logged: ${escapeHtml(formatStamp(entry.at))}${flags}</div>`;
    return card;
  }

  function renderRegistry() {
    const log = loadLog();
    const visibleUser = log.slice(0, 6);
    const room = Math.max(0, 8 - visibleUser.length);
    const visible = visibleUser.concat(REFERENCE_CASES.slice(0, room));
    const grid = $("community");
    grid.replaceChildren(...visible.map(renderCard));
    const hiddenCount = Math.max(0, log.length - visibleUser.length);
    const note = $("archive-note");
    note.hidden = hiddenCount === 0;
    note.textContent = hiddenCount ? `${hiddenCount} earlier ${hiddenCount === 1 ? "case is" : "cases are"} kept in this browser.` : "";
    const total = log.length + REFERENCE_CASES.length;
    $("case-count").textContent = String(total).padStart(3, "0");
    const monsters = log.concat(REFERENCE_CASES).filter((entry) => entry.isMonster).length;
    const threat = $("threat-level");
    if (monsters >= 2) {
      threat.textContent = "BREACH";
      threat.dataset.tone = "breach";
    } else if (monsters >= 1) {
      threat.textContent = "CRITICAL";
      threat.dataset.tone = "danger";
    } else {
      threat.textContent = "ELEVATED";
      threat.dataset.tone = "warn";
    }
  }

  function sameCase(entry, spec) {
    return entry.seed === spec.seed && entry.name === spec.name && entry.origGender === spec.origGender && entry.age === spec.age && (entry.eth || "") === (spec.eth || "");
  }

  function resetGenerator() {
    $("result-panel").hidden = true;
    $("standby").hidden = false;
    $("monitor").dataset.state = "standby";
    $("extra-stats").replaceChildren();
    $("prior").replaceChildren();
    $("dossier-panel").hidden = true;
    activeFI = null;
    activeCase = null;
    currentStages = [];
    document.title = "PATHOGEN TF // OUTBREAK SIMULATOR";
    const url = new URL(location.href);
    url.search = "";
    history.replaceState(null, "", url.pathname + url.hash);
    $("name").focus();
    window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
  }

  function startInfection(options) {
    const opts = options || {};
    const name = $("name").value.trim();
    const origGender = $("gender").value === "Female" ? "Female" : "Male";
    const age = Number($("age").value);
    const eth = $("race").value.trim();
    const error = validateIntake(name, age);
    if (error) {
      showError(error);
      infectLock = false;
      return;
    }
    if (infectLock) return;
    infectLock = true;
    setTimeout(() => { infectLock = false; }, 450);
    clearInvalid();

    const seed = opts.seed || (Math.floor(Math.random() * 0x7fffffff) + 1);
    let fi = null;
    let stages = null;
    let loc = "";
    let status = "";
    withSeed(seed, () => {
      fi = buildFinalIdentity(origGender, age, eth);
      stages = buildStageSequence(fi);
      loc = pick(LOCATIONS);
      status = fi.isMonster ? "CRITICAL / AT LARGE" : pick(STATUS_POOL);
    });

    activeFI = fi;
    currentStages = stages;
    currentIndex = 0;
    activeCase = {
      seed, name, origGender, age, eth, loc, status,
      newGender: fi.targetGender,
      isMonster: fi.isMonster,
      isPregnant: fi.isPregnant,
      isRapid: fi.isRapid,
      profession: fi.profession
    };

    $("char-name").textContent = name;
    $("case-meta").textContent = `${loc} · ${fi.isRapid ? "RAPID ONSET" : "STANDARD COURSE"} · ${stages.length} STAGES`;
    $("standby").hidden = true;
    $("result-panel").hidden = false;
    $("monitor").dataset.state = "case";
    $("extra-stats").replaceChildren();
    initDossier(fi);
    renderDossier([]);
    renderCurrentStage();
    document.title = `${name} — PATHOGEN TF`;

    const spec = activeCase;
    const log = loadLog();
    const duplicate = opts.skipLog && log.some((entry) => sameCase(entry, spec));
    if (!duplicate) {
      log.unshift({
        id: nextCaseId(),
        name,
        origGender,
        newGender: fi.targetGender,
        isMonster: fi.isMonster,
        isPregnant: fi.isPregnant,
        isRapid: fi.isRapid,
        loc,
        profession: fi.profession,
        status,
        seed,
        age,
        eth,
        at: new Date().toISOString()
      });
      saveLog(log);
      showToast(`Case logged — ${loc}`);
    }
    renderRegistry();
    writeShareUrl();
    flash();
    sfx("infect");

    const monitor = $("monitor");
    const rect = monitor.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.55) {
      monitor.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    }
    const advance = document.querySelector(".btn-advance");
    if (advance) advance.focus({ preventScroll: true });
  }

  function buildTicker() {
    const items = TICKER_POOL.concat(TICKER_POOL);
    $("ticker-inner").innerHTML = items.map((item) => {
      const sevClass = item.sev === "HIGH" ? "t-sev-high" : item.sev === "MED" ? "t-sev-med" : "t-sev-low";
      return `<span class="ticker-item"><span class="t-sev ${sevClass}">${item.sev}</span>${escapeHtml(item.msg)}</span><span class="ticker-sep">◆</span>`;
    }).join("");
  }

  function openSession() {
    const link = $("session-link");
    const copyBtn = $("copy-link-btn");
    if (activeCase) {
      link.textContent = shareUrl();
      copyBtn.disabled = false;
      $("session-blurb").textContent = "A live session is a case link. Anyone who opens it replays this exact infection, stage for stage. This page does not connect to a server. Your registry stays in this browser.";
    } else {
      link.textContent = "Initiate an infection to generate a case link.";
      copyBtn.disabled = true;
      $("session-blurb").textContent = "Initiate an infection first. The case link that appears here replays that exact outbreak. This page does not connect to a server, and the registry stays in this browser.";
    }
    $("session-dialog").showModal();
  }

  function readShare() {
    const params = new URLSearchParams(location.search);
    if (!params.has("case")) return null;
    const seed = parseInt(params.get("case"), 36);
    if (!Number.isFinite(seed) || seed <= 0) return null;
    const sex = params.get("sex") === "Female" ? "Female" : "Male";
    const age = Number(params.get("age"));
    return {
      seed,
      name: (params.get("name") || "Alex").slice(0, 48),
      sex,
      age,
      eth: (params.get("eth") || "").slice(0, 48)
    };
  }

  function bindUI() {
    const muted = localStorage.getItem(STORAGE_MUTE) === "1";
    const muteBtn = $("mute-btn");
    muteBtn.setAttribute("aria-pressed", muted ? "true" : "false");
    muteBtn.textContent = muted ? "Sound off" : "Sound on";

    muteBtn.addEventListener("click", () => {
      const next = muteBtn.getAttribute("aria-pressed") !== "true";
      muteBtn.setAttribute("aria-pressed", next ? "true" : "false");
      muteBtn.textContent = next ? "Sound off" : "Sound on";
      localStorage.setItem(STORAGE_MUTE, next ? "1" : "0");
      if (!next) sfx("ui");
    });

    $("intake-form").addEventListener("submit", (event) => {
      event.preventDefault();
      startInfection();
    });
    $("reset-btn").addEventListener("click", resetGenerator);
    $("extra-stats").addEventListener("click", async (event) => {
      const button = event.target.closest("button");
      if (!button || !activeCase) return;
      if (button.dataset.action === "new-subject") resetGenerator();
      if (button.dataset.action === "copy-report") {
        const ok = await copyText(caseReport());
        showToast(ok ? "Case report copied." : "Could not copy the report.");
        sfx("ui");
      }
      if (button.dataset.action === "copy-link") {
        const ok = await copyText(shareUrl());
        showToast(ok ? "Case link copied." : "Could not copy the link. Select it from Live session.");
        sfx("ui");
      }
    });

    $("manual-btn").addEventListener("click", () => {
      $("manual-dialog-body").innerHTML = $("standby").innerHTML;
      $("manual-dialog").showModal();
    });
    $("close-manual-btn").addEventListener("click", () => $("manual-dialog").close());
    $("session-btn").addEventListener("click", openSession);
    $("close-session-btn").addEventListener("click", () => $("session-dialog").close());
    $("copy-link-btn").addEventListener("click", async () => {
      if (!activeCase) return;
      const ok = await copyText(shareUrl());
      showToast(ok ? "Case link copied." : "Select the link and copy it manually.");
      sfx("ui");
    });
    let clearArmed = false;
    $("clear-log-btn").addEventListener("click", () => {
      const button = $("clear-log-btn");
      if (!clearArmed) {
        clearArmed = true;
        button.textContent = "Confirm clear";
        setTimeout(() => {
          clearArmed = false;
          button.textContent = "Clear local log";
        }, 2500);
        return;
      }
      clearArmed = false;
      button.textContent = "Clear local log";
      localStorage.removeItem(STORAGE_LOG);
      renderRegistry();
      showToast("Local case log cleared. Reference cases remain.");
      sfx("ui");
    });

    for (const id of ["name", "age", "race"]) {
      $(id).addEventListener("input", () => {
        $(id).removeAttribute("aria-invalid");
        if (id !== "race") $("form-error").hidden = true;
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== "ArrowRight") return;
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.target.closest("input, textarea, select, dialog, a")) return;
      if (event.key === "Enter" && event.target.closest("button")) return;
      const panel = $("result-panel");
      if (panel.hidden) return;
      const button = panel.querySelector(".btn-advance");
      if (!button) return;
      event.preventDefault();
      button.click();
    });

    buildTicker();
    renderRegistry();

    const shared = readShare();
    if (shared) {
      $("name").value = shared.name;
      $("gender").value = shared.sex;
      if (Number.isInteger(shared.age)) $("age").value = String(shared.age);
      $("race").value = shared.eth;
      const error = validateIntake(shared.name, shared.age);
      if (error) showError(error);
      else startInfection({ seed: shared.seed, skipLog: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindUI);
  else bindUI();
})(typeof globalThis !== "undefined" ? globalThis : this);
