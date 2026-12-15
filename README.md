# Can Joan Empordà

El web de [canjoanemporda.com](https://canjoanemporda.com), una casa de poble
del segle XVII a Ordis, a l'Alt Empordà, que es lloga sencera.

HTML, CSS i JavaScript escrits a mà. Cap framework, cap pas de compilació,
cap dependència. S'allotja a Netlify.

---

## El problema que resol aquest repositori

El web és en quatre idiomes: català, castellà, anglès i francès.

La manera habitual de fer-ho en un web petit és traduir al navegador amb
JavaScript: l'HTML va en un idioma i un script en canvia els textos segons
el que triï el visitant. Funciona per a les persones, i durant molt de temps
va semblar que també funcionava per a Google.

Però **els robots que recullen text per a les IA no executen JavaScript**.
GPTBot, PerplexityBot i ClaudeBot es queden amb l'HTML tal com arriba. Això
es comprova en deu segons, i no cal creure's res:

```bash
curl -s https://exemple.com/en/ | grep "<h1"
```

Si el que surt és el text en l'idioma original i no en anglès, aquell web
existeix en un sol idioma per a qualsevol assistent que el llegeixi.

La solució d'aquí és generar, abans de publicar, una còpia estàtica del web
per idioma amb el text ja escrit a dins:

```
/            català (l'original, el que s'edita a mà)
/es/         castellà
/en/         anglès
/fr/         francès
```

Ho fa [`generar-idiomes.py`](generar-idiomes.py). Llegeix les pàgines en
català i el diccionari de traduccions de `script.js`, i escriu les carpetes
`/es/`, `/en/` i `/fr/` senceres. De passada posa a cada pàgina el seu
`canonical`, els seus `hreflang`, el `<html lang>` que toca, les metadades
traduïdes, el bloc `FAQPage` reconstruït en l'idioma de la pàgina i el
`sitemap.xml` de tot el web.

## Com es fa servir

```bash
python3 generar-idiomes.py
```

Es passa **cada vegada** que es canvia un text en català, abans de publicar.
Les carpetes `/es/`, `/en/`, `/fr/` i el `sitemap.xml` no són al repositori
perquè les escriu el script: en un clonatge nou, la primera cosa a fer és
passar-lo.

El que no s'ha de fer mai és editar res de dins de `/es/`, `/en/` o `/fr/`:
es reescriu sencer a cada execució i el canvi es perdria.

## Què hi ha a cada lloc

| | |
|---|---|
| `index.html` i companyia | Les sis pàgines, en català. Això és l'original. |
| `guide.html` | Guia pública de l'Empordà: què fer, on menjar, on comprar. |
| `script.js` | El diccionari de traduccions i el commutador d'idiomes. |
| `generar-idiomes.py` | El generador. |
| `meta-idiomes.json` | Títol i descripció de cada pàgina, per idioma. |
| `style.css` | Tot l'estil. |
| `netlify/functions/` | Funció que fusiona els calendaris de Booking i Airbnb. |
| `netlify.toml` | Redireccions i encaminament. |

## Dades estructurades

La portada porta un `LodgingBusiness` amb el registre de turisme, la
capacitat, els horaris d'entrada i sortida, els serveis i la valoració.
La pàgina de reserva porta un `FAQPage` amb catorze preguntes, i la guia
un `ItemList` amb els llocs de la comarca. Tot es regenera per idioma.

## El que no és aquí

La guia privada per als hostes (`/guia/`) no entra al repositori. Porta la
contrasenya del wifi de la casa i els telèfons d'urgència, i aquestes coses
no viuen en un lloc públic. Al web va amb `noindex` i amb `Disallow` al
`robots.txt`.

Els enllaços iCal de Booking i Airbnb porten un testimoni secret i viuen en
variables d'entorn de Netlify, no al codi.

## Llicència

[MIT](LICENSE). El codi es pot fer servir lliurement. Les fotografies i els
textos de la casa, no: són d'ús propi.
