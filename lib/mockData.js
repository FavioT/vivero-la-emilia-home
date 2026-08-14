// Datos mockup - después conectar a Supabase
export const plantasMock = [
  {
    id: '1',
    nombre: 'Monstera Deliciosa',
    categoria: 'interior',
    descripcion: 'Planta tropical grande con hojas verdes oscuras y perforaciones naturales.',
    imagen_url: 'https://picsum.photos/400/400?random=1',
    precio: 3500,
    riego: 'Cada 1-2 semanas cuando el sustrato esté seco al tacto',
    luz: 'Luz indirecta brillante. Tolera penumbra pero crece mejor con buena luz',
    temperatura: '18-25°C',
    humedad: '50-60%. Rociar ocasionalmente',
    plagas: 'Araña roja, cochinilla',
    tips: 'Permite que el aire circule, soporta muy bien la contaminación. ¡Tóxica para mascotas!'
  },
  {
    id: '2',
    nombre: 'Pothos',
    categoria: 'interior',
    descripcion: 'Planta trepadora perfecta para principiantes, muy resistente.',
    imagen_url: 'https://picsum.photos/400/400?random=2',
    precio: 1200,
    riego: 'Cada 1-2 semanas. Dejar secar entre riegos',
    luz: 'Luz indirecta. Tolera sombra, pero crece mejor con luz',
    temperatura: '15-24°C',
    humedad: '40-50%',
    plagas: 'Ácaros, cochinilla',
    tips: 'Perfecta para colgantes. Puede crecer varios metros si la dejas. Tóxica para mascotas.'
  },
  {
    id: '3',
    nombre: 'Sansevieria (Lengua de Suegra)',
    categoria: 'interior',
    descripcion: 'Planta muy resistente, casi indestructible. Ideal para principiantes.',
    imagen_url: 'https://picsum.photos/400/400?random=3',
    precio: 1800,
    riego: 'Cada 3-4 semanas. Es resistente a la sequía',
    luz: 'Luz indirecta. Tolera sombra y luz directa',
    temperatura: '16-27°C',
    humedad: '30-40%',
    plagas: 'Pocas plagas. Vigilar pudrición por exceso de agua',
    tips: 'Purifica el aire. Muy tolerante. Ideal para oficinas sin luz natural.'
  },
  {
    id: '4',
    nombre: 'Filodendro Rojo',
    categoria: 'interior',
    descripcion: 'Planta tropical con hojas rojas oscuras, muy decorativa.',
    imagen_url: 'https://picsum.photos/400/400?random=4',
    precio: 2800,
    riego: 'Cada 1-2 semanas, mantener sustrato húmedo pero no encharcado',
    luz: 'Luz indirecta brillante. Ama la claridad',
    temperatura: '18-26°C',
    humedad: '60-70%. Le encanta la humedad',
    plagas: 'Ácaros, escamas',
    tips: 'Beneficiarse de pulverizaciones regulares. Sus hojas rojas intensas aparecen con buena luz.'
  },
  {
    id: '5',
    nombre: 'Suculenta Echeveria',
    categoria: 'exterior',
    descripcion: 'Pequeña y colorida, perfecta para decorar espacios reducidos.',
    imagen_url: 'https://picsum.photos/400/400?random=5',
    precio: 850,
    riego: 'Cada 2-3 semanas. Dejar secar bien entre riegos',
    luz: 'Luz directa. Necesita 6+ horas de sol directo',
    temperatura: '15-25°C',
    humedad: '30-40%. Prefiere seco',
    plagas: 'Cochinilla, mosquito del sustrato',
    tips: 'Ideal para macetas pequeñas. Usar sustrato drenante. Menos es más con el agua.'
  },
  {
    id: '6',
    nombre: 'Calathea Orbifolia',
    categoria: 'interior',
    descripcion: 'Planta tropical con hojas gris-plata, muy elegante.',
    imagen_url: 'https://picsum.photos/400/400?random=6',
    precio: 2200,
    riego: 'Cada 1-2 semanas, mantener humedad constante sin encharcar',
    luz: 'Luz indirecta. Evitar sol directo que quema hojas',
    temperatura: '18-24°C',
    humedad: '60-80%. Muy importante la humedad',
    plagas: 'Ácaros, trip',
    tips: 'Rociar regularmente. Sensible al cloro. Usar agua destilada. Hojas plegables por la noche.'
  },
  {
    id: '7',
    nombre: 'Poto Dorado',
    categoria: 'interior',
    descripcion: 'Variedad de pothos con hojas doradas, muy ornamental.',
    imagen_url: 'https://picsum.photos/400/400?random=7',
    precio: 1500,
    riego: 'Cada 1-2 semanas. Dejar secar entre riegos',
    luz: 'Luz indirecta brillante. Más luz = más amarillo',
    temperatura: '15-24°C',
    humedad: '40-50%',
    plagas: 'Ácaros, cochinilla',
    tips: 'El color dorado se mantiene con buena iluminación. Crecimiento rápido.'
  },
  {
    id: '8',
    nombre: 'Alocasia',
    categoria: 'interior',
    descripcion: 'Planta tropical con hojas grandes en forma de flecha, muy dramática.',
    imagen_url: 'https://picsum.photos/400/400?random=8',
    precio: 4200,
    riego: 'Cada 3-4 días en verano, cada 1-2 semanas en invierno',
    luz: 'Luz indirecta brillante. Evitar sol directo',
    temperatura: '20-25°C',
    humedad: '70-80%. Ama la humedad',
    plagas: 'Ácaros, escamas',
    tips: 'Sensible al frío. Pulverizar frecuentemente. Tóxica para mascotas.'
  },
  {
    id: '9',
    nombre: 'Pasto Azul',
    categoria: 'cesped',
    descripcion: 'Césped de alta calidad, resistente y de color azul profundo.',
    imagen_url: 'https://picsum.photos/400/400?random=9',
    precio: 150,
    riego: 'Diario en verano, cada 2-3 días en invierno',
    luz: 'Luz directa. Necesita 6+ horas de sol',
    temperatura: '10-25°C',
    humedad: '60-70%',
    plagas: 'Hongos, nematodos',
    tips: 'Cortar regularmente. Aireación anual. Fertilizar en primavera.'
  },
  {
    id: '10',
    nombre: 'Pasto Inglés',
    categoria: 'cesped',
    descripcion: 'Césped fino y denso, ideal para jardines ornamentales.',
    imagen_url: 'https://picsum.photos/400/400?random=10',
    precio: 120,
    riego: 'Diario en verano, cada 2-3 días en invierno',
    luz: 'Luz directa. Necesita 6+ horas de sol',
    temperatura: '12-22°C',
    humedad: '60-70%',
    plagas: 'Hongos, insectos',
    tips: 'Corte semanal. Drenaje adecuado. Evitar pisoteo excesivo.'
  },
  {
    id: '11',
    nombre: 'Lavanda',
    categoria: 'exterior',
    descripcion: 'Arbusto aromático con flores púrpura, resistente y decorativo.',
    imagen_url: 'https://picsum.photos/400/400?random=11',
    precio: 2500,
    riego: 'Cada 3-4 días. Dejar secar entre riegos',
    luz: 'Luz directa. Necesita 6+ horas de sol',
    temperatura: '5-30°C',
    humedad: '30-40%. Prefiere seco',
    plagas: 'Polillas, ácaros',
    tips: 'Podar después de la floración. Atrae polinizadores. Uso aromático y medicinal.'
  },
  {
    id: '12',
    nombre: 'Rosa Silvestre',
    categoria: 'exterior',
    descripcion: 'Arbusto florido con flores silvestres, resistente y longevo.',
    imagen_url: 'https://picsum.photos/400/400?random=12',
    precio: 3200,
    riego: 'Cada 2-3 días en verano, semanal en invierno',
    luz: 'Luz directa. Mínimo 6 horas de sol',
    temperatura: '5-28°C',
    humedad: '50-60%',
    plagas: 'Trips, ácaros, pulgones',
    tips: 'Podar en invierno. Fertilizar en primavera. Resistente a plagas.'
  }
];

// Función para obtener una planta por ID
export const getPlantaById = (id) => {
  return plantasMock.find(planta => planta.id === id);
};

// Función para obtener todas las plantas
export const getAllPlantas = () => {
  return plantasMock;
};

// Función para obtener plantas por categoría
export const getPlantasByCategoria = (categoria) => {
  return plantasMock.filter(planta => planta.categoria === categoria);
};

// Función para obtener todas las categorías
export const getCategorias = () => {
  const categorias = [...new Set(plantasMock.map(p => p.categoria))];
  return categorias.sort();
};

// Función para obtener nombre legible de categoría
export const getCategoriaLabel = (categoria) => {
  const labels = {
    interior: 'Interior',
    exterior: 'Exterior',
    cesped: 'Césped'
  };
  return labels[categoria] || categoria;
};
