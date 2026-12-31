"use strict";
/* ===== Galería · retratos de museo (dominio público) ===== push a GALERIA
   Los retratos que antes salían en la tira «Retratos y obras» (retratosview.js, ya retirada) al final
   de la teoría pasan ahora a la Galería, en el grupo «Retrato · museo», sin duplicar lo ya existente.
   Bloque por época, como galeria_retratos2.js. */
const RETRATOS_BLOQUE = {
  "苏格拉底": "A", "柏拉图": "A", "亚里士多德": "A", "亚历山大的希帕提娅": "A", "阿斯帕西娅": "A", "阿尔西比亚德斯": "A",
  "亚历山大大帝": "A", "第欧根尼": "A", "伊壁鸠鲁": "A", "塞内卡": "A", "马可·奥勒留": "A",
  "雅典学院": "A", "苏格拉底之死": "A", "柏拉图学园": "A", "洞穴寓言": "A", "El oráculo de Delfos": "A",
  "希波的奥古斯丁": "B", "托马斯·阿奎那": "B", "阿威罗伊": "B", "笛卡尔": "B", "斯宾诺莎": "B", "约翰·洛克": "B",
  "大卫·休谟": "B", "卢梭": "B", "康德": "B", "黑格尔": "B", "卡尔·马克思": "B", "Nietzsche": "B", "叔本华": "B",
  "约翰·斯图尔特·密尔": "B", "Nicolás Copérnico": "B", "Galileo Galilei": "B", "Isaac Newton": "B", "查尔斯·达尔文": "B",
  "玛丽·沃斯通克拉夫特": "B", "奥兰普·德古热": "B", "Marie Curie": "B", "Rosalind Franklin": "B",
  "西蒙娜·德·波伏娃": "C", "汉娜·阿伦特": "C", "奥尔特加·伊·加塞特": "C", "玛丽亚·赞布拉诺": "C", "维特根斯坦": "C",
  "恩斯特·卡西尔": "C", "卡尔·波普尔": "C", "托马斯·库恩": "C", "阿尔伯特·爱因斯坦": "C", "威廉·詹姆斯": "C", "约翰·杜威": "C"
};
try {
  if (typeof RETRATOS !== "undefined" && Array.isArray(RETRATOS) && typeof GALERIA !== "undefined" && Array.isArray(GALERIA)) {
    const ya = new Set(GALERIA.map(function (g) { return String(g.t || "").toLowerCase().trim(); }));
    const yaF = new Set(GALERIA.map(function (g) { return g.f; }));
    RETRATOS.forEach(function (r) {
      const nom = r.name;
      if (!nom || ya.has(nom.toLowerCase().trim())) return;   // duplicado: ya está en la Galería
      if (yaF.has(r.file)) return;   // (25-10) y por la ruta: en fr y ar el título traducido no coincide y el retrato salía dos veces
      GALERIA.push({
        f: r.file,
        t: nom,
        pie: [r.title, (r.artist && r.artist !== "Desconocido" && r.artist !== "Unknown author") ? r.artist : "", r.license, "维基共享资源 (Wikimedia Commons)"].filter(Boolean).join(" · "),
        bloque: RETRATOS_BLOQUE[nom] || "B",
        unidad: "肖像 · 博物馆（公有领域）",
        ia: false
      });
    });
  }
} catch (e) {}
