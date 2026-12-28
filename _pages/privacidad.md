---
layout: page
title: Política de privacidad
lang: es
permalink: /es/privacidad/
---

**Política de privacidad de Sunrides**

Última actualización: 27 de diciembre de 2026

Esta es una traducción. Si esta versión y la [versión en inglés](/privacy/) no coinciden, vale la versión en inglés.

Sunrides es una app gratis para viajar en los autobuses de Sun Metro en El Paso, hecha en El Paso por Diaz Studio, el estudio de Isaac Diaz. No tiene cuentas, ni anuncios, ni analíticas propias. Sunrides no está hecha por Sun Metro ni por la Ciudad de El Paso, ni está afiliada a ellos.

Esta página cubre lo que Sunrides guarda en tu teléfono, lo que envía a otros servicios para poder funcionar y cómo quitarlo.

**Lo que se queda en tu teléfono**

- Tus paradas y rutas favoritas, tus recordatorios, tus ajustes (el tema, y si se muestran las estaciones SunCycle) y hasta ocho lugares recientes que elegiste en la búsqueda, cada uno con su punto en el mapa.
- Un recordatorio de un viaje planeado guarda la hora de salir, el primer paso del viaje, dónde termina el viaje y, a menos que empiece en «Ubicación actual», dónde empieza, cada uno con su punto en el mapa. Si el viaje termina en «Ubicación actual», ese es el lugar donde estabas cuando pusiste el recordatorio. Se quita la primera vez que abres la app después de que haya pasado la hora de salir.
- Para que los recordatorios lleguen, las notificaciones del teléfono también tienen una copia de cada recordatorio programado, incluidos el origen y el destino de un viaje, hasta que suene. Después se queda en tu lista de notificaciones hasta que lo borres.
- El horario de autobuses, el mapa, los caminos a pie y la lista de direcciones de El Paso vienen incluidos en la app. Encontrar paradas, rutas y direcciones de la ciudad, y planear viajes, se hace en tu teléfono.

Esto se guarda dentro de la app. El respaldo de tu teléfono (iCloud en iPhone, Google en Android) puede incluirlo, como lo hace con la mayoría de las apps; esa copia sigue los ajustes de respaldo de tu teléfono.

**Tu ubicación**

Si lo permites, Sunrides usa tu ubicación mientras la app está abierta: para mostrar dónde estás en el mapa, para mostrar las paradas cerca de ti, para calcular caminatas y empezar viajes desde donde estás, para mostrar qué tan lejos quedan los lugares, para ordenar los resultados de búsqueda por distancia, para encontrar la parada más cercana de una ruta favorita y para elegir por cuáles paradas preguntarle a Sun Metro. También se envía a Photon con algunas búsquedas de direcciones, como se describe más abajo. La proporciona el servicio de ubicación de tu teléfono (el de Apple en iPhone; en Android, normalmente los servicios de Google Play).

Si desactivas la ubicación mientras la app está abierta, Sunrides olvida la última posición que tenía, como si la ubicación hubiera estado desactivada desde el principio.

Sunrides no pide la ubicación en segundo plano. Aun así, Android 7, 8 y 9 pueden seguir pasándole tu ubicación a la app después de que sales de ella: en Android 7 conforme te mueves, en 8 y 9 unas cuantas veces por hora. Sunrides no guarda ni envía esas ubicaciones. Aparte de los recordatorios de viaje, Sunrides no guarda tu ubicación.

**Lo que Sunrides envía, y a quién**

Sunrides se comunica con estos servicios directamente desde tu teléfono. Cada uno ve la dirección de internet (IP) de tu teléfono, igual que cualquier sitio web que visitas. Sunrides no le envía a ninguno de ellos tu nombre, tus contactos, ni un identificador del dispositivo o de publicidad, y no guarda cookies.

- **Sun Metro** (go.sunmetro.net), para los horarios en vivo de los autobuses y dónde están los autobuses. Sunrides pregunta cuando se abre una pantalla con autobuses en vivo, y luego más o menos cada 20 segundos mientras sigue abierta y la app está en uso. Pregunta por paradas y rutas con los números propios de Sun Metro:
  - en Inicio, la parada más cercana a ti, o al punto al que moviste el mapa de Inicio, o al centro si la ubicación está desactivada;
  - para un lugar que abres desde la búsqueda, la parada más cercana a él y las rutas cerca de él;
  - para una parada que abres, esa parada y sus rutas;
  - para una ruta que abres, esa ruta y, a menos que hayas llegado desde una parada o un autobús, su parada más cercana a ti que quede a una caminata corta;
  - para un viaje planeado para salir ahora, la parada donde se toma su primer autobús y la ruta de ese autobús;
  - las rutas de los autobuses en Inicio y en tus favoritos.

  No se envían coordenadas, pero una parada elegida como la más cercana a ti muestra más o menos dónde estás.
- **Photon** (photon.komoot.io), un servicio de búsqueda de direcciones operado por komoot. Se usa solo cuando lo que escribes empieza con un número de casa y la lista de direcciones de El Paso incluida en la app no encuentra ninguna dirección para eso. La búsqueda se envía mientras escribes, después de una pausa corta, así que también se puede enviar una dirección escrita a medias. Photon recibe lo que escribiste, con «El Paso, Texas» agregado, y una posición cerca de la cual buscar. Esa posición es tu ubicación si lo permitiste (una vez que estás fuera del área de El Paso, el último lugar dentro de ella donde la app te vio); si no, es el punto al que moviste por última vez el mapa de Inicio, o el centro.
- **BCycle** (gbfs.bcycle.com), para las estaciones de bicis SunCycle de El Paso y cuántas bicis tienen. Solo se le pregunta mientras las estaciones SunCycle están activadas en la app o hay una página de estación abierta. No se envía nada sobre ti. El botón Rentar abre la propia app o sitio web de BCycle, con la estación y tu tipo de teléfono en el enlace. A partir de ahí, se aplica la política de privacidad de BCycle.
- **El servidor de horarios de Sunrides** (data.sunrides.app, alojado en Cloudflare), para revisar si hay un horario de autobuses más nuevo y descargarlo. Revisa poco después de que se abre la app y cuando regresas a ella, pero no otra vez durante 24 horas después de una revisión exitosa. No se envía nada sobre ti.
- **La dirección de comentarios de Sunrides** (feedback.sunrides.app, que corre en Cloudflare), solo cuando envías comentarios desde Ajustes o reportas un problema desde la página de una parada. Recibe lo que escribiste, tu correo si lo diste, y los detalles que el formulario enumera: la parada si estás reportando una, la versión de la app, el sistema de tu teléfono y su versión, la fecha final del horario y el idioma de la app. Nunca tu ubicación. Cloudflare se lo pasa a Resend, un servicio de correo, que lo entrega al buzón del estudio, alojado en Microsoft. Para que una sola conexión no pueda saturarlo, Cloudflare guarda durante dos días una cuenta de los mensajes del día junto a tu dirección IP.
- **sunrides.app**, cuando tocas Privacidad en Ajustes para abrir esta página. El sitio está alojado en GitHub y no carga nada de nadie más. Si le cambias el idioma, tu navegador recuerda esa elección en tu teléfono; no se envía a ningún lado.

Sun Metro, komoot, BCycle, Cloudflare, Resend, Microsoft, GitHub, Google y Apple tienen sus propias políticas de privacidad. Apple y Google también pueden darles a los creadores de apps cifras de fallas y de uso de las personas que eligieron compartirlas en los ajustes de su teléfono.

**Mantenerlo seguro**

Toda conexión que hace Sunrides está cifrada (HTTPS). Lo que guarda en tu teléfono está protegido por el bloqueo y la seguridad propios de tu teléfono.

**Quitar tus datos**

En la app, puedes quitar favoritos, recordatorios y lugares recientes uno por uno. Quitar un favorito deja sus recordatorios, que quitas por separado. Eliminar la app quita todo lo que guardó en tu teléfono, incluido lo que ya no muestra. Una copia en el respaldo de tu teléfono se va según los ajustes de respaldo de tu teléfono. Sunrides no tiene cuentas. Lo único que guarda sobre ti fuera de tu teléfono son los comentarios que decidiste enviar: el estudio guarda ese correo para responderlo y para arreglar lo que reporta. Para que borren el tuyo, escribe a support@diazstudio.dev.

**Niños**

Sunrides no le pide a nadie nombre, contactos ni cuenta. Solo el formulario de comentarios pide una dirección de correo electrónico, y es opcional. Pide permiso de ubicación y usa la ubicación como se describe arriba. No está diseñada para niños menores de 13 años.

**Cambios**

Si esta política cambia, la nueva versión se publicará en esta página con una fecha nueva.

**Contacto**

Preguntas sobre esta política: support@diazstudio.dev
