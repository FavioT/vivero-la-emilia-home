'use client';

import { useState } from 'react';
import { AlertCircle, Check } from 'lucide-react';

export default function AdminForm({ onSubmit, loading = false }) {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    imagen_url: '',
    riego: '',
    luz: '',
    temperatura: '',
    humedad: '',
    plagas: '',
    tips: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (onSubmit) {
      await onSubmit(formData);
    }
    
    setSubmitted(true);
    setFormData({
      nombre: '',
      descripcion: '',
      imagen_url: '',
      riego: '',
      luz: '',
      temperatura: '',
      humedad: '',
      plagas: '',
      tips: ''
    });

    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Agregar Nueva Planta</h2>

      {/* Información básica */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre de la planta *
          </label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            placeholder="Ej: Monstera Deliciosa"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            URL de imagen
          </label>
          <input
            type="url"
            name="imagen_url"
            value={formData.imagen_url}
            onChange={handleChange}
            placeholder="https://..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {/* Descripción */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Descripción
        </label>
        <textarea
          name="descripcion"
          value={formData.descripcion}
          onChange={handleChange}
          placeholder="Describe brevemente la planta..."
          rows="2"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Cuidados */}
      <div className="bg-green-50 p-4 rounded-lg">
        <h3 className="font-semibold text-gray-800 mb-4">Cuidados</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              💧 Riego
            </label>
            <textarea
              name="riego"
              value={formData.riego}
              onChange={handleChange}
              placeholder="Ej: Cada 1-2 semanas..."
              rows="2"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ☀️ Luz
            </label>
            <textarea
              name="luz"
              value={formData.luz}
              onChange={handleChange}
              placeholder="Ej: Luz indirecta brillante..."
              rows="2"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              🌡️ Temperatura
            </label>
            <input
              type="text"
              name="temperatura"
              value={formData.temperatura}
              onChange={handleChange}
              placeholder="Ej: 18-25°C"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              💨 Humedad
            </label>
            <input
              type="text"
              name="humedad"
              value={formData.humedad}
              onChange={handleChange}
              placeholder="Ej: 50-60%"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            🐛 Plagas comunes
          </label>
          <textarea
            name="plagas"
            value={formData.plagas}
            onChange={handleChange}
            placeholder="Ej: Araña roja, cochinilla..."
            rows="2"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            💡 Tips adicionales
          </label>
          <textarea
            name="tips"
            value={formData.tips}
            onChange={handleChange}
            placeholder="Ej: Tóxica para mascotas, crece rápido..."
            rows="2"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {/* Botón submit */}
      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
        >
          {loading ? 'Guardando...' : 'Guardar Planta'}
        </button>
        
        {submitted && (
          <div className="flex items-center gap-2 text-green-600">
            <Check size={20} />
            <span>¡Planta agregada correctamente!</span>
          </div>
        )}
      </div>

      <p className="text-sm text-gray-500 pt-2">
        Los campos marcados con * son obligatorios
      </p>
    </form>
  );
}
