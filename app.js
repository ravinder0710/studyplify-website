document.addEventListener("DOMContentLoaded", () => {
  // Theme Toggle (Light / Cyber-Dark Mode)
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    if (localStorage.getItem("sp_theme") === "dark") {
      document.body.classList.add("dark-mode");
      themeBtn.textContent = "Light";
    }
    themeBtn.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-mode");
      themeBtn.textContent = isDark ? "Light" : "Dark";
      localStorage.setItem("sp_theme", isDark ? "dark" : "light");
    });
  }

  // Global Timezone Live Schedule Switcher
  const tzOut = document.getElementById("tzSchedule");
  const tzMap = {
    est: "Mon–Thu • 9:30 AM – 11:30 AM EST (Toronto / New York)",
    pst: "Mon–Thu • 6:30 AM – 8:30 AM PST (Vancouver / Seattle)",
    gmt: "Mon–Thu • 2:30 PM – 4:30 PM GMT (London, UK)",
    ist: "Mon–Thu • 8:00 PM – 10:00 PM IST (India)"
  };
  document.querySelectorAll("[data-tz]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-tz]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (tzOut) tzOut.textContent = tzMap[btn.getAttribute("data-tz")] || tzMap.est;
    });
  });

  // Mobile drawer toggle + auto-close on desktop resize
  const toggleBtn = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 720 && drawer.classList.contains("open")) {
        drawer.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Smooth Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((r) => obs.observe(r));
  } else {
    reveals.forEach((r) => r.classList.add("visible"));
  }

  // Hero Workspace Interactive Tabs + Live Run Audit Demo
  document.querySelectorAll("[data-ws-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-ws-tab]").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll("[data-ws-panel]").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      const panel = document.querySelector(`[data-ws-panel="${tab.getAttribute("data-ws-tab")}"]`);
      if (panel) panel.classList.add("active");
    });
  });

  const runBtn = document.getElementById("runLiveAudit");
  const auditOut = document.getElementById("auditOutput");
  if (runBtn && auditOut) {
    runBtn.addEventListener("click", () => {
      runBtn.disabled = true;
      runBtn.textContent = "Running...";
      auditOut.innerHTML = "<span style='color:#FBBF24;'>[1/3] Connecting to Power BI Modeling MCP Server...</span>";
      setTimeout(() => {
        auditOut.innerHTML = "<span style='color:#38BDF8;'>[2/3] Auditing Star Schema &amp; validating 12 DAX measures...</span>";
      }, 550);
      setTimeout(() => {
        auditOut.innerHTML = "<span style='color:#34D399;'>&#10003; [3/3] 0 Best-Practice violations. 12 DAX measures + TMDL docs exported!</span>";
        runBtn.disabled = false;
        runBtn.textContent = "Run MCP Audit Again";
      }, 1150);
    });
  }

  // Course / Blog category filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const filterItems = document.querySelectorAll("[data-category]");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.getAttribute("data-filter");
      filterItems.forEach((item) => {
        const match = cat === "all" || item.getAttribute("data-category") === cat;
        item.style.display = match ? "flex" : "none";
      });
    });
  });

  // Interactive Track Recommender
  const bgSelect = document.getElementById("finderBg");
  const goalSelect = document.getElementById("finderGoal");
  const recTitle = document.getElementById("recTitle");
  const recDesc = document.getElementById("recDesc");
  const recMeta = document.getElementById("recMeta");
  const recBtn = document.getElementById("recSyllabusBtn");

  function updateRecommendation() {
    if (!bgSelect || !goalSelect || !recTitle) return;
    const bg = bgSelect.value;
    const goal = goalSelect.value;
    let key = "da-60";
    let title = "AI-Augmented Data Analytics (60 Hours | 1-on-1)";
    let desc = "Built for busy working professionals: Excel Power Query, Production SQL, Power BI (.pbip + DAX), Python EDA & Power BI Modeling MCP Server.";
    let meta = "7.5 Weeks • Mon–Thu (2h/day) • 4 Portfolio Deliverables";

    if (goal === "mastery" || (bg === "nontech" && goal === "analytics")) {
      key = "da-100";
      title = "Full-Stack Data Analytics Mastery (100 Hours | 1-on-1)";
      desc = "Complete zero-to-mastery roadmap: Excel Automation, Python + OOPs, APIs/Scraping, Applied Stats, SQL ETL, Streamlit NLP & Power BI MCP Capstone.";
      meta = "12.5 Weeks • 4 Industrial Projects • 1-on-1 Mock Interviews";
    } else if (goal === "engineering") {
      key = "ae-45";
      title = "Analytics Engineering: SQL + dbt + Snowflake (45 Hours)";
      desc = "Master modern cloud warehousing, dbt staging/mart modeling, automated data tests & CI/CD pipelines.";
      meta = "6 Weeks • Live Warehouse Labs • Production Portfolio";
    } else if (goal === "cloud") {
      key = "aws-saa";
      title = "AWS Solutions Architect / Azure Administrator";
      desc = "Architecture-first 1-on-1 cloud labs with IAM, VPC/VNets, Serverless & 4 full-length timed exam simulators.";
      meta = "5 Weeks • Live Console Labs • First-Attempt Prep";
    } else if (goal === "security") {
      key = "pmp";
      title = "PMP / Security+ & GRC Accelerator";
      desc = "Domain-by-domain live mentorship, Agile/Hybrid or Risk Governance frameworks, and 180-question timed mocks.";
      meta = "5 Weeks • 1-on-1 Mentor • Exam Readiness";
    }
    recTitle.textContent = title;
    recDesc.textContent = desc;
    recMeta.textContent = meta;
    if (recBtn) recBtn.setAttribute("data-modal", key);
  }
  if (bgSelect && goalSelect) {
    bgSelect.addEventListener("change", updateRecommendation);
    goalSelect.addEventListener("change", updateRecommendation);
  }

  // Interactive ROI / Time-Saved Calculator
  const hrsSlider = document.getElementById("roiSlider");
  const hrsVal = document.getElementById("roiHrsVal");
  const hrsAnnual = document.getElementById("roiAnnual");
  if (hrsSlider && hrsVal && hrsAnnual) {
    hrsSlider.addEventListener("input", () => {
      const w = Number(hrsSlider.value);
      hrsVal.textContent = w + " hrs/week";
      hrsAnnual.textContent = (w * 50) + "+ hrs/yr";
    });
  }

  // Interactive Currency Switcher
  const priceMap = {
    usd: { t1: "$1,799", t1sub: "USD • or 2 × $900 milestone split", t2: "$2,699", t2sub: "USD • or 2 × $1,350 milestone split", t3: "$1,199", t3sub: "USD • Cloud / PMP / Security+" },
    cad: { t1: "C$2,450", t1sub: "CAD • or 2 × C$1,225 milestone split", t2: "C$3,690", t2sub: "CAD • or 2 × C$1,845 milestone split", t3: "C$1,650", t3sub: "CAD • Cloud / PMP / Security+" },
    inr: { t1: "₹54,999", t1sub: "INR • or 2 × ₹27,500 milestone split", t2: "₹84,999", t2sub: "INR • or 2 × ₹42,500 milestone split", t3: "₹34,999", t3sub: "INR • Cloud / PMP / Security+" }
  };
  document.querySelectorAll("[data-curr]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-curr]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const c = priceMap[btn.getAttribute("data-curr")];
      if (!c) return;
      const el = (id, val) => { const n = document.getElementById(id); if (n) n.textContent = val; };
      el("priceT1", c.t1); el("subT1", c.t1sub);
      el("priceT2", c.t2); el("subT2", c.t2sub);
      el("priceT3", c.t3); el("subT3", c.t3sub);
    });
  });

  // FAQ accordion
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((el) => el.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });

  // Syllabus Modal
  const modal = document.getElementById("infoModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const closeModal = document.getElementById("closeModal");

  const modalData = {
    "da-60": {
      title: "AI-Augmented Data Analytics (60 Hours | 1-on-1 Live)",
      items: [
        "Module 1 (10h): Modern Excel, XLOOKUP, Dynamic Arrays, Power Query ETL & Financial Ops Dashboard",
        "Module 2 (14h): Production SQL (PostgreSQL), Joins, CTEs, Window Functions & E-Commerce Retention Engine",
        "Module 3 (14h): Power BI (.pbip / TMDL), Star Schema, DAX Time Intelligence & Row-Level Security",
        "Module 4 (12h): Python (NumPy, Pandas, Statistics, A/B Testing, EDA) & Python-SQL ETL Pipeline",
        "Module 5 (4h): AI-Augmented Analytics, Precision Prompting & Enterprise PII Governance",
        "Module 6 (6h): Flagship Capstone — Power BI Modeling MCP Server + Mock Interviews"
      ]
    },
    "da-100": {
      title: "Full-Stack Data Analytics Mastery (100 Hours | 1-on-1 Live)",
      items: [
        "Module 1 (14h): Advanced Excel, Power Query & Automated Financial Data Pipeline",
        "Module 2 (18h): Python Programming, OOPs, NumPy & Pandas Mastery",
        "Module 3 (10h): Data Acquisition (REST APIs, Web Scraping) & Structured EDA",
        "Module 4 (12h): Applied Statistics, Hypothesis Testing, Matplotlib, Seaborn & Plotly",
        "Module 5 (16h): Production SQL, Window Functions & Python-SQL Warehouse ETL",
        "Module 6 (16h): Enterprise Power BI, DAX & E-Commerce Sales Warehouse Project",
        "Module 7 (10h): Interactive Streamlit NLP App + Power BI Modeling MCP Server Capstone",
        "Module 8 (4h): ATS Resume Overhaul, GitHub Portfolio & 1-on-1 Mock Interviews"
      ]
    },
    "ae-45": {
      title: "Analytics Engineering: SQL + dbt + Snowflake (45 Hours)",
      items: [
        "Cloud Data Warehousing Architecture (Snowflake / BigQuery)",
        "Modular SQL Modeling, Staging & Mart Layers with dbt Core",
        "Data Quality Tests, Lineage Graphs & Automated CI/CD Pipelines",
        "Connecting BI Semantic Models (.pbip / TMDL) to Production Marts"
      ]
    },
    "aws-saa": {
      title: "AWS Solutions Architect Associate (SAA-C03)",
      items: [
        "IAM, VPC Networking, Subnets, Security Groups & NACLs",
        "EC2, Auto Scaling, Elastic Load Balancing, S3 & Storage Tiers",
        "RDS, DynamoDB, Serverless (Lambda, API Gateway) & CloudWatch",
        "4 Full-Length Timed Practice Exams + Live Architecture Reviews"
      ]
    },
    "azure-104": {
      title: "Microsoft Azure Administrator (AZ-104)",
      items: [
        "Microsoft Entra ID (Azure AD), RBAC & Governance Policies",
        "Virtual Networks, Peering, Load Balancers & Azure Storage",
        "Azure VMs, App Services, Containers & Azure Monitor Alerts",
        "Scenario-Based Portal Labs + Practice Exam Walkthroughs"
      ]
    },
    "pmp": {
      title: "PMP Certification Mentorship (PMI Authorized Prep)",
      items: [
        "People, Process & Business Environment Domains (Agile + Hybrid + Predictive)",
        "Earned Value Management (EVM), Critical Path & Stakeholder Matrix",
        "35-Hour PDU Roadmap + Application Audit + 180-Question Mock Simulator"
      ]
    },
    "sec-ccna": {
      title: "CompTIA Security+, GRC & Cisco CCNA",
      items: [
        "Network Fundamentals, Subnetting, Routing & Switching (CCNA)",
        "Threats, Cryptography, IAM & Risk Governance Frameworks (Security+ / GRC)",
        "Hands-On Packet Tracer / Security Labs + Exam Readiness Drills"
      ]
    },
    "ai-mcp": {
      title: "Generative AI & MCP Automation for Professionals (30 Hours)",
      items: [
        "Model Context Protocol (MCP) Architecture & Local/Enterprise Server Setup",
        "Power BI Modeling MCP Server: Semantic Model Audits & Bulk DAX Engineering",
        "AI Copilots for SQL, Python Automation & Privacy-First Prompt Engineering",
        "Live Capstone: End-to-End AI-Augmented Reporting Workflow"
      ]
    }
  };

  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-modal");
      const info = modalData[key];
      if (!info || !modal) return;
      modalTitle.textContent = info.title;
      modalBody.innerHTML = "<ul style='padding-left:18px;margin:12px 0;color:#334155;'>" +
        info.items.map((i) => `<li style='margin-bottom:8px;'>${i}</li>`).join("") +
        "</ul>";
      modal.classList.add("open");
    });
  });

  if (closeModal && modal) {
    closeModal.addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  // Generic form submission handler
  document.querySelectorAll("form[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const box = form.querySelector(".alert-box");
      if (box) box.style.display = "block";
      form.reset();
    });
  });

  // Dashboard Login / Signup tab switcher
  document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-auth-tab]").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.getAttribute("data-auth-tab");
      document.querySelectorAll("[data-auth-panel]").forEach((panel) => {
        panel.style.display = panel.getAttribute("data-auth-panel") === target ? "block" : "none";
      });
    });
  });
});
