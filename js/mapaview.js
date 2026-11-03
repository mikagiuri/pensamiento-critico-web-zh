"use strict";
/* ===== Mapa de la web (11-10-2026) =====
   Petición del profesor: un mapa de la web dentro de la propia web. Se abre desde el pie («Mapa de la web», #mapa).
   Se construye al cargar a partir del menú (#tabs) tal como lo deja cada build, así que cada web publicada
   (Filosofía 1.º, HF, ESO, y sus traducciones) muestra solo sus secciones, en el orden del menú, con una línea
   de qué hay en cada una y, cuando se puede contar, cuántos elementos tiene. Debajo, los temas de cada materia
   con sus exploraciones (de Itinerario.temasDe) y, dentro de Biografías, las fichas de época.
   Los textos van en MAPA_TXT y MAPA_DESC (se traducen con el diccionario de interfaz ui/<lang>.json). */
const MAPA_TXT = {
  secciones: "栏目", temas: "每门科目的主题", tema: "主题 {n}", exploraciones: "探索",
  epocas: "时代练习单", otras: "其他部分", elementos: "元素"
};
const MAPA_SUBJ = { fil: "高一哲学", hf: "高二哲学史", ipc: "批判性思维 · 初中二年级 (2.º ESO)" };
const MAPA_DESC = {
  inicio: "工作坊封面，包含三门科目和时间表。",
  fil: "科目练习单：主题、资源以及学习方法。",
  hf: "科目练习单：主题、资源以及学习方法。",
  ipc: "科目练习单：单元、资源以及学习方法。",
  sesiones: "每节课上做的事情。",
  calendario: "课程日期、评估和考试。",
  tiempo: "每个主题的时间分配。",
  teoria: "每个主题的笔记，以及进一步的探索。",
  clases: "批判性思维课程，逐课进行。",
  materiales: "可下载的练习单、活动和文档。",
  cuentos: "思考故事，附有问题。",
  tarjetas: "复习卡片：正面是问题，背面是答案。",
  retos: "限时问题，边玩边复习。",
  parejas: "记忆游戏：将每个概念与其配对相连。",
  diccionario: "每个主题的概念，包括定义和来源。",
  biografias: "思想家传记和每个时代的练习单。",
  citas: "哲学家的名言，附有解释。",
  adagios: "拉丁语和希腊语的经典格言，以及哲学家的名言：它们是什么意思，何时使用。",
  duelo: "与电脑辩论：识破它的谬误，或用更有力的理由回应，同时保持沉着。",
  epocas: "每个时代的卡片，从古希腊到今天，以及它们的宇宙图像。",
  polemicas: "同一时代且相互对立的思想家：选择你支持谁以及为什么。",
  perseguidos: "因思想而受到惩罚的哲学家和科学家：发生了什么，以及通常被错误讲述的事情。",
  comunidades: "思想家的学派和圈子，以及他们聚会的地方。",
  mundo: "如果班级就是世界：地球的数据，就在你的教室里。",
  camino: "故事中你选择做什么，并看到后果。",
  eudaimonia: "关于亚里士多德幸福观的游戏。",
  republica: "组织柏拉图理想城的游戏。",
  rayuela: "在哲学家的文本中找出矛盾。",
  nudos: "看似简单实则不然的问题。",
  dilemas: "难以辩论对错的案例。",
  logica: "真值表、三段论、对当方阵、图表和实验室：真值树、图形世界、关系和证明。",
  leibniz: "莱布尼茨及其发明：计算器、二进制和微积分。",
  palabra: "语言的艺术：诗学、修辞学和常见主题，从亚里士多德到今天的文学、戏剧和广告。",
  afectos: "斯宾诺莎的情感：它们如何从快乐和悲伤中产生，以及为什么理解它们能让我们自由。",
  universo: "亚里士多德的宇宙：四种元素、物体的下落、灵魂和生物，以及现代科学打开的裂缝。",
  infografias: "每个主题用一张图概括。",
  galeria: "主题相关的艺术作品和插图。",
  mapas: "主题的概念图。",
  cronogramas: "作者和时代的时间线。",
  genealogias: "谁影响了谁：老师、学生和对手。",
  esquemas: "每个主题主要观点的提纲。",
  resumenes: "每位作者的摘要，用于大学入学考试。",
  diapositivas: "主题的演示文稿。",
  rescritura: "学习用自己的话改写文本。",
  pistas: "带有逐渐显示提示的问题。",
  cuestionarios: "每个主题的选择题，附有批改。",
  logica_pca: "讨论中的陷阱，以便识别它们。",
  unidad: "一个单元的所有问题，汇总在一起。",
  rubricas: "如何批改作业和考试。",
  evidencias: "上学期的学习证据。",
  recursos: "外部链接和工具。",
  prepara_PAU: "大学入学考试是怎样的。",
  comentario: "如何做文本评论，附有已解答的例子。",
  disertaciones: "如何写论文，附有范文。",
  lecturas: "供阅读和评论的作者文本。",
  tutoria: "辅导材料。",
  signos: "手语课程。"
};
/* cuántos elementos tiene cada sección (si su colección está cargada en esta web) */
const MAPA_CUENTA = { tarjetas: "DECKS", cuestionarios: "QUIZZES", diccionario: "DICCIONARIO", biografias: "BIOGRAFIAS", adagios: "ADAGIOS", polemicas: "POLEMICAS", perseguidos: "PERSEGUIDOS", comunidades: "COMUNIDADES",
  infografias: "INFOGRAFIAS", mapas: "MAPS", esquemas: "ESQUEMAS", cronogramas: "CRONOGRAMAS", genealogias: "GENEALOGIAS", lecturas: "LECTURAS",
  galeria: "GALERIA", dilemas: "DILEMAS", disertaciones: "DISERTACIONES", nudos: "NUDOS", pistas: "PISTAS", materiales: "MATERIALS" };
function mapaG(name){ try { return (0, eval)("typeof " + name + " !== 'undefined' ? " + name + " : undefined"); } catch (e){ return undefined; } }
function mapaEsc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
function mapaStrip(s){ return String(s == null ? "" : s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); }
function mapaCuenta(v){
  if (v === "teoria"){ const It = window.Itinerario; return It && It.temasDe ? ["fil", "hf", "ipc"].reduce((n, s) => n + It.temasDe(s, true).length, 0) : 0; }
  const c = MAPA_CUENTA[v] && mapaG(MAPA_CUENTA[v]);
  return c ? (Array.isArray(c) ? c.length : Object.keys(c).length) : 0;
}
function mapaItem(el){
  if (el.tagName === "A") return '<li><a class="mapa-a" href="' + mapaEsc(el.getAttribute("href")) + '" target="_blank" rel="noopener">' + mapaEsc(mapaStrip(el.innerHTML)) + '</a></li>';
  const v = el.dataset.view; if (!v || v === "mapa" || !document.getElementById(v)) return "";
  const n = mapaCuenta(v), extra = v === "biografias" ? mapaEpocas() : "";
  return '<li><button type="button" class="mapa-a" data-igo="' + mapaEsc(v) + '" data-iarg="">' + mapaEsc(mapaStrip(el.textContent)) + '</button>' +
    (n ? ' <span class="mapa-n" title="' + n + " " + MAPA_TXT.elementos + '">' + n + '</span>' : '') +
    (MAPA_DESC[v] ? '<span class="mapa-d">' + mapaEsc(MAPA_DESC[v]) + '</span>' : '') + extra + '</li>';
}
function mapaEpocas(){
  const EF = mapaG("EPOCAS_FICHAS"); if (!EF || typeof bioNombreFicha !== "function") return "";
  return '<span class="mapa-sub"><b>' + MAPA_TXT.epocas + ':</b> ' + Object.keys(EF).map(k =>
    '<button type="button" class="mapa-a" data-igo="biografias" data-iarg="epoca-' + k + '">' + mapaEsc(bioNombreFicha(k)) + '</button>').join(" · ") + '</span>';
}
function mapaTemas(){
  const It = window.Itinerario, T = mapaG("THEORY"); if (!It || !It.temasDe || !T) return "";
  const lab = k => { const o = T[k], n = It.temaOf("teoria", k, o); return (o.sigla ? o.sigla + " · " : typeof n === "number" ? MAPA_TXT.tema.replace("{n}", n) + " · " : "") + mapaStrip(o.title); };
  const lnk = k => '<button type="button" class="mapa-a" data-igo="teoria" data-iarg="' + mapaEsc(k) + '">' + mapaEsc(lab(k)) + '</button>';
  const exp = k => mapaStrip(T[k].title).replace(/^(Exploración|Esplorazioa|Exploration|Anexo|Eranskina|Annexe|Annex|Appendix|استكشاف)\s*[-–:]\s*/, "");
  return ["fil", "hf", "ipc"].map(s => {
    const ks = It.temasDe(s); if (!ks.length) return "";
    const todos = It.temasDe(s, true), anexos = todos.filter(k => It.esAnexo && It.esAnexo(T[k]));
    return '<div class="mapa-grupo"><h3>' + mapaEsc(MAPA_SUBJ[s]) + '</h3><ol class="mapa-temas">' + ks.map(k => {
      const n = It.temaOf("teoria", k, T[k]), ex = T[k].sigla ? [] : anexos.filter(a => T[a].temaN === n);
      return '<li>' + lnk(k) + (ex.length ? '<details class="mapa-exp"><summary>' + MAPA_TXT.exploraciones + ' (' + ex.length + ')</summary><ul>' +
        ex.map(a => '<li><button type="button" class="mapa-a" data-igo="teoria" data-iarg="' + mapaEsc(a) + '">' + mapaEsc(exp(a)) + '</button></li>').join("") + '</ul></details>' : '') + '</li>';
    }).join("") + '</ol></div>';
  }).join("");
}
function renderMapa(){
  const box = document.getElementById("mapabox"), tabs = document.getElementById("tabs"); if (!box || !tabs) return;
  const grupos = [], sueltos = [];
  [...tabs.children].forEach(el => {
    if (el.classList.contains("navsec")){
      const g = el.querySelector(".navgroup"), items = [...el.querySelectorAll(".navmenu > button, .navmenu > a")].map(mapaItem).join("");
      if (items) grupos.push('<div class="mapa-grupo"><h3>' + mapaEsc(mapaStrip(g ? g.textContent : "")) + '</h3><ul class="mapa-lista">' + items + '</ul></div>');
    } else if (el.matches("button[data-view], a")) sueltos.push(mapaItem(el));
  });
  const s = sueltos.join("");
  box.innerHTML = '<h2 class="sec">' + MAPA_TXT.secciones + '</h2><div class="mapa-cols">' +
    (s ? '<div class="mapa-grupo"><h3>' + MAPA_TXT.otras + '</h3><ul class="mapa-lista">' + s + '</ul></div>' : '') + grupos.join("") + '</div>' +
    (function(){ const t = mapaTemas(); return t ? '<h2 class="sec">' + MAPA_TXT.temas + '</h2><div class="mapa-cols">' + t + '</div>' : ""; })();
}
document.addEventListener("DOMContentLoaded", () => { try { renderMapa(); } catch (e){} });
