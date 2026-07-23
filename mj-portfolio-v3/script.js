/* =======================================================
   MJ AI PORTFOLIO V3
   Interactive Experience Engine
======================================================= */

const roles = [
  "Customer Experience Specialist",
  "Healthcare Support Specialist",
  "Virtual Assistant",
  "Provider Services Specialist",
  "Order Processing Specialist",
  "Remote Operations Professional",
  "AI Productivity Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;
const typingElement = document.getElementById("typing");

function typeRole() {
  const currentRole = roles[roleIndex];
  if (!typingElement) return;

  if (!deleting) {
    typingElement.textContent = currentRole.slice(0, charIndex++);
    if (charIndex > currentRole.length) {
      deleting = true;
      setTimeout(typeRole, 1200);
      return;
    }
  } else {
    typingElement.textContent = currentRole.slice(0, charIndex--);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeRole, deleting ? 50 : 110);
}
typeRole();

const counters = document.querySelectorAll(".counter");
counters.forEach((counter) => {
  const target = Number(counter.dataset.target);
  let current = 0;
  const step = target / 120;

  const update = () => {
    current += step;
    if (current < target) {
      counter.textContent = Math.ceil(current);
      requestAnimationFrame(update);
    } else {
      counter.textContent = target === 6 ? "6+" : target;
    }
  };

  update();
});

const profileShell = document.querySelector(".profile-shell");
const cursorGlow = document.querySelector(".cursor-glow");

if (profileShell) {
  profileShell.addEventListener("mousemove", (event) => {
    const rect = profileShell.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((0.5 - y / rect.height) * 10);
    profileShell.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  profileShell.addEventListener("mouseleave", () => {
    profileShell.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0px)";
  });
}

if (cursorGlow) {
  window.addEventListener("mousemove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}

const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    navbar?.classList.add("shrink");
  } else {
    navbar?.classList.remove("shrink");
  }

  document.querySelectorAll(".nav-link").forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section) {
      const top = section.offsetTop - 140;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
      }
    }
  });
});

const themeButton = document.getElementById("theme");
if (themeButton) {
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const icon = themeButton.querySelector("i");
    icon.className = document.body.classList.contains("light")
      ? "fa-solid fa-sun"
      : "fa-solid fa-moon";
  });
}

const experienceButtons = document.querySelectorAll(".experience-card .text-button");
const experienceData = {
  "AVAS Flowers": {
    role: "Customer Experience & Order Processing",
    overview: "Supported high-volume order lifecycle management, customer issue resolution, and delivery coordination while staying calm under pressure.",
    positions: ["Customer Support Specialist", "Operations Support Partner"],
    responsibilities: [
      "Handled order-related concerns and customer communication.",
      "Coordinated delivery and issue follow-through.",
      "Maintained service consistency during busy periods."
    ],
    achievements: [
      "Improved resolution flow for time-sensitive customer requests.",
      "Strengthened remote collaboration between support and operations teams."
    ],
    technologies: ["CRM tools", "Ticketing systems", "Microsoft Office", "Google Workspace"],
    skills: ["Customer Experience", "Order Processing", "Problem Solving", "Team Coordination"],
    timeline: "Over multiple years supporting daily service operations"
  },
  "Carelon Global Solutions": {
    role: "Healthcare Provider Support",
    overview: "Delivered provider-focused support in healthcare services, including prerequisites for eligibility, claims review, and careful documentation.",
    positions: ["Healthcare Support Specialist", "Provider Services Support"],
    responsibilities: [
      "Reviewed and verified benefits, eligibility, and claims-related information.",
      "Supported authorization review and provider documentation workflows.",
      "Maintained compliance-aligned communication and handling procedures."
    ],
    achievements: [
      "Managed detailed review work with accuracy and consistency.",
      "Played a dependable role in high-trust healthcare support operations."
    ],
    technologies: ["Healthcare systems", "CRM workflow tools", "Microsoft Office", "Secure documentation tools"],
    skills: ["Healthcare Support", "Documentation", "HIPAA Awareness", "Provider Services"],
    timeline: "Professional healthcare support experience across long-running operations"
  },
  "RJ Glubos Solutions": {
    role: "Support Operations & Delivery Coordination",
    overview: "Built dependable support habits across service operations, keeping communications clear and work aligned with delivery expectations.",
    positions: ["Support Team Contributor", "Operations Support Partner"],
    responsibilities: [
      "Maintained steady support delivery across customer-facing operations.",
      "Worked closely with teams to keep workflows organized and timely.",
      "Supported day-to-day continuity with calm follow-through."
    ],
    achievements: [
      "Strengthened consistency in daily support routines.",
      "Helped reduce friction in cross-team handoffs."
    ],
    technologies: ["CRM systems", "Google Workspace", "Communication tools", "Workflow trackers"],
    skills: ["Remote Operations", "Support Coordination", "Reliability", "Communication"],
    timeline: "Experience in support-linked operational delivery and coordination"
  }
};

const modal = document.createElement("div");
modal.className = "modal";
modal.innerHTML = `
  <div class="modal-card glass-card">
    <button class="modal-close" type="button" aria-label="Close profile">×</button>
    <div class="modal-body"></div>
  </div>
`;
document.body.appendChild(modal);

function closeModal() {
  modal.classList.remove("open");
}

function openModal(company) {
  const data = experienceData[company];
  if (!data) return;
  const body = modal.querySelector(".modal-body");
  body.innerHTML = `
    <p class="eyebrow"><i class="fa-solid fa-briefcase"></i> ${company}</p>
    <h3>${data.role}</h3>
    <p class="modal-overview">${data.overview}</p>
    <div class="modal-grid">
      <div>
        <h4>Positions Held</h4>
        <ul>${data.positions.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div>
        <h4>Responsibilities</h4>
        <ul>${data.responsibilities.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div>
        <h4>Achievements</h4>
        <ul>${data.achievements.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div>
        <h4>Technologies Used</h4>
        <ul>${data.technologies.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
    </div>
    <div class="modal-foot">
      <div><h4>Key Skills Applied</h4><p>${data.skills.join(" • ")}</p></div>
      <div><h4>Timeline</h4><p>${data.timeline}</p></div>
    </div>
  `;
  modal.classList.add("open");
}

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

modal.querySelector(".modal-close").addEventListener("click", closeModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

experienceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const company = button.closest(".experience-card")?.dataset.company;
    if (company) openModal(company);
  });
});

document.addEventListener("click", (event) => {
  const toggle = event.target.closest(".case-toggle");
  if (!toggle) return;

  event.preventDefault();
  const card = toggle.closest(".case-card");
  if (card) {
    card.classList.toggle("open");
  }
});

const promptButtons = document.querySelectorAll(".prompt-pill");
const chatWindow = document.getElementById("chatWindow");
const responses = {
  "Tell me about Mary Jane.": "Mary Jane is a customer experience and operations professional with over 6 years of experience focused on support, healthcare-related workflows, and remote collaboration.",
  "Show customer service experience.": "Her background includes customer issue resolution, service continuity, order support, and maintaining calm, dependable communication in fast-moving environments.",
  "Show healthcare experience.": "She has worked in healthcare-facing support operations including provider services, eligibility and benefits verification, claims investigation, and documentation-oriented responsibilities.",
  "What leadership experience does she have?": "She has experience supporting team coordination, daily execution, and dependable collaboration, with a strong sense of accountability in service-driven work.",
  "What software does she use?": "She works comfortably with Microsoft Office, Google Workspace, CRM systems, Zoho, Canva, Zoom, and AI tools such as ChatGPT and Gemini."
};

promptButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const prompt = button.dataset.prompt;
    const userBubble = document.createElement("div");
    userBubble.className = "chat-bubble user";
    userBubble.innerHTML = `<p>${prompt}</p>`;
    chatWindow?.appendChild(userBubble);

    const assistantBubble = document.createElement("div");
    assistantBubble.className = "chat-bubble assistant";
    assistantBubble.innerHTML = "<p>Thinking�</p>";
    chatWindow?.appendChild(assistantBubble);

    setTimeout(() => {
      assistantBubble.innerHTML = `<p>${responses[prompt] || "I can help with that."}</p>`;
    }, 650);
  });
});

const particleCanvas = document.getElementById("particles");
if (particleCanvas) {
  const ctx = particleCanvas.getContext("2d");
  const particles = [];
  const resize = () => {
    particleCanvas.width = window.innerWidth * window.devicePixelRatio;
    particleCanvas.height = window.innerHeight * window.devicePixelRatio;
    ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    particles.length = 0;
    const count = Math.min(130, Math.floor(window.innerWidth / 12));
    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.4 + 0.4,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.6 + 0.2
      });
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (particle.x < 0 || particle.x > window.innerWidth) particle.vx *= -1;
      if (particle.y < 0 || particle.y > window.innerHeight) particle.vy *= -1;

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(129, 184, 255, ${particle.alpha})`;
      ctx.fill();

      for (let j = index + 1; j < particles.length; j += 1) {
        const next = particles[j];
        const distance = Math.hypot(particle.x - next.x, particle.y - next.y);
        if (distance < 110) {
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(next.x, next.y);
          ctx.strokeStyle = `rgba(129, 184, 255, ${0.08 * (1 - distance / 110)})`;
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  };

  window.addEventListener("resize", resize);
  resize();
  draw();
}

