/* =====================================================
   AQUÍ EDITAS TODO EL CONTENIDO DEL MUSEO
   - "imagen": ruta de tu foto dentro de la carpeta images/
     (si el archivo no existe, se muestra una obra abstracta)
   - Puedes agregar o quitar obras dentro de cada sala.
   ===================================================== */
const MUSEO = {
  nombre: "Pime’s Museum",
  lema: "Una vida contada en formas, colores y decisiones tipográficas.",
  salas: [
    {
      titulo: "Origen",
      texto: "Dónde empezó todo: los dibujos en los márgenes, los primeros colores favoritos.",
      obras: [
        { titulo: "El primer garabato", epoca: "Infancia", tecnica: "Crayón sobre papel", imagen: "images/sala1/obra1.jpeg",
          descripcion: "Escribe aquí el recuerdo más antiguo que tengas de dibujar o crear." },
        { titulo: "Cuaderno de la escuela", epoca: "Adolescencia", tecnica: "Tinta y lápiz", imagen: "images/sala1/obra2.jpg",
          descripcion: "Cuenta qué dibujabas cuando se suponía que debías estar atenta a clase." },
        { titulo: "Mi lugar en el mundo", epoca: "Tu ciudad", tecnica: "Memoria", imagen: "images/sala1/obra3.jpg",
          descripcion: "Describe el lugar donde creciste y cómo marcó tu mirada." }
      ]
    },
    {
      titulo: "Aprendizaje",
      texto: "Escuelas, maestros, errores felices y el día en que el diseño tuvo nombre.",
      obras: [
        { titulo: "Primera clase de diseño", epoca: "Año", tecnica: "Retícula y regla", imagen: "images/sala2/obra1.jpg",
          descripcion: "Cuenta qué aprendiste y quién te lo enseñó." },
        { titulo: "El proyecto que salió mal", epoca: "Año", tecnica: "Impresión fallida", imagen: "images/sala2/obra2.jpg",
          descripcion: "Todo museo honesto guarda un fracaso. ¿Qué te enseñó este?" },
        { titulo: "Mi primera tipografía favorita", epoca: "Año", tecnica: "Vector", imagen: "images/sala2/obra3.jpg",
          descripcion: "Esa letra que no podías dejar de mirar." }
      ]
    },
    {
      titulo: "Obra",
      texto: "Los proyectos de los que más orgullo sientes, con su historia detrás.",
      obras: [
        { titulo: "Proyecto uno", epoca: "Año", tecnica: "Identidad visual", imagen: "images/sala3/obra1.jpg",
          descripcion: "Cliente, reto y solución en dos o tres frases." },
        { titulo: "Proyecto dos", epoca: "Año", tecnica: "Ilustración", imagen: "images/sala3/obra2.jpg",
          descripcion: "Qué querías comunicar y cómo lo resolviste." },
        { titulo: "Proyecto tres", epoca: "Año", tecnica: "Editorial", imagen: "images/sala3/obra3.jpg",
          descripcion: "Un proyecto que te cambió la forma de trabajar." }
      ]
    },
    {
      titulo: "Lo que viene",
      texto: "Sueños, ideas guardadas en la libreta y obras que aún no existen.",
      obras: [
        { titulo: "La obra pendiente", epoca: "Próximamente", tecnica: "Por definir", imagen: "images/sala4/obra1.jpg",
          descripcion: "Eso que llevas años queriendo hacer." },
        { titulo: "El estudio soñado", epoca: "Futuro", tecnica: "Espacio", imagen: "images/sala4/obra2.jpg",
          descripcion: "Describe dónde y cómo te gustaría trabajar." },
        { titulo: "Carta a mi yo futura", epoca: "Futuro", tecnica: "Palabras", imagen: "images/sala4/obra3.jpg",
          descripcion: "Un mensaje para quien serás dentro de diez años." }
      ]
    }
  ]
};
