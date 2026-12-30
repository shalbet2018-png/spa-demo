/* Proposal pages opened with ?pdf are laid out as full A4 pages, ready for printing to PDF. */
if (/[?&]pdf\b/.test(location.search)) (async () => {
  document.documentElement.classList.add("pdf"); if (document.fonts) await document.fonts.ready;
  const hero = document.querySelector(".phero"), secs = [...document.querySelectorAll("main>section")], end = document.querySelector("footer.end");
  const name = end.querySelector("span").textContent, valid = end.querySelectorAll("span")[1].textContent, groups = [[hero], [secs[0]], [secs[1], secs[2]], [secs[3]], secs.slice(4)];
  const main = document.querySelector("main"), pages = groups.map((g, i) => {
    const pg = document.createElement("div"), box = document.createElement("div"); pg.className = "pg p" + (i + 1); box.className = "in"; g.forEach(x => box.append(x)); pg.append(box);
    pg.insertAdjacentHTML("beforeend", `<div class="pf"><span>${name}. ${valid}.</span><span>${i + 1} / ${groups.length}</span></div>`); return pg;
  });
  main.replaceChildren(...pages); end.remove(); await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
  pages.slice(1).forEach(pg => { const box = pg.firstChild, room = pg.clientHeight - 84; let z = 1.12; do { z -= .02; box.style.zoom = z; } while (z > .5 && [...box.children].reduce((h, c) => h + c.getBoundingClientRect().height, 0) > room); });
  document.documentElement.dataset.ready = 1;
})();
