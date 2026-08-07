'use client';

import { useState, useEffect } from 'react';
import AdminForm from '../../components/AdminForm';
import { plantasMock } from '../../lib/mockData';
import { Trash2, Edit2, Lock } from 'lucide-react';

export default function AdminPage() {
  const [plantas, setPlantas] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showNotice, setShowNotice] = useState(true);

  useEffect(() => {
    setPlantas(plantasMock);
  }, []);

  const handleAddPlanta = async (formData) => {
    // En mockup, simulamos agregando a la lista local
    const newPlanta = {
      id: String(plantas.length + 1),
      ...formData
    };
    setPlantas([...plantas, newPlanta]);
    console.log('Nueva planta agregada:', newPlanta);
  };

  const handleDeletePlanta = (id) => {
    if (confirm('¿Estás seguro de que deseas eliminar esta planta?')) {
      setPlantas(plantas.filter(p => p.id !== id));
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-lg">
        <h1 className="text-3xl font-bold mb-2">🔧 Panel de Administración</h1>
        <p className="text-blue-100">Gestiona el catálogo de plantas</p>
      </div>

      {/* Aviso sobre mockup */}
      {showNotice && (
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg flex justify-between items-start">
          <div className="flex gap-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <h3 className="font-bold text-yellow-800 mb-1">Nota: Modo Mockup</h3>
              <p className="text-yellow-700 text-sm">
                Los datos se guardan solo en esta sesión. Cuando conectes a Supabase, se guardarán permanentemente en la base de datos.
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowNotice(false)}
            className="text-yellow-600 hover:text-yellow-700"
          >
            ✕
          </button>
        </div>
      )}

      {/* Formulario para agregar */}
      <AdminForm onSubmit={handleAddPlanta} />

      {/* Lista de plantas */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Plantas en el Sistema ({plantas.length})
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-lg shadow-md overflow-hidden">
            <thead className="bg-gray-100 border-b-2 border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">
                  Nombre
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">
                  Descripción
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">
                  Riego
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-800">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {plantas.map((planta) => (
                <tr key={planta.id} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-800">
                    {planta.nombre}
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm max-w-xs truncate">
                    {planta.descripcion}
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm max-w-xs truncate">
                    {planta.riego}
                  </td>
                  <td className="px-6 py-4 text-center space-x-2">
                    <button
                      onClick={() => setEditingId(planta.id)}
                      disabled
                      className="inline-flex items-center gap-1 text-gray-400 cursor-not-allowed"
                      title="Edición disponible en versión completa"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDeletePlanta(planta.id)}
                      className="inline-flex items-center gap-1 text-red-600 hover:text-red-700 transition-colors"
                      title="Eliminar planta"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {plantas.length === 0 && (
          <div className="text-center py-8 bg-white rounded-lg">
            <p className="text-gray-500">No hay plantas aún. Agrega una usando el formulario arriba.</p>
          </div>
        )}
      </section>

      {/* Información adicional */}
      <section className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
        <h3 className="font-bold text-blue-900 mb-3">📝 Próximos Pasos</h3>
        <ul className="text-blue-800 space-y-2 text-sm">
          <li>✅ Formulario funcional para agregar plantas</li>
          <li>✅ Listado de todas las plantas</li>
          <li>⏳ Conectar a Supabase para persistencia</li>
          <li>⏳ Edición de plantas existentes</li>
          <li>⏳ Upload de imágenes a storage</li>
          <li>⏳ Generación automática de QR</li>
        </ul>
      </section>
    </div>
  );
}
