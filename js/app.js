// Le contenu éditable des projets et compétences se trouve dans index.html.
const P = [...document.querySelectorAll("#project-data article")].map(el => ({
  id: el.dataset.id, c: el.dataset.category, t: el.dataset.title,
  img: el.dataset.image, d: el.querySelector(".description").textContent.trim(),
  w: el.querySelector(".why-text").textContent.trim(),
  o: el.querySelector(".tools").textContent.trim(),
  l: [...el.querySelectorAll("a")].map(a => [a.textContent.trim(), a.getAttribute("href")])
}));
const S = [...document.querySelectorAll("#skill-data article")].map(el => [
  el.dataset.group, el.dataset.name, el.querySelector("p").textContent.trim(),
  el.dataset.projects.split(",").filter(Boolean), el.dataset.certificate || undefined
]);
const F = [...document.querySelectorAll("#soft-data article")].map(el => [
  el.dataset.name, el.querySelector("p").textContent.trim(),
  el.dataset.projects.split(",").filter(Boolean)
]);
const $ = s => document.querySelector(s);
const dlg = $("#dlg"), mc = $("#mc");

function show(content) {
  mc.innerHTML = `${content}<button class="x" aria-label="Fermer" onclick="dlg.close()">×</button>`;
  if (!dlg.open) dlg.showModal();
}

function projectLinks(ids) {
  const title = "<h4>Projets liés</h4>";
  if (!ids.length) return title + "<p>Pas encore de projet publié sur cette compétence.</p>";
  return title + '<div class="links">' + ids.map(id =>
    `<button onclick="proj('${id}')">${P.find(p => p.id === id).t}</button>`
  ).join("") + "</div>";
}

function proj(id) {
  const p = P.find(project => project.id === id);
  const links = p.l.length
    ? '<h4>Liens</h4><div class="links">' + p.l.map(([label, url]) =>
        `<a href="${url}" target="_blank" rel="noopener">${label}</a>`
      ).join("") + "</div>"
    : "";
  show(`<img class="top" src="img/${p.img}" alt="" onerror="this.remove()">
    <span class="tag">${p.c}</span><h3>${p.t}</h3><p>${p.d}</p>
    <div class="why"><b>Ce qui le rend intéressant</b>${p.w}</div>
    <h4>Outils et notions</h4><p>${p.o}</p>${links}`);
}

function skill(index) {
  const s = S[index];
  const certificate = s[4]
    ? `<div class="links" style="margin-top:14px"><a href="${s[4]}" target="_blank" rel="noopener">Voir la certification</a></div>`
    : "";
  show(`<span class="tag">${s[0]}</span><h3>${s[1]}</h3><p>${s[2]}</p>${certificate}${projectLinks(s[3])}`);
}

function soft(index) {
  const s = F[index];
  show(`<span class="tag">Soft skill</span><h3>${s[0]}</h3><p>${s[1]}</p>${projectLinks(s[2])}`);
}

const categories = ["Tous", ...new Set(P.map(p => p.c))];
$("#filters").innerHTML = categories.map((category, i) =>
  `<button aria-pressed="${i === 0}" data-c="${category}">${category}</button>`
).join("");

function grid(category = "Tous") {
  $("#grid").innerHTML = P.filter(p => category === "Tous" || p.c === category).map(p =>
    `<button class="card" onclick="proj('${p.id}')">
      <div class="im"><img src="img/${p.img}" alt="" loading="lazy" onerror="this.remove()"></div>
      <div class="b"><span class="tag">${p.c}</span><h3>${p.t}</h3>
      <p>${p.d.split(". ")[0].replace(/\.$/, "")}.</p><span class="more">Voir le détail</span></div>
    </button>`
  ).join("");
}

$("#filters").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  $("#filters").querySelectorAll("button").forEach(item =>
    item.setAttribute("aria-pressed", item === button)
  );
  grid(button.dataset.c);
});

grid();

$("#techs").innerHTML = ["Cybersécurité", "Réseaux", "Systèmes", "Développement"].map(group =>
  `<h3 style="font-size:1rem;color:var(--ink2);margin:22px 0 10px">${group}</h3>
   <div class="chips">${S.map((s, i) => s[0] === group
     ? `<button class="chip${s[4] ? " cert" : ""}" onclick="skill(${i})">${s[1]}</button>`
     : "").join("")}</div>`
).join("");

$("#softs").innerHTML = F.map((s, i) =>
  `<button class="chip" onclick="soft(${i})">${s[0]}</button>`
).join("");

dlg.addEventListener("click", event => {
  if (event.target === dlg) dlg.close();
});

const navLinks = [...document.querySelectorAll("nav li a")];
document.querySelectorAll("section").forEach(section => {
  new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) navLinks.forEach(link =>
      link.classList.toggle("on", link.hash === `#${section.id}`)
    );
  }), { rootMargin: "-40% 0px -55% 0px" }).observe(section);
});
