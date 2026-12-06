# Pime’s Museum

Museo virtual en HTML, CSS y JavaScript puro. No necesita instalar nada.

## Estructura

```
pimes-museum/
├── index.html
├── css/style.css
├── js/
│   ├── data.js     ← aquí editas textos y rutas de imágenes
│   └── main.js     ← lógica (normalmente no se toca)
└── images/
    ├── sala1/ … sala4/   ← aquí van tus imágenes
```

## Cómo personalizarlo

1. Copia tus imágenes a `images/salaX/` (ver `images/LEEME.txt`).
2. Abre `js/data.js` y cambia títulos, años, técnicas, descripciones y el `lema`.
3. Para ver el resultado, abre `index.html` en el navegador.
4. Para agregar una obra, copia un bloque `{ titulo: ... }` dentro de `obras`. Para una sala nueva, copia un bloque completo de sala.

Si una imagen no existe, el museo muestra una obra abstracta en su lugar.

## Subirlo a GitHub

```bash
cd pimes-museum
git init
git add .
git commit -m "Primer commit: Pime's Museum"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/pimes-museum.git
git push -u origin main
```

## Publicarlo gratis con GitHub Pages

1. En el repositorio, ve a **Settings → Pages**.
2. En **Source**, elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. Guarda. En un par de minutos tendrás tu museo en `https://TU-USUARIO.github.io/pimes-museum/`.
