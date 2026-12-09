# DANTANA Web

Web corporativa estática de DANTANA BS, preparada para GitHub Pages.

## Estado

Primera versión de estructura y diseño. Incluye:
- Portada corporativa.
- Página de DANTANA Mesa.
- Página de empresa y contacto informativo.
- Selector de idioma español / inglés.
- Diseño responsive.
- Espacios preparados para demo online e instalador.

## Antes de publicar

1. Crear un repositorio independiente, por ejemplo `DANTANA-WEB`, dentro de `dantanabs`.
2. Subir el contenido de esta carpeta a la raíz del repositorio.
3. En GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**.
4. Seleccionar `main` y `/ (root)`.
5. Revisar la URL pública generada por GitHub Pages.

## Configurar las demos

Editar `assets/js/site-config.js`:

```js
window.DANTANA_CONFIG = {
  demoOnlineUrl: "URL_REAL_DE_LA_DEMO_ONLINE",
  demoInstallerUrl: "URL_REAL_DEL_INSTALADOR"
};
```

Mientras las URL estén vacías, los botones de acceso permanecen ocultos y se muestra “Próximamente”. No publicar enlaces ficticios.

La demo online necesita un alojamiento que ejecute la aplicación (GitHub Pages no ejecuta Streamlit). El instalador deberá publicarse como un GitHub Release una vez validado.

## Idiomas

Los textos están en `locales/es.json` y `locales/en.json`. Para añadir otro idioma:
1. Crear un JSON siguiendo las claves existentes.
2. Añadir el código a `supported` en `assets/js/language.js`.
3. Añadir la opción correspondiente al selector en las páginas HTML.

## Notas de diseño

- Paleta: verde bosque, crema cálido y terracota.
- Tipografía editorial con serif para titulares y sans-serif para interfaz.
- La tarjeta de métricas de portada es una composición conceptual; sus cifras son ilustrativas y no representan datos reales del producto.
- Las representaciones de interfaz están identificadas como conceptuales.
- No se incluyen formularios ficticios ni datos de contacto inventados.

## Pruebas locales

Abrir `index.html` directamente puede impedir que `fetch()` cargue los archivos JSON por restricciones del navegador. Para probar idiomas, servir la carpeta con un servidor HTTP local, por ejemplo:

```bash
python -m http.server 8000
```

Abrir `http://localhost:8000`.
