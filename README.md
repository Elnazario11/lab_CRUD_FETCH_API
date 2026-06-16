# 📦 Sistema de Gestión de Inventario (CRUD - API REST)

Este repositorio contiene un sistema modular de gestión de inventario para productos desarrollado bajo una arquitectura desacoplada utilizando un enfoque de **API RESTful**. El sistema interactúa mediante el envío y recepción de datos puramente en formato **JSON**, permitiendo una experiencia de usuario fluida y asíncrona sin recargas de página.

Proyecto desarrollado para la asignatura de **Desarrollo de Software VII** de la **Facultad de Ingeniería de Sistemas Computacionales (FISC)** en la **Universidad Tecnológica de Panamá (UTP)**.

---

## 🛠️ Tecnologías Utilizadas

El proyecto utiliza un conjunto de herramientas modernas divididas de manera estricta entre el Frontend y Backend:

* **Backend:**
  * ![PHP](https://img.shields.io/badge/php-%23777BB4.svg?style=for-the-badge&logo=php&logoColor=white) **PHP 8.x** (Programación Orientada a Objetos - OOP)
  * ![MySQL](https://img.shields.io/badge/mysql-%2300f.svg?style=for-the-badge&logo=mysql&logoColor=white) **MySQL** como Motor de Base de Datos
  * **PDO (PHP Data Objects)** para una conectividad segura y sentencias preparadas contra inyecciones SQL.

* **Frontend:**
  * ![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white) **HTML5** para la estructura de la interfaz.
  * ![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white) **CSS3** con diseño moderno en modo oscuro adaptado y responsivo.
  * ![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black) **JavaScript Moderno (ES6+)** manejando lógica asíncrona (`Async/Await`) y **Fetch API**.

* **Librerías Externas incorporadas:**
  * ![SweetAlert2](https://img.shields.io/badge/SweetAlert2-🔥-orange?style=for-the-badge) **SweetAlert2** para modales estéticos de alerta y confirmaciones de eliminación física.

---

## 📁 Estructura del Directorio

```text
lab_CRUD_FETCH_API/
│
├── config/
│   └── Database.php      # Conexión Singleton a la Base de Datos mediante PDO
│
├── models/
│   └── Producto.php      # Clase Producto (OOP): Mapeo y Métodos SQL nativos
│
├── api/
│   └── productos.php     # Endpoint / Controlador REST (Enrutamiento por Métodos HTTP)
│
├── README.md             # Documentación principal del repositorio
└── index.html            # Interfaz gráfica de usuario
```

## 🚀 Características y Funcionalidades del CRUD

El sistema expone un endpoint centralizado que procesa los diferentes verbos HTTP según las especificaciones de una arquitectura REST:

  1. **GET** /api/productos.php: Retorna el listado completo de productos ordenados descendentemente por identificador.

  2. **POST** /api/productos.php: Lee un **JSON** enviado por el cliente en el cuerpo de la petición para registrar de manera segura un nuevo producto en el inventario.

  3. **PUT** /api/productos.php: Actualiza las propiedades de un producto existente localizándolo a través de su identificador único (id).

  4. **DELETE** /api/productos.php: Realiza una remoción física segura en la base de datos a partir del **ID** empaquetado en el cuerpo **JSON** recibido a través del flujo php://input.

## 🧪 Pruebas en el Entorno Local (Postman)

Para validar el backend de forma independiente sin depender de la interfaz gráfica de JavaScript, se pueden simular llamadas directas utilizando Postman:

  * Listar (GET): Apuntar a http://localhost/lab_CRUD_FETCH_API/api/productos.php configurando la pestaña Body en none.

  * Crear (POST): Apuntar a la URL con el método POST, seleccionar Body -> raw -> JSON e insertar propiedades nombre, descripcion, precio y stock.

  * Editar (PUT): Configurar el método en PUT y enviar las mismas propiedades incluyendo obligatoriamente el "id" del registro que deseas actualizar.

  * Eliminar (DELETE): Configurar el método en DELETE y mandar un JSON en el cuerpo estructurado únicamente como {"id": valor} del producto seleccionado.

## ⚙️ Requisitos de Instalación Local

  1. Clonar el repositorio dentro del directorio raíz de su servidor local (ej: C:\wamp64\www\ o C:\xampp\htdocs\).

  2. Importar el archivo de base de datos .sql provisto en su gestor de bases de datos phpMyAdmin (asegurarse de que el nombre de la base de datos coincida con el configurado en config/Database.php).

  3. Iniciar los servicios de Apache y MySQL.

  4. Acceder al sistema desde el navegador web mediante la dirección local correspondiente (ej: http://localhost:8080/lab_CRUD_FETCH_API/).

## ⚖️ Licencia

Este proyecto es de uso estrictamente académico bajo las directrices y criterios de evaluación de la Universidad Tecnológica de Panamá.