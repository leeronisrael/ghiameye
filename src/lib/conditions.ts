export interface Condition {
  slug: string;
  title: string;
  subtitle: string;
  metaDescription: string;
  overview: string;
  symptoms: string[];
  diagnosis: string;
  treatment: string;
  whyNeuroOphthalmologist: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const conditions: Condition[] = [
  {
    slug: "optic-neuritis",
    title: "Optic Neuritis",
    subtitle: "Inflammation of the optic nerve",
    metaDescription:
      "Learn about optic neuritis — causes, symptoms, diagnosis, and treatment from a fellowship-trained neuro-ophthalmologist in Encino, CA.",
    overview:
      "Optic neuritis is inflammation of the optic nerve, the bundle of nerve fibers that transmits visual information from the eye to the brain. It often causes sudden, painful vision loss in one eye. Optic neuritis is commonly associated with multiple sclerosis (MS), but can also occur on its own or with other autoimmune conditions such as neuromyelitis optica (NMO).",
    symptoms: [
      "Sudden loss of vision in one eye, often developing over hours to days",
      "Pain with eye movement, especially when looking up or to the side",
      "Dimming or washing out of colors (dyschromatopsia)",
      "A dark spot or blind area in the center of vision (central scotoma)",
      "Flashing lights with eye movement (phosphenes)",
    ],
    diagnosis:
      "Diagnosis typically begins with a thorough eye examination including visual acuity testing, pupil evaluation (looking for a relative afferent pupillary defect), color vision testing, and visual field testing. An MRI of the brain and orbits with contrast is critical — it confirms optic nerve inflammation and helps assess the risk of developing multiple sclerosis. Optical coherence tomography (OCT) measures the thickness of the retinal nerve fiber layer and can track recovery over time.",
    treatment:
      "Many cases of optic neuritis improve on their own over several weeks. High-dose intravenous corticosteroids (such as methylprednisolone) may be recommended to speed visual recovery, particularly if the vision loss is severe. While steroids accelerate recovery, they do not change the final visual outcome in most cases. If an underlying condition like MS or NMO is identified, long-term disease-modifying therapy is typically recommended to prevent future episodes.",
    whyNeuroOphthalmologist:
      "Optic neuritis sits at the intersection of eye disease and neurological disease. A neuro-ophthalmologist has specialized training in both fields and can accurately distinguish optic neuritis from other causes of vision loss, order and interpret the right imaging studies, and coordinate care with neurologists when conditions like MS or NMO are involved.",
    faqs: [
      {
        question: "Will my vision return to normal after optic neuritis?",
        answer:
          "Most patients experience significant improvement within weeks to months. About 90% of patients recover to 20/40 or better vision within a year, though some may notice subtle changes in color perception or contrast sensitivity.",
      },
      {
        question: "Does optic neuritis mean I have multiple sclerosis?",
        answer:
          "Not necessarily. Optic neuritis can occur in isolation. However, it is often the first symptom of MS. An MRI of the brain can help estimate your risk — if the MRI is normal, the 15-year risk of developing MS is about 25%. If it shows white matter lesions, the risk is higher.",
      },
      {
        question: "Can optic neuritis happen again?",
        answer:
          "Yes, recurrence is possible, especially if associated with an underlying condition like MS or NMO. Disease-modifying therapies can reduce the risk of recurrence.",
      },
    ],
  },
  {
    slug: "iih",
    title: "IIH / Pseudotumor Cerebri",
    subtitle: "Idiopathic intracranial hypertension",
    metaDescription:
      "Learn about idiopathic intracranial hypertension (IIH / pseudotumor cerebri) — symptoms, diagnosis, and treatment from a neuro-ophthalmologist in Encino, CA.",
    overview:
      "Idiopathic intracranial hypertension (IIH), formerly known as pseudotumor cerebri, is a condition in which the pressure of the cerebrospinal fluid (CSF) inside the skull is elevated without an identifiable cause such as a tumor. It most commonly affects women of childbearing age, particularly those who are overweight. Left untreated, IIH can lead to permanent vision loss due to damage to the optic nerves from chronic elevated pressure.",
    symptoms: [
      "Headaches, often severe and daily, sometimes worse in the morning",
      "Transient visual obscurations — brief episodes of dimming or graying of vision lasting seconds",
      "Pulsatile tinnitus — a whooshing sound in the ears that matches the heartbeat",
      "Double vision due to sixth cranial nerve palsy",
      "Neck and shoulder pain",
      "Progressive visual field loss if untreated",
    ],
    diagnosis:
      "Evaluation includes a comprehensive eye examination with dilated fundoscopy to look for papilledema (swelling of the optic disc). Visual field testing documents any peripheral vision loss. An MRI of the brain with MR venography rules out structural causes and venous sinus thrombosis. A lumbar puncture (spinal tap) measures the opening pressure of the CSF — an elevated opening pressure above 25 cm H2O, with normal CSF composition, confirms the diagnosis.",
    treatment:
      "Treatment focuses on protecting vision and reducing intracranial pressure. Weight loss is the most effective long-term treatment — even a 5-10% reduction in body weight can significantly improve symptoms. Acetazolamide (Diamox) is the first-line medication, which reduces CSF production. In severe or rapidly progressing cases, surgical options include optic nerve sheath fenestration (to directly protect the optic nerve) or CSF shunting procedures. Regular monitoring of visual fields and optic nerve health is essential.",
    whyNeuroOphthalmologist:
      "IIH is a condition where the primary threat is vision loss, making the neuro-ophthalmologist central to care. We monitor the optic nerves for papilledema, track visual field changes over time, and determine when conservative management is sufficient versus when surgical intervention is needed to prevent irreversible optic nerve damage.",
    faqs: [
      {
        question: "Is IIH the same as a brain tumor?",
        answer:
          "No. 'Pseudotumor cerebri' means 'false brain tumor' — the symptoms mimic those of a brain tumor, but there is no tumor present. The elevated pressure comes from impaired absorption of cerebrospinal fluid.",
      },
      {
        question: "Can IIH cause permanent blindness?",
        answer:
          "Yes, if untreated. The chronic elevated pressure can damage the optic nerves over time, leading to progressive and potentially irreversible visual field loss. This is why regular monitoring by a neuro-ophthalmologist is critical.",
      },
      {
        question: "Will I need to take medication forever?",
        answer:
          "Not necessarily. If you achieve meaningful weight loss, many patients can eventually taper off medication. However, IIH can recur, particularly with weight regain, so ongoing follow-up is important.",
      },
    ],
  },
  {
    slug: "strabismus",
    title: "Strabismus (Eye Misalignment)",
    subtitle: "Adult eye misalignment and surgical correction",
    metaDescription:
      "Expert adult strabismus surgery in Encino, CA. Dr. Ghiam corrects eye misalignment to restore binocular vision, depth perception, and cosmetic alignment.",
    overview:
      "Strabismus is a condition in which the eyes are not properly aligned — one eye may turn inward (esotropia), outward (exotropia), upward (hypertropia), or downward (hypotropia). While commonly thought of as a childhood condition, strabismus also affects adults. It can develop from previous childhood strabismus that recurs, from neurological conditions, after trauma, or from age-related changes in the eye muscles. Adult strabismus surgery realigns the eyes by adjusting the position and strength of the eye muscles, and is performed as an outpatient procedure.",
    symptoms: [
      "Visible misalignment of the eyes",
      "Double vision (diplopia)",
      "Difficulty with depth perception",
      "Eye fatigue and strain, especially with reading or screen use",
      "Head tilting or turning to compensate for misalignment",
      "Social self-consciousness about eye appearance",
    ],
    diagnosis:
      "A comprehensive strabismus evaluation includes measurement of the degree and direction of misalignment in multiple gaze positions, assessment of eye movement range, and evaluation for underlying neurological causes. Prism measurements quantify the deviation precisely. In some cases, imaging of the eye muscles (CT or MRI of the orbits) may be helpful, particularly if restrictive or neurogenic causes are suspected.",
    treatment:
      "Treatment options depend on the type and severity of strabismus. Prism glasses can compensate for small misalignments. For larger or symptomatic misalignments, surgery is the definitive treatment. Strabismus surgery involves adjusting the position of one or more eye muscles to realign the eyes. The procedure is performed under general anesthesia as an outpatient surgery, with most patients returning to normal activities within one to two weeks. Benefits include improved binocular vision, restored depth perception, cosmetic improvement, and reduced double vision.",
    whyNeuroOphthalmologist:
      "Dr. Ghiam has specialized fellowship training in both neuro-ophthalmology and adult strabismus surgery. This dual expertise is particularly valuable for patients whose strabismus has a neurological cause — such as cranial nerve palsies, myasthenia gravis, or thyroid eye disease — where understanding the underlying condition is essential to planning the right surgical approach.",
    faqs: [
      {
        question: "Is strabismus surgery safe for adults?",
        answer:
          "Yes. Adult strabismus surgery is a well-established, safe procedure. It is performed under general anesthesia and typically takes 30-60 minutes. Serious complications are rare.",
      },
      {
        question: "Will I need more than one surgery?",
        answer:
          "Most patients achieve satisfactory alignment with a single surgery. However, about 20-30% of patients may benefit from an additional adjustment, particularly for complex or long-standing misalignments.",
      },
      {
        question: "Is strabismus surgery covered by insurance?",
        answer:
          "Yes, adult strabismus surgery is a functional (not cosmetic) procedure and is typically covered by medical insurance, as it treats double vision and binocular vision dysfunction.",
      },
    ],
  },
  {
    slug: "cranial-nerve-palsies",
    title: "Cranial Nerve Palsies",
    subtitle: "Third, fourth, and sixth nerve disorders",
    metaDescription:
      "Diagnosis and management of cranial nerve palsies (CN III, IV, VI) causing double vision and eye movement problems. Neuro-ophthalmologist in Encino, CA.",
    overview:
      "Cranial nerve palsies affecting the third (oculomotor), fourth (trochlear), or sixth (abducens) cranial nerves are a common cause of double vision in adults. These nerves control the muscles that move the eyes, and when one is damaged or compressed, the affected eye cannot move properly, resulting in misalignment and double vision. Causes range from benign (microvascular ischemia from diabetes or hypertension) to serious (aneurysm, tumor, stroke, or infection). A prompt and thorough evaluation is essential to identify the cause and guide treatment.",
    symptoms: [
      "Sudden onset of double vision, often in a specific direction of gaze",
      "One eye that doesn't move fully in one or more directions",
      "Head tilt or turn to reduce double vision",
      "Drooping eyelid (ptosis) — especially with third nerve palsy",
      "Dilated pupil — a red flag with third nerve palsy suggesting aneurysm",
      "Headache or eye pain in some cases",
    ],
    diagnosis:
      "A detailed neuro-ophthalmic examination identifies which cranial nerve is affected and the pattern of involvement. Urgent brain imaging (CT angiography or MRI/MRA) is performed when a third nerve palsy involves the pupil, as this can indicate a life-threatening posterior communicating artery aneurysm. Blood work screens for diabetes, hypertension, giant cell arteritis, and other systemic causes. In some cases, lumbar puncture or advanced imaging may be needed.",
    treatment:
      "Treatment depends on the underlying cause. Microvascular cranial nerve palsies (the most common type, usually from diabetes or hypertension) typically resolve on their own within 2-3 months. During recovery, prism glasses or an eye patch can manage double vision. If the palsy results from a compressive lesion (aneurysm, tumor), neurosurgical intervention may be necessary. For palsies that do not resolve, strabismus surgery can realign the eyes and eliminate double vision.",
    whyNeuroOphthalmologist:
      "Cranial nerve palsies require expertise at the intersection of neurology and ophthalmology. A neuro-ophthalmologist can determine which nerve is affected, distinguish dangerous causes from benign ones, order the right urgent workup when needed, and manage the visual symptoms while the underlying condition is treated.",
    faqs: [
      {
        question: "Is a cranial nerve palsy an emergency?",
        answer:
          "It can be. A third nerve palsy with a dilated pupil requires emergency evaluation to rule out a brain aneurysm. Other cranial nerve palsies may be less urgent but should still be evaluated promptly — ideally within a few days of symptom onset.",
      },
      {
        question: "Will my double vision go away on its own?",
        answer:
          "If caused by microvascular ischemia (the most common cause), most cranial nerve palsies resolve within 2-3 months. If it doesn't improve, further evaluation and possible surgical treatment may be needed.",
      },
      {
        question: "What can I do about double vision while I wait for recovery?",
        answer:
          "Temporary prism glasses can merge the double images into one. In some cases, patching one eye provides relief. Your neuro-ophthalmologist will recommend the best approach based on your specific pattern of misalignment.",
      },
    ],
  },
  {
    slug: "double-vision",
    title: "Double Vision (Diplopia)",
    subtitle: "Evaluation and management of seeing double",
    metaDescription:
      "Comprehensive evaluation and treatment of double vision (diplopia) by a neuro-ophthalmologist in Encino, CA. Binocular and monocular causes.",
    overview:
      "Double vision (diplopia) means seeing two images of a single object. It can be binocular (present only when both eyes are open, disappearing when either eye is closed) or monocular (persisting even when the other eye is closed). Binocular double vision indicates a misalignment of the eyes and may point to neurological, muscular, or orbital causes. Monocular double vision is usually caused by an optical problem within the eye itself, such as cataracts, corneal irregularity, or refractive error. Determining which type you have is the first step in finding the cause and the right treatment.",
    symptoms: [
      "Seeing two images of a single object — side by side, one above the other, or at an angle",
      "Double vision that worsens in a particular direction of gaze",
      "Headaches or eye strain",
      "Difficulty reading, driving, or navigating stairs",
      "Nausea or dizziness from visual confusion",
      "Head tilting or turning to reduce the double image",
    ],
    diagnosis:
      "The first step is determining whether the double vision is monocular or binocular using the cover test. For binocular diplopia, a detailed motility examination identifies which eye muscles or nerves are affected. Prism measurements quantify the misalignment. Depending on the suspected cause, imaging (MRI of the brain and orbits, CT angiography), blood work (thyroid function, inflammatory markers, acetylcholine receptor antibodies), or other tests may be ordered.",
    treatment:
      "Treatment targets the underlying cause. If a systemic condition such as myasthenia gravis or thyroid eye disease is identified, treating that condition often improves the double vision. Prism glasses can immediately reduce or eliminate double vision by optically realigning the images. For stable misalignments that don't resolve with treatment of the underlying cause, strabismus surgery can permanently restore single vision. In urgent situations, temporary measures like patching one eye provide immediate relief.",
    whyNeuroOphthalmologist:
      "Double vision has a wide range of causes — some benign, some life-threatening. A neuro-ophthalmologist is uniquely trained to sort through these possibilities systematically, identify red flags that require urgent workup, and connect the eye findings to broader neurological diagnoses.",
    faqs: [
      {
        question: "When is double vision an emergency?",
        answer:
          "Sudden double vision with a severe headache, drooping eyelid with a dilated pupil, or double vision following head trauma should be evaluated immediately in an emergency room. These can indicate a brain aneurysm, stroke, or other serious condition.",
      },
      {
        question:
          "What's the difference between monocular and binocular double vision?",
        answer:
          "Close one eye at a time. If the double vision goes away when either eye is closed, it's binocular (the eyes are misaligned). If it persists with one eye closed, it's monocular (usually an optical issue within that eye, like a cataract). This distinction is important because the causes and treatments are very different.",
      },
      {
        question: "Can prism glasses fix double vision permanently?",
        answer:
          "Prism glasses compensate for the misalignment but don't correct the underlying cause. They work well for stable, small deviations. For larger or progressive misalignments, surgery may be a better long-term solution.",
      },
    ],
  },
  {
    slug: "giant-cell-arteritis",
    title: "Giant Cell Arteritis (GCA)",
    subtitle: "A medical emergency that can cause permanent blindness",
    metaDescription:
      "Giant cell arteritis (GCA / temporal arteritis) diagnosis and urgent management. Protecting vision from this medical emergency. Neuro-ophthalmologist in Encino, CA.",
    overview:
      "Giant cell arteritis (GCA), also called temporal arteritis, is an inflammatory disease of medium and large blood vessels. It predominantly affects people over age 50 and can cause sudden, severe, and permanent vision loss if not treated immediately. GCA causes inflammation in the walls of the arteries — particularly the temporal arteries and the arteries supplying the optic nerves. When blood flow to the optic nerve is blocked by this inflammation, it results in anterior ischemic optic neuropathy (AION) and irreversible vision loss. GCA is a medical emergency, and treatment must begin immediately — even before confirmatory testing — to protect vision in the unaffected eye.",
    symptoms: [
      "New, severe headache — especially in the temple region",
      "Scalp tenderness (pain when combing hair or resting head on a pillow)",
      "Jaw claudication — pain or fatigue in the jaw muscles while chewing",
      "Sudden painless vision loss in one eye",
      "Transient visual obscurations — brief episodes of vision loss as a warning sign",
      "Fatigue, weight loss, fever, and general malaise",
      "Pain or stiffness in the shoulders and hips (polymyalgia rheumatica)",
    ],
    diagnosis:
      "Urgent blood work is the first step — ESR (erythrocyte sedimentation rate) and CRP (C-reactive protein) are typically markedly elevated. A CBC may show anemia and elevated platelets. The definitive diagnostic test is a temporal artery biopsy, which shows characteristic giant cell inflammation in the vessel wall. However, treatment must not wait for biopsy results. Biopsy remains positive for up to two weeks after starting steroids, so there is no reason to delay treatment.",
    treatment:
      "Immediate high-dose corticosteroids are the treatment of choice. If vision loss has already occurred or is threatened, intravenous methylprednisolone (1 gram daily for 3 days) is given, followed by high-dose oral prednisone. The goal is to prevent vision loss in the second eye — once vision is lost from GCA, it rarely recovers. Steroids are gradually tapered over months to years while monitoring inflammatory markers. Tocilizumab (Actemra) is an FDA-approved steroid-sparing agent that can help reduce the cumulative steroid dose and its side effects.",
    whyNeuroOphthalmologist:
      "GCA-related vision loss is one of the few true ophthalmic emergencies. A neuro-ophthalmologist can rapidly recognize the clinical signs, distinguish GCA from other causes of sudden vision loss, initiate immediate treatment, coordinate the temporal artery biopsy, and manage the long-term steroid taper. Time is vision — and expertise matters.",
    faqs: [
      {
        question: "Can vision lost from GCA be recovered?",
        answer:
          "Unfortunately, vision loss from GCA is usually permanent. This is why early recognition and immediate treatment are so critical — the goal is to prevent vision loss in the other eye and prevent further damage.",
      },
      {
        question: "How long will I need to take steroids?",
        answer:
          "Most patients require steroid treatment for 1-2 years, with a very gradual taper guided by symptoms and inflammatory markers (ESR and CRP). Tocilizumab can help reduce the total steroid dose and shorten the taper.",
      },
      {
        question: "What if my biopsy is negative?",
        answer:
          "A negative biopsy does not rule out GCA. The inflammation can be patchy (skip lesions), and the biopsy may miss an affected segment. If clinical suspicion remains high, treatment should continue regardless of the biopsy result.",
      },
    ],
  },
];

export function getConditionBySlug(slug: string): Condition | undefined {
  return conditions.find((c) => c.slug === slug);
}
