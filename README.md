# 🧪 Node.js Native Unit Testing 

Este proyecto demuestra la implementación de **Pruebas** utilizando el **Test Runner Nativo de Node.js** (v18+). El objetivo es mostrar un desarrollo limpio, eficiente y moderno utilizando **ES Modules**, eliminando la dependencia de frameworks externos pesados como Jest para optimizar el rendimiento.

## 📅 Roadmap de Actualizaciones
- [x] Pruebas unitarias básicas (Suma).
- [ ] Implementación de Mocks para llamadas a APIs.
- [ ] Pruebas de integración.
- [ ] Configuración de GitHub Actions (CI) para ejecutar tests automáticamente.

---

## ⚙️ Scripts de Ejecución

| Comando | Descripción |
| :--- | :--- |
| `npm start` | **Producción**: Ejecuta la aplicación principal (`app.js`). |
| `npm run dev` | **Desarrollo**: Ejecuta la app y facilita pruebas rápidas. |
| `npm test` | **QA/CI**: Ejecuta todas las pruebas unitarias y entrega un reporte final. |
| `npm run test:watch` | **TDD**: Relanza los tests automáticamente al guardar cambios. |
| `npm run test:coverage` | **Métricas**: Genera un reporte del porcentaje de código cubierto. |

---

## 🧪 El Patrón AAA (Arrange, Act, Assert)

Para garantizar la máxima legibilidad, todos los tests en este repositorio siguen el estándar **AAA**:

1.  **Arrange (Organizar):** Preparación del entorno y definición de resultados esperados.
2.  **Act (Actuar):** Ejecución de la lógica de negocio a testear.
3.  **Assert (Afirmar):** Verificación de que el resultado obtenido es el correcto.

---

## 📂 Estructura del Proyecto

```text
├── src/
│   └── utils/
│       └── calculadora.js    # Lógica de negocio
├── test/
│   └── utils/
│       └── calculadora.test.js # Suite de pruebas
├── app.js                    # Punto de entrada
└── package.json              # Configuración y scripts