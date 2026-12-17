// 在引号内填入完整个人主页网址，留空时隐藏。
const linkedin = "";
const github = location.hostname.endsWith(".github.io") ? "https://github.com/" + location.hostname.split(".")[0] : "";

for (const [id, url] of Object.entries({linkedin, github})) {
  if (/^https:\/\//i.test(url)) {
    const link = document.getElementById(id);
    link.href = url;
    link.hidden = false;
  }
}

const chapters = [...document.querySelectorAll("dialog")];
function openChapter(dialog) {
  dialog.showModal();
  dialog.scrollTop = 0;
}
chapters.forEach((dialog, i) => {
  dialog.previousElementSibling.onclick = () => openChapter(dialog);
  dialog.querySelector(".next").onclick = () => {
    dialog.close();
    openChapter(chapters[(i + 1) % chapters.length]);
  };
  dialog.onclick = e => {
    if (e.target === dialog) dialog.close();
  };
});
