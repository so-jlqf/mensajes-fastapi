# API REST Calculadora

Este proyecto implementa una calculadora simple utilizando una **API
REST desarrollada con FastAPI** y una **interfaz web básica** construida
con HTML, CSS y JavaScript.

El objetivo es ilustrar el funcionamiento de la **comunicación mediante
mensajes entre un cliente y un servidor**, donde:

-   El **frontend** envía solicitudes HTTP
-   El **backend** procesa la solicitud
-   El servidor responde con datos en formato **JSON**

Este modelo es ampliamente utilizado en aplicaciones web modernas y
sistemas distribuidos.

------------------------------------------------------------------------

# Arquitectura del sistema

El sistema está compuesto por dos partes principales.

## Backend (API REST)

Implementado con **FastAPI** en Python.\
Expone varios servicios HTTP para realizar operaciones aritméticas.

## Frontend

Una aplicación web simple que permite al usuario:

-   introducir dos números
-   seleccionar una operación
-   visualizar el resultado devuelto por la API

El frontend envía solicitudes HTTP al backend utilizando **JavaScript
(fetch API)**.

------------------------------------------------------------------------

# Estructura del proyecto

. ├── main.py ├── requirements.txt ├── index.html ├── app.js └──
style.css

Descripción de los archivos:

-   **main.py** → implementación de la API REST\
-   **requirements.txt** → dependencias del proyecto\
-   **index.html** → interfaz web\
-   **app.js** → código JavaScript que consume la API\
-   **style.css** → estilos básicos de la interfaz

------------------------------------------------------------------------

# Requisitos

-   Python 3
-   pip

------------------------------------------------------------------------

# Crear entorno virtual

Crear un entorno virtual para aislar las dependencias del proyecto.

    python3 -m venv .venv

Activar el entorno virtual.

Linux / macOS

    source .venv/bin/activate

Windows

    .venv\Scripts\activate

------------------------------------------------------------------------

# Instalar dependencias

Instalar las librerías necesarias para ejecutar la API.

    pip install -r requirements.txt

------------------------------------------------------------------------

# Ejecutar el backend

Iniciar el servidor utilizando **uvicorn**.

    uvicorn main:app --reload

El servidor quedará disponible en:

    http://localhost:8000

FastAPI proporciona una interfaz automática de documentación accesible
en:

    http://localhost:8000/docs

Desde esta interfaz es posible probar los servicios directamente.

------------------------------------------------------------------------

# Ejecutar el frontend

Para ejecutar la interfaz web se puede utilizar un servidor HTTP simple
proporcionado por Python.

Desde el directorio del proyecto ejecutar:

    python3 -m http.server 5173

Posteriormente abrir en el navegador:

    http://localhost:5173

La aplicación web enviará solicitudes HTTP al backend y mostrará los
resultados al usuario.

------------------------------------------------------------------------

# Servicios disponibles

La API incluye los siguientes servicios:

-   Suma
-   Resta
-   Multiplicación
-   División

Ejemplo de uso:

    http://localhost:8000/api/add?a=5&b=3

Respuesta:

    {
      "operacion": "suma",
      "a": 5,
      "b": 3,
      "resultado": 8
    }

------------------------------------------------------------------------

# Flujo de comunicación

El flujo de comunicación del sistema es el siguiente:

Frontend → HTTP Request → API REST → Servicio → JSON Response → Frontend

1.  El usuario introduce los datos en la interfaz web.
2.  El navegador envía una solicitud HTTP al servidor.
3.  La API procesa la operación solicitada.
4.  El servidor devuelve una respuesta en formato JSON.
5.  El resultado se muestra en la interfaz.

------------------------------------------------------------------------

# Ejercicios

Extender la funcionalidad de la calculadora agregando nuevas
operaciones.

Operaciones sugeridas:

-   potencia
-   raíz cuadrada
-   valor absoluto
-   módulo
-   logaritmo
-   funciones trigonométricas

Para cada nueva operación se deberá:

1.  Implementar la función en el backend.
2.  Crear un nuevo endpoint dentro de la API.
3.  Modificar el frontend para permitir seleccionar la operación.
4.  Mostrar correctamente el resultado en la interfaz.

------------------------------------------------------------------------

# Uso de métodos HTTP POST

Actualmente los servicios utilizan el método HTTP **GET**, donde los
parámetros se envían en la URL.

Como parte del ejercicio, algunos servicios deberán implementarse
utilizando **POST**, enviando los datos en formato JSON dentro del
cuerpo de la petición.

Ejemplo:

    POST /api/power

Cuerpo de la petición:

    {
      "a": 2,
      "b": 3
    }

Respuesta:

    {
      "operacion": "potencia",
      "resultado": 8
    }

------------------------------------------------------------------------

# Licencia

Este proyecto se utiliza con fines educativos.
