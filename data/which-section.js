/* "Which section?" (36.0.0): look-alike provisions of RA 11036, as comparison tables and as a drill.
   Group: {id, title, rows:[[ref, name, what the Act says, how to tell it apart]], items:[[permanent id, prompt, ref of the answer]]}.
   The options for an item are the rows of its group. Never renumber or reuse an item id: progress and the wrong-answer list use them.
   Written from the Act text in data/law.js. */
window.WHICH_SECTION = [
{ id: 'who', title: 'Who speaks for the patient',
  rows: [
    ['6', 'Family members, carers and legal representatives', 'May receive psychosocial support, join the treatment plan with the user\u2019s consent, apply for release and transfer, and take part in advocacy and policy.', 'Rights of the relatives and carers themselves.'],
    ['9', 'Advance directive', 'The user\u2019s own treatment preferences, signed, dated and notarized. Revoked by a new directive or a notarized revocation.', 'A document written ahead of time, about treatment.'],
    ['10', 'Legal representative', 'A person of legal age named in a notarized document, or the next in the default order. Substitutes in decisions when temporary impairment has been assessed.', 'One person, who can decide for the user, but only during assessed impairment.'],
    ['11', 'Supported decision making', 'Up to three supporters who may see medical information, consult with the user and attend appointments.', 'Supporters help. The user still decides.']
  ],
  items: [
    ['w1', 'A mental health professional finds temporary impairment of capacity. A sister named earlier in a notarized document now decides on the patient\u2019s behalf.', '10'],
    ['w2', 'Between episodes, a patient writes down the treatments she prefers, signs and dates the paper, and has it notarized.', '9'],
    ['w3', 'A patient with intact capacity asks two friends and his mother to sit in on consultations and talk the options through with him.', '11'],
    ['w4', 'A carer asks a government agency for psychosocial support for herself.', '6'],
    ['w5', 'Nobody was ever named to act for a patient, so the law lists who does, starting with the spouse.', '10'],
    ['w6', 'A daughter applies for her father\u2019s transfer to another appropriate mental health facility.', '6']
  ] },
{ id: 'consent', title: 'Consent and its exceptions',
  rows: [
    ['4(g)', 'Impairment or temporary loss of decision-making capacity', 'Four inabilities, as assessed by a mental health professional: to understand the condition, the consequences of decisions, or the treatment, or to communicate consent.', 'The definition: what counts as impaired.'],
    ['5(m)', 'Right to give informed consent', 'Consent before treatment or care, the right to withdraw it, and a record of it in the clinical record.', 'The right, including withdrawal.'],
    ['8', 'Informed consent to treatment', 'Written consent before any treatment plan, including restraint. Everyone is presumed to have legal capacity. Children\u2019s views get due consideration.', 'The general rule and the presumption of capacity.'],
    ['13', 'Exceptions to informed consent', 'Emergency, or impaired capacity, with four safeguards: advance directive, necessity and duration, order with IRB review every 15 days, approved guidelines.', 'When treatment without consent is allowed, and how.'],
    ['44(a)', 'Penalty for failure to secure consent', 'Imprisonment of 6 months to 2 years, a fine of P10,000 to P200,000, or both.', 'What follows when no exception applies.']
  ],
  items: [
    ['c1', 'A patient who agreed to treatment last week changes her mind today. She may withdraw her consent.', '5(m)'],
    ['c2', 'Every person, minors included, is presumed to have legal capacity whatever the diagnosis.', '8'],
    ['c3', 'On assessment, a patient cannot understand what the proposed treatment involves, including possible side effects.', '4(g)'],
    ['c4', 'Chemical restraint must stop once the emergency has passed.', '13'],
    ['c5', 'A court convicts a staff member who medicated a calm, capable patient against her will.', '44(a)'],
    ['c6', 'A 10-year-old\u2019s view of the plan is heard and weighed according to age and maturity.', '8'],
    ['c7', 'The internal review board looks at a restraint order again after another 15 days.', '13']
  ] },
{ id: 'info', title: 'Information and records',
  rows: [
    ['5(l)', 'Confidentiality', 'No disclosure to third parties without written consent, with five exceptions: law or court order, consent, life-threatening emergency, suspected child abuse, a case against a professional or worker.', 'Keeping information from other people.'],
    ['5(r)', 'Access to one\u2019s own records', 'The user may see the clinical records unless this would harm the user\u2019s health or put others at risk. A refusal can be contested before the IRB or the CHR.', 'The patient asking for the patient\u2019s own chart.'],
    ['5(s)', 'Information about rights', 'Within 24 hours of admission, in a form and language the user understands.', 'Being told one\u2019s rights, with a time limit.'],
    ['17', 'LGU quarterly report', 'Numbers served, conditions, duration and result of treatment, age, gender, educational attainment and employment, without identities.', 'Group data sent to the Council through the DOH.'],
    ['19(c)', 'Information about the treatment plan', 'The facility gives every user complete information on the plan of treatment.', 'About the treatment, as a duty of the facility.']
  ],
  items: [
    ['i1', 'A patient asks to read her own chart. The attending may refuse only if reading it would cause harm.', '5(r)'],
    ['i2', 'A court of competent jurisdiction orders the release of a treatment record.', '5(l)'],
    ['i3', 'On the day of admission, a nurse explains the patient\u2019s rights in Ilocano.', '5(s)'],
    ['i4', 'A city health office sends its figures on patients served every three months, with no names.', '17'],
    ['i5', 'The hospital gives a newly admitted patient complete information on the planned treatment.', '19(c)'],
    ['i6', 'An employer phones to ask whether an employee was admitted. The clerk does not confirm it.', '5(l)'],
    ['i7', 'A patient contests before the CHR a decision to withhold her records.', '5(r)']
  ] },
{ id: 'oversight', title: 'Who reviews, who investigates',
  rows: [
    ['12', 'Internal review board', 'Created by each facility. Reviews, monitors and audits treatment, confinement and restraint, inspects, investigates and remedies.', 'Belongs to the facility.'],
    ['31', 'Duties of the Commission on Human Rights', 'Complaint mechanisms, inspection, investigation of all involuntary cases, and a focal commissioner for mental health.', 'What the CHR must do.'],
    ['32', 'Investigative role of the CHR', 'Limited to violations of human rights involving civil and political rights.', 'How far the CHR\u2019s investigations go.'],
    ['33', 'Complaint and investigation', 'The DOH, CHR and DOJ all receive complaints and start investigation and action. The CHR may file a complaint on its own initiative.', 'Three agencies that take complaints.'],
    ['39', 'Philippine Council for Mental Health', 'Policy-making, planning, coordinating and advisory body attached to the DOH, overseeing how the Act is carried out.', 'National policy, not individual cases.']
  ],
  items: [
    ['o1', 'A board within the hospital audits every case of restraint.', '12'],
    ['o2', 'A focal commissioner for mental health is appointed.', '31'],
    ['o3', 'Investigations are limited to human rights violations involving civil and political rights.', '32'],
    ['o4', 'The Department of Justice is one of the agencies that must receive complaints of abuse in mental health care.', '33'],
    ['o5', 'A policy-making and coordinating body attached to the DOH oversees how the Act is carried out.', '39'],
    ['o6', 'One seat goes to a nominee of an accredited organization of service users and their families, beside a DOH and a CHR representative.', '12']
  ] },
{ id: 'schools', title: 'Schools and workplaces',
  rows: [
    ['23', 'Integration into the educational system', 'Age-appropriate content at all levels. Psychiatry and neurology are required subjects in medical and allied health courses.', 'What is taught.'],
    ['24', 'Promotion in educational institutions', 'Each institution writes policies and programs for students and employees, and has a complement of mental health professionals.', 'What the school itself must do.'],
    ['25', 'Workplace promotion and policies', 'Employers raise awareness, correct stigma and discrimination, support those at risk and help with access to treatment.', 'What the employer must do.'],
    ['34', 'DepEd, CHED and TESDA', 'Guidelines and standards for school programs, content in the curriculum, and strategies for well-being.', 'What the education agencies must do.'],
    ['35', 'DOLE and CSC', 'Guidelines and standards for workplace programs, and policies on stigma and discrimination.', 'What the labor and civil service agencies must do.']
  ],
  items: [
    ['s1', 'Psychiatry and neurology are required subjects in a nursing course.', '23'],
    ['s2', 'A university writes its own program for students and employees at risk, with a referral route.', '24'],
    ['s3', 'A company adopts a policy that corrects stigma and helps staff reach treatment.', '25'],
    ['s4', 'Government agencies issue standards for evidence-based mental health programs at work.', '35'],
    ['s5', 'Government agencies set guidelines for evidence-based, age-appropriate programs in schools.', '34'],
    ['s6', 'A private college must itself have mental health professionals on hand.', '24']
  ] },
{ id: 'care', title: 'Where care is given',
  rows: [
    ['15', 'Services at the community level', 'Primary mental health services are part of basic health services, down to the barangay. Each LGU and academic institution creates a program.', 'Mental health inside ordinary primary care.'],
    ['16', 'Community-based facilities', 'Funded by the DOH in provinces, cities and clusters of municipalities, with professionals, trained BHWs and volunteer family members.', 'A separate facility in the community.'],
    ['18', 'Regional, provincial and tertiary hospitals', 'Short-term inpatient care, partial hospital care, outpatient, home care, coordination with drug rehabilitation, and referral. Covers private hospitals too.', 'The services a hospital must offer.'],
    ['38', 'Upgrading local hospitals and facilities', 'LGUs establish or upgrade facilities when data show the need. Isolated and depressed areas get the same access, for example by home visits or mobile clinics.', 'LGU facilities and hard-to-reach areas.']
  ],
  items: [
    ['l1', 'The DOH funds a facility for a cluster of municipalities, staffed with trained barangay health workers and volunteer family members.', '16'],
    ['l2', 'A private tertiary hospital must offer partial hospital care.', '18'],
    ['l3', 'A mobile clinic reaches a geographically isolated island.', '38'],
    ['l4', 'Mental health becomes part of basic health services at the barangay level.', '15'],
    ['l5', 'A provincial hospital arranges home care for a patient with no immediate family.', '18'],
    ['l6', 'An LGU upgrades its hospital after the local health office presents data showing the need.', '38']
  ] },
{ id: 'training', title: 'Training',
  rows: [
    ['7(b)', 'Right to professional development', 'Mental health professionals have the right to take part in a continuous professional development program.', 'A right of the professional.'],
    ['26', 'Capacity building of professionals and workers', 'Training for evidence-based, gender-sensitive, culturally appropriate and rights-oriented services, with emphasis on community and public health.', 'What mental health staff must undergo.'],
    ['27', 'Capacity building of BHWs', 'LGUs, with DOH technical assistance, train barangay health workers and volunteers in mental health promotion.', 'For barangay health workers.'],
    ['30(l)', 'Human rights training', 'The DOH ensures that all health workers undergo human rights training.', 'All health workers, on human rights.'],
    ['37(c)', 'LGU training programs', 'LGUs set up training programs to build the capacity of mental health service providers at their level.', 'A duty of the LGU, for its service providers.']
  ],
  items: [
    ['t1', 'Barangay health workers are trained in mental health promotion.', '27'],
    ['t2', 'All health workers, whatever their field, undergo human rights training.', '30(l)'],
    ['t3', 'A psychiatrist asks to join a continuing professional development program, and the Act calls this her right.', '7(b)'],
    ['t4', 'Among its listed duties, a city government must set up training programs for its mental health service providers.', '37(c)'],
    ['t5', 'Mental health professionals and workers undergo reorientation in gender-sensitive, culturally appropriate care, with emphasis on public health.', '26']
  ] },
{ id: 'substance', title: 'Substance use',
  rows: [
    ['4(a)', 'Addiction', 'A primary chronic relapsing disease of brain reward, motivation, memory and related circuitry.', 'Defines the condition.'],
    ['4(f)', 'Drug rehabilitation', 'Medical or psychotherapeutic treatment of dependency on psychoactive substances. It may also apply to gambling, internet and sexual addictions.', 'Defines the treatment.'],
    ['18(e)', 'Coordination with rehabilitation centers', 'Regional, provincial and tertiary hospitals coordinate with drug rehabilitation centers on care.', 'Hospital and rehabilitation center working together.'],
    ['20', 'Drug screening services', 'Each local health care facility must be capable of conducting drug screening.', 'Screening at the local facility.'],
    ['43', 'Persons under RA 9165', 'Those who avail of voluntary submission, or are charged, are examined for mental health conditions and covered by this Act if one is found.', 'Where the drug law and this Act meet.']
  ],
  items: [
    ['d1', 'A rural health unit must be able to do drug screening.', '20'],
    ['d2', 'A person charged under RA 9165 is examined for mental health conditions.', '43'],
    ['d3', '\u201cPrimary chronic relapsing disease of brain reward, motivation, memory\u201d', '4(a)'],
    ['d4', 'The process may also be applied to diagnosed gambling or internet addiction.', '4(f)'],
    ['d5', 'A regional hospital coordinates with a rehabilitation center on a patient\u2019s care.', '18(e)']
  ] },
{ id: 'agencies', title: 'DOH, Council, DSWD and LGUs',
  rows: [
    ['30', 'Department of Health', 'National mental health program, licensing and monitoring of facilities, mental health data, insurance packages with PhilHealth, IRB rules.', 'Runs the program and regulates facilities.'],
    ['36', 'Department of Social Welfare and Development', 'Referral, housing, counselling, therapy and livelihood training, and psychosocial support in disasters.', 'Social welfare and disasters.'],
    ['37', 'Local government units', 'Local ordinance and policy, services in primary care, deinstitutionalization, facilities, and housing, training and benefits where independent living is not available.', 'Local policy and services.'],
    ['40', 'Philippine Council for Mental Health', 'National multi-sectoral strategic plan, monitoring of the IRR and the plan, coordination and joint budgeting among agencies.', 'Plans, monitors and coordinates.']
  ],
  items: [
    ['a1', 'An agency licenses, monitors and assesses all mental health facilities.', '30'],
    ['a2', 'A municipality passes a local ordinance on mental health.', '37'],
    ['a3', 'After a typhoon, an agency works with the LGUs and the DOH on psychosocial support.', '36'],
    ['a4', 'An agency coordinates with PhilHealth so that packages match those for physical disorders of comparable impact.', '30'],
    ['a5', 'A body develops and periodically updates the national multi-sectoral strategic plan.', '40'],
    ['a6', 'Where independent living is not available, housing and disability or pension benefits are provided or facilitated.', '37'],
    ['a7', 'A body carries out mid-term assessments of whether the Act is meeting its objectives.', '40']
  ] },
{ id: 'numbers', title: 'Time limits',
  rows: [
    ['5(s)', '24 hours', 'Rights are explained within 24 hours of admission.', 'Counted from admission.'],
    ['13(c)', '15 days', 'The IRB reviews an order within 15 days, then every 15 days while treatment or restraint continues.', 'Counted from the order.'],
    ['17', 'Every quarter', 'LGUs report to the Council through the DOH.', 'Routine reporting.'],
    ['41', '30 days and 3 years', 'Members from academe, private sector and NGOs are appointed within 30 days of effectivity and serve three years.', 'About Council members.'],
    ['46', '120 days', 'The IRR is to be issued within 120 days of effectivity.', 'About the rules themselves.']
  ],
  items: [
    ['n1', 'The clock starts at admission, and rights must be explained before it runs out.', '5(s)'],
    ['n2', 'The clock starts when the attending mental health professional issues the order.', '13(c)'],
    ['n3', 'A report goes to the Council through the DOH four times a year.', '17'],
    ['n4', 'An NGO representative serves a three-year term.', '41'],
    ['n5', 'The implementing rules were due 120 days after the Act took effect.', '46']
  ] }
];
