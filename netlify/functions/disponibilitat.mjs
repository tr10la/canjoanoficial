/* ============================================================
   Disponibilitat — fusiona els calendaris de Booking i Airbnb
   ============================================================
   Corre al servidor de Netlify, no al navegador. Això resol tres
   coses que abans no estaven bé:

   1. Els enllaços iCal porten un testimoni secret. Abans eren al
      HTML públic: qualsevol podia llegir-te el calendari. Ara
      viuen en variables d'entorn i no surten mai del servidor.
   2. Des del navegador no es poden llegir per CORS; per això hi
      havia un Worker de Cloudflare pel mig. Aquí ja no cal.
   3. Si un canal falla o torna buit, ho diu. Abans callava, i per
      això es podien passar setmanes sense que ningú se n'adonés.
*/

const CANALS = [
  { nom: "booking", url: process.env.ICAL_BOOKING },
  { nom: "airbnb",  url: process.env.ICAL_AIRBNB  }
];

const diaStr = d =>
  d.getUTCFullYear() + "-" +
  String(d.getUTCMonth() + 1).padStart(2, "0") + "-" +
  String(d.getUTCDate()).padStart(2, "0");

/* Un VEVENT d'iCal marca l'estada amb DTSTART..DTEND, i el DTEND
   és el dia de SORTIDA: aquell dia la casa ja torna a estar lliure,
   per això el bucle no l'inclou. */
function parseICal(text) {
  const dies = new Set();
  let events = 0;
  for (const bloc of text.split("BEGIN:VEVENT").slice(1)) {
    const ds = bloc.match(/DTSTART[^:]*:(\d{8})/);
    const de = bloc.match(/DTEND[^:]*:(\d{8})/);
    if (!ds) continue;
    events++;
    const aData = s => new Date(Date.UTC(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8)));
    let d = aData(ds[1]);
    const fi = de ? aData(de[1]) : new Date(d.getTime() + 86400000);
    let guarda = 0;
    while (d < fi && guarda++ < 400) {
      dies.add(diaStr(d));
      d = new Date(d.getTime() + 86400000);
    }
  }
  return { dies, events };
}

export default async () => {
  const dies = new Set();
  const canals = [];

  await Promise.all(CANALS.map(async c => {
    if (!c.url) {
      canals.push({ nom: c.nom, estat: "sense_configurar", dies: 0, events: 0 });
      return;
    }
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 12000);
      const r = await fetch(c.url, { signal: ctrl.signal, headers: { "User-Agent": "CanJoanEmporda/1.0" } });
      clearTimeout(t);
      if (!r.ok) {
        canals.push({ nom: c.nom, estat: "error_http", codi: r.status, dies: 0, events: 0 });
        return;
      }
      const txt = await r.text();
      const { dies: d, events } = parseICal(txt);
      d.forEach(x => dies.add(x));
      canals.push({
        nom: c.nom,
        estat: events === 0 ? "buit" : "ok",   // "buit" = respon però no envia cap data
        dies: d.size,
        events,
        bytes: txt.length
      });
    } catch (e) {
      canals.push({ nom: c.nom, estat: "error", motiu: String(e.message || e).slice(0, 80), dies: 0, events: 0 });
    }
  }));

  const ocupats = [...dies].sort();
  const cap_ok = canals.some(c => c.estat === "ok");

  return new Response(JSON.stringify({
    actualitzat: new Date().toISOString(),
    ocupats,
    total: ocupats.length,
    canals,
    // El front-end mostra un avís si això és cert
    avis: !cap_ok
  }), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      /* La CDN el guarda 15 min i el pot servir vell fins a 1 h mentre
         en demana un de nou en segon pla. Així la pàgina va sempre ràpida,
         no bombardegem Booking ni Airbnb, i es refresca tot sol. */
      "cache-control": "public, max-age=0, s-maxage=900, stale-while-revalidate=3600",
      "access-control-allow-origin": "*"
    }
  });
};

export const config = { path: "/api/disponibilitat" };
