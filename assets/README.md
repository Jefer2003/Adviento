# 📁 Carpeta de Assets

Aquí puedes colocar tus archivos multimedia para el calendario de adviento.

## Estructura

```
assets/
├── images/     # Imágenes (JPG, PNG, WebP)
├── videos/     # Videos (MP4, WebM)
└── audio/      # Audio/Música (MP3, OGG)
```

## Cómo usar

1. **Imágenes**: Coloca tus fotos en `assets/images/` y referencia en `script.js` como:
   ```javascript
   image: "assets/images/dia5.jpg"
   ```

2. **Videos**: Coloca tus videos en `assets/videos/` y referencia como:
   ```javascript
   video: "assets/videos/dia10.mp4"
   ```

3. **Audio/Música**: Coloca tus archivos de audio en `assets/audio/` y referencia como:
   ```javascript
   audio: "assets/audio/dia15.mp3"
   ```

## Formatos recomendados

- **Imágenes**: JPG, PNG, WebP (optimiza el tamaño para web)
- **Videos**: MP4 (H.264), WebM
- **Audio**: MP3, OGG

## Tamaños recomendados

- **Imágenes**: Máximo 2MB por imagen
- **Videos**: Máximo 10MB por video (o usa enlaces externos)
- **Audio**: Máximo 5MB por archivo

## Nota

Si los archivos son muy grandes, considera usar servicios como:
- Imágenes: Imgur, Cloudinary
- Videos: YouTube (privado), Vimeo
- Audio: SoundCloud, servicios de hosting


