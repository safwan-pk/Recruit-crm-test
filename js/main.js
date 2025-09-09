const menus = {
    Dashboard: [
      { title: "Dashboard Types", class: "menus-title" },
      { icon: "fa-solid fa-eye", title: "Overview", url: "#." },
      { icon: "fa-solid fa-list-alt", title: "Executive summary", url: "#.",  submenu: [
        { title: "Sub menu 1", url: "#." },
        { title: "Sub menu 2", url: "#." },
        { title: "Sub menu 3", url: "#." },
        { title: "Sub menu 4", url: "#." }
      ] },
      { icon: "fa-solid fa-list-alt", title: "Operations Dashboard", url: "#.",  submenu: [
        { title: "Sub menu 1", url: "#." },
        { title: "Sub menu 2", url: "#." },
        { title: "Sub menu 3", url: "#." },
        { title: "Sub menu 4", url: "#." }
      ] },
    ],
    Tasks: [
      { title: "Quick Actions", class: "menus-title" },
      { icon: "fa-solid fa-file-lines", title: "New Task"},
      { icon: "fa-solid fa-file-lines", title: "Filter Task"},
      { title: "My Tasks", class: "menus-title" },
      { icon: "fa-solid fa-list-alt", title: "Executive summary", url: "#.",  submenu: [
        { title: "Sub menu 1", url: "#." },
        { title: "Sub menu 2", url: "#." },
        { title: "Sub menu 3", url: "#." },
        { title: "Sub menu 4", url: "#." }
      ] },
      { icon: "fa-solid fa-list-alt", title: "Executive summary", url: "#.",  submenu: [
        { title: "Sub menu 1", url: "#." },
        { title: "Sub menu 2", url: "#." },
        { title: "Sub menu 3", url: "#." },
        { title: "Sub menu 4", url: "#." }
      ] },
    ],

    settings: [
      { icon: "fa-solid fa-sliders", title: "Preferences", url: "#.", submenu: [
        { title: "Sub menu 1", url: "#." },
        { title: "Sub menu 2", url: "#." },
        { title: "Sub menu 3", url: "#." },
        { title: "Sub menu 4", url: "#." }
      ] },
      { icon: "fa-solid fa-lock", title: "Security", url: "#.", submenu: [
        { title: "Sub menu 1", url: "#." },
        { title: "Sub menu 2", url: "#." }
      ] }
    ],

    profile: [
      { icon: "fa-solid fa-chart-line", title: "Overview", url: "#." },
      { icon: "fa-solid fa-chart-line", title: "Overview", url: "#." },
      { icon: "fa-solid fa-chart-line", title: "Overview", url: "#." },
    ]
  };

  function toggleSidebar() {
    const secondCol = document.getElementById("secondCol");
    secondCol.classList.toggle("expanded");

    // Close submenus when collapsing
    if (!secondCol.classList.contains("expanded")) {
      document.querySelectorAll(".submenu").forEach(el => el.classList.remove("open"));
      document.querySelectorAll(".menu-item").forEach(el => el.classList.remove("open"));
    }
  }

  function toggleMobileSidebar() {
    document.getElementById("sidebar").classList.toggle("active");
  }

  function selectFirstCol(btn, type) {
    document.querySelectorAll(".first-col button").forEach(el => el.classList.remove("active"));
    btn.classList.add("active");
    // Set sidebar title
    var sidebarTitle = document.querySelector("#sidebar-title");
    if (sidebarTitle) {
      sidebarTitle.textContent = type.charAt(0).toUpperCase() + type.slice(1);
    }
    loadMenu(type);
  }

  function loadMenu(type) {
    const menuContainer = document.getElementById("menuContainer");
    menuContainer.innerHTML = "";

    menus[type].forEach((item) => {
      if (!item.icon) {
        // Render heading for items without icon
        const headingDiv = document.createElement("div");
        headingDiv.textContent = item.title;
        if (item.class) headingDiv.classList.add(item.class);
        menuContainer.appendChild(headingDiv);
        return;
      }
      const div = document.createElement("div");
      div.className = "menu-item";
      // Add custom class only if present
      if (item.class) {
        div.classList.add(item.class);
      }
      div.innerHTML = `<i class="${item.icon}"></i><span>${item.title}</span>`;

      // Add url to menu item
      if (item.url) {
        div.setAttribute("data-url", item.url);
      }

      if (item.submenu) {
        const arrow = document.createElement("span");
        arrow.className = "arrow";
        arrow.innerHTML = `<i class="fa-solid fa-angle-down"></i>`;
        div.appendChild(arrow);

        const submenuDiv = document.createElement("div");
        submenuDiv.className = "submenu";

        item.submenu.forEach(sub => {
          const subDiv = document.createElement("div");
          subDiv.className = "submenu-item";
          subDiv.textContent = sub.title;
          if (sub.url) {
            subDiv.setAttribute("data-url", sub.url);
          }

          // submenu click handler
          subDiv.onclick = (e) => {
            e.stopPropagation();
            document.querySelectorAll(".submenu-item").forEach(el => el.classList.remove("active"));
            subDiv.classList.add("active");
            // Navigate to submenu url
            if (sub.url) {
              window.location.href = sub.url;
            }
          };

          submenuDiv.appendChild(subDiv);
        });

        div.onclick = () => {
          if (document.getElementById("secondCol").classList.contains("expanded")) {
            submenuDiv.classList.toggle("open");
            div.classList.toggle("open");
            // toggle active state for parent
            document.querySelectorAll(".menu-item").forEach(el => el.classList.remove("active"));
            div.classList.add("active");
            // Navigate to parent url if no submenu is open
            if (item.url && !submenuDiv.classList.contains("open")) {
              window.location.href = item.url;
            }
          }
        };

        menuContainer.appendChild(div);
        menuContainer.appendChild(submenuDiv);
      } else {
        div.onclick = () => {
          document.querySelectorAll(".menu-item").forEach(el => el.classList.remove("active"));
          div.classList.add("active");
          // Navigate to menu url
          if (item.url) {
            window.location.href = item.url;
          }
        };
        menuContainer.appendChild(div);
      }
    });
  }

  // Load default menu
  loadMenu("Dashboard");
