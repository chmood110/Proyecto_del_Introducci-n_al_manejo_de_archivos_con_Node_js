const fs = require('fs');

const filePath = './notas.json';

const leerNotas = () => {
  if (!fs.existsSync(filePath)) {
    return [];
  }

  const data = fs.readFileSync(filePath, 'utf8');

  if (data.trim() === '') {
    return [];
  }

  return JSON.parse(data);
};

const guardarNotas = (notas) => {
  fs.writeFileSync(filePath, JSON.stringify(notas, null, 2));
};

const agregarNota = (titulo, contenido) => {
  const notas = leerNotas();

  const existeNota = notas.some(
    (nota) => nota.titulo.toLowerCase() === titulo.toLowerCase()
  );

  if (existeNota) {
    console.log(`Ya existe una nota con el título "${titulo}".`);
    return;
  }

  const nuevaNota = {
    titulo,
    contenido
  };

  notas.push(nuevaNota);
  guardarNotas(notas);

  console.log(`Nota "${titulo}" agregada con éxito.`);
};

const listarNotas = () => {
  const notas = leerNotas();

  if (notas.length === 0) {
    console.log('No hay notas guardadas.');
    return;
  }

  console.log('\nNotas guardadas:');

  notas.forEach((nota, index) => {
    console.log(`\n${index + 1}. ${nota.titulo}`);
    console.log(`   ${nota.contenido}`);
  });
};

const eliminarNota = (titulo) => {
  const notas = leerNotas();

  const notasRestantes = notas.filter(
    (nota) => nota.titulo.toLowerCase() !== titulo.toLowerCase()
  );

  if (notas.length === notasRestantes.length) {
    console.log(`No se encontró una nota con el título "${titulo}".`);
    return;
  }

  guardarNotas(notasRestantes);

  console.log(`Nota "${titulo}" eliminada con éxito.`);
};

const accion = process.argv[2];
const titulo = process.argv[3];
const contenido = process.argv[4];

switch (accion) {
  case 'agregar':
    if (!titulo || !contenido) {
      console.log('Uso: node gestorNotas.js agregar "Título" "Contenido"');
    } else {
      agregarNota(titulo, contenido);
    }
    break;

  case 'listar':
    listarNotas();
    break;

  case 'eliminar':
    if (!titulo) {
      console.log('Uso: node gestorNotas.js eliminar "Título"');
    } else {
      eliminarNota(titulo);
    }
    break;

  default:
    console.log('Comandos disponibles:');
    console.log('node gestorNotas.js agregar "Título" "Contenido"');
    console.log('node gestorNotas.js listar');
    console.log('node gestorNotas.js eliminar "Título"');
}
