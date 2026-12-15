/* ------------------------------------------------------------------
   Publications: edit this list to add papers. Newest first.
   type: "journal" | "conference" | "forum"
   authors: optional. Your name is bolded automatically.
   links: optional { pdf, code, doi, slides }
------------------------------------------------------------------- */
const ME = "Mohammad Zakaria Haider";

const PUBLICATIONS = [
  {
    title: "Physics-Aware Machine Unlearning for Safety-Critical Cyber-Physical Systems",
    venue: "25th International Conference on Machine Learning and Applications (ICMLA)",
    short: "ICMLA", year: 2026, type: "conference", status: "Accepted",
    links: { code: "https://github.com/zakariahaider14/Physics-Aware-Machine-Unlearning" }
  },
  {
    title: "Data-Driven Resilient Wide-Area Damping Controller for Power Networks Under False Data Injection Attacks",
    venue: "IEEE Conference on Decision and Control (CDC)",
    short: "CDC", year: 2026, type: "conference", status: "Accepted"
  },
  {
    title: "PHANTOM: Physics-Aware Adversarial Attacks against Federated Learning-Coordinated EV Charging Management System",
    authors: "Mohammad Zakaria Haider, Amit Kumer Podder, Prabin Mali, Aranya Chakrabortty, Sumit Paudyal, Mohammad Ashiqur Rahman",
    venue: "21st ACM ASIA Conference on Computer and Communications Security (ASIACCS)",
    short: "ASIACCS", year: 2026, type: "conference",
    links: { doi: "https://doi.org/10.1145/3779208.3785395", arxiv: "https://arxiv.org/abs/2512.22381" }
  },
  {
    title: "Agentic Reinforcement Learning for Adaptive Moving Target Defense in Cyber-Physical Systems",
    authors: "Mohammad Zakaria Haider, Mohammad Ashiqur Rahman",
    venue: "Doctoral Forum, 56th IEEE/IFIP International Conference on Dependable Systems and Networks (DSN-S)",
    short: "DSN", year: 2026, type: "forum",
    links: { doi: "https://doi.org/10.1109/DSN-S70715.2026.00062" }
  },
  {
    title: "Topology Switching as Proactive Agility Against Adversarial Cyberattacks",
    authors: "Mohammad Zakaria Haider, Muhammad Nadeem, Mohammad Ashiqur Rahman",
    venue: "IEEE Power & Energy Society General Meeting (PESGM)",
    short: "PESGM", year: 2026, type: "conference",
    links: { doi: "https://doi.org/10.1109/PESGM58988.2026.11693687" }
  },
  {
    title: "Enhancing Cyber-Resilience of Automatic Generation Control through Moving Target Defense",
    authors: "Sayemul Islam, Mohammad Zakaria Haider, Mucun Sun, Mohammad Ashiqur Rahman",
    venue: "IEEE Power & Energy Society General Meeting (PESGM)",
    short: "PESGM", year: 2026, type: "conference",
    links: { doi: "https://doi.org/10.1109/PESGM58988.2026.11693188" }
  },
  {
    title: "Provenance-Aware Trust Framework for Autonomous Vehicles: A Generative AI-Inspired Hybrid Approach for Decentralized Information Validation",
    authors: "N. M. Istiak Chowdhury, Mohammad Zakaria Haider, Mohammad Ashiqur Rahman, Ragib Hasan",
    venue: "IEEE 50th Annual Computers, Software, and Applications Conference (COMPSAC)",
    short: "COMPSAC", year: 2026, type: "conference",
    links: { doi: "https://doi.org/10.1109/COMPSAC69091.2026.00440" }
  },
  {
    title: "MISGUIDE: Security-Aware Attack Analytics for Smart Grid Load Frequency Control",
    authors: "Nur Imtiazul Haque, Prabin Mali, Mohammad Zakaria Haider, Mohammad Ashiqur Rahman, Sumit Paudyal",
    venue: "IEEE Transactions on Dependable and Secure Computing (TDSC)",
    short: "TDSC", year: 2026, type: "journal",
    links: { doi: "https://doi.org/10.1109/TDSC.2026.3653015", arxiv: "https://arxiv.org/abs/2411.04731" }
  },
  {
    title: "Physics-Informed Learning-based Attack Analytics for Electric Vehicle Charging Management Systems",
    authors: "David Perry, Mohammad Zakaria Haider, Kumail Kazmi, Mohammad Ashiqur Rahman, Hossain Shahriar",
    venue: "IEEE 49th Annual Computers, Software, and Applications Conference (COMPSAC)",
    short: "COMPSAC", year: 2025, type: "conference",
    links: { doi: "https://doi.org/10.1109/COMPSAC65507.2025.00147", code: "https://github.com/zakariahaider14/EVCS-PINN-CompSAC" }
  },
  {
    title: "Adversarially Robust Intrusion Detection for PMU-Enhanced Power Grids: Detecting Stealthy Attacks in a Wide Area Control Framework",
    authors: "Muneeba Asif, Prabin Mali, Mohammad Zakaria Haider, Lingyu Ren, Sumit Paudyal, Mohammad Ashiqur Rahman",
    venue: "IEEE Power & Energy Society General Meeting (PESGM)",
    short: "PESGM", year: 2025, type: "conference",
    links: { doi: "https://doi.org/10.1109/PESGM52009.2025.11225385" }
  },
  {
    title: "Impact Analysis of False Data Injection Attacks on Automatic Voltage Regulators of Synchronous Generators",
    authors: "Mohammad Zakaria Haider, Prabin Mali, Mohammad Ashiqur Rahman, Sumit Paudyal",
    venue: "IEEE Power & Energy Society General Meeting (PESGM)",
    short: "PESGM", year: 2024, type: "conference",
    links: { doi: "https://doi.org/10.1109/PESGM51994.2024.10688905" }
  }
];

/* ------------------------------------------------------------------ */

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function renderPubs(filter = "all") {
  const list = document.getElementById("pub-list");
  if (!list) return;
  const items = PUBLICATIONS.filter((p) => filter === "all" || p.type === filter);
  let lastYear = null;
  list.innerHTML = items.map((p) => {
    const yearHead = p.year !== lastYear ? `<li class="pubs__year" aria-hidden="true">${p.year}</li>` : "";
    lastYear = p.year;
    const authors = p.authors
      ? `<p class="pub__authors">${esc(p.authors).replace(esc(ME), `<strong>${esc(ME)}</strong>`)}</p>` : "";
    const links = Object.entries(p.links || {})
      .map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${esc(k)}</a>`).join("");
    const status = p.status ? `<span class="pub__status">${esc(p.status)}</span>` : "";
    return `${yearHead}<li class="pub">
      <span class="pub__venue pub__venue--${p.type}">${esc(p.short)} ’${String(p.year).slice(2)}</span>
      <div>
        <h3 class="pub__title">${esc(p.title)}</h3>
        ${authors}
        <p class="pub__where">${esc(p.venue)}${status}</p>
        ${links ? `<p class="pub__links">${links}</p>` : ""}
      </div>
    </li>`;
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderPubs();

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      renderPubs(chip.dataset.filter);
    });
  });

  // Mobile menu
  const toggle = document.querySelector(".nav__toggle");
  const links = document.getElementById("nav-links");
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    links.classList.toggle("is-open", !open);
  });
  links?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", "false");
    links.classList.remove("is-open");
  }));

  // Highlight current section in nav
  const navMap = new Map([...links.querySelectorAll('a[href^="#"]')].map((a) => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navMap.forEach((a) => a.classList.remove("is-current"));
      navMap.get(e.target.id)?.classList.add("is-current");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navMap.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });

  document.getElementById("year").textContent = new Date().getFullYear();
});
