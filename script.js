const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

document.querySelectorAll('.nav-links a').forEach((link) => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const stoneCase = document.querySelector('#case-stone');
if (stoneCase) {
  stoneCase.innerHTML = `<button class="case-study-toggle" type="button" aria-expanded="false" aria-controls="case-stone-details"><span class="case-artifact case-artifact-stone"><img src="assets/case-study-02/stone-perspective.jpg" alt="Dimensioned countertop perspective drawing" /><span class="artifact-label mono">02 / STONE &amp; SURFACE CONSTRUCTION</span><span class="artifact-caption mono">PROJECT VISUALIZATION / SANITIZED</span></span><span class="case-study-intro"><span class="case-number mono">CASE STUDY / 02</span><span class="case-study-title">Countertop Documentation &amp;<br>Material Planning</span><span class="case-study-summary">Dimensions translated into project visualization, fabrication information, slab planning, and estimating support.</span><span class="case-study-role mono">LORY-MAE SILLONAR<br>PROJECT COORDINATOR / ESTIMATING SUPPORT</span><span class="case-study-open mono">VIEW CASE <i>↓</i></span></span></button><div class="case-study-details stone-case-details" id="case-stone-details" aria-hidden="true"><section class="stone-case-intro"><span class="mono">STONE &amp; SURFACE CONSTRUCTION</span><p>Project dimensions move through a practical documentation chain: visualize the scope, clarify fabrication information, plan material components, and translate the work into a structured estimate.</p></section><section class="stone-section"><div class="stone-section-head"><span class="stone-section-label mono">01 — PROJECT VISUALIZATION</span><div><h3>From dimensions to a buildable picture.</h3><p>3D project views were used to communicate the countertop configuration, dimensions, openings, edge conditions, legs, and other project requirements before fabrication.</p></div></div></section><section class="stone-section"><div class="stone-section-head"><span class="stone-section-label mono">02 — DIMENSIONED DOCUMENTATION</span><div><h3>Turning the model into fabrication information.</h3><p>Dimensioned views documented countertop sizes and relevant fabrication details, including legs, fascia, returns, miters, edges, and sink/cooktop locations.</p></div></div></section><section class="stone-section"><div class="stone-section-head"><span class="stone-section-label mono">03 — SLAB PLANNING</span><div><h3>Planning components within the available material.</h3><p>Individual countertop components were organized within the slab dimensions to support material planning and fabrication preparation.</p></div></div></section><section class="stone-section"><div class="stone-section-head"><span class="stone-section-label mono">04 — ESTIMATING SUPPORT</span><div><h3>Connecting quantities to project cost.</h3><p>Project dimensions were translated into measurable quantities for estimating: stone supply by square meter, fabrication and installation by linear meter, with logistics considered separately.</p></div></div></section><section class="stone-artifacts"><div class="stone-artifacts-heading"><span class="mono">PROJECT ARTIFACTS</span><p>Original project drawings retain their historical watermarks. Select an artifact to enlarge.</p></div><div class="stone-evidence-grid"><figure class="stone-evidence stone-visual"><button class="lightbox-trigger" type="button" data-image="assets/case-study-02/stone-perspective.jpg" data-description="Dimensioned 3D countertop perspective drawing" aria-label="Open project visualization"><img src="assets/case-study-02/stone-perspective.jpg" alt="Dimensioned 3D countertop perspective drawing" /></button><figcaption><span class="mono">01 / PROJECT VISUALIZATION</span><b>3D Perspective Drawing</b></figcaption></figure><figure class="stone-evidence stone-documentation"><div class="stone-doc-grid"><button class="lightbox-trigger" type="button" data-image="assets/case-study-02/dimensioned-elevation.jpg" data-description="Dimensioned countertop elevation drawing" aria-label="Open dimensioned elevation"><img src="assets/case-study-02/dimensioned-elevation.jpg" alt="Dimensioned countertop elevation drawing" /></button><button class="lightbox-trigger" type="button" data-image="assets/case-study-02/fabrication-detail.png" data-description="Countertop fabrication detail drawing" aria-label="Open fabrication detail"><img src="assets/case-study-02/fabrication-detail.png" alt="Countertop fabrication detail drawing" /></button></div><figcaption><span class="mono">02 / DIMENSIONED DOCUMENTATION</span><b>Plan, Elevation &amp; Fabrication Details</b></figcaption></figure><figure class="stone-evidence stone-slab"><button class="lightbox-trigger" type="button" data-image="assets/case-study-02/slab-layout.png" data-description="Slab component layout" aria-label="Open slab planning layout"><img src="assets/case-study-02/slab-layout.png" alt="Slab component layout" /></button><figcaption><span class="mono">03 / SLAB PLANNING</span><b>Component Layout Within Slab</b></figcaption></figure><figure class="stone-evidence stone-estimate"><button class="lightbox-trigger" type="button" data-image="assets/case-study-02/sanitized-stone-project-estimate.png" data-description="Sanitized stone project estimate worksheet" aria-label="Open sanitized project estimate"><img src="assets/case-study-02/sanitized-stone-project-estimate.png" alt="Sanitized stone project estimate worksheet" /></button><figcaption><span class="mono">04 / ESTIMATING SUPPORT</span><b>Sanitized Stone Project Estimate</b></figcaption><div class="estimate-method"><div><b>Stone Supply</b><p>Dimensions → Area (m²) → Rate/m²</p></div><div><b>Fabrication</b><p>Required fabrication → Linear meters → Rate/LM</p></div><div><b>Installation</b><p>Installation scope → Linear meters → Rate/LM</p></div><div><b>Logistics</b><p>Distance + estimated work duration → Mobilization &amp; accommodation</p></div></div><p class="estimate-disclosure">Portfolio reconstruction: This estimating worksheet was recreated for portfolio purposes based on the estimating workflow used during prior professional experience. Rates and identifying information are illustrative and do not represent former-employer pricing.</p></figure></div><div class="stone-end-flow">Dimensions → Visualization → Fabrication Details → Slab Planning → Estimate</div></section></div>`;
}

// Case Study 02 uses an editorial cover; evidence appears with the related workflow step.
if (stoneCase) {
  stoneCase.innerHTML = `
    <button class="case-study-toggle" type="button" aria-expanded="false" aria-controls="case-stone-details">
      <span class="case-artifact case-artifact-stone stone-cover">
        <span class="artifact-label mono">02 / STONE &amp; SURFACE CONSTRUCTION</span>
        <span class="stone-cover-map" aria-hidden="true"><i></i><i></i><i></i><b>DIMENSIONS → DETAILS<br>→ SLAB PLAN</b></span>
        <span class="artifact-caption mono">COUNTERTOP DOCUMENTATION / MATERIAL PLANNING</span>
      </span>
      <span class="case-study-intro">
        <span class="case-number mono">CASE STUDY / 02</span>
        <span class="case-study-title">Countertop Documentation &amp;<br>Material Planning</span>
        <span class="case-study-summary">Dimensions translated into project visualization, fabrication information, slab planning, and estimating support.</span>
        <span class="case-study-role mono">LORY-MAE SILLONAR<br>PROJECT COORDINATOR / ESTIMATING SUPPORT</span>
        <span class="case-study-open mono">VIEW CASE <i>↓</i></span>
      </span>
    </button>
    <div class="case-study-details stone-case-details" id="case-stone-details" aria-hidden="true">
      <section class="stone-case-intro"><span class="mono">STONE &amp; SURFACE CONSTRUCTION</span><p>Project dimensions move through a practical documentation chain: visualize the scope, clarify fabrication information, plan material components, and translate the work into a structured estimate.</p></section>
      <section class="stone-section">
        <div class="stone-section-head"><span class="stone-section-label mono">01 — PROJECT VISUALIZATION</span><div><h3>From dimensions to a buildable picture.</h3><p>3D project views were used to communicate the countertop configuration, dimensions, openings, edge conditions, legs, and other project requirements before fabrication.</p></div></div>
        <figure class="stone-evidence stone-section-evidence stone-visual"><button class="lightbox-trigger" type="button" data-image="assets/case-study-02/stone-perspective.jpg" data-description="Dimensioned 3D countertop perspective drawing" aria-label="Open project visualization"><img src="assets/case-study-02/stone-perspective.jpg" alt="Dimensioned 3D countertop perspective drawing" /></button><figcaption><span class="mono">01 / PROJECT VISUALIZATION</span><b>3D Perspective Drawing</b></figcaption></figure>
      </section>
      <section class="stone-section">
        <div class="stone-section-head"><span class="stone-section-label mono">02 — DIMENSIONED DOCUMENTATION</span><div><h3>Turning the model into fabrication information.</h3><p>Dimensioned views documented countertop sizes and relevant fabrication details, including legs, fascia, returns, miters, edges, and sink/cooktop locations.</p></div></div>
        <figure class="stone-evidence stone-section-evidence stone-documentation"><div class="stone-doc-grid"><button class="lightbox-trigger" type="button" data-image="assets/case-study-02/dimensioned-elevation.jpg" data-description="Dimensioned countertop elevation drawing" aria-label="Open dimensioned elevation"><img src="assets/case-study-02/dimensioned-elevation.jpg" alt="Dimensioned countertop elevation drawing" /></button><button class="lightbox-trigger" type="button" data-image="assets/case-study-02/fabrication-detail.png" data-description="Countertop fabrication detail drawing" aria-label="Open fabrication detail"><img src="assets/case-study-02/fabrication-detail.png" alt="Countertop fabrication detail drawing" /></button></div><figcaption><span class="mono">02 / DIMENSIONED DOCUMENTATION</span><b>Plan, Elevation &amp; Fabrication Details</b></figcaption></figure>
      </section>
      <section class="stone-section">
        <div class="stone-section-head"><span class="stone-section-label mono">03 — SLAB PLANNING</span><div><h3>Planning components within the available material.</h3><p>Individual countertop components were organized within the slab dimensions to support material planning and fabrication preparation.</p></div></div>
        <figure class="stone-evidence stone-section-evidence stone-slab"><button class="lightbox-trigger" type="button" data-image="assets/case-study-02/slab-layout.png" data-description="Slab component layout" aria-label="Open slab planning layout"><img src="assets/case-study-02/slab-layout.png" alt="Slab component layout" /></button><figcaption><span class="mono">03 / SLAB PLANNING</span><b>Component Layout Within Slab</b></figcaption></figure>
      </section>
      <section class="stone-section">
        <div class="stone-section-head"><span class="stone-section-label mono">04 — ESTIMATING SUPPORT</span><div><h3>Connecting quantities to project cost.</h3><p>Project dimensions were translated into measurable quantities for estimating: stone supply by square meter, fabrication and installation by linear meter, with logistics considered separately.</p></div></div>
        <figure class="stone-evidence stone-section-evidence stone-estimate"><button class="lightbox-trigger" type="button" data-image="assets/case-study-02/sanitized-stone-project-estimate.png" data-description="Sanitized stone project estimate worksheet" aria-label="Open sanitized project estimate"><img src="assets/case-study-02/sanitized-stone-project-estimate.png" alt="Sanitized stone project estimate worksheet" /></button><figcaption><span class="mono">04 / ESTIMATING SUPPORT</span><b>Sanitized Stone Project Estimate</b></figcaption><div class="estimate-method"><div><b>Stone Supply</b><p>Dimensions → Area (m²) → Rate/m²</p></div><div><b>Fabrication</b><p>Required fabrication → Linear meters → Rate/LM</p></div><div><b>Installation</b><p>Installation scope → Linear meters → Rate/LM</p></div><div><b>Logistics</b><p>Distance + estimated work duration → Mobilization &amp; accommodation</p></div></div><p class="estimate-disclosure">Portfolio reconstruction: This estimating worksheet was recreated for portfolio purposes based on the estimating workflow used during prior professional experience. Rates and identifying information are illustrative and do not represent former-employer pricing.</p></figure>
      </section>
      <div class="stone-end-flow">Dimensions → Visualization → Fabrication Details → Slab Planning → Estimate</div>
    </div>`;
}

const caseStudies = document.querySelector('.case-studies');
if (caseStudies && !document.querySelector('#case-billing')) {
  caseStudies.insertAdjacentHTML('beforeend', `
    <article class="case-study case-study-billing" id="case-billing">
      <button class="case-study-toggle" type="button" aria-expanded="false" aria-controls="case-billing-details">
        <span class="case-artifact billing-cover">
          <span class="artifact-label mono">04 / CONSTRUCTION BILLING / COMMERCIAL ADMINISTRATION</span>
          <span class="billing-cover-grid" aria-hidden="true"><i></i><i></i><i></i><b>SCOPE → BILLING<br>→ REVIEW</b></span>
          <span class="artifact-caption mono">CONSTRUCTION PROJECT CONTROLS</span>
        </span>
        <span class="case-study-intro">
          <span class="case-number mono">CASE STUDY / 04</span>
          <span class="case-study-title">Construction Billing &amp;<br>Commercial Administration</span>
          <span class="case-study-summary">Construction billing information prepared, organized, reviewed, and communicated through progress billing, Schedule of Values, retention reconciliation, and project-level billing tracking.</span>
          <span class="case-study-role mono">LORY-MAE SILLONAR<br>ASSISTANT PROJECT MANAGER / PROJECT ADMINISTRATION</span>
          <span class="case-study-open mono">VIEW CASE <i>↓</i></span>
        </span>
      </button>
      <div class="case-study-details billing-case-details" id="case-billing-details" aria-hidden="true">
        <section class="billing-intro"><span class="mono">GLASS CONSTRUCTION</span><p>Construction billing support connects project scope, progress billing, retention review, and the project-level visibility needed for clear follow-through.</p></section>
        <section class="billing-section">
          <div class="billing-section-head"><span class="billing-section-label mono">01 — PROGRESS BILLING</span><div><h3>Preparing project progress billing.</h3><p>Progress billing documentation was prepared and coordinated using current project billing information and the applicable Schedule of Values.</p></div></div>
          <figure class="billing-evidence billing-invoice"><button class="lightbox-trigger" type="button" data-image="assets/case-study-04/sanitized-progress-invoice.png" data-description="Sanitized construction progress invoice" aria-label="Open sanitized progress invoice"><img src="assets/case-study-04/sanitized-progress-invoice.png" alt="Sanitized construction progress invoice" /></button><figcaption><span class="mono">01 / PROGRESS BILLING</span><b>Sanitized Progress Invoice</b></figcaption></figure>
        </section>
        <section class="billing-section">
          <div class="billing-section-head"><span class="billing-section-label mono">02 — SCHEDULE OF VALUES</span><div><h3>Connecting billed amounts to project scope and progress.</h3><p>The Schedule of Values provided a structured view of project scope and billing progress, supporting the preparation and review of progress billing documentation.</p></div></div>
          <figure class="billing-evidence"><button class="lightbox-trigger" type="button" data-image="assets/case-study-04/sanitized-sov-excerpt.png" data-description="Sanitized Schedule of Values workbook excerpt" aria-label="Open sanitized Schedule of Values excerpt"><img src="assets/case-study-04/sanitized-sov-excerpt.png" alt="Sanitized Schedule of Values workbook excerpt" /></button><figcaption><span class="mono">02 / SCHEDULE OF VALUES</span><b>Sanitized SOV Workbook Excerpt</b></figcaption></figure>
        </section>
        <section class="billing-section">
          <div class="billing-section-head"><span class="billing-section-label mono">03 — BILLING RECONCILIATION</span><div><h3>Tracing retention across billing cycles.</h3><p>When a billing discrepancy was raised, previous billings and retention amounts were reviewed to trace what had already been withheld and clarify the current billing.</p></div></div>
          <figure class="billing-evidence billing-reconciliation"><button class="lightbox-trigger" type="button" data-image="assets/case-study-04/sanitized-retention-reconciliation-email.png" data-description="Sanitized retention reconciliation email written by Lory-Mae G. Sillonar" aria-label="Open sanitized retention reconciliation email"><img src="assets/case-study-04/sanitized-retention-reconciliation-email.png" alt="Sanitized retention reconciliation email written by Lory-Mae G. Sillonar" /></button><figcaption><span class="mono">03 / BILLING RECONCILIATION</span><b>Sanitized Retention Reconciliation Email</b></figcaption></figure>
        </section>
        <section class="billing-section">
          <div class="billing-section-head"><span class="billing-section-label mono">04 — PROJECT BILLING VISIBILITY</span><div><h3>Consolidating billing information for project review.</h3><p>Project billing information was consolidated into a structured summary to make invoice history, billing status, retention, and outstanding amounts easier to review across active projects.</p></div></div>
          <figure class="billing-evidence billing-summary"><button class="lightbox-trigger" type="button" data-image="assets/case-study-04/sanitized-billing-summary.png" data-description="Sanitized project billing summary workbook excerpt" aria-label="Open sanitized billing summary excerpt"><img src="assets/case-study-04/sanitized-billing-summary.png" alt="Sanitized project billing summary workbook excerpt" /></button><figcaption><span class="mono">04 / PROJECT BILLING VISIBILITY</span><b>Sanitized Billing Summary Workbook Excerpt</b></figcaption></figure>
        </section>
        <div class="billing-closer">Scope → Progress Billing → Retention Review → Project Billing Visibility</div>
      </div>
    </article>`);
}

document.querySelectorAll('.case-study-toggle').forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const caseStudy = toggle.closest('.case-study');
    const details = caseStudy.querySelector('.case-study-details');
    const isOpen = caseStudy.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    details.setAttribute('aria-hidden', String(!isOpen));
  });
});

document.querySelectorAll('.workflow-artifact-toggle').forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const artifact = toggle.closest('.workflow-artifact-grid article');
    const detail = artifact.querySelector('.artifact-detail');
    const isOpen = artifact.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    detail.setAttribute('aria-hidden', String(!isOpen));
  });
});

const caseGallery = document.querySelector('#case-glass .glass-artifacts');
const galleryEvidence = [
  ['01', 'PM / APM SOP', 'pm-apm-sop.png', 'Sanitized PM / APM SOP excerpt', 'evidence-sop'],
  ['02', 'Project Schedule / Gantt', 'project-schedule-gantt.png', 'Sanitized project schedule / Gantt', 'evidence-schedule'],
  ['03', 'Master Material & Order Tracker', 'material-order-tracker.png', 'Sanitized material and order tracker', 'evidence-tracker'],
  ['04', 'Field Measurement', 'field-measurement.png', 'Sanitized field measurement', 'evidence-field'],
  ['05', 'Project Drawing', 'project-drawing.png', 'Sanitized project drawing', 'evidence-drawing'],
  ['06', 'Revised Drawing', 'revised-drawing.png', 'Sanitized revised drawing', 'evidence-revised'],
  ['07', 'Supplier RFQ', 'supplier-rfq.png', 'Sanitized supplier RFQ screenshot', 'evidence-rfq']
];

if (caseGallery) {
  caseGallery.innerHTML = `<div class="glass-detail-heading"><span class="mono">PROJECT ARTIFACTS</span><p>Sanitized visual evidence. Select an image to enlarge.</p></div><div class="case-evidence-grid">${galleryEvidence.map(([number, title, filename, description, className]) => `<figure class="case-evidence ${className}"><button class="lightbox-trigger" type="button" data-image="assets/case-study-01/${filename}" data-description="${description}" aria-label="Open ${title}"><img src="assets/case-study-01/${filename}" alt="${description}" /></button><figcaption><span class="mono">ARTIFACT / ${number}</span><b>${title}</b><small class="mono">IDENTIFIERS REDACTED</small></figcaption></figure>`).join('')}</div>`;
  caseGallery.classList.add('gallery-ready');
}

document.body.insertAdjacentHTML('beforeend', '<div class="evidence-lightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Expanded evidence image"><button class="lightbox-close" type="button" aria-label="Close evidence preview">×</button><img src="" alt="" /></div>');
const lightbox = document.querySelector('.evidence-lightbox');
const lightboxImage = lightbox?.querySelector('img');
const closeLightbox = () => { lightbox?.classList.remove('is-open'); lightbox?.setAttribute('aria-hidden', 'true'); };
document.querySelectorAll('.lightbox-trigger').forEach((trigger) => trigger.addEventListener('click', () => {
  if (!lightbox || !lightboxImage) return;
  lightboxImage.src = trigger.dataset.image;
  lightboxImage.alt = trigger.dataset.description;
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
}));
lightbox?.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
lightbox?.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeLightbox(); });

const operationsCover = document.querySelector('#case-operations .case-artifact-operations');
if (operationsCover) {
  operationsCover.classList.add('case-artifact-glass');
  operationsCover.innerHTML = '<span class="artifact-label mono">03 / REMOTE OPERATIONS / SYSTEMS SUPPORT</span><span class="artifact-map"><i></i><i></i><i></i><b>TRACK → IDENTIFY<br>→ FOLLOW UP → REPORT</b></span><span class="artifact-caption mono">SANITIZED SAMPLE — REPRESENTATIVE OF WORKFLOW</span>';
}
