// Datos mockup - después conectar a Supabase
export const plantasMock = [
  {
    id: '1',
    nombre: 'Monstera Deliciosa',
    descripcion: 'Planta tropical grande con hojas verdes oscuras y perforaciones naturales.',
    imagen_url: 'https://picsum.photos/400/400?random=1',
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
    descripcion: 'Planta trepadora perfecta para principiantes, muy resistente.',
    imagen_url: 'https://picsum.photos/400/400?random=2',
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
    descripcion: 'Planta muy resistente, casi indestructible. Ideal para principiantes.',
    imagen_url: 'https://picsum.photos/400/400?random=3',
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
    descripcion: 'Planta tropical con hojas rojas oscuras, muy decorativa.',
    imagen_url: 'https://picsum.photos/400/400?random=4',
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
    descripcion: 'Pequeña y colorida, perfecta para decorar espacios reducidos.',
    imagen_url: 'https://picsum.photos/400/400?random=5',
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
    descripcion: 'Planta tropical con hojas gris-plata, muy elegante.',
    imagen_url: 'https://picsum.photos/400/400?random=6',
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
    descripcion: 'Variedad de pothos con hojas doradas, muy ornamental.',
    imagen_url: 'https://picsum.photos/400/400?random=7',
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
    descripcion: 'Planta tropical con hojas grandes en forma de flecha, muy dramática.',
    imagen_url: 'https://picsum.photos/400/400?random=8',
    riego: 'Cada 3-4 días en verano, cada 1-2 semanas en invierno',
    luz: 'Luz indirecta brillante. Evitar sol directo',
    temperatura: '20-25°C',
    humedad: '70-80%. Ama la humedad',
    plagas: 'Ácaros, escamas',
    tips: 'Sensible al frío. Pulverizar frecuentemente. Tóxica para mascotas.'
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
