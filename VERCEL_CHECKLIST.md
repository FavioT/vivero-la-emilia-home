# Vercel Checklist - Vivero La Emilia

## ✅ Pre-Deployment Checklist

### Archivos de Configuración
- ✅ `package.json` - Dependencias correctas
- ✅ `package-lock.json` - Lockfile presente
- ✅ `next.config.js` - Configuración Next.js
- ✅ `.gitignore` - Archivos sensibles ignorados
- ✅ `.vercelignore` - Optimización de deploy
- ✅ `.env.example` - Template de variables

### Archivos Estáticos
- ✅ `public/favicon.svg` - Favicon listo
- ✅ `app/layout.jsx` - Layout configurado
- ✅ `tailwind.config.js` - Estilos configurados

## 🚀 Pasos para Deployar

### 1. Preparar Repositorio Git
```bash
# Si es la primera vez
git init
git add .
git commit -m "Initial commit: Vivero La Emilia"
git branch -M master
git remote add origin https://github.com/FavioT/vivero-la-emilia-home.git
git push -u origin master

# Si ya existe
git add .
git commit -m "Deploy updates"
git push
```

### 2. Conectar en Vercel
1. Ir a [vercel.com](https://vercel.com)
2. Click "New Project"
3. Seleccionar: `vivero-la-emilia-home`
4. Framework: **Vercel detectará Next.js automáticamente**
5. Click "Deploy"

### 3. ¡Listo!
- Vercel construirá tu proyecto automáticamente
- Tu sitio estará disponible en: `vivero-la-emilia-home.vercel.app`
- Cada push a `master` desplegará automáticamente

## 🛠️ Si el Deploy Falla

### Solución 1: Limpiar caché
1. Vercel Dashboard → Project Settings
2. Scroll down → "Advanced"
3. Click "Clear Build Cache"
4. Redeploy

### Solución 2: Verificar Node version
1. En Vercel → Settings → Node.js Version
2. Asegurar que sea 18.x o superior

### Solución 3: Check logs
1. En Deployment tab → Ver logs completos
2. Buscar el error específico

## 📝 Variables de Entorno (Opcional)

Si en el futuro necesitas variables:
1. Vercel → Settings → Environment Variables
2. Agregar variables (ej: `NEXT_PUBLIC_APP_URL`)
3. Las variables `NEXT_PUBLIC_*` se exponen al cliente

Ejemplo:
```env
NEXT_PUBLIC_APP_URL=https://tudominio.com
```

## 🌐 Dominios Personalizados

Para usar un dominio propio:
1. Compra tu dominio (GoDaddy, Namecheap, etc)
2. Vercel → Project Settings → Domains
3. Agrega tu dominio personalizado
4. Sigue instrucciones de configuración DNS

## 📊 Monitoreo

Una vez deployado:
- Vercel → Analytics - Ver métricas
- Vercel → Deployments - Ver historial
- Vercel → Settings - Configurar dominios, env vars

---

✅ Tu proyecto está 100% listo para Vercel
✅ No requiere configuración adicional
✅ Deploy automático con cada push

**¡Bienvenido a producción! 🚀**

