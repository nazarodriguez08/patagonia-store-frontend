# Patagonia Store - Fullstack

E-commerce desarrollado como proyecto final.  
Permite visualizar productos, agregarlos al carrito y simular una tienda online.

---

##  Tecnologías utilizadas

### Frontend
- React (Vite)
- CSS

### Backend
- Node.js
- Express

### Base de datos
- MySQL (en entorno local)
- Datos mock en producción

---

##  Deploy

- Frontend (Vercel):  https://patagonia-store-frontend.vercel.app/

- Backend (Render): https://patagonia-store-backend.onrender.com 
  

---

##  Funcionalidades

- Visualización de productos
- Filtrado por categorías
- Carrito de compras
- Consumo de API desde frontend

---

##  Endpoints del backend

- GET `/` → Verifica que el servidor funciona  
- GET `/api/products` → Devuelve la lista de productos  

---

## Variables de entorno

Frontend:

```env
VITE_API_URL=https://patagonia-store-backend.onrender.com
```
