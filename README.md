# datlacuache.com

Sitio de divulgación de **@datlacuache**: cada reel publicado tiene su página con la transcripción y sus
fuentes completas. Jekyll con el build nativo de GitHub Pages (sin Actions).

## Contenido: lo genera el repo de los reels

`_episodios/`, `_series/`, `_data/fuentes.yml`, `_data/tokens.json`, `assets/img/ep/` y `assets/logo/` los
escribe `uv run dtc web` desde `../datlacuache`. No se editan a mano: se regeneran en cada corrida.

- Solo salen episodios con `status: publicado` y fecha pasada.
- No sale nada del curso (`source`, `session`, materiales); el exportador se detiene si lo detecta.
- Registra las URL de cada publicación con `uv run dtc publicar <slug> --fecha … --yt … --ig … --tt … --fb …`:
  con la de YouTube se incrusta el Short; con las demás, la página enlaza a cada publicación.

Rutina: publicas un reel → `uv run dtc web --push` (exporta, hace commit solo de lo generado y push).

## Local

```bash
bundle install
bundle exec jekyll serve      # http://localhost:4000
```

## Estructura

```
_config.yml            redes, colecciones, plugins (seo-tag, sitemap, feed)
_layouts/              default · episodio · serie
_includes/             nav · footer · short (fachada de YouTube) · ep-card · ref · fecha · redes
_sass/ + assets/css/main.scss   estilo; los colores y fuentes salen de _data/tokens.json
index.html · fuentes.html · links.html · acerca.md · 404.html
```

La versión anterior (Bootstrap + Pug, 2022) está en la rama `archivo-2022` y en el tag `v2022`.
