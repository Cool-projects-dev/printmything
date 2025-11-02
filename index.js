var activePage = "home";

function $(selector) {
  return document.querySelector(selector);
}

function hide(id) {
  $("#" + id).style.display = "none";
}

function show(id) {
  $("#" + id).style.display = "block";
}

function showPage(id) {
  hide(activePage);
  $(`#top-menu-bar a[data-page='${activePage}']`).classList.remove("active");
  show(id);
  $(`#top-menu-bar a[data-page='${id}']`).classList.add("active");
  activePage = id;
}

showPage(activePage);

$("#top-menu-bar").addEventListener("click", function (e) {
  var id = e.target.dataset.page;
  console.info("click on menu-bar", id);
  if (id) {
    showPage(id);
  }
});

fetch("skills.json")
  .then(function (response) {
    console.info("done?");
    return response.json();
  })
  .then(function (skills) {
    printSkills(skills);
  });

// Handle order form submission (file upload + name + email)
var orderForm = $("#order-form");
if (orderForm) {
  orderForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var statusEl = $("#order-status");
    statusEl.textContent = "Sending...";
    statusEl.style.color = "black";

    var formData = new FormData(orderForm);

    fetch("/send-order", {
      method: "POST",
      body: formData,
    })
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        if (data && data.success) {
          statusEl.textContent = "Order sent! Check your email (or mine).";
          statusEl.style.color = "green";
          orderForm.reset();
        } else {
          statusEl.textContent = "Error sending order: " + (data && data.error ? data.error : "unknown");
          statusEl.style.color = "red";
        }
      })
      .catch(function (err) {
        console.error(err);
        statusEl.textContent = "Network error while sending order.";
        statusEl.style.color = "red";
      });
  });
}

function printSkills(skills) {
  skills = sortSkillsByEndorcements(skills);
  var skillsMapResult = skills.map(function (skill) {
    var cls = skill.favorite ? "favorite" : "";
    return `<li class="${cls}">${skill.name} <span> - ${skill.endorcements}</span></li>`;
  });
  $("#skills ul").innerHTML = skillsMapResult.join("");
}

function sortSkillsByEndorcements(skills) {
  return skills.sort(function (a, b) {
    return b.endorcements - a.endorcements;
  });
}

function sortSkillsByName(skills) {
  return skills.sort(function (a, b) {
    return a.name.localeCompare(b.name);
  });
}