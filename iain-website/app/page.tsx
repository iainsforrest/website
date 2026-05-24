const publications = [
  {
    title: 'Machine learning–based penetrance of genetic variants',
    journal: 'Science (2025)',
    description:
      'Large-scale EHR and exome analysis to estimate variant penetrance and refine probabilistic precision medicine.',
    link: 'https://www.science.org/doi/10.1126/science.adm7066',
  },
  {
    title: 'Machine learning-based marker for coronary artery disease',
    journal: 'The Lancet (2023)',
    description:
      'Developed an ML-derived quantitative biomarker using routine clinical data to identify underdiagnosed coronary artery disease.',
    link: 'https://doi.org/10.1016/S0140-6736(22)02079-7',
  },
  {
    title: 'A machine learning model identifies patients in need of autoimmune disease testing using electronic health records',
    journal: 'Nature Communications (2023)',
    description:
      'EHR-based ML model for early autoimmune disease detection using routine clinical data.',
    link: 'https://doi.org/10.1038/s41467-023-37996-7',
  },
  {
    title: 'Cholesterol contributes to risk, severity, and machine learning-driven diagnosis of Lyme disease',
    journal: 'Clinical Infectious Diseases (2023)',
    description:
      'Integrated biomarkers and ML approaches to study Lyme disease diagnosis and pathophysiology.',
    link: 'https://doi.org/10.1093/cid/ciad307',
  },
];

const themes = [
  {
    title: 'Probabilistic Precision Medicine',
    description:
      'Interpretable AI frameworks that integrate EHR, genomics, and longitudinal phenotyping to estimate individualized disease risk.',
  },
  {
    title: 'Machine Learning from Routine Clinical Data',
    description:
      'Using common laboratory values, vitals, and demographics to derive scalable ML biomarkers and disease trajectories.',
  },
  {
    title: 'Precision Medicine for Adverse Drug Reactions',
    description:
      'Early detection and risk stratification of immune-mediated drug toxicities, including heparin-induced thrombocytopenia.',
  },
];

export default function Page() {
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <div>
            <h1>Iain S. Forrest, MD–PhD</h1>
            <p className="lead">
              Physician–scientist developing interpretable machine learning and probabilistic precision medicine approaches using electronic health record and genomic data.
            </p>
            <div className="meta">
              <div>Internal Medicine – Physician Scientist Pathway</div>
              <div>Johns Hopkins Bayview Medical Center</div>
              <div>iforres3@jh.edu</div>
            </div>
          </div>

          <div>
            <div className="button-row">
              <a className="button primary" href="mailto:iforres3@jh.edu">
                Contact
              </a>
              <a className="button" href="https://pubmed.ncbi.nlm.nih.gov/?term=Forrest%20IS" target="_blank" rel="noreferrer">
                PubMed
              </a>
              <a className="button" href="https://scholar.google.com" target="_blank" rel="noreferrer">
                Google Scholar
              </a>
              <a className="button" href="https://www.linkedin.com" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
            <p className="lead" style={{ marginTop: '18px' }}>
              Open to trainee and collaborator inquiries in machine learning, OMOP/OHDSI, clinical genomics, and precision medicine.
            </p>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <section className="section">
            <h2>Research Vision</h2>
            <div className="grid-2">
              <div className="card">
                <p>
                  My research focuses on developing scalable, interpretable artificial intelligence methods for precision medicine using large-scale electronic health record and genomic datasets.
                </p>
              </div>
              <div className="card soft">
                <p>
                  Current work spans probabilistic disease modeling, ML-derived biomarkers, longitudinal disease trajectories, and individualized risk prediction across internal medicine and genetics.
                </p>
              </div>
            </div>
          </section>

          <section className="section">
            <h2>Featured Research Themes</h2>
            <div className="grid-3">
              {themes.map((theme) => (
                <div className="card" key={theme.title}>
                  <h3>{theme.title}</h3>
                  <p>{theme.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="section">
            <h2>Selected Publications</h2>
            {publications.map((pub) => (
              <article className="pub" key={pub.title}>
                <h3>
                  <a href={pub.link} target="_blank" rel="noreferrer">
                    {pub.title}
                  </a>
                </h3>
                <div className="journal">{pub.journal}</div>
                <div className="desc">{pub.description}</div>
              </article>
            ))}
          </section>

          <section className="section">
            <h2>Current Projects</h2>
            <div className="card soft">
              <ul className="list">
                <li>Machine learning–based early detection of heparin-induced thrombocytopenia using OMOP/EHR data.</li>
                <li>Probabilistic penetrance modeling integrating EHR phenotypes and exome sequencing.</li>
                <li>ML-driven treatment personalization and adverse drug reaction prediction.</li>
                <li>Disease-spectrum modeling using routine clinical measurements.</li>
              </ul>
            </div>
          </section>

          <section className="section">
            <h2>Prospective Trainees & Collaborators</h2>
            <div className="card">
              <p>
                I welcome motivated students and collaborators interested in machine learning, EHR analytics, OMOP/OHDSI, clinical genomics, probabilistic modeling, and precision medicine.
              </p>
              <p>
                Current opportunities include projects in adverse drug reactions, disease-spectrum modeling, and interpretable AI for clinical decision-making.
              </p>
            </div>
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>© 2026 Iain S. Forrest, MD–PhD</div>
          <div>Johns Hopkins Bayview Medical Center</div>
        </div>
      </footer>
    </>
  );
}
