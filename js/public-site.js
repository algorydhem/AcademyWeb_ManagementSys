import { authenticateManager, showManagementRoute } from "./app.js";
import { getCurrentUser } from "./auth.js";
import { showToast } from "./ui.js";

const image = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
const photos = {
  hero: image("photo-1523240795612-9a054b0db644", 1800),
  campus: image("photo-1562774053-701939374585"),
  students: image("photo-1523240795612-9a054b0db644"),
  library: image("photo-1507842217343-583bb7270b66"),
  classroom: image("photo-1524178232363-1fb2b075b655"),
  graduate: image("photo-1517486808906-6ca8b3f04846"),
  science: image("photo-1532094349884-543bc11b234d"),
  art: image("photo-1513364776144-60967b0f800f"),
  lecture: image("photo-1524178232363-1fb2b075b655")
};

const programs = [
  { title: "Matric", level: "School", length: "2 years", icon: "fa-book-open", tone: "blue", desc: "Build strong foundations in the sciences, humanities, and essential study skills.", tags: ["Grades 9–10", "On campus"] },
  { title: "Intermediate", level: "School", length: "2 years", icon: "fa-flask", tone: "mint", desc: "Choose a pathway that matches your interests and prepares you for university.", tags: ["Pre-medical", "Pre-engineering", "ICS"] },
  { title: "Computer Science", level: "Undergraduate", length: "4 years", icon: "fa-laptop-code", tone: "violet", desc: "Explore software, intelligent systems, and the technology shaping tomorrow.", tags: ["BS program", "8 semesters"] },
  { title: "Business Administration", level: "Undergraduate", length: "4 years", icon: "fa-chart-line", tone: "gold", desc: "Develop practical business insight, leadership, and entrepreneurial confidence.", tags: ["BS program", "8 semesters"] },
  { title: "English & Communication", level: "Undergraduate", length: "4 years", icon: "fa-pen-nib", tone: "rose", desc: "Strengthen your voice through literature, language, research, and communication.", tags: ["BS program", "8 semesters"] },
  { title: "Mathematics", level: "Undergraduate", length: "4 years", icon: "fa-square-root-variable", tone: "blue", desc: "Turn analytical thinking into a powerful toolkit for research and real-world problems.", tags: ["BS program", "8 semesters"] }
];

const news = [
  { category: "Campus", date: "October 18, 2026", title: "A new season of discovery begins on campus", desc: "Meet the faculty, find your community, and explore the spaces that make learning come alive.", image: photos.campus },
  { category: "Admissions", date: "October 12, 2026", title: "Applications are open for the 2027 intake", desc: "Explore our programs and start your application online. Our admissions team is here to help.", image: photos.students },
  { category: "Events", date: "October 04, 2026", title: "Ideas in action: the annual innovation showcase", desc: "Students bring research, design, and fresh thinking together for a day of hands-on discovery.", image: photos.science },
  { category: "Academics", date: "September 26, 2026", title: "Study smarter with our expanded library hours", desc: "The learning commons now welcomes students later during the busiest weeks of the term.", image: photos.library },
  { category: "Events", date: "September 14, 2026", title: "Creativity takes center stage at student arts week", desc: "A week of exhibitions, performances, and workshops celebrates expression across campus.", image: photos.art },
  { category: "Academics", date: "September 02, 2026", title: "Meet the mentors helping students find their path", desc: "Faculty advisers offer one-to-one guidance for course choices, projects, and future plans.", image: photos.lecture }
];

const gallery = [
  ["Campus in bloom", photos.campus], ["Learning together", photos.students],
  ["A quiet corner to focus", photos.library], ["Ideas take shape", photos.classroom],
  ["Community in action", photos.graduate], ["Curiosity in the lab", photos.science],
  ["Making room for creativity", photos.art], ["The next big idea", photos.lecture]
];

const faqs = [
  ["How do I apply to AcademiaHub?", "Start with our online registration form. It takes a few minutes, and our admissions team will follow up with the next steps and any documents you may need."],
  ["What programs can I study?", "We offer Matric and Intermediate pathways as well as undergraduate programs in Computer Science, Business Administration, English & Communication, and Mathematics."],
  ["Can I apply online?", "Yes. Submit the online registration form from this website. It is a frontend demonstration, so your request stays in this browser and is not sent to the institution."],
  ["What documents should I prepare?", "Applicants are usually asked for recent academic records, identification, and a recent photograph. The admissions team will confirm the exact requirements for your program."],
  ["How can I get help with student services?", "Use the student services request form to choose a topic and tell us how we can help. In this demo, your request is saved locally in your browser."],
  ["When can I visit the campus?", "Our reception is open Monday to Friday, 9:00 AM–4:00 PM. Contact us ahead of your visit so we can help you plan."],
  ["Where can I see announcements and events?", "Visit News & Announcements for updates about admissions, academic activities, and campus events. Use the category filters to find what you need."]
];

const routeTitles = {
  home: "Home", about: "About Us", services: "Our Services", programs: "Courses & Programs",
  admissions: "Admissions", registration: "Online Registration", "student-services": "Student Services",
  news: "Announcements & News", gallery: "Gallery", contact: "Contact Us", faqs: "FAQs"
};
const main = document.getElementById("siteMain");
const nav = document.getElementById("primaryNav");
const menuToggle = document.getElementById("menuToggle");
const dialog = document.getElementById("galleryDialog");
const publicSite = document.getElementById("publicSite");
const loginPage = document.getElementById("loginPage");
const app = document.getElementById("app");

function button(text, href, icon = "fa-arrow-right", outline = false) {
  return `<a class="button ${outline ? "button-outline" : ""}" href="${href}">${text}<i class="fas ${icon}" aria-hidden="true"></i></a>`;
}

function sectionIntro(eyebrow, title, copy, centered = false) {
  return `<div class="section-intro ${centered ? "text-center" : ""}"><span class="eyebrow">${eyebrow}</span><h2>${title}</h2><p>${copy}</p></div>`;
}

function homePage() {
  return `<section class="hero">
    <img class="hero-image" src="${photos.hero}" alt="Students celebrating together on campus" fetchpriority="high">
    <div class="hero-shade"></div>
    <div class="site-container hero-content"><span class="hero-kicker"><i class="fas fa-sun" aria-hidden="true"></i> A place to find your bright</span>
      <h1>Learn boldly.<br><span>Go further.</span></h1>
      <p>Good things start with a question. Find the people, programs, and possibilities to turn yours into something more.</p>
      <div class="button-row">${button("Explore programs", "#programs")}${button("How to apply", "#admissions", "fa-arrow-right", true)}</div>
      <div class="hero-proof"><span class="proof-avatars"><i class="fas fa-user-graduate"></i><i class="fas fa-user-graduate"></i><i class="fas fa-user-graduate"></i></span><span>A welcoming community.<br><strong>Room to become.</strong></span></div>
    </div>
    <a class="hero-scroll" href="#welcome"><span>Discover AcademiaHub</span><i class="fas fa-arrow-down" aria-hidden="true"></i></a>
  </section>
  <section id="welcome" class="welcome-section section-space">
    <div class="site-container welcome-grid">
      <div class="welcome-photo"><img src="${photos.students}" alt="Students learning and sharing ideas" loading="lazy"><span class="photo-note"><strong>Curiosity</strong> is a great place to start.</span></div>
      <div class="welcome-copy"><span class="eyebrow">Welcome to AcademiaHub</span><h2>Education that opens up <em>what's possible.</em></h2>
        <p>We bring ambitious learners together with thoughtful teaching, practical experiences, and a community that helps everyone move forward.</p>
        <div class="welcome-stats"><div><strong>20<span>+</span></strong><span>years of learning</span></div><div><strong>12<span>+</span></strong><span>study pathways</span></div><div><strong>1</strong><span>connected community</span></div></div>
        ${button("Get to know us", "#about", "fa-arrow-right", true)}
      </div>
    </div>
  </section>
  <section class="program-section section-space">
    <div class="site-container">${sectionIntro("Find your direction", "A program for what comes next", "Build confidence, discover a subject you love, and take your next step with support.", true)}
      <div class="program-grid">${programs.slice(0, 3).map(programCard).join("")}</div><div class="section-action">${button("Explore all programs", "#programs")}</div>
    </div>
  </section>
  <section class="experience-section section-space"><div class="site-container experience-grid">
    <div>${sectionIntro("More than a classroom", "A campus that moves with you", "Learn by doing, find people who share your interests, and make the most of every day.")}<div class="experience-points">
      <div><span class="feature-icon"><i class="fas fa-people-group"></i></span><span><strong>Find your people</strong><small>Join a supportive, curious community.</small></span></div>
      <div><span class="feature-icon"><i class="fas fa-compass"></i></span><span><strong>Make your next move</strong><small>Get guidance for study and beyond.</small></span></div>
      <div><span class="feature-icon"><i class="fas fa-lightbulb"></i></span><span><strong>Put ideas to work</strong><small>Practice skills through real experiences.</small></span></div>
    </div>${button("Discover campus services", "#services", "fa-arrow-right", true)}</div>
    <div class="experience-photo"><img src="${photos.classroom}" alt="Students working together in a bright classroom" loading="lazy"><div class="experience-caption"><span class="eyebrow">Learn together</span><strong>Every day brings<br>a new possibility.</strong></div></div>
  </div></section>
  <section class="news-section section-space"><div class="site-container">${sectionIntro("What's happening", "A little news from campus", "The people, projects, and moments making this a lively place to learn.", true)}
    <div class="news-grid">${news.slice(0, 3).map((item, index) => newsCard(item, index)).join("")}</div><div class="section-action">${button("See all news", "#news", "fa-arrow-right", true)}</div></div>
  </section>
  ${ctaBand("Your next chapter can start here.", "Find a program that fits your ambitions, and take that first step with us.", "Explore admissions", "#admissions")}`;
}

function programCard(program) {
  return `<article class="program-card"><div class="program-card-top"><span class="program-icon tone-${program.tone}"><i class="fas ${program.icon}" aria-hidden="true"></i></span><span class="program-length">${program.length}</span></div>
    <p class="card-eyebrow">${program.level}</p><h3>${program.title}</h3><p>${program.desc}</p><div class="tag-row">${program.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
    <a class="text-link" href="#admissions">Explore this program <i class="fas fa-arrow-right" aria-hidden="true"></i></a></article>`;
}

function newsCard(item, index) {
  return `<article class="news-card"><button class="news-image" type="button" data-news-index="${index}" aria-label="Read story: ${item.title}"><img src="${item.image}" alt="" loading="lazy"><span>${item.category}</span></button>
    <div class="news-card-content"><p class="news-date">${item.date}</p><h3>${item.title}</h3><p>${item.desc}</p><button class="text-link" type="button" data-news-index="${index}">Read story <i class="fas fa-arrow-right" aria-hidden="true"></i></button></div></article>`;
}

function ctaBand(title, copy, label, href) {
  return `<section class="cta-band"><div class="site-container cta-inner"><div><span class="eyebrow eyebrow-light">Make your next move</span><h2>${title}</h2><p>${copy}</p></div>${button(label, href, "fa-arrow-right", true)}</div></section>`;
}

function aboutPage() {
  return `<section class="page-hero page-hero-about"><div class="site-container page-hero-content"><span class="eyebrow eyebrow-light">A little about us</span><h1>Big questions.<br><span>Bright futures.</span></h1><p>AcademiaHub is a place to explore your interests, grow your confidence, and find your own way forward.</p></div></section>
  <section class="section-space"><div class="site-container story-grid"><div>${sectionIntro("Our story", "A learning community built around possibility", "We believe education is at its best when it helps people ask better questions, discover what they can do, and imagine what they might become.")}<p class="body-copy">AcademiaHub brings school and undergraduate pathways together in a welcoming, student-centered environment. Our educators connect strong academic foundations with the encouragement and practical experience learners need to take their next step.</p><p class="body-copy">We're proud of a community where every perspective belongs, collaboration is part of the everyday, and progress is something we make together.</p>${button("Explore our programs", "#programs")}</div><img class="story-image" src="${photos.campus}" alt="A welcoming university campus" loading="lazy"></div></section>
  <section class="values-section section-space"><div class="site-container">${sectionIntro("What guides us", "Our values, in the everyday", "A few things we try to bring into every class, conversation, and campus moment.", true)}<div class="values-grid">
    ${[["fa-heart", "Belonging", "A respectful community makes room for every learner and every perspective."], ["fa-compass", "Curiosity", "Questions, exploration, and thoughtful challenge make learning meaningful."], ["fa-handshake", "Integrity", "We act with care, fairness, and responsibility in all that we do."], ["fa-seedling", "Growth", "We celebrate progress and support each learner on their own path."]].map(([icon, title, copy]) => `<article class="value-card"><span class="feature-icon"><i class="fas ${icon}"></i></span><h3>${title}</h3><p>${copy}</p></article>`).join("")}
    </div></div></section>${ctaBand("Find a place to grow.", "See where your interests could take you.", "Meet our programs", "#programs")}`;
}

function servicesPage() {
  const items = [
    ["fa-book-open", "Learning support", "Study skills, subject guidance, and one-to-one help to find your rhythm.", "Explore student support", "#student-services", "blue"],
    ["fa-compass", "Academic advising", "Get thoughtful guidance as you choose courses and plan your next steps.", "Request an adviser", "#student-services", "mint"],
    ["fa-laptop", "Digital learning", "Access learning resources and tools that make it easier to stay connected.", "Ask about access", "#student-services", "violet"],
    ["fa-people-group", "Campus community", "Find events, activities, and people who share what you care about.", "See campus life", "#gallery", "gold"],
    ["fa-universal-access", "Accessibility support", "Talk with our team about reasonable accommodations and inclusive learning.", "Contact student services", "#student-services", "rose"],
    ["fa-user-tie", "Career guidance", "Explore your strengths, build confidence, and prepare for the world beyond study.", "Talk to our team", "#student-services", "blue"]
  ];
  return `<section class="page-hero page-hero-services"><div class="site-container page-hero-content"><span class="eyebrow eyebrow-light">Here for your next step</span><h1>Support that helps<br><span>you move forward.</span></h1><p>Learning is a team effort. Our services are here to make the journey a little easier.</p></div></section>
  <section class="section-space"><div class="site-container">${sectionIntro("Our services", "A little help goes a long way", "From getting started to finding your next opportunity, there are people ready to help.")}<div class="services-grid">${items.map(([icon, title, copy, link, href, tone]) => `<article class="service-card"><span class="program-icon tone-${tone}"><i class="fas ${icon}"></i></span><h3>${title}</h3><p>${copy}</p><a class="text-link" href="${href}">${link}<i class="fas fa-arrow-right"></i></a></article>`).join("")}</div></div></section>
  ${ctaBand("Not sure where to start?", "Tell us what you need and we’ll help connect you to the right person.", "Make a service request", "#student-services")}`;
}

function programsPage() {
  const options = [...new Set(programs.map(item => item.level))];
  return `<section class="page-hero page-hero-programs"><div class="site-container page-hero-content"><span class="eyebrow eyebrow-light">Courses &amp; programs</span><h1>Follow what<br><span>makes you curious.</span></h1><p>Choose a pathway that meets you where you are and takes you where you want to go.</p></div></section>
  <section class="section-space"><div class="site-container">${sectionIntro("Find your fit", "Explore your options", "Filter by study level or search by subject to find a program to explore.")}
    <div class="filter-bar"><label class="search-field"><i class="fas fa-search" aria-hidden="true"></i><span class="sr-only">Search courses</span><input id="programSearch" type="search" placeholder="Search subjects or programs"></label><label class="select-field"><span class="sr-only">Filter by study level</span><select id="programLevel"><option value="">All study levels</option>${options.map(level => `<option>${level}</option>`).join("")}</select></label><span id="programCount" class="filter-count"></span></div>
    <div id="programResults" class="program-grid program-grid-all">${programs.map(programCard).join("")}</div>
  </div></section>${ctaBand("Found a path worth exploring?", "Our admissions team can help you understand the application process.", "How to apply", "#admissions")}`;
}

function admissionsPage() {
  const steps = [["01", "Explore", "Compare programs and choose a pathway that feels right for your interests."], ["02", "Register", "Complete the short online form to tell us what you would like to study."], ["03", "Connect", "Our admissions team will guide you through the next steps and documents."], ["04", "Get started", "Confirm your place, plan your first day, and join the AcademiaHub community."]];
  return `<section class="page-hero page-hero-admissions"><div class="site-container page-hero-content"><span class="eyebrow eyebrow-light">Admissions</span><h1>Your next step<br><span>starts right here.</span></h1><p>We’ll help you navigate the process, one clear step at a time.</p><div class="button-row">${button("Start registration", "#registration")}${button("Ask us a question", "#contact", "fa-arrow-right", true)}</div></div></section>
  <section class="section-space"><div class="site-container">${sectionIntro("How it works", "Four steps to get going", "A simple path from exploring your options to joining your new learning community.", true)}<div class="steps-grid">${steps.map(([number, title, copy]) => `<article class="step-card"><span>${number}</span><h3>${title}</h3><p>${copy}</p></article>`).join("")}</div></div></section>
  <section class="admissions-details section-space"><div class="site-container details-grid"><div>${sectionIntro("Before you begin", "A few helpful things to know", "Application requirements can vary by program. Our team will confirm the details for your chosen pathway.")}<ul class="check-list"><li><i class="fas fa-circle-check"></i> Choose the program you want to explore.</li><li><i class="fas fa-circle-check"></i> Keep recent academic records handy.</li><li><i class="fas fa-circle-check"></i> Include contact details where we can reach you.</li><li><i class="fas fa-circle-check"></i> Ask us if you need help or an accommodation.</li></ul></div><div class="admission-help-card"><span class="program-icon tone-mint"><i class="fas fa-comments"></i></span><h3>Questions along the way?</h3><p>Our admissions team is happy to help you understand your options and what comes next.</p><a href="tel:+9242111222333">Call +92 42 111 222 333</a><a href="mailto:admissions@academiahub.edu">admissions@academiahub.edu</a></div></div></section>
  ${ctaBand("Ready to take the first step?", "Start your online registration. It only takes a few minutes.", "Register online", "#registration")}`;
}

function registrationPage() {
  return `<section class="page-hero page-hero-registration"><div class="site-container page-hero-content"><span class="eyebrow eyebrow-light">Online registration</span><h1>Tell us what<br><span>you’d love to learn.</span></h1><p>Share a few details and our admissions team will be in touch. This is a local demo form; no information is sent to a server.</p></div></section>
  <section class="section-space form-section"><div class="site-container form-layout"><div><span class="eyebrow">Your first step</span><h2>Start your application</h2><p class="body-copy">Complete the form to register your interest. Fields marked with an asterisk are required.</p><div class="form-aside"><i class="fas fa-shield-heart"></i><span><strong>Your details stay in this browser</strong><small>This demonstration stores your request locally and does not transmit it.</small></span></div><div class="contact-mini"><strong>Need a hand?</strong><a href="tel:+9242111222333">+92 42 111 222 333</a><a href="mailto:admissions@academiahub.edu">admissions@academiahub.edu</a></div></div>
    <form class="site-form" data-demo-form="registration" novalidate><h3>Applicant details</h3><div class="form-grid">
      <label>Full name <span>*</span><input name="name" autocomplete="name" required minlength="2" placeholder="Your full name"></label>
      <label>Email address <span>*</span><input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label>
      <label>Phone number <span>*</span><input name="phone" type="tel" autocomplete="tel" required placeholder="+92 300 1234567"></label>
      <label>Program of interest <span>*</span><select name="program" required><option value="">Choose a program</option>${programs.map(program => `<option>${program.title}</option>`).join("")}</select></label>
      <label>Last completed education<select name="education"><option value="">Choose an option</option><option>Middle school</option><option>Matric / O-levels</option><option>Intermediate / A-levels</option><option>Undergraduate</option><option>Other</option></select></label>
      <label>Preferred start<select name="start"><option value="">Choose a term</option><option>Fall 2027</option><option>Spring 2028</option><option>I'm flexible</option></select></label>
      <label class="form-span">Anything you’d like us to know?<textarea name="message" rows="4" placeholder="Share a question or tell us what interests you."></textarea></label>
    </div><label class="consent-check"><input name="consent" type="checkbox" required><span>I agree to be contacted about my program enquiry. <b>*</b></span></label>
    <p class="form-error" data-form-error role="alert"></p><button class="button form-submit" type="submit">Submit registration <i class="fas fa-arrow-right"></i></button><p class="form-note">Frontend demo only · Your form is saved on this device.</p></form>
  </div></section>`;
}

function studentServicesPage() {
  return `<section class="page-hero page-hero-students"><div class="site-container page-hero-content"><span class="eyebrow eyebrow-light">Student services</span><h1>We’re here<br><span>when you need us.</span></h1><p>Find the right support, ask a question, or tell us how we can make your learning experience better.</p></div></section>
  <section class="section-space"><div class="site-container">${sectionIntro("A community that cares", "Support for every step", "Tell us what you need and we’ll point you in the right direction.")}<div class="student-support-grid">
    ${[["fa-book-reader", "Study support", "Subject guidance, study strategies, and help building a routine."], ["fa-heart", "Wellbeing", "A caring first conversation and connections to the right resources."], ["fa-universal-access", "Accessibility", "Talk through learning accommodations and accessible resources."], ["fa-user-graduate", "Academic advising", "Plan course choices and next steps with an academic adviser."]].map(([icon, title, copy]) => `<article><span class="feature-icon"><i class="fas ${icon}"></i></span><h3>${title}</h3><p>${copy}</p></article>`).join("")}
  </div></div></section>
  <section class="section-space request-section"><div class="site-container form-layout"><div>${sectionIntro("Service request", "How can we help?", "Choose a topic and leave a note. A team member can follow up in this demo scenario.")}<div class="form-aside"><i class="fas fa-lock"></i><span><strong>Private by design</strong><small>Your demo request is saved only in your browser.</small></span></div></div>
    <form class="site-form" data-demo-form="service"><h3>Tell us what you need</h3><div class="form-grid">
      <label>Your name <span>*</span><input name="name" autocomplete="name" required minlength="2" placeholder="Your name"></label>
      <label>Email address <span>*</span><input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label>
      <label>Student ID <input name="studentId" placeholder="Optional"></label>
      <label>What can we help with? <span>*</span><select name="topic" required><option value="">Choose a service</option><option>Study support</option><option>Wellbeing</option><option>Accessibility support</option><option>Academic advising</option><option>Digital learning</option><option>Something else</option></select></label>
      <label class="form-span">How can we help? <span>*</span><textarea name="message" rows="5" required minlength="10" placeholder="Share a little about what you need."></textarea></label>
    </div><p class="form-error" data-form-error role="alert"></p><button class="button form-submit" type="submit">Send service request <i class="fas fa-arrow-right"></i></button><p class="form-note">Frontend demo only · No information is sent to a server.</p></form>
  </div></section>`;
}

function newsPage() {
  const categories = [...new Set(news.map(item => item.category))];
  return `<section class="page-hero page-hero-news"><div class="site-container page-hero-content"><span class="eyebrow eyebrow-light">Announcements &amp; news</span><h1>Good things<br><span>are happening here.</span></h1><p>Catch up on the latest ideas, events, and updates from across our community.</p></div></section>
  <section class="section-space"><div class="site-container">${sectionIntro("The latest", "Stories from AcademiaHub", "Browse campus updates, academic news, and upcoming events.")}<div class="filter-bar news-filter">
    <label class="search-field"><i class="fas fa-search" aria-hidden="true"></i><span class="sr-only">Search news</span><input id="newsSearch" type="search" placeholder="Search news"></label>
    <div class="filter-chips"><button class="filter-chip active" type="button" data-news-category="">All stories</button>${categories.map(category => `<button class="filter-chip" type="button" data-news-category="${category}">${category}</button>`).join("")}</div>
  </div><div id="newsResults" class="news-grid news-grid-all">${news.map(newsCard).join("")}</div><p id="newsEmpty" class="empty-message" hidden>No stories match your search. Try another word or category.</p></div></section>`;
}

function galleryPage() {
  return `<section class="page-hero page-hero-gallery"><div class="site-container page-hero-content"><span class="eyebrow eyebrow-light">Life at AcademiaHub</span><h1>Moments make<br><span>the memories.</span></h1><p>A glimpse of the people, ideas, and everyday moments that bring our campus to life.</p></div></section>
  <section class="section-space"><div class="site-container">${sectionIntro("Campus gallery", "A place to learn, connect, and grow", "Select any photo to take a closer look.")}<div class="gallery-grid">${gallery.map(([caption, src], index) => `<button type="button" class="gallery-item" data-gallery-index="${index}" aria-label="View photo: ${caption}"><img src="${src}" alt="${caption}" loading="lazy"><span><strong>${caption}</strong><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></span></button>`).join("")}</div></div></section>${ctaBand("Come see it for yourself.", "We’d love to show you around.", "Plan a visit", "#contact")}`;
}

function contactPage() {
  return `<section class="page-hero page-hero-contact"><div class="site-container page-hero-content"><span class="eyebrow eyebrow-light">Contact us</span><h1>We’d love to<br><span>hear from you.</span></h1><p>Ask a question, plan a visit, or let us help you find your next step.</p></div></section>
  <section class="section-space"><div class="site-container contact-layout"><div>${sectionIntro("Say hello", "Let’s start a conversation", "Reach out and we’ll help connect you with the right team.")}<div class="contact-cards">
    <a href="tel:+9242111222333"><span class="feature-icon"><i class="fas fa-phone"></i></span><span><small>Call our team</small><strong>+92 42 111 222 333</strong></span></a>
    <a href="mailto:hello@academiahub.edu"><span class="feature-icon"><i class="fas fa-envelope"></i></span><span><small>Send us an email</small><strong>hello@academiahub.edu</strong></span></a>
    <div><span class="feature-icon"><i class="fas fa-location-dot"></i></span><span><small>Visit the campus</small><strong>21 Learning Lane, Knowledge District, Lahore</strong></span></div>
    <div><span class="feature-icon"><i class="fas fa-clock"></i></span><span><small>Reception hours</small><strong>Monday–Friday · 9:00 AM–4:00 PM</strong></span></div>
  </div><div class="map-placeholder"><i class="fas fa-map-location-dot"></i><strong>Come find us</strong><span>Knowledge District · Lahore, Pakistan</span></div></div>
    <form class="site-form contact-form" data-demo-form="contact"><h3>Send a message</h3><p>We’ll help direct your question to the right place.</p>
      <label>Your name <span>*</span><input name="name" autocomplete="name" required minlength="2" placeholder="Your name"></label>
      <label>Email address <span>*</span><input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label>
      <label>Topic <span>*</span><select name="topic" required><option value="">Choose a topic</option><option>Admissions</option><option>Programs</option><option>Student services</option><option>Campus visit</option><option>Other</option></select></label>
      <label>Your message <span>*</span><textarea name="message" rows="6" required minlength="10" placeholder="How can we help?"></textarea></label>
      <p class="form-error" data-form-error role="alert"></p><button class="button form-submit" type="submit">Send message <i class="fas fa-arrow-right"></i></button><p class="form-note">Frontend demo only · Your message stays on this device.</p>
    </form>
  </div></section>`;
}

function faqsPage() {
  return `<section class="page-hero page-hero-faqs"><div class="site-container page-hero-content"><span class="eyebrow eyebrow-light">Frequently asked questions</span><h1>A few answers<br><span>to get you going.</span></h1><p>Looking for something specific? Search the questions or get in touch with our team.</p></div></section>
  <section class="section-space"><div class="site-container faq-layout"><div><span class="eyebrow">FAQs</span><h2>Good to know</h2><label class="search-field faq-search"><i class="fas fa-search" aria-hidden="true"></i><span class="sr-only">Search questions</span><input id="faqSearch" type="search" placeholder="Search questions"></label>${button("Still have a question?", "#contact", "fa-arrow-right", true)}</div>
    <div id="faqResults" class="faq-list">${faqs.map(([question, answer], index) => `<details class="faq-item" ${index === 0 ? "open" : ""}><summary>${question}<i class="fas fa-plus" aria-hidden="true"></i></summary><p>${answer}</p></details>`).join("")}</div>
  </div></section>${ctaBand("We're happy to help.", "Reach out and we’ll help point you in the right direction.", "Contact our team", "#contact")}`;
}

const pages = {
  home: homePage, about: aboutPage, services: servicesPage, programs: programsPage, admissions: admissionsPage,
  registration: registrationPage, "student-services": studentServicesPage, news: newsPage, gallery: galleryPage,
  contact: contactPage, faqs: faqsPage
};

function renderPage(route) {
  main.innerHTML = pages[route]();
  document.title = `${routeTitles[route]} | AcademiaHub`;
  document.querySelectorAll("[data-nav]").forEach(link => {
    const active = link.dataset.nav === route;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  nav.classList.remove("nav-open");
  document.querySelectorAll(".nav-dropdown[open]").forEach(dropdown => dropdown.removeAttribute("open"));
  window.scrollTo({ top: 0, behavior: "instant" });
  if (location.hash.slice(1) === "welcome") document.getElementById("welcome")?.scrollIntoView();
  if (route === "programs") filterPrograms();
}

function showLogin() {
  publicSite.classList.add("hidden");
  app.classList.add("hidden");
  loginPage.classList.remove("hidden");
  document.title = "Sign in | AcademiaHub";
  document.getElementById("loginError").hidden = true;
  document.getElementById("username").focus();
}

function handleRouteChange() {
  const fragment = location.hash.slice(1).split("?")[0];
  if (fragment === "login") {
    showLogin();
    return;
  }
  if (fragment === "management" || fragment.startsWith("management/")) {
    if (!getCurrentUser()) {
      showToast("Sign in to open the management workspace.", "warning");
      location.hash = "#login";
      return;
    }
    publicSite.classList.add("hidden");
    loginPage.classList.add("hidden");
    const key = fragment.slice("management/".length) || "dashboard";
    showManagementRoute(key);
    return;
  }

  const route = pages[fragment] ? fragment : "home";
  publicSite.classList.remove("hidden");
  loginPage.classList.add("hidden");
  app.classList.add("hidden");
  renderPage(route);
}

const loginForm = document.getElementById("loginForm");
loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  const username = loginForm.elements.username.value.trim();
  const password = loginForm.elements.password.value;
  const error = document.getElementById("loginError");
  const submit = loginForm.querySelector('[type="submit"]');
  error.hidden = true;

  if (!username || !password) {
    error.textContent = "Enter your username and password to continue.";
    error.hidden = false;
    (!username ? loginForm.elements.username : loginForm.elements.password).focus();
    return;
  }

  submit.disabled = true;
  try {
    const user = await authenticateManager(username, password);
    if (!user) {
      error.textContent = "Those demo credentials weren't recognized. Check them and try again.";
      error.hidden = false;
      showToast("Unable to sign in with those demo credentials.", "error");
      return;
    }
    loginForm.reset();
    document.getElementById("password").type = "password";
    document.getElementById("togglePassword").setAttribute("aria-label", "Show password");
    document.getElementById("togglePassword").setAttribute("aria-pressed", "false");
    document.querySelector("#togglePassword i").className = "fas fa-eye";
    location.hash = "#management/dashboard";
    showToast(`Welcome, ${user.name}`);
  } catch (loadError) {
    console.error("Unable to prepare the management demo for sign-in:", loadError);
    error.textContent = "The management demo couldn't load its saved data. Please try again.";
    error.hidden = false;
    showToast("Unable to load management demo data.", "error");
  } finally {
    submit.disabled = false;
  }
});

document.getElementById("togglePassword").addEventListener("click", event => {
  const input = document.getElementById("password");
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  event.currentTarget.setAttribute("aria-label", show ? "Hide password" : "Show password");
  event.currentTarget.setAttribute("aria-pressed", String(show));
  event.currentTarget.querySelector("i").className = `fas ${show ? "fa-eye-slash" : "fa-eye"}`;
});

document.querySelectorAll("[data-demo-user]").forEach(button => button.addEventListener("click", () => {
  loginForm.elements.username.value = button.dataset.demoUser;
  loginForm.elements.password.value = button.dataset.demoPassword;
  document.getElementById("loginError").hidden = true;
  loginForm.elements.password.focus();
}));

function filterPrograms() {
  const search = document.getElementById("programSearch");
  const level = document.getElementById("programLevel");
  const results = document.getElementById("programResults");
  if (!search || !level || !results) return;
  const query = search.value.trim().toLowerCase();
  const filtered = programs.filter(program => (!level.value || program.level === level.value)
    && (!query || `${program.title} ${program.desc} ${program.tags.join(" ")}`.toLowerCase().includes(query)));
  results.innerHTML = filtered.map(programCard).join("");
  document.getElementById("programCount").textContent = `${filtered.length} ${filtered.length === 1 ? "program" : "programs"}`;
  if (!filtered.length) results.innerHTML = '<p class="empty-message">No programs match those filters. Try a different search.</p>';
}

let activeNewsCategory = "";
function filterNews() {
  const search = document.getElementById("newsSearch");
  const results = document.getElementById("newsResults");
  if (!search || !results) return;
  const query = search.value.trim().toLowerCase();
  const filtered = news.filter(item => (!activeNewsCategory || item.category === activeNewsCategory)
    && (!query || `${item.title} ${item.desc} ${item.category}`.toLowerCase().includes(query)));
  results.innerHTML = filtered.map(item => newsCard(item, news.indexOf(item))).join("");
  document.getElementById("newsEmpty").hidden = filtered.length > 0;
  results.hidden = filtered.length === 0;
}

function filterFaqs() {
  const query = document.getElementById("faqSearch").value.trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll(".faq-item").forEach(item => {
    const matches = item.textContent.toLowerCase().includes(query);
    item.hidden = !matches;
    if (matches) visible++;
  });
  let empty = document.getElementById("faqEmpty");
  if (!visible && !empty) {
    empty = document.createElement("p");
    empty.id = "faqEmpty";
    empty.className = "empty-message";
    empty.textContent = "No questions match your search. Try another word or contact our team.";
    document.getElementById("faqResults").append(empty);
  } else if (visible && empty) empty.remove();
}

function saveDemoRecord(type, values) {
  const storageKey = `academiahub-public-${type}`;
  let records;
  try {
    records = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (!Array.isArray(records)) throw new Error("Stored demo data has an unexpected format.");
    records.push({ reference: `AH-${Date.now().toString().slice(-8)}`, submittedAt: new Date().toISOString(), ...values });
    localStorage.setItem(storageKey, JSON.stringify(records));
  } catch (error) {
    console.error("Unable to save the demo request in this browser:", error);
    showToast("We couldn't save your request in this browser. Check storage availability and try again.", "error");
    return false;
  }
  return true;
}

main.addEventListener("input", event => {
  if (event.target.id === "programSearch") filterPrograms();
  if (event.target.id === "newsSearch") filterNews();
  if (event.target.id === "faqSearch") filterFaqs();
});
main.addEventListener("change", event => {
  if (event.target.id === "programLevel") filterPrograms();
});
main.addEventListener("click", event => {
  const category = event.target.closest("[data-news-category]");
  if (category) {
    activeNewsCategory = category.dataset.newsCategory;
    document.querySelectorAll("[data-news-category]").forEach(button => button.classList.toggle("active", button === category));
    filterNews();
    return;
  }
  const story = event.target.closest("[data-news-index]");
  if (story) {
    const item = news[Number(story.dataset.newsIndex)];
    document.getElementById("dialogImage").src = item.image;
    document.getElementById("dialogImage").alt = item.title;
    document.getElementById("dialogTitle").textContent = item.title;
    document.getElementById("dialogCaption").textContent = `${item.date} · ${item.desc}`;
    dialog.showModal();
    return;
  }
  const photo = event.target.closest("[data-gallery-index]");
  if (photo) {
    const [caption, src] = gallery[Number(photo.dataset.galleryIndex)];
    document.getElementById("dialogImage").src = src;
    document.getElementById("dialogImage").alt = caption;
    document.getElementById("dialogTitle").textContent = "";
    document.getElementById("dialogCaption").textContent = caption;
    dialog.showModal();
  }
});
main.addEventListener("submit", event => {
  const form = event.target.closest("[data-demo-form]");
  if (!form) return;
  event.preventDefault();
  const error = form.querySelector("[data-form-error]");
  error.textContent = "";
  if (!form.checkValidity()) {
    form.reportValidity();
    error.textContent = "Please check the required fields and try again.";
    showToast("Please check the highlighted fields.", "error");
    return;
  }
  const values = Object.fromEntries(new FormData(form).entries());
  for (const key of ["name", "message"]) {
    if (values[key] && values[key].trim().length < (key === "name" ? 2 : 10)) {
      error.textContent = key === "name" ? "Please enter your full name." : "Please include a little more detail in your message.";
      form.elements[key].focus();
      return;
    }
  }
  if (values.phone && !/^[0-9+()\s-]{7,20}$/.test(values.phone.trim())) {
    error.textContent = "Please enter a valid phone number.";
    form.elements.phone.focus();
    return;
  }
  if (!saveDemoRecord(form.dataset.demoForm, values)) {
    error.textContent = "Your request wasn't saved. Please try again.";
    return;
  }
  form.reset();
  const message = form.dataset.demoForm === "registration" ? "Registration saved in this browser demo."
    : form.dataset.demoForm === "service" ? "Service request saved in this browser demo."
      : "Message saved in this browser demo.";
  showToast(`${message} Our team would follow up in a live site.`, "success");
});

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  nav.classList.toggle("nav-open", open);
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape") document.querySelectorAll(".nav-dropdown[open]").forEach(dropdown => dropdown.removeAttribute("open"));
});
window.addEventListener("hashchange", () => {
  activeNewsCategory = "";
  handleRouteChange();
});
document.getElementById("currentYear").textContent = new Date().getFullYear();
handleRouteChange();
