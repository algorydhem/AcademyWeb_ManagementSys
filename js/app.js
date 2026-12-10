// ============================================
// app.js — Integrated management application and role-based routing
// ============================================
import { loadAll } from "./data.js";
import { login, logout, getCurrentUser, hasPermission } from "./auth.js";
import { showDashboard } from "./dashboard.js";
import { showStudents } from "./students.js";
import { showTeachers } from "./teachers.js";
import { showCourses, showSchedule } from "./courses.js";
import { showAttendance } from "./attendance.js";
import { showPendingFees, showPayments } from "./fees.js";
import { showSalaries } from "./salaries.js";
import { showReports } from "./reports.js";
import { showSettings } from "./settings.js";
import { showToast, showModal, closeModal, toggleSidebar, closeSidebar, toggleDarkMode, applyStoredTheme, esc } from "./ui.js";

const MENUS = {
  admin: [
    { key: "dashboard", label: "Dashboard", icon: "fa-chart-pie", action: showDashboard },
    { key: "students", label: "Students", icon: "fa-user-graduate", action: showStudents, perm: "view_students" },
    { key: "teachers", label: "Teachers", icon: "fa-chalkboard-teacher", action: showTeachers, perm: "manage_teachers" },
    { key: "courses", label: "Subjects", icon: "fa-book", action: showCourses, perm: "view_courses" },
    { key: "attendance", label: "Attendance", icon: "fa-calendar-check", action: showAttendance, perm: "mark_attendance" },
    { key: "pending-fees", label: "Pending Fees", icon: "fa-money-bill-wave", action: showPendingFees, perm: "receive_fee" },
    { key: "payments", label: "Payments", icon: "fa-receipt", action: showPayments, perm: "view_payments" },
    { key: "salaries", label: "Salaries", icon: "fa-wallet", action: showSalaries, perm: "manage_salaries" },
    { key: "reports", label: "Reports", icon: "fa-chart-bar", action: showReports, perm: "view_reports" },
    { key: "settings", label: "Settings", icon: "fa-cog", action: showSettings, perm: "manage_settings" }
  ],
  teacher: [
    { key: "dashboard", label: "Dashboard", icon: "fa-chart-pie", action: showDashboard },
    { key: "courses", label: "My Subjects", icon: "fa-book", action: showCourses, perm: "view_courses" },
    { key: "students", label: "My Students", icon: "fa-user-graduate", action: showStudents, perm: "view_students" },
    { key: "attendance", label: "Attendance", icon: "fa-calendar-check", action: showAttendance, perm: "mark_attendance" },
    { key: "salaries", label: "My Salary", icon: "fa-wallet", action: showSalaries, perm: "view_own_salary" },
    { key: "schedule", label: "Schedule", icon: "fa-clock", action: showSchedule, perm: "view_schedule" }
  ],
  receptionist: [
    { key: "dashboard", label: "Dashboard", icon: "fa-chart-pie", action: showDashboard },
    { key: "students", label: "Students", icon: "fa-user-graduate", action: showStudents, perm: "view_students" },
    { key: "pending-fees", label: "Pending Fees", icon: "fa-money-bill-wave", action: showPendingFees, perm: "receive_fee" },
    { key: "payments", label: "Payments & Receipts", icon: "fa-receipt", action: showPayments, perm: "view_payments" }
  ]
};

let dataReady;
function ensureDataLoaded() {
  if (!dataReady) {
    dataReady = loadAll().catch(error => {
      dataReady = null;
      throw error;
    });
  }
  return dataReady;
}

export async function authenticateManager(username, password) {
  await ensureDataLoaded();
  return login(username, password);
}

function permittedItems(role) {
  return (MENUS[role] || []).filter(item => !item.perm || hasPermission(item.perm));
}

function renderSidebar(role, activeKey) {
  const nav = document.getElementById("sidebarNav");
  const items = permittedItems(role);
  nav.innerHTML = items.map((item, index) => `<button data-index="${index}" data-nav="${item.key}" class="navItem w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition ${item.key === activeKey ? "active" : ""}" ${item.key === activeKey ? 'aria-current="page"' : ""}>
      <i class="fas ${item.icon} w-5 text-center text-blue-600 dark:text-blue-400"></i><span>${esc(item.label)}</span></button>`).join("");
  nav.querySelectorAll(".navItem").forEach(button => button.addEventListener("click", () => {
    const target = `#management/${button.dataset.nav}`;
    if (location.hash === target) showManagementRoute(button.dataset.nav);
    else location.hash = target;
  }));
}

export function showManagementRoute(key = "dashboard") {
  const user = getCurrentUser();
  if (!user) {
    showToast("Please sign in to access the management workspace.", "error");
    if (location.hash !== "#login") location.hash = "#login";
    return false;
  }

  const items = permittedItems(user.role);
  let page = items.find(item => item.key === key);
  if (!page) {
    showToast("You don't have permission to open that management page.", "error");
    page = items.find(item => item.key === "dashboard");
    if (location.hash !== "#management/dashboard") location.hash = "#management/dashboard";
  }
  if (!page) {
    showToast("No management pages are available for this account.", "error");
    return false;
  }

  document.getElementById("publicSite").classList.add("hidden");
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
  document.getElementById("userBadge").textContent = `${user.name} (${user.role})`;
  renderSidebar(user.role, page.key);
  closeModal();
  closeSidebar();
  page.action();
  document.title = `${document.getElementById("pageTitle").textContent} | AcademiaHub`;
  return true;
}

function showProfile() {
  const user = getCurrentUser();
  if (!user) return;
  showModal("Your profile", `<div class="space-y-3 text-sm">
    <div class="flex items-center gap-3"><span class="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center"><i class="fas fa-user text-blue-600 dark:text-blue-300"></i></span>
      <div><strong class="block text-base">${esc(user.name)}</strong><span class="text-gray-500">${esc(user.role)} account · demo</span></div></div>
    <div class="border-t dark:border-gray-700 pt-3"><span class="text-gray-500">Username</span><strong class="float-right">${esc(user.username)}</strong></div>
    ${user.teacherId ? `<div><span class="text-gray-500">Teacher ID</span><strong class="float-right">${esc(user.teacherId)}</strong></div>` : ""}
    <p class="text-xs text-gray-500">This is a frontend demonstration profile. Authentication is not production-secure.</p>
    <div class="flex justify-end"><button type="button" onclick="closeModal()" class="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg">Close</button></div>
  </div>`, { width: "max-w-sm" });
}

function showNotifications() {
  const user = getCurrentUser();
  if (!user) return;
  const message = {
    admin: "Review student records, fee activity, and academy settings from your dashboard.",
    teacher: "Your assigned subjects, student list, attendance, and schedule are ready.",
    receptionist: "Student admissions and fee tasks are available in your front-desk workspace."
  }[user.role];
  showModal("Notifications", `<div class="space-y-3">
    <article class="flex gap-3 rounded-lg border border-blue-100 dark:border-gray-700 bg-blue-50/70 dark:bg-blue-900/20 p-3">
      <span class="w-9 h-9 shrink-0 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-300"><i class="fas fa-bell"></i></span>
      <div><strong class="block text-sm">Workspace ready</strong><p class="mt-1 text-xs text-gray-600 dark:text-gray-300">${message}</p></div>
    </article>
    <p class="text-xs text-gray-500">Demo notification · No live notifications are connected.</p>
    <div class="flex justify-end"><button type="button" onclick="closeModal()" class="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg">Close</button></div>
  </div>`, { width: "max-w-sm" });
}

function init() {
  applyStoredTheme();
  document.getElementById("logoutBtn").addEventListener("click", () => {
    logout();
    closeModal();
    closeSidebar();
    location.hash = "#home";
    showToast("You have been logged out.", "info");
  });
  document.getElementById("managerMenuToggle").addEventListener("click", toggleSidebar);
  document.getElementById("sidebarOverlay").addEventListener("click", closeSidebar);
  document.getElementById("darkModeToggle").addEventListener("click", toggleDarkMode);
  document.getElementById("profileBtn").addEventListener("click", showProfile);
  document.getElementById("notificationsBtn").addEventListener("click", showNotifications);
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeSidebar(); });
  ensureDataLoaded().catch(error => {
    console.error("Unable to load saved demo data:", error);
    showToast("Unable to load saved demo data from this browser.", "error");
  });
}

init();
