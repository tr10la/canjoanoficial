#!/usr/bin/env python3
"""
Genera les versions en castellà, anglès i francès del web.

Per què existeix això
---------------------
Les traduccions es feien amb JavaScript al navegador. Google l'executa, però
els bots que ens interessen —GPTBot, PerplexityBot, ClaudeBot— no. Per a ells
les quatre versions d'idioma servien exactament el mateix HTML en català, i
per tant només existia el català.

Aquest script agafa les pàgines catalanes, que segueixen sent l'original, i
n'escriu una còpia ja traduïda dins de /es/, /en/ i /fr/. El text arriba fet
dins del HTML, sense dependre de cap script.

Com es fa servir
----------------
    python3 generar-idiomes.py

Es torna a passar cada cop que es canvia un text del web, abans de publicar.
No s'editen mai els fitxers de dins de /es/, /en/ i /fr/: es reescriuen
sencers a cada execució.
"""

import datetime
import html as html_lib
import io, json, os, re, shutil, subprocess, sys

NODE = shutil.which("node") or "/usr/local/bin/node"
AVUI = datetime.date.today().isoformat()

ARREL   = os.path.dirname(os.path.abspath(__file__))
DOMINI  = "https://canjoanemporda.com"      # sense www: el www hi redirigeix
PAGINES = ["index", "la-casa", "lentorn", "guide", "ubicacio", "reserva", "contacte"]
IDIOMES = ["ES", "EN", "FR"]
TOTS    = ["CA"] + IDIOMES


def llegeix(nom):
    return io.open(os.path.join(ARREL, nom), encoding="utf-8").read()


def diccionaris():
    """Treu l'objecte translations de script.js sense executar la resta del
    fitxer, que toca el DOM i aquí no existeix."""
    s = llegeix("script.js")
    i = s.index("const translations = {")
    # index() apunta al salt de línia; +2 cau damunt del ";", que no forma
    # part de l'objecte i, si s'hi colava, trencava el node.
    j = s.index("\n};", i) + 2
    literal = s[i + len("const translations = "): j]
    # El literal és JavaScript, no JSON (claus sense cometes, cometes simples).
    # Node el llegeix tal qual i ens el torna com a JSON.
    r = subprocess.run(
        [NODE, "-e", "process.stdout.write(JSON.stringify(" + literal + "))"],
        capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


def ruta(pag, lang):
    """Adreça pública d'una pàgina. El català viu a l'arrel.

    L'arrel de cada idioma porta barra final i les subpàgines no, perquè
    això és el que serveix Netlify sense redirigir: /es fa un 301 cap a
    /es/, i en canvi /es/reserva/ en fa un cap a /es/reserva. Els canonical,
    els hreflang i el sitemap han d'apuntar sempre a l'adreça final.
    """
    if lang == "CA":
        return "/" if pag == "index" else "/" + pag
    arrel = "/" + lang.lower()
    return arrel + "/" if pag == "index" else arrel + "/" + pag


def nav_idiomes(pag, actiu):
    """El commutador deixa de ser un botó de JavaScript i passa a ser un
    enllaç de debò: així un bot el pot seguir i trobar les altres versions."""
    parts = []
    for l in TOTS:
        cls = ' class="active"' if l == actiu else ""
        parts.append('<a href="%s" hreflang="%s"%s>%s</a>' % (ruta(pag, l), l.lower(), cls, l))
    return "".join(parts)


def capcalera(html, pag, lang, meta):
    """Canonical, hreflang, og:url i idioma del document, per a aquesta versió."""
    aqui = DOMINI + ruta(pag, lang)

    html = re.sub(r'<link rel="canonical"[^>]*>',
                  '<link rel="canonical" href="%s" />' % aqui, html)
    html = re.sub(r'<meta property="og:url"[^>]*>',
                  '<meta property="og:url" content="%s" />' % aqui, html)

    alts = ['<link rel="alternate" hreflang="%s" href="%s%s" />' % (l.lower(), DOMINI, ruta(pag, l))
            for l in TOTS]
    alts.append('<link rel="alternate" hreflang="x-default" href="%s%s" />' % (DOMINI, ruta(pag, "CA")))
    html = re.sub(r'\s*<link rel="alternate" hreflang="[^"]*"[^>]*>', "", html)
    html = html.replace('<link rel="canonical" href="%s" />' % aqui,
                        '<link rel="canonical" href="%s" />\n' % aqui + "\n".join(alts), 1)

    # Marca que el text ja ve fet des del servidor. script.js ho mira i no
    # torna a traduir res: si no, algú que hagués triat castellà abans es
    # trobaria la pàgina /en/ en castellà.
    # Amb un replace literal de '<html lang="ca">' només funcionava la primera
    # vegada: el bucle del català reescriu els seus propis fitxers amb
    # data-prerendered a dins, i a partir d'aleshores el patró ja no hi era.
    # Resultat: /es, /en i /fr sortien amb lang="ca".
    html = re.sub(r'<html\b[^>]*>', '<html lang="%s" data-prerendered>' % lang.lower(), html, count=1)

    if lang != "CA":
        titol, desc = meta
        html = re.sub(r"<title>.*?</title>", "<title>%s</title>" % titol, html, flags=re.S)
        for prop in ['name="description"', 'property="og:description"']:
            html = re.sub(r'<meta %s content="[^"]*"' % re.escape(prop),
                          '<meta %s content="%s"' % (prop, desc), html)
        html = re.sub(r'<meta property="og:title" content="[^"]*"',
                      '<meta property="og:title" content="%s"' % titol, html)
        html = re.sub(r'<meta property="og:locale" content="[^"]*"',
                      '<meta property="og:locale" content="%s"' % {"ES":"es_ES","EN":"en_GB","FR":"fr_FR"}[lang], html)
    return html


def camins_absoluts(html):
    """Dins de /en/ un href="style.css" apuntaria a /en/style.css, que no
    existeix. Tot el que era relatiu passa a penjar de l'arrel."""
    html = re.sub(r'(src|href)="(?!https?:|//|/|#|mailto:|tel:)([^"]+)"',
                  lambda m: '%s="/%s"' % (m.group(1), m.group(2)), html)
    return html


def enllacos_interns(html, lang):
    """Els enllaços entre pàgines han de quedar dins del mateix idioma."""
    for pag in PAGINES:
        for patro in ('/%s.html' % pag, '/%s' % pag):
            html = re.sub(r'(href=")%s(["#?])' % re.escape(patro),
                          lambda m: m.group(1) + ruta(pag, lang) + m.group(2), html)
    return html


def tradueix(html, dic):
    """Substitueix el contingut de cada element amb data-i18n. El català
    original es queda com a data-ca perquè res no el perdi de vista."""
    def un(m):
        obert, clau, cos = m.group(1), m.group(2), m.group(3)
        nou = dic.get(clau)
        return m.group(0) if nou is None else obert + nou + m.group(4)
    return re.sub(r'(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)(.*?)(</\2>)',
                  lambda m: m.group(1) + dic.get(m.group(3), m.group(4)) + m.group(5),
                  html, flags=re.S)


def faq_structurat(html, lang):
    """Reescriu el FAQPage del <head> a partir de les preguntes ja traduïdes.

    Abans ho feia script.js al navegador, però les pàgines generades tenen
    el JavaScript d'idioma desactivat a posta, i el bloc es quedava en
    català a /es/, /en/ i /fr/: el que llegeix una IA deia una cosa i el
    que es veia a la pantalla en deia una altra. Es construeix des del
    mateix HTML, així no hi ha manera que es desincronitzin.
    """
    m = re.search(r'(<script type="application/ld\+json" data-faq>)(.*?)(</script>)', html, re.S)
    if not m:
        return html

    net = lambda t: re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", t)).strip()
    net = lambda t, _n=net: html_lib.unescape(_n(t))

    items = []
    for q, a in re.findall(
            r'<summary[^>]*>(.*?)</summary>\s*<p[^>]*>(.*?)</p>',
            re.search(r'<section class="faqs">(.*?)</section>', html, re.S).group(1), re.S):
        items.append({"@type": "Question", "name": net(q),
                      "acceptedAnswer": {"@type": "Answer", "text": net(a)}})
    if not items:
        return html

    dades = {"@context": "https://schema.org", "@type": "FAQPage",
             "inLanguage": lang.lower(), "mainEntity": items}
    return html[:m.start()] + m.group(1) + "\n" + json.dumps(dades, ensure_ascii=False, indent=2) + "\n" + m.group(3) + html[m.end():]


# Camps de text de l'Schema que no són noms propis i que, per tant, també
# s'han de traduir. tradueix() no hi arriba: només toca els elements amb
# data-i18n, i això viu dins d'un <script type="application/ld+json">.
SCHEMA_TXT = {
    "petsAllowed": {
        "CA": "A consultar abans de reservar",
        "ES": "A consultar antes de reservar",
        "EN": "On request, please ask before booking",
        "FR": "\u00c0 consulter avant de r\u00e9server",
    },
}


def schema_idioma(html, lang):
    """Posa en l'idioma de la pàgina els camps de text de l'Schema."""
    for camp, dic in SCHEMA_TXT.items():
        html = re.sub(r'("%s":\s*)"[^"]*"' % re.escape(camp),
                      lambda m, _v=dic[lang]: m.group(1) + '"%s"' % _v, html)
    return html


def main():
    dics  = diccionaris()
    metes = json.loads(llegeix("meta-idiomes.json"))
    fets  = []

    for lang in IDIOMES:
        carpeta = os.path.join(ARREL, lang.lower())
        if os.path.isdir(carpeta):
            shutil.rmtree(carpeta)
        os.makedirs(carpeta)

        for pag in PAGINES:
            html = llegeix(pag + ".html")
            html = tradueix(html, dics[lang])
            html = camins_absoluts(html)
            html = enllacos_interns(html, lang)
            html = capcalera(html, pag, lang, metes[pag][lang])
            html = faq_structurat(html, lang)
            html = schema_idioma(html, lang)
            html = re.sub(r'<div class="lang"([^>]*)>.*?</div>',
                          lambda m: '<div class="lang"%s>%s</div>' % (m.group(1), nav_idiomes(pag, lang)),
                          html, flags=re.S)
            dest = os.path.join(carpeta, pag + ".html")
            io.open(dest, "w", encoding="utf-8").write(html)
            fets.append("%s/%s.html" % (lang.lower(), pag))

    # Les catalanes només necessiten el commutador i les capçaleres al dia.
    for pag in PAGINES:
        html = llegeix(pag + ".html")
        html = capcalera(html, pag, "CA", None)
        html = faq_structurat(html, "CA")
        html = schema_idioma(html, "CA")
        html = re.sub(r'<div class="lang"([^>]*)>.*?</div>',
                      lambda m: '<div class="lang"%s>%s</div>' % (m.group(1), nav_idiomes(pag, "CA")),
                      html, flags=re.S)
        io.open(os.path.join(ARREL, pag + ".html"), "w", encoding="utf-8").write(html)

    # Sitemap: ara sí que hi ha una adreça per idioma.
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
           '        xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for pag in PAGINES:
        for lang in TOTS:
            out.append("  <url>")
            out.append("    <loc>%s%s</loc>" % (DOMINI, ruta(pag, lang)))
            for l in TOTS:
                out.append('    <xhtml:link rel="alternate" hreflang="%s" href="%s%s"/>' % (l.lower(), DOMINI, ruta(pag, l)))
            out.append('    <xhtml:link rel="alternate" hreflang="x-default" href="%s%s"/>' % (DOMINI, ruta(pag, "CA")))
            out.append("    <lastmod>%s</lastmod>" % AVUI)
            out.append("    <changefreq>monthly</changefreq>")
            out.append("    <priority>%s</priority>" % ("1.0" if pag == "index" and lang == "CA" else "0.8"))
            out.append("  </url>")
    out.append("</urlset>")
    io.open(os.path.join(ARREL, "sitemap.xml"), "w", encoding="utf-8").write("\n".join(out) + "\n")

    print("Generades %d pàgines:" % len(fets))
    for f in fets:
        print("  ", f)
    print("Sitemap: %d adreces" % (len(PAGINES) * len(TOTS)))


if __name__ == "__main__":
    main()
