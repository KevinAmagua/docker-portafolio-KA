# Informe: imagen Docker del sitio web

## URI de la imagen en Docker Hub

`ellocodeljony/mi-portafolio-web:1.0`

Repositorio: <https://hub.docker.com/r/ellocodeljony/mi-portafolio-web>

## Comando para ejecutar la página en local

```bash
docker run -d --name portafolio -p 8080:80 ellocodeljony/mi-portafolio-web:1.0
```

El comando crea un contenedor llamado `portafolio` y conecta el puerto 80 del contenedor con el puerto 8080 del equipo local. Luego, abre <http://localhost:8080> en el navegador.

Si ya existe un contenedor llamado `portafolio`, primero detenlo y elimínalo:

```bash
docker stop portafolio
docker rm portafolio
```
