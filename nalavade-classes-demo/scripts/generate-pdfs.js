const fs = require("fs");
const path = require("path");

const outDir = path.join(__dirname, "..", "public", "resources");
fs.mkdirSync(outDir, { recursive: true });

function escapePdfText(str) {
  return str.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function createSimplePdf({ title, subtitle, subject, batch, sections }) {
  const lines = [];
  lines.push("BT");
  lines.push("/F2 18 Tf");
  lines.push("50 760 Td");
  lines.push(`(${escapePdfText("NALAVADE CLASSES - SATARA (SINCE 1990)")}) Tj`);
  lines.push("/F1 10 Tf");
  lines.push("0 -16 Td");
  lines.push(`(${escapePdfText("'Creates Curiosity to Learn' | www.nalavadeclasses.in | +91 7709799996")}) Tj`);
  lines.push("0 -24 Td");
  lines.push("/F2 15 Tf");
  lines.push(`(${escapePdfText(title)}) Tj`);
  lines.push("0 -18 Td");
  lines.push("/F1 11 Tf");
  lines.push(`(${escapePdfText(subtitle)}) Tj`);
  lines.push("0 -16 Td");
  lines.push(`(${escapePdfText(`Subject: ${subject}   |   Batch: ${batch}   |   Demo Study Resource`)}) Tj`);
  lines.push("0 -14 Td");
  lines.push(`(${escapePdfText("--------------------------------------------------------------------------")}) Tj`);

  let yOffset = 656;
  for (const sec of sections) {
    lines.push("0 -22 Td");
    yOffset -= 22;
    lines.push("/F2 12 Tf");
    lines.push(`(${escapePdfText(sec.heading)}) Tj`);
    lines.push("/F1 10 Tf");
    for (const item of sec.items) {
      lines.push("0 -15 Td");
      yOffset -= 15;
      if (yOffset < 70) break;
      lines.push(`(${escapePdfText("• " + item)}) Tj`);
    }
    if (yOffset < 70) break;
  }

  lines.push("0 -28 Td");
  lines.push("/F1 9 Tf");
  lines.push(`(${escapePdfText("Note: This is a sample demo PDF generated for the Nalavade Classes Student Portal preview.")}) Tj`);
  lines.push("ET");

  const streamContent = lines.join("\n");
  const objects = [];
  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj");
  objects.push("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj");
  objects.push(
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj"
  );
  objects.push(
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf8")} >>\nstream\n${streamContent}\nendstream\nendobj`
  );
  objects.push("5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj");
  objects.push("6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj");

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj + "\n";
  }
  const xrefPos = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  return pdf;
}

const docs = [
  {
    file: "jee-physics-kinematics-formula-sheet.pdf",
    title: "Kinematics & Laws of Motion - Formula Sheet",
    subtitle: "Quick revision sheet for IIT-JEE (Main & Advanced) aspirants",
    subject: "Physics",
    batch: "JEE 2026-27",
    sections: [
      {
        heading: "1. Equations of Uniformly Accelerated Motion",
        items: [
          "v = u + at",
          "s = ut + 1/2 a t^2",
          "v^2 = u^2 + 2as",
          "s_n = u + (a/2)(2n - 1)",
        ],
      },
      {
        heading: "2. Projectile Motion",
        items: [
          "Time of Flight: T = (2u sin(theta)) / g",
          "Maximum Height: H = (u^2 sin^2(theta)) / (2g)",
          "Horizontal Range: R = (u^2 sin(2*theta)) / g",
          "Trajectory: y = x tan(theta) - (g x^2) / (2 u^2 cos^2(theta))",
        ],
      },
      {
        heading: "3. Newton's Laws & Friction",
        items: [
          "Second Law: F_net = dp/dt = m * a",
          "Static Friction: f_s <= mu_s * N",
          "Kinetic Friction: f_k = mu_k * N",
          "Centripetal Force: F_c = (m v^2) / r",
        ],
      },
      {
        heading: "4. Practice Problems",
        items: [
          "Q1. A stone is thrown vertically upward at 20 m/s. Find max height (g = 10 m/s^2).",
          "Q2. A 5 kg block rests on a rough surface (mu_s = 0.4). Find min force to move it.",
          "Q3. Prove range is same for projection angles theta and (90 - theta).",
        ],
      },
    ],
  },
  {
    file: "neet-biology-cell-division-notes.pdf",
    title: "Cell Cycle & Cell Division - Summary Notes",
    subtitle: "High-yield NCERT-aligned revision notes for NEET-UG",
    subject: "Biology",
    batch: "NEET 2026-27",
    sections: [
      {
        heading: "1. Phases of Cell Cycle",
        items: [
          "Interphase (95% duration): G1 phase, S phase (DNA replication), G2 phase.",
          "M Phase: Karyokinesis (nuclear division) and Cytokinesis (cytoplasm division).",
          "G0 (Quiescent stage): Metabolically active cells that do not divide.",
        ],
      },
      {
        heading: "2. Mitosis (Equational Division)",
        items: [
          "Prophase: Chromatin condenses; spindle apparatus begins forming.",
          "Metaphase: Chromosomes align clearly at the equatorial plate.",
          "Anaphase: Centromeres split; sister chromatids move to opposite poles.",
          "Telophase: Nuclear envelope reforms around daughter nuclei.",
        ],
      },
      {
        heading: "3. Meiosis I - Prophase I Sub-stages",
        items: [
          "Leptotene: Compaction of chromosomes.",
          "Zygotene: Synapsis forms synaptonemal complex (bivalents/tetrads).",
          "Pachytene: Crossing over occurs via recombinase enzyme.",
          "Diplotene & Diakinesis: Chiasmata formation and terminalisation.",
        ],
      },
      {
        heading: "4. NEET Previous Year Focus Points",
        items: [
          "Centriole duplicates in cytoplasm during S-phase in animal cells.",
          "Best stage to study chromosome morphology: Metaphase.",
          "Recombination nodules appear during Pachytene of Prophase I.",
        ],
      },
    ],
  },
  {
    file: "mhtcet-chemistry-organic-reactions.pdf",
    title: "Organic Chemistry - Named Reactions Cheat Sheet",
    subtitle: "Essential reaction mechanisms for MHT-CET & Board Exams",
    subject: "Chemistry",
    batch: "MHT-CET 2026-27",
    sections: [
      {
        heading: "1. Important Named Reactions",
        items: [
          "Wurtz Reaction: 2 R-X + 2 Na (dry ether) -> R-R + 2 NaX",
          "Sandmeyer Reaction: Ar-N2+ Cl- + CuCl/HCl -> Ar-Cl + N2",
          "Kolbe's Reaction: Phenol + NaOH + CO2 (acidify) -> Salicylic acid",
          "Reimer-Tiemann Reaction: Phenol + CHCl3 + aq. NaOH -> Salicylaldehyde",
        ],
      },
      {
        heading: "2. Aldehydes & Ketones",
        items: [
          "Aldol Condensation: Requires alpha-hydrogen with dilute NaOH.",
          "Cannizzaro Reaction: No alpha-hydrogen with concentrated NaOH.",
          "Tollens' Test: Aldehydes give silver mirror; ketones do not.",
          "Fehling's Test: Aliphatic aldehydes give reddish-brown precipitate.",
        ],
      },
      {
        heading: "3. Quick Memory Tips",
        items: [
          "Lucas Test order of reactivity: 3 deg > 2 deg > 1 deg alcohol.",
          "Acidity: Carboxylic acids > Phenols > Alcohols > Water (for phenol).",
          "Always balance stoichiometry and check reagents in CET MCQs.",
        ],
      },
    ],
  },
  {
    file: "jee-maths-calculus-practice-set.pdf",
    title: "Differential & Integral Calculus - Practice Set",
    subtitle: "20 curated problems with hints for Class 12 & JEE Main",
    subject: "Mathematics",
    batch: "JEE 2026-27",
    sections: [
      {
        heading: "1. Key Standard Derivatives",
        items: [
          "d/dx(x^n) = n x^(n-1)",
          "d/dx(sin x) = cos x   |   d/dx(cos x) = -sin x",
          "d/dx(e^x) = e^x   |   d/dx(ln x) = 1/x",
          "d/dx(tan^-1 x) = 1 / (1 + x^2)",
        ],
      },
      {
        heading: "2. Standard Integration Results",
        items: [
          "Integral(x^n dx) = x^(n+1)/(n+1) + C  (n != -1)",
          "Integral(1/x dx) = ln|x| + C",
          "Integral(e^x [f(x) + f'(x)] dx) = e^x f(x) + C",
          "King Property: Int_a^b f(x)dx = Int_a^b f(a + b - x)dx",
        ],
      },
      {
        heading: "3. Selected Practice Questions",
        items: [
          "Q1. Evaluate lim (x->0) (sin 5x) / (tan 3x).",
          "Q2. Find dy/dx if y = x^(sin x).",
          "Q3. Evaluate Int_0^(pi/2) (sin x) / (sin x + cos x) dx.",
          "Q4. Find local maxima and minima of f(x) = x^3 - 6x^2 + 9x + 15.",
        ],
      },
    ],
  },
  {
    file: "ssc-cbse-foundation-maths-science.pdf",
    title: "Class 10 Board Booster - Maths & Science",
    subtitle: "Structured chapter checklist for SSC & CBSE Foundation",
    subject: "Foundation",
    batch: "Class 10 (SSC/CBSE)",
    sections: [
      {
        heading: "1. Mathematics Priority Chapters",
        items: [
          "Quadratic Equations & Arithmetic Progression",
          "Trigonometry Identities & Heights and Distances",
          "Triangles (Similarity Theorems) & Circles",
          "Surface Areas, Volumes & Statistics",
        ],
      },
      {
        heading: "2. Science Priority Chapters",
        items: [
          "Chemical Reactions, Acids-Bases-Salts & Carbon Compounds",
          "Light: Reflection, Refraction & Human Eye",
          "Electricity (Ohm's Law, Circuits) & Magnetic Effects",
          "Life Processes, Control & Coordination, Heredity",
        ],
      },
      {
        heading: "3. Weekly Study Plan Tip",
        items: [
          "Revise formulas for 20 minutes every morning before school.",
          "Solve 1 full board sample paper every Sunday under timed conditions.",
          "Ask doubts immediately during Nalavade Classes doubt-solving hours.",
        ],
      },
    ],
  },
];

for (const doc of docs) {
  const content = createSimplePdf(doc);
  fs.writeFileSync(path.join(outDir, doc.file), content, "binary");
  console.log("Generated:", doc.file);
}
