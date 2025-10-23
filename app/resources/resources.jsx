export const caseStudies = [
  {
    id: 'lightweight-fixture',
    title: 'Lightweight Assembly Fixture — Aerospace Supplier',
    industry: 'Aerospace',
    date: '2024-03-18',
    authors: ['Galactic Engineering Team'],
    summary: 'A 40% mass reduction on an assembly fixture using SLS nylon while maintaining form, fit and function. Resulted in lower operator fatigue and faster cycle times.',
    challenge: 'The customer had heavy machined nylon fixtures that caused operator fatigue and were expensive to rework between design iterations.',
    solution: 'Designed a topology-optimized fixture using lattice infill and produced it in SLS nylon with reinforced ribs at load points. Consolidated multiple parts into a single printed assembly.',
    results: [
      'Mass reduced by 40%',
      'Takt time improved by 12% due to ergonomic design',
      'Fixture lifetime extended through improved material selection',
    ],
    images: [
      '/case-studies/lightweight-fixture/1.jpg',
      '/case-studies/lightweight-fixture/2.jpg'
    ],
    pdf: '/case-studies/lightweight-fixture/case-study.pdf',
    tags: ['SLS','Fixtures','Aerospace','DfAM']
  },
  {
    id: 'conformal-cooling-insert',
    title: 'Conformal Cooling Insert — Injection Molding Cycle Reduction',
    industry: 'Industrial',
    date: '2024-02-08',
    authors: ['Galactic Thermal Team'],
    summary: 'Metal AM insert with conformal cooling channels reduced cooling time by 42% and improved part quality for a high-volume molding customer.',
    challenge: 'Long cycle times and hotspots in injection-molded parts were causing quality rejects and throughput issues.',
    solution: 'Engineered a stainless steel insert with optimized conformal channels using topology optimization and metal AM, integrated into the existing tool with minimal tooling change.',
    results: [
      'Cooling time reduced by 42%',
      'Part warpage reduced, lowering scrap rate by 18%',
      'Higher overall equipment effectiveness (OEE) for the tool line'
    ],
    images: ['/case-studies/conformal-cooling/1.jpg'],
    pdf: '/case-studies/conformal-cooling/case-study.pdf',
    tags: ['Metal AM','Thermal','Injection Molding']
  },
  {
    id: 'medical-drill-guide',
    title: 'Patient-Specific Orthopedic Drill Guide',
    industry: 'Medical',
    date: '2024-01-22',
    authors: ['Galactic Medical Team', 'Dr. R. Patel'],
    summary: 'Patient-specific surgical guide improved placement accuracy and reduced OR setup time by 25% for spinal procedures.',
    challenge: 'Surgeons needed precise, sterilizable guides that matched patient anatomy and could be produced quickly for scheduled procedures.',
    solution: 'Used CT-scan data to produce sterilizable, biocompatible guides with tight tolerances and supplied validation paperwork and sterilization recommendations.',
    results: [
      'Placement accuracy improved',
      'OR setup and procedure time reduced by 25%',
      'High clinician satisfaction in user testing'
    ],
    images: ['/case-studies/medical-drill-guide/1.jpg','/case-studies/medical-drill-guide/2.jpg'],
    pdf: '/case-studies/medical-drill-guide/case-study.pdf',
    tags: ['Medical','Biocompatible','Surgical']
  },
  {
    id: 'drone-bracket',
    title: 'High-Stiffness Drone Bracket — Defence Contractor',
    industry: 'Defence',
    date: '2023-12-14',
    authors: ['Galactic Materials Team'],
    summary: 'Carbon-filled nylon bracket replaced CNC aluminum delivering a 28% weight reduction and 35% cost savings in low-volume production.',
    challenge: 'Legacy CNC parts were heavy and costly at low volumes; rapid iteration was required during testing.',
    solution: 'Engineered a reinforced lattice design and qualified carbon-filled nylon for field use, including vibration and environmental testing.',
    results: ['Weight reduced by 28%','Cost reduced by 35%','Passed MIL-style vibration tests'],
    images: ['/case-studies/drone-bracket/1.jpg'],
    pdf: '/case-studies/drone-bracket/case-study.pdf',
    tags: ['Nylon','Defence','Lightweight']
  },
  {
    id: 'electronics-enclosure',
    title: 'Electronics Enclosure: Rapid Proto-to-Production',
    industry: 'Consumer Electronics',
    date: '2023-11-05',
    authors: ['Galactic Product Team'],
    summary: 'Reduced time-to-market by 60% using rapid iterations and production-ready SLS and FDM enclosures with EMI considerations.',
    challenge: 'Multiple redesign cycles for fit and EMI shielding delayed product release.',
    solution: 'Combined high-detail SLA prototypes for fit checks and SLS/FDM for functional enclosures, including conductive coatings and gaskets.',
    results: ['Time-to-market reduced by 60%','Improved EMI performance in final assemblies'],
    images: ['/case-studies/electronics-enclosure/1.jpg'],
    pdf: '/case-studies/electronics-enclosure/case-study.pdf',
    tags: ['Electronics','Prototyping','EMI']
  },
  {
    id: 'spare-part-on-demand',
    title: 'Spare Part On‑Demand — Heavy Equipment',
    industry: 'Automotive / Industrial',
    date: '2023-10-20',
    authors: ['Galactic Supply Team'],
    summary: 'Digitized spare-part inventory and on-demand printing reduced downtime and inventory carrying costs.',
    challenge: 'Long lead times for spare parts were increasing equipment downtime and inventory costs.',
    solution: 'Reverse-engineered legacy parts, validated critical tolerances, and implemented a digital inventory with print-on-demand processes and QA checks.',
    results: ['Downtime reduced by 40%','Inventory carrying costs reduced','Faster spare delivery times for remote sites'],
    images: ['/case-studies/spare-part/1.jpg'],
    pdf: '/case-studies/spare-part/case-study.pdf',
    tags: ['Spare Parts','Reverse Engineering','Supply Chain']
  }
]
export default caseStudies;
