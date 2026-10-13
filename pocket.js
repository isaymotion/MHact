// Pocket cards. Each line is either a statement from the Act or IRR (with its section) or a line starting "Practice:", which is
// educational clinical reasoning, not law. Use "Act Sec." for the Act and "IRR Sec." for the IRR so references link correctly.
// Edit here, then run the test suite: card references are checked against the crosswalk and the Act text.
window.POCKET_CARDS = [
  { id: "cap", title: "Capacity", src: "Act Sec. 4(g), Sec. 8, IRR Sec. 8", lines: [
    "Everyone is presumed to have legal capacity, whatever the nature or effect of their condition (Act Sec. 8).",
    "Impaired or temporarily lost capacity means being unable to: (1) understand information about the condition; (2) understand the consequences of decisions for oneself or others; (3) understand the proposed treatment, its effects and side effects; (4) communicate consent, or information about one's condition (Act Sec. 4(g)).",
    "A mental health professional assesses it (Act Sec. 4(g)).",
    "Practice: assess one decision at a time, and offer supports first, such as plain language, an interpreter or a supporter.",
    "Practice: disagreeing with advice is not incapacity. Chart the decision, the abilities met, the supports offered and the date to reassess." ] },
  { id: "consent", title: "Informed consent", src: "Act Sec. 5(m), Sec. 8, IRR Sec. 8", lines: [
    "Written informed consent comes before any plan of treatment, including physical or chemical restraint (Act Sec. 8).",
    "Children's views get due consideration according to their age and maturity (Act Sec. 8).",
    "The user may withdraw consent, and consent is recorded in the clinical record (Act Sec. 5(m)).",
    "Five minimum principles (IRR Sec. 8): voluntarism (no coercion or undue influence), competency, disclosure (benefits, risks, alternatives and the effects of declining), understanding, and decision (the user authorizes the plan).",
    "Practice: the five IRR headings make a sound structure for a consent note." ] },
  { id: "s13", title: "Treatment without consent", src: "Act Sec. 13 = IRR Sec. 9", lines: [
    "Allowed only in a psychiatric or neurologic emergency, or when decision-making capacity is impaired or temporarily lost.",
    "(a) Follow the advance directive, unless that would pose immediate risk of serious harm to the patient or another person.",
    "(b) Only as necessary, and only while the emergency or impairment lasts.",
    "(c) Order by the attending mental health professional, with IRB review within 15 days and every 15 days after.",
    "(d) Strictly per approved guidelines with clear start and stop criteria, fully documented, and open to IRB audit.",
    "Document the circumstances of any unavoidable seclusion or restraint, and report it (IRR Sec. 20(a)).",
    "Services are to be in the most appropriate and least restrictive setting (Act Sec. 14(c)), and facilities must have protocols for minimizing restrictive care and involuntary treatment (Act Sec. 19(a)).",
    "Practice: if a safeguard is missing, the exception is not met, and the act may fall under Act Sec. 44(a)." ] },
  { id: "conf", title: "Confidentiality", src: "Act Sec. 5(l), Sec. 44(b)", lines: [
    "Information, communications and records are not disclosed to third parties without the written consent of the user or legal representative (Act Sec. 5(l)).",
    "Exceptions: (1) required by law or a court order; (2) the user has expressed consent; (3) a life-threatening emergency, where disclosure is necessary to prevent harm to the user or others; (4) a minor reasonably believed to be a victim of child abuse; (5) a case against a professional or worker for negligence or an ethics breach, to the extent necessary.",
    "Practice: a lawyer's letter is not a court order. A relative or spouse has no access if the patient has capacity and objects.",
    "Practice: no exception applies? Do not disclose, and ask for consent. You can listen to family without confirming anything.",
    "Breach is an offence (Act Sec. 44(b) = IRR Sec. 45)." ] },
  { id: "rep", title: "Directive, representative, supporters", src: "Act Secs. 9-11 = IRR Secs. 10-12", lines: [
    "Advance directive: signed, dated and notarized. Revoke it by a new directive or a notarized revocation (Act Sec. 9).",
    "Legal representative: designated by notarized document. Acts as substitute decision maker only when a mental health professional has assessed impaired capacity (Act Sec. 10).",
    "A representative may decline, but must take reasonable steps to inform the user and the attending professional (Act Sec. 10(b)).",
    "If none is designated, in order: the spouse (unless permanently separated by court decree or abandonment); non-minor children; either parent by mutual consent, if the user is a minor; the facility's chief, administrator or medical director; a court appointee (Act Sec. 10(c)).",
    "Supporters: up to three, who may include the representative. They may access information, consult and attend appointments. The decision stays with the person (Act Sec. 11)." ] },
  { id: "rights", title: "Rights in 24 hours, and complaints", src: "Act Sec. 5, Sec. 12, Secs. 31-33, IRR Sec. 34", lines: [
    "Tell the person their rights within 24 hours of admission, in a form and language they understand (Act Sec. 5(s)).",
    "Practice: record the time, the language used and who was present. Ask them to say one right back.",
    "Rights include: freedom from discrimination; the same quality of care as anyone; humane treatment with no solitary confinement; consent; confidentiality; private communication and visitors; access to records (contestable if withheld); a lawyer, with the Public Attorney's Office if they cannot pay (Act Sec. 5).",
    "Complaints: the facility's Internal Review Board (Act Sec. 12); the CHR (Act Secs. 31, 33); the DOH, CHR and DOJ receive complaints (Act Sec. 33 = IRR Sec. 34)." ] },
  { id: "pen", title: "Penalties", src: "Act Sec. 44 = IRR Sec. 45", lines: [
    "On conviction by final judgment: imprisonment of 6 months to 2 years, or a fine of P10,000 to P200,000, or both.",
    "(a) Failure to secure informed consent outside the Act Sec. 13 exceptions; (b) breach of confidentiality; (c) discrimination; (d) inhumane, cruel, degrading or harmful treatment not based on medical or scientific evidence.",
    "If a juridical person commits the offence, the penalty falls on the directors, officers, employees or other officials responsible (Act Sec. 44).",
    "Practice: not every duty is one of the four offences. The 24-hour rights duty (Act Sec. 5(s)), for example, is not, so use the IRB, CHR and administrative routes for it." ] },
  { id: "soc", title: "Social risk screen", src: "WHO & Gulbenkian (2014), Act Secs. 27, 34-37", lines: [
    "Practice: ask every patient about {{DOMAINS}}.",
    "Practice: ask plainly, for example 'Do you have any debts, including informal lending?', 'Do you feel safe at home?', 'Who can you count on?'",
    "Practice: record what you find, refer, and name each action as reducing exposure or strengthening buffers.",
    "Refer to: MSWDO and DSWD (Act Sec. 36), the LGU (Act Sec. 37), DOLE (Act Sec. 35), schools (Act Sec. 34) and barangay health workers (Act Sec. 27)." ] },
  { id: "sui", title: "Suicide risk: general practice", src: "Act Sec. 21 = IRR Sec. 22, clinical practice", lines: [
    "Practice: ask directly about thoughts, plan, means and intent. Asking does not plant the idea.",
    "Practice: if risk is imminent, stay with the person, secure means, involve their supports and arrange urgent assessment.",
    "The Act requires suicide intervention, prevention and response with particular attention to youth, and 24/7 hotlines (Act Sec. 21). The IRR lists the national strategy components and links hotlines to local services (IRR Sec. 22).",
    "NCMH crisis hotline: 1553 (Luzon-wide landline, toll-free, as listed in a 2022 report). Mobile numbers change, so verify current numbers on the DOH website before printing.",
    "Follow your institution's protocol and the current IRR guidelines." ] },
  { id: "xwalk", title: "Act and IRR numbers differ", src: "IRR crosswalk, October 2026", lines: [
    "Act Sec. 9 = IRR Sec. 10 (advance directive); Act Sec. 10 = IRR Sec. 11 (legal representative); Act Sec. 11 = IRR Sec. 12 (supported decision making).",
    "Act Sec. 12 = IRR Sec. 14 (Internal Review Board).",
    "Act Sec. 13 = IRR Sec. 9 (exceptions to informed consent).",
    "Act Sec. 17 = IRR Sec. 18 (LGU reports).",
    "Act Sec. 21 = IRR Sec. 22 (suicide prevention).",
    "Act Sec. 44 = IRR Sec. 45 (penalties).",
    "IRR Sec. 13 (general guidelines) has no Act counterpart.",
    "Practice: write 'Act Sec. 13 / IRR Sec. 9' in notes and handouts, and name the document each time." ] }
];
