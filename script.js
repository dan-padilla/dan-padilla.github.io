document.addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("deploy-date");
  if (el) {
    el.textContent = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
});

const translations = {
  status_text: {
    en: "status: open to opportunities",
    es: "estado: en búsqueda de oportunidades",
  },
  job_title: {
    en: "DevOps Engineer — Cloud Infrastructure, CI/CD & Observability",
    es: "Ingeniero DevOps — Infraestructura en la Nube, CI/CD y Observabilidad",
  },
  contact_location: {
    en: "Benito Juárez, Mexico City, Mexico",
    es: "Benito Juárez, Ciudad de México, México",
  },
  eyebrow_summary: { en: "/summary", es: "/resumen" },
  summary_text: {
    en: "Bilingual (English/Spanish) DevOps & Site Reliability Engineer with 3+ years building and operating highly available cloud infrastructure on AWS, including infrastructure-as-code (Terraform), containerized workloads (Docker, Kubernetes), and CI/CD pipelines. Track record of improving reliability, observability, and incident response for production systems, while partnering with engineering teams to reduce operational overhead. Currently pursuing a degree in Data Science Engineering, bringing added context for supporting data and ML platform infrastructure. Seeking a DevOps Engineer (Data & AI Platform) role.",
    es: "Ingeniero DevOps y de Confiabilidad de Sitios (SRE) bilingüe (inglés/español) con más de 3 años construyendo y operando infraestructura en la nube de alta disponibilidad en AWS, incluyendo infraestructura como código (Terraform), cargas de trabajo en contenedores (Docker, Kubernetes) y pipelines de CI/CD. Historial comprobado de mejora en confiabilidad, observabilidad y respuesta a incidentes en sistemas de producción, colaborando con equipos de ingeniería para reducir la carga operativa. Actualmente cursando una licenciatura en Ingeniería en Ciencia de Datos, lo que aporta contexto adicional para dar soporte a infraestructura de datos y plataformas de ML. En búsqueda de un puesto como Ingeniero DevOps (Plataforma de Datos e IA).",
  },
  eyebrow_metrics: { en: "/key_metrics", es: "/metricas_clave" },
  metric1_label: {
    en: "years in cloud infrastructure & DevOps",
    es: "años en infraestructura en la nube y DevOps",
  },
  metric2_label: {
    en: "bilingual, cross-border collaboration",
    es: "bilingüe, colaboración multinacional",
  },
  metric3_label: {
    en: "certified in IT service management",
    es: "certificación en gestión de servicios de TI",
  },
  metric4_label: {
    en: "roles spanning infra, SRE & support",
    es: "puestos en infraestructura, SRE y soporte",
  },
  eyebrow_experience: { en: "/experience", es: "/experiencia" },

  job1_role: { en: "Performance Analyst", es: "Analista de Desempeño" },
  job1_org: {
    en: "American Express — Mexico City, Mexico",
    es: "American Express — Ciudad de México, México",
  },
  job1_dates: { en: "Nov 2025 — present", es: "Nov 2025 — presente" },
  job1_pt1: {
    en: "Monitor and analyze operational and performance metrics across business functions, identifying trends and flagging risks to leadership.",
    es: "Monitoreo y análisis de métricas operativas y de desempeño en distintas áreas del negocio, identificando tendencias y señalando riesgos a la dirección.",
  },
  job1_pt2: {
    en: "Build and maintain reporting dashboards that track KPIs and SLAs, supporting data-driven decisions across cross-functional teams.",
    es: "Construcción y mantenimiento de dashboards de reportes que dan seguimiento a KPIs y SLAs, apoyando decisiones basadas en datos entre equipos multifuncionales.",
  },
  job1_pt3: {
    en: "Partner with cross-functional stakeholders to investigate performance variances and recommend process improvements.",
    es: "Colaboración con áreas interesadas multifuncionales para investigar variaciones de desempeño y recomendar mejoras de proceso.",
  },
  job1_pt4: {
    en: "Support continuous improvement initiatives aimed at increasing efficiency and service quality.",
    es: "Apoyo a iniciativas de mejora continua orientadas a incrementar la eficiencia y la calidad del servicio.",
  },

  job2_role: {
    en: "Site Reliability Engineer",
    es: "Ingeniero de Confiabilidad de Sitios (SRE)",
  },
  job2_pt1: {
    en: "Designed, deployed, and maintained highly available AWS infrastructure (EC2, S3) using Terraform across environments supporting production payment platforms handling high-volume transaction traffic.",
    es: "Diseño, implementación y mantenimiento de infraestructura de alta disponibilidad en AWS (EC2, S3) utilizando Terraform en distintos entornos, dando soporte a plataformas de pago en producción con alto volumen de transacciones.",
  },
  job2_pt2: {
    en: "Deployed and operated containerized workloads with Docker and Kubernetes, standardizing deployment patterns across services.",
    es: "Implementación y operación de cargas de trabajo en contenedores con Docker y Kubernetes, estandarizando los patrones de despliegue entre servicios.",
  },
  job2_pt3: {
    en: "Built and maintained CI/CD pipelines and Git-based workflows (GitHub), streamlining release processes and reducing deployment friction.",
    es: "Construcción y mantenimiento de pipelines de CI/CD y flujos de trabajo basados en Git (GitHub), agilizando los procesos de lanzamiento y reduciendo la fricción en los despliegues.",
  },
  job2_pt4: {
    en: "Implemented monitoring, logging, and observability using Grafana and OpenSearch, improving visibility into system performance and reducing mean time to resolution (MTTR).",
    es: "Implementación de monitoreo, logging y observabilidad con Grafana y OpenSearch, mejorando la visibilidad del desempeño del sistema y reduciendo el tiempo medio de resolución (MTTR).",
  },
  job2_pt5: {
    en: "Participated in on-call rotation and led incident response and post-incident reviews, strengthening system resilience and reducing recurring outages.",
    es: "Participación en rotación de guardias (on-call) y liderazgo en la respuesta a incidentes y revisiones posteriores, fortaleciendo la resiliencia del sistema y reduciendo interrupciones recurrentes.",
  },
  job2_pt6: {
    en: "Automated recurring operational tasks through scripting, reducing manual effort and improving team efficiency.",
    es: "Automatización de tareas operativas recurrentes mediante scripting, reduciendo el esfuerzo manual y mejorando la eficiencia del equipo.",
  },

  job3_role: { en: "Tech Support Tier 2", es: "Soporte Técnico Nivel 2" },
  job3_pt1: {
    en: "Provided escalated technical support for hardware, software, and network issues, resolving complex tickets beyond Tier 1 scope.",
    es: "Brindé soporte técnico escalado para problemas de hardware, software y red, resolviendo tickets complejos fuera del alcance de Nivel 1.",
  },
  job3_pt2: {
    en: "Diagnosed recurring technical issues and documented solutions in the knowledge base to improve first-contact resolution.",
    es: "Diagnostiqué problemas técnicos recurrentes y documenté soluciones en la base de conocimientos para mejorar la resolución en el primer contacto.",
  },
  job3_pt3: {
    en: "Coordinated with vendors and internal teams to resolve infrastructure and connectivity issues.",
    es: "Coordiné con proveedores y equipos internos para resolver problemas de infraestructura y conectividad.",
  },

  job4_role: {
    en: "Information Technology Support Specialist",
    es: "Especialista en Soporte de Tecnologías de la Información",
  },
  job4_pt1: {
    en: "Delivered IT support to employees across hardware, software, and network systems in a fast-paced, high-volume environment.",
    es: "Brindé soporte de TI a empleados en sistemas de hardware, software y red dentro de un entorno dinámico y de alto volumen.",
  },
  job4_pt2: {
    en: "Managed IT asset inventory, procurement, and deployment of laptops, mobile devices, and peripherals.",
    es: "Gestioné el inventario de activos de TI, la adquisición y el despliegue de laptops, dispositivos móviles y periféricos.",
  },
  job4_pt3: {
    en: "Configured, imaged, and maintained employee workstations, ensuring compliance with security standards.",
    es: "Configuré, generé imágenes y mantuve las estaciones de trabajo de los empleados, garantizando el cumplimiento de los estándares de seguridad.",
  },

  job5_role: { en: "Service Desk Analyst", es: "Analista de Mesa de Servicio" },
  job5_pt1: {
    en: "Delivered Tier 1 technical support to end users, logging and tracking incidents through ticketing systems.",
    es: "Brindé soporte técnico de Nivel 1 a usuarios finales, registrando y dando seguimiento a incidentes a través de sistemas de tickets.",
  },
  job5_pt2: {
    en: "Triaged and escalated complex issues to appropriate technical teams, maintaining SLA compliance.",
    es: "Prioricé y escalé problemas complejos a los equipos técnicos correspondientes, manteniendo el cumplimiento de los SLA.",
  },
  job5_pt3: {
    en: "Maintained accurate documentation of troubleshooting steps and resolutions.",
    es: "Mantuve documentación precisa de los pasos de solución de problemas y sus resoluciones.",
  },

  eyebrow_skills: { en: "/skills", es: "/habilidades" },
  skill1_header: { en: "Cloud & infra", es: "Nube e infraestructura" },
  skill2_header: { en: "Observability", es: "Observabilidad" },
  skill3_header: { en: "Reliability & process", es: "Confiabilidad y procesos" },
  skill4_header: { en: "Delivery & collaboration", es: "Entrega y colaboración" },
  tag_perf_monitoring: {
    en: "Performance Monitoring & Analysis",
    es: "Monitoreo y Análisis de Desempeño",
  },
  tag_sre: {
    en: "Site Reliability Engineering",
    es: "Ingeniería de Confiabilidad de Sitios",
  },
  tag_incident_mgmt: {
    en: "Incident & Problem Management",
    es: "Gestión de Incidentes y Problemas",
  },
  tag_rca: { en: "Root Cause Analysis", es: "Análisis de Causa Raíz" },
  tag_git: {
    en: "Git-Based Workflows (GitHub)",
    es: "Flujos de Trabajo basados en Git (GitHub)",
  },
  tag_automation: {
    en: "Automation & Scripting",
    es: "Automatización y Scripting",
  },
  tag_crossfunc: {
    en: "Cross-Functional Collaboration",
    es: "Colaboración Multifuncional",
  },

  eyebrow_education: { en: "/education", es: "/educación" },
  edu1_role: {
    en: "Data Science Engineering",
    es: "Ingeniería en Ciencia de Datos",
  },
  edu1_org: {
    en: "Universidad Latinoamericana (ULA) — Mexico City, Mexico · SEP-accredited (RVOE), in progress",
    es: "Universidad Latinoamericana (ULA) — Ciudad de México, México · Acreditada por la SEP (RVOE), en curso",
  },
  edu1_dates: { en: "May 2026 — present", es: "May 2026 — presente" },
  edu2_role: {
    en: "Career Development Program",
    es: "Programa de Desarrollo Profesional",
  },
  edu2_org: {
    en: "Year Up United — Chicago, IL · IT training, up to 31 ACE CREDIT college credits earned",
    es: "Year Up United — Chicago, IL · Capacitación en TI, hasta 31 créditos universitarios ACE CREDIT obtenidos",
  },
  edu3_role: {
    en: "B.S. Computer Science (80 credits completed)",
    es: "Licenciatura en Ciencias de la Computación (80 créditos completados)",
  },

  eyebrow_certs: {
    en: "/languages_and_certifications",
    es: "/idiomas_y_certificaciones",
  },
  cert_tag1: {
    en: "Spanish — Bilingual Proficiency",
    es: "Español — Dominio Bilingüe",
  },
  cert_tag2: { en: "ITIL Certified", es: "Certificación ITIL" },

  footer_pre: { en: "Last deployed", es: "Última actualización" },
  footer_post: {
    en: "· built with plain HTML/CSS, no framework required.",
    es: "· creado con HTML/CSS puro, sin necesidad de framework.",
  },
};

const LANG_STORAGE_KEY = "resume-lang";

function applyLanguage(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const entry = translations[key];
    if (entry && entry[lang]) {
      el.textContent = entry[lang];
    }
  });

  const switchEl = document.getElementById("lang-switch");
  if (switchEl) {
    switchEl.setAttribute("aria-checked", String(lang === "es"));
  }

  document.querySelectorAll(".lang-label").forEach((label) => {
    label.classList.toggle(
      "is-active",
      label.getAttribute("data-lang-label") === lang
    );
  });

  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch (e) {
  }
}

document.addEventListener("DOMContentLoaded", () => {
  let initialLang = "en";
  try {
    initialLang = localStorage.getItem(LANG_STORAGE_KEY) || "en";
  } catch (e) {
  }

  applyLanguage(initialLang);

  const switchEl = document.getElementById("lang-switch");
  if (switchEl) {
    switchEl.addEventListener("click", () => {
      const nextLang = switchEl.getAttribute("aria-checked") === "true" ? "en" : "es";
      applyLanguage(nextLang);
    });
  }

  const snakeToggleEl = document.getElementById("snake-toggle");
  if (snakeToggleEl) {
    snakeToggleEl.addEventListener("click", toggleSnakeGame);
  }
});

const SNAKE_CELL_PX = 22;
const SNAKE_TICK_MS = 110;
const SNAKE_COLOR = "#1fa98a";
const SNAKE_HEAD_COLOR = "#14181c";
const SNAKE_FOOD_COLOR = "#f2a93b";

let snakeState = null;

function startSnakeGame() {
  const overlay = document.getElementById("snake-overlay");
  const canvas = document.getElementById("snake-canvas");
  const scoreEl = document.getElementById("snake-score");
  const toggleBtn = document.getElementById("snake-toggle");
  const gameOverEl = document.getElementById("snake-gameover");
  if (!overlay || !canvas || !scoreEl || !toggleBtn || !gameOverEl) return;

  overlay.classList.remove("hidden");
  gameOverEl.classList.add("hidden");
  document.body.style.overflow = "hidden";

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const cols = Math.floor(canvas.width / SNAKE_CELL_PX);
  const rows = Math.floor(canvas.height / SNAKE_CELL_PX);
  const ctx = canvas.getContext("2d");

  const startX = Math.floor(cols / 2);
  const startY = Math.floor(rows / 2);

  snakeState = {
    cols,
    rows,
    snake: [
      { x: startX, y: startY },
      { x: startX - 1, y: startY },
      { x: startX - 2, y: startY },
    ],
    direction: { x: 1, y: 0 },
    nextDirection: { x: 1, y: 0 },
    food: null,
    score: 0,
    intervalId: null,
    keydownHandler: null,
  };

  snakeState.food = placeSnakeFood(snakeState.snake, cols, rows);

  snakeState.keydownHandler = (e) => {
    const key = e.key;
    const dir = snakeState.direction;
    if (key === "ArrowUp" || key === "ArrowDown" || key === "ArrowLeft" || key === "ArrowRight") {
      e.preventDefault();
    }
    if (key === "ArrowUp" && dir.y === 0) {
      snakeState.nextDirection = { x: 0, y: -1 };
    } else if (key === "ArrowDown" && dir.y === 0) {
      snakeState.nextDirection = { x: 0, y: 1 };
    } else if (key === "ArrowLeft" && dir.x === 0) {
      snakeState.nextDirection = { x: -1, y: 0 };
    } else if (key === "ArrowRight" && dir.x === 0) {
      snakeState.nextDirection = { x: 1, y: 0 };
    }
  };
  document.addEventListener("keydown", snakeState.keydownHandler);

  snakeState.intervalId = setInterval(snakeTick, SNAKE_TICK_MS);

  drawSnakeFrame(ctx);
  scoreEl.textContent = "0";
  toggleBtn.textContent = "Stop";
  toggleBtn.classList.add("is-active");
}

function placeSnakeFood(snake, cols, rows) {
  let food;
  do {
    food = {
      x: Math.floor(Math.random() * cols),
      y: Math.floor(Math.random() * rows),
    };
  } while (snake.some((seg) => seg.x === food.x && seg.y === food.y));
  return food;
}

function snakeTick() {
  if (!snakeState) return;

  snakeState.direction = snakeState.nextDirection;
  const head = snakeState.snake[0];
  const newHead = {
    x: head.x + snakeState.direction.x,
    y: head.y + snakeState.direction.y,
  };

  const hitWall =
    newHead.x < 0 ||
    newHead.x >= snakeState.cols ||
    newHead.y < 0 ||
    newHead.y >= snakeState.rows;
  const hitSelf = snakeState.snake.some(
    (seg) => seg.x === newHead.x && seg.y === newHead.y
  );

  if (hitWall || hitSelf) {
    gameOverSnake();
    return;
  }

  snakeState.snake.unshift(newHead);

  if (newHead.x === snakeState.food.x && newHead.y === snakeState.food.y) {
    snakeState.score += 1;
    const scoreEl = document.getElementById("snake-score");
    if (scoreEl) scoreEl.textContent = String(snakeState.score);
    snakeState.food = placeSnakeFood(snakeState.snake, snakeState.cols, snakeState.rows);
  } else {
    snakeState.snake.pop();
  }

  const canvas = document.getElementById("snake-canvas");
  if (canvas) {
    drawSnakeFrame(canvas.getContext("2d"));
  }
}

function drawSnakeFrame(ctx) {
  if (!snakeState) return;

  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  ctx.fillStyle = SNAKE_FOOD_COLOR;
  ctx.beginPath();
  ctx.arc(
    snakeState.food.x * SNAKE_CELL_PX + SNAKE_CELL_PX / 2,
    snakeState.food.y * SNAKE_CELL_PX + SNAKE_CELL_PX / 2,
    SNAKE_CELL_PX / 2 - 3,
    0,
    Math.PI * 2
  );
  ctx.fill();

  snakeState.snake.forEach((seg, i) => {
    const inset = i === 0 ? 1 : 2;
    ctx.fillStyle = i === 0 ? SNAKE_HEAD_COLOR : SNAKE_COLOR;
    ctx.fillRect(
      seg.x * SNAKE_CELL_PX + inset,
      seg.y * SNAKE_CELL_PX + inset,
      SNAKE_CELL_PX - inset * 2,
      SNAKE_CELL_PX - inset * 2
    );
  });
}

function gameOverSnake() {
  if (!snakeState) return;

  if (snakeState.intervalId) {
    clearInterval(snakeState.intervalId);
    snakeState.intervalId = null;
  }

  const gameOverEl = document.getElementById("snake-gameover");
  if (gameOverEl) {
    gameOverEl.textContent = "Game over — score: " + snakeState.score;
    gameOverEl.classList.remove("hidden");
  }

  setTimeout(closeSnakeOverlay, 1200);
}

function closeSnakeOverlay() {
  if (snakeState && snakeState.intervalId) {
    clearInterval(snakeState.intervalId);
  }
  if (snakeState && snakeState.keydownHandler) {
    document.removeEventListener("keydown", snakeState.keydownHandler);
  }
  snakeState = null;

  const overlay = document.getElementById("snake-overlay");
  const toggleBtn = document.getElementById("snake-toggle");
  const gameOverEl = document.getElementById("snake-gameover");
  if (overlay) overlay.classList.add("hidden");
  if (gameOverEl) gameOverEl.classList.add("hidden");
  if (toggleBtn) {
    toggleBtn.textContent = "Snake";
    toggleBtn.classList.remove("is-active");
  }
  document.body.style.overflow = "";
}

function toggleSnakeGame() {
  if (snakeState) {
    closeSnakeOverlay();
  } else {
    startSnakeGame();
  }
}