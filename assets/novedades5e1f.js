// Carga las últimas notas del portal de Novedades (lo genera el robot cada 3 horas)
// y se las pasa a window.pintarNovedades(notas), que cada mock define a su manera.
(function () {
  // El portal se publica dentro de este mismo sitio, en /novedades/
  var base = window.NOVEDADES_BASE || '/novedades/';
  var secciones = { tecnologia: 'Tecnología', tratamientos: 'Tratamientos', lanzamientos: 'Lanzamientos',
    investigacion: 'Investigación', industria: 'Industria', 'salud-publica': 'Salud pública', argentina: 'Argentina' };
  var s = document.createElement('script');
  s.src = base + 'static/js/indice.js';
  s.async = true;
  s.onload = function () {
    var notas = (window.INDICE || []).slice(0, 4).map(function (n) {
      var slug = n.u.replace(/^nota\//, '').replace(/\.html$/, '');
      var f = (n.d || '').split('-');
      return { titulo: n.t, resumen: n.r, seccion: secciones[n.s] || 'Novedades',
        fecha: f.length === 3 ? f[2] + '/' + f[1] + '/' + f[0] : '', url: base + n.u,
        imagen: base + 'static/og/' + slug + '.jpg' };
    });
    if (window.pintarNovedades) window.pintarNovedades(notas, base);
  };
  document.head.appendChild(s);
})();

// Utilidad común: crear un elemento con texto seguro (nunca HTML de las notas).
window.el = function (tag, clase, texto) {
  var e = document.createElement(tag);
  if (clase) e.className = clase;
  if (texto != null) e.textContent = texto;
  return e;
};
