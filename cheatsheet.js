"use strict";

const GUIDE_CHAPTERS = [
  [
    {
      "title": "Del teclado al archivo",
      "notes": [
        {
          "id": "T01-001",
          "title": "La pieza que puedes sustituir",
          "body": "Un módulo de RAM se instala en una ranura y tiene contactos eléctricos. El controlador y el gestor de arranque son instrucciones almacenadas en algún soporte. El firmware también es código aunque venga grabado en un chip. Para clasificar un elemento, distingue el soporte físico de lo que contiene.",
          "application": "Imagina que actualizas UEFI sin abrir la caja. Ha cambiado el programa grabado, mientras el chip que lo almacena sigue siendo la misma pieza. Esa distinción explica por qué un fallo de firmware puede producir síntomas físicos."
        },
        {
          "id": "T01-002",
          "title": "Entrada de datos",
          "body": "Al pulsar una tecla generas un código que viaja hacia el equipo. Esa dirección del flujo explica que el teclado sea de entrada. En una impresora multifunción debes separar la impresión, que entrega información, del escáner, que la recibe.",
          "application": "Para clasificar un dispositivo dibuja una flecha con el ordenador en el centro. En un micrófono la flecha entra. En un altavoz sale. Si el aparato reúne ambos, clasifica cada función antes de clasificar el conjunto."
        },
        {
          "id": "T01-003",
          "title": "Una superficie con dos funciones",
          "body": "En una pantalla táctil la imagen viaja del ordenador hacia la persona y las coordenadas del contacto vuelven al ordenador. Son dos canales en sentidos opuestos. Un monitor con altavoz entrega imagen y sonido, ambos en el mismo sentido.",
          "application": "Si una pantalla muestra la imagen pero los botones no reaccionan al tacto, ya sabes que la función de salida trabaja. Comprueba por separado el canal táctil, su conexión y su controlador."
        },
        {
          "id": "T01-004",
          "title": "La memoria volátil",
          "body": "La DRAM representa información mediante cargas que requieren refresco y alimentación. Si apagas antes de guardar, los cambios que solo estaban allí desaparecen. La memoria flash conserva los datos sin alimentación y por eso sirve para almacenar el documento entre sesiones.",
          "application": "Un editor puede mostrar en pantalla cambios de hace cinco minutos aunque el archivo del disco siga como ayer. Al guardar, se escribe una versión persistente. El autoguardado solo protege hasta la última escritura completada."
        },
        {
          "id": "T01-007",
          "title": "Lectura mecánica y electrónica",
          "body": "Para leer un sector de HDD hay que posicionar un cabezal y esperar al giro del plato. Un SSD localiza datos en memoria flash. Esa diferencia explica por qué las lecturas pequeñas dispersas penalizan especialmente al disco mecánico.",
          "application": "Lee mil fragmentos pequeños separados en el disco. En un HDD cada desplazamiento añade espera. En un SSD desaparece esa búsqueda mecánica. Por eso una mejora en lectura aleatoria puede ser mayor que en una copia secuencial."
        },
        {
          "id": "T01-011",
          "title": "La interfaz Ethernet",
          "body": "La NIC proporciona el enlace del ordenador a Ethernet. Puede estar integrada en la placa o ser un adaptador. El hecho de que el cable quede conectado acredita contacto físico, pero todavía hay que tener configuración IP para usar servicios de otra red.",
          "application": "NIC viene de Network Interface Card. Dos interfaces del mismo portátil, Ethernet y Wi-Fi, pueden tener direcciones y configuraciones distintas. Comprueba cuál está activa antes de interpretar la dirección que muestra el sistema."
        },
        {
          "id": "TEI-2023-018",
          "title": "Consola de operación a cincuenta metros",
          "body": "Para manejar el servidor desde otra sala hay que llevar imagen hacia el operador y teclado y ratón de vuelta. Un extensor KVM compatible con la distancia cubre los tres recorridos. Un prolongador únicamente de vídeo dejaría sin control del servidor.",
          "application": "KVM significa teclado, vídeo y ratón en inglés. Un conmutador KVM permite elegir entre máquinas y un extensor salva distancia. La palabra «metros» en este caso orienta a la segunda necesidad. Comprueba resolución y longitud admitidas por el conjunto."
        },
        {
          "id": "TEI-2023-029",
          "title": "El ratón como periférico de entrada",
          "body": "El desplazamiento y los clics se convierten en datos que recibe el ordenador. La respuesta visual del puntero aparece en otro dispositivo, el monitor. Clasifica cada periférico por su propia función.",
          "application": "Para verlo con claridad, imagina que mueves el ratón con la pantalla apagada. El sensor puede seguir enviando desplazamientos al ordenador aunque tú no veas el puntero. Entrada y representación son pasos independientes."
        },
        {
          "id": "TEI-2023-057",
          "title": "Convertir un escaneo en letras",
          "body": "OCR significa reconocimiento óptico de caracteres. El escáner produce píxeles y el OCR intenta asignarles letras y números. Solo el segundo paso permite buscar una palabra dentro de una página escaneada como imagen.",
          "application": "Una prueba sencilla consiste en intentar seleccionar una palabra concreta y buscarla en el documento. Si existe una capa de texto reconocida, revisa también números y acentos. El OCR puede confundir un cero con una letra O."
        },
        {
          "id": "TEI-2025-011",
          "title": "El disco como dispositivo de entrada y salida",
          "body": "Cuando el sistema lee un archivo del disco, los datos entran en la memoria del equipo. Cuando guarda una modificación, salen hacia el disco. Esa doble dirección permite clasificarlo como dispositivo de entrada y salida, además de ser un soporte de almacenamiento persistente.",
          "application": "Usa como referencia el punto de vista del ordenador. Al leer, el disco proporciona bytes al sistema. Al escribir, los recibe. La misma unidad puede cumplir ambas funciones en momentos sucesivos de una edición."
        },
        {
          "id": "TEI-P2025-023",
          "title": "Reconocer el receptáculo de vídeo",
          "body": "La figura corresponde a DisplayPort de tamaño completo. Observa su contorno casi rectangular con una esquina biselada. No confundas identificar la familia del conector con determinar su versión o las resoluciones que soporta el conjunto.",
          "application": "Si se pierde la imagen, identifica también qué entrada está seleccionada en el monitor. Un adaptador físicamente compatible puede necesitar conversión de señal según el sentido de la conexión."
        },
        {
          "id": "TEI-2020-031",
          "title": "Clasificar el teclado",
          "body": "El teclado convierte pulsaciones en eventos de entrada para el sistema. Aunque incorpore una luz que indique bloqueo de mayúsculas, su función habitual sigue siendo proporcionar al equipo las órdenes del usuario.",
          "application": "Compara el teclado con un dispositivo de captura de vídeo. Cambia el tipo de información que entregan, pero la dirección de entrada es la misma. En una pregunta sobre periféricos clasifica primero el sentido del dato principal."
        }
      ],
      "intro": "Sigue una noticia desde que alguien la escribe hasta que queda guardada. En cada paso identifica la pieza física, la dirección en que circulan los datos y qué parte del trabajo sobreviviría a un apagón."
    },
    {
      "title": "Cómo se ejecuta una instrucción",
      "notes": [
        {
          "id": "T01-005",
          "title": "La tarea del procesador",
          "body": "La CPU busca e interpreta instrucciones y ejecuta operaciones sobre datos. En una suma calcula el resultado, mientras el disco conserva el archivo y la fuente proporciona energía. Identifica el verbo principal de cada componente.",
          "application": "En una instrucción que suma dos cantidades, la unidad de control coordina la operación y la unidad aritmético-lógica realiza el cálculo. Los registros mantienen valores de uso inmediato. El resultado puede volver después a memoria."
        },
        {
          "id": "T01-006",
          "title": "Por qué existe la caché",
          "body": "Volver a leer de RAM cada operando haría esperar al procesador. La caché mantiene cerca bloques utilizados recientemente o próximos a ellos. Su beneficio se mide en tiempo de acceso ahorrado y depende del patrón de lectura del programa.",
          "application": "Imagina que calculas cien veces con la misma pequeña tabla. Tras las primeras lecturas, muchas consultas pueden resolverse cerca del núcleo. Si recorres una sola vez un archivo enorme, esa reutilización será menor."
        },
        {
          "id": "T01-008",
          "title": "La compatibilidad de una unidad M.2",
          "body": "M.2 describe un formato físico. NVMe describe un protocolo de acceso al almacenamiento. Una tarjeta con longitud y conector adecuados puede seguir siendo incompatible si la ranura solo admite SATA y la tarjeta necesita PCIe/NVMe.",
          "application": "En una ficha «M.2 2280 NVMe PCIe», 2280 indica aproximadamente 22 mm de ancho y 80 de largo, PCIe identifica la interconexión y NVMe el protocolo. Verifica además qué longitudes admite la placa."
        },
        {
          "id": "T01-009",
          "title": "El relevo entre firmware y sistema",
          "body": "Al encender, el sistema operativo todavía no está ejecutándose. BIOS o UEFI preparan el hardware y transfieren el control al componente de arranque seleccionado. Solo más tarde aparecen los servicios y aplicaciones del usuario.",
          "application": "Si aparece el menú de UEFI pero no se encuentra un destino de arranque, el firmware ya ha ejecutado parte de su tarea. Comprueba si detecta la unidad y si existe una entrada de arranque adecuada."
        },
        {
          "id": "T01-010",
          "title": "Qué comprueba Secure Boot",
          "body": "El firmware verifica que los componentes de arranque se ajusten a la política de firmas y confianza. Esto dificulta cargar componentes alterados antes del sistema. No comprueba los permisos de lectura de los documentos del usuario.",
          "application": "Una firma aceptada ayuda a decidir qué componente puede ejecutarse. La confidencialidad del disco sigue dependiendo de otras medidas. Un equipo puede arrancar con componentes verificados y guardar documentos sin cifrar."
        },
        {
          "id": "T01-012",
          "title": "Procesamiento gráfico en paralelo",
          "body": "Una GPU puede aplicar simultáneamente una operación a muchos píxeles o vértices. Una aplicación debe expresar trabajo compatible para aprovecharla. Añadir GPU no acelera automáticamente una tarea que espera al disco.",
          "application": "Al corregir el brillo de un millón de píxeles puedes repartir muchos cálculos. Si cada paso necesita el resultado del anterior, el reparto es más difícil. Esta diferencia explica por qué importa el algoritmo, además de la tarjeta instalada."
        },
        {
          "id": "T01-013",
          "title": "Elegir un puesto de edición",
          "body": "Empieza por la carga: desplazamientos, duración de batería, resolución de edición, memoria necesaria y ampliaciones previstas. Una estación fija puede ofrecer más refrigeración y expansión. Un portátil puede ser la elección correcta si la tarea se realiza cada día en otra sede.",
          "application": "Compara una reportera que corta piezas breves en desplazamiento con un puesto fijo que procesa varias pistas 4K. Prueba el material real y observa si se agotan memoria, procesador, GPU o velocidad del disco antes de decidir qué ampliar."
        },
        {
          "id": "T01-017",
          "title": "El papel del controlador",
          "body": "La aplicación pide una operación genérica al sistema y el driver la traduce al dispositivo. Así puedes imprimir desde un editor sin que el editor conozca cada modelo de impresora. El controlador debe corresponder al sistema y al hardware. Por eso dos impresoras pueden aceptar la misma orden de impresión desde una aplicación y requerir controladores diferentes.",
          "application": "Una impresora puede ser reconocida de forma genérica y perder prestaciones específicas, como la selección de bandeja. Esto permite distinguir detección básica de compatibilidad completa con sus funciones."
        },
        {
          "id": "TEI-2025-052",
          "title": "Tercera generación de ordenadores",
          "body": "La clasificación histórica sitúa los circuitos integrados en la tercera generación, tras válvulas y transistores discretos. Integrar componentes en un chip permitió reducir tamaño e interconexiones respecto de montajes discretos.",
          "application": "Para ordenar las generaciones clásicas recuerda la pieza que caracteriza cada salto: válvula, transistor, circuito integrado y microprocesador. El último concentra las funciones del procesador en un chip."
        },
        {
          "id": "TEI-2020-005",
          "title": "Lenguaje máquina",
          "body": "El procesador reconoce patrones de bits definidos por su arquitectura. Esos patrones codifican operaciones y operandos. El ensamblador les da nombres legibles, pero el circuito ejecuta la codificación binaria correspondiente.",
          "application": "La misma secuencia binaria puede representar datos o una instrucción según cómo se use. Si se interpreta como instrucción, su significado depende del repertorio que entiende el procesador. De ahí la importancia de la arquitectura objetivo al compilar."
        },
        {
          "id": "TEI-2020-009",
          "title": "Qué contiene un procesador dual-core",
          "body": "Un mismo chip incorpora dos núcleos de ejecución. Cada núcleo puede avanzar una secuencia de instrucciones y compartir otros recursos del chip. Dos núcleos no garantizan duplicar el rendimiento de un trabajo necesariamente secuencial.",
          "application": "Si hay dos tareas independientes, cada núcleo puede avanzar una. Si el segundo cálculo espera el resultado del primero, parte del trabajo sigue siendo secuencial. El número de núcleos y la velocidad de un único hilo describen propiedades distintas."
        },
        {
          "id": "TEI-2020-027",
          "title": "Añadir un dispositivo al sistema",
          "body": "Al configurar el equipo, el controlador permite que el sistema solicite operaciones al hardware concreto. Comprueba modelo, versión y procedencia antes de instalarlo. Que el dispositivo reciba corriente no demuestra que el sistema sepa utilizarlo.",
          "application": "Tras instalarlo, prueba una función concreta del dispositivo. Que aparezca su nombre en el sistema es una primera evidencia. Imprimir una página o reproducir audio comprueba una parte mayor del recorrido."
        },
        {
          "id": "TEI-2007-098",
          "title": "Registro de instrucción",
          "body": "Durante el ciclo de ejecución se mantiene la instrucción actual en este registro para que la unidad de control decodifique su operación. El contador de programa cumple otro cometido: señalar la dirección de la siguiente instrucción que corresponde obtener.",
          "application": "Sigue tres momentos del ciclo. La CPU localiza una instrucción, la trae al registro correspondiente y decodifica la operación. Los operandos pueden estar en registros o memoria. Así evitas confundir la operación que se va a realizar con los datos sobre los que actúa."
        }
      ],
      "intro": "Para ejecutar una instrucción hace falta que el equipo haya arrancado, que el programa esté disponible en memoria y que el procesador pueda interpretarlo. Sitúa cada componente en esa secuencia antes de decidir qué función cumple."
    },
    {
      "title": "Localizar la avería y medir la transferencia",
      "notes": [
        {
          "id": "T01-014",
          "title": "Ausencia total de alimentación",
          "body": "Cuando no hay luces ni ventiladores, comprueba primero toma, cable y alimentación externa. Una avería del sistema operativo difícilmente explica la ausencia de cualquier señal eléctrica. La comprobación inicial debe poder realizarse sin abrir la fuente.",
          "application": "Si aparecen luces pero falta imagen, cambia el punto de partida. Comprueba entrada seleccionada y conexión de pantalla. Una pista observable permite descartar parte de las causas sin desmontar el equipo."
        },
        {
          "id": "T01-015",
          "title": "Apagado al aumentar la carga",
          "body": "Procesar vídeo aumenta consumo y calor. Si el registro muestra sobretemperatura justo antes del apagado, revisa ventilación, disipador y paso de aire. La coincidencia con la carga permite elegir una hipótesis que podrás contrastar.",
          "application": "El calor pasa del chip al disipador y de este al aire. Una obstrucción en la salida puede arruinar la refrigeración aunque el ventilador gire. Contrasta el registro térmico con la hora de la parada."
        },
        {
          "id": "T01-016",
          "title": "Un disco que empieza a fallar",
          "body": "Ruidos anormales acompañados de errores de lectura justifican reducir accesos y activar la protección de datos prevista. Un análisis exhaustivo o una escritura adicional someten al disco a trabajo cuando puede quedar poco tiempo de lectura fiable.",
          "application": "Si ya existe una copia comprobada, identifica su fecha para estimar qué falta. Si el disco contiene la única versión de una grabación, la prioridad del procedimiento es preservar la posibilidad de recuperarla."
        },
        {
          "id": "T01-018",
          "title": "Contrastar una sospecha de RAM",
          "body": "Una prueba específica de memoria escribe patrones y comprueba lo leído. Se dirige al componente sospechoso de manera más directa que reinstalar una aplicación. Un resultado debe interpretarse con módulos, configuración y condiciones de prueba identificados.",
          "application": "Si el error aparece solo con cierta combinación de módulos, conserva ese dato. También intervienen ranuras y configuración. Una prueba fallida justifica investigar el subsistema de memoria, pero por sí sola no identifica la pieza exacta."
        },
        {
          "id": "T01-019",
          "title": "Del bit al byte",
          "body": "Un bit distingue dos valores. Ocho bits forman un byte y permiten 256 combinaciones. La diferencia entre b y B importa al comparar la ficha de una red con el tamaño de un archivo.",
          "application": "Cada bit adicional duplica combinaciones. Con dos bits puedes escribir 00, 01, 10 y 11. Con ocho, el intervalo sin signo va de 0 a 255. Hay 256 valores porque también cuenta el cero."
        },
        {
          "id": "T01-020",
          "title": "Convertir caudal en velocidad de copia",
          "body": "Para 80 Mbit/s divide entre ocho bits por byte: se obtienen 10 MB/s teóricos. La M decimal se mantiene en numerador y denominador. Cabeceras y esperas reducirán la velocidad útil observada en una copia real.",
          "application": "Para estimar cuánto tarda un archivo de 300 MB, divide 300 entre 10 MB/s. Son 30 segundos ideales. Si duplicas el tamaño conservando el caudal, el tiempo también se duplica."
        }
      ],
      "intro": "Empieza por el primer síntoma observable. Si el problema es de velocidad, expresa tamaño y caudal en las mismas unidades antes de dividir. Si es una avería, valora qué comprobación aporta información sin poner en riesgo los datos."
    }
  ],
  [
    {
      "title": "Quién administra los recursos",
      "notes": [
        {
          "id": "T02-001",
          "title": "El árbitro de los recursos",
          "body": "Cuando dos aplicaciones quieren CPU, memoria o disco, el sistema operativo organiza el acceso. También ofrece archivos y dispositivos mediante interfaces comunes. Esa coordinación permite compartir el equipo sin que cada programa tenga que gestionar el hardware entero.",
          "application": "Mientras exportas vídeo, puedes seguir escribiendo porque el planificador reparte tiempo entre tareas. La memoria virtual proporciona espacios de direcciones y el sistema de archivos permite localizar el proyecto por nombre."
        },
        {
          "id": "T02-003",
          "title": "Uso actual de CPU y memoria",
          "body": "El Administrador de tareas muestra procesos y consumo en el momento de observación. Ordenar por CPU ayuda a localizar al candidato durante el problema. Un pico anterior puede haber desaparecido, así que distingue observación actual de evidencia histórica.",
          "application": "Un proceso con mucha memoria puede estar funcionando correctamente. Compara su evolución con la carga y con el síntoma. Si la aplicación se atasca con CPU baja, investiga también disco, red y esperas."
        },
        {
          "id": "T02-004",
          "title": "Errores pasados de Windows",
          "body": "El Visor de eventos permite buscar sucesos por hora, origen y gravedad. Para investigar un reinicio nocturno, cruza sus marcas temporales con la incidencia. La primera advertencia visible no necesariamente fue la causa.",
          "application": "Filtra una ventana breve alrededor de la avería. Anota origen, identificador y hora. Un evento de apagado inesperado puede describir la consecuencia del fallo y dejar la causa en un evento anterior."
        },
        {
          "id": "T02-005",
          "title": "Estado de dispositivos y drivers",
          "body": "El Administrador de dispositivos agrupa el hardware reconocido y muestra problemas de controladores. Si desaparece el audio tras una actualización, comprueba primero qué dispositivo y versión reconoce Windows antes de cambiar ajustes del editor.",
          "application": "Si el dispositivo aparece con advertencia, consulta el estado y el código de error. Si aparece correctamente pero no se oye la reproducción, comprueba también qué salida eligió la aplicación."
        },
        {
          "id": "T02-006",
          "title": "El consentimiento de elevación",
          "body": "UAC separa una operación ordinaria de otra que requiere privilegios administrativos. Que aparezca el aviso no demuestra infección ni garantiza que la aplicación sea segura. Revisa qué programa pide elevar y para qué tarea autorizada.",
          "application": "Un usuario estándar puede necesitar credenciales administrativas. Una persona administradora puede recibir una petición de consentimiento. El comportamiento preciso depende de la política configurada."
        },
        {
          "id": "T02-013",
          "title": "Instancia en ejecución",
          "body": "Abrir dos veces un programa puede crear dos procesos con estado y PID propios. El archivo ejecutable puede ser idéntico, pero cada ejecución puede ocupar memoria diferente y terminar en un momento distinto.",
          "application": "El sistema reserva un espacio de ejecución y lo identifica con un PID. Un proceso puede contener varios hilos que comparten recursos. Al investigar consumo distingue el proceso completo de una tarea interna."
        },
        {
          "id": "T02-014",
          "title": "Servicios en segundo plano",
          "body": "Un servicio presta una función, por ejemplo atender peticiones de impresión, incluso cuando no hay una ventana asociada. Cerrar la interfaz de administración no implica necesariamente detener el servicio que se estaba supervisando.",
          "application": "Por ejemplo, una cola de impresión recibe trabajos de varias aplicaciones. La ventana del usuario muestra su estado, mientras el servicio coordina la entrega a la impresora aunque la ventana esté cerrada."
        },
        {
          "id": "T02-015",
          "title": "Consultar SSH en Ubuntu",
          "body": "En un sistema con systemd y una unidad llamada ssh, systemctl status ssh informa si está activa, su proceso y mensajes recientes. Consultar el estado no cambia por sí mismo la configuración ni reinicia las conexiones.",
          "code": "systemctl status ssh",
          "application": "Distingue cargado, habilitado y activo. Una unidad puede estar configurada para iniciarse al arrancar y haber fallado hoy. Si está activa, aún queda comprobar que escucha y que la red permite llegar."
        },
        {
          "id": "T02-019",
          "title": "Privilegio para una sola operación",
          "body": "Si una tarea autorizada exige administración, limita la elevación a esa tarea. Hacer administrador permanente al usuario amplía el efecto de futuros errores y de cualquier programa que ejecute.",
          "application": "Para instalar una impresora una vez, una elevación supervisada puede bastar. Al terminar, el usuario sigue trabajando con permisos ordinarios y los programas que inicie no reciben privilegios adicionales por ese encargo."
        },
        {
          "id": "T02-020",
          "title": "Trabajo sin guardar en una aplicación bloqueada",
          "body": "Forzar el cierre puede destruir el único estado en memoria. Revisa primero si la aplicación progresa y si dispone de autoguardado o recuperación. Avisa de la pérdida posible antes de terminar el proceso.",
          "application": "Un editor puede dejar de repintar la ventana mientras termina una exportación. Comprueba si crece el archivo y si hay actividad asociada. Una barra inmóvil por sí sola aporta poca información sobre el trabajo interno."
        },
        {
          "id": "H-038",
          "title": "Observar un proceso que crece",
          "body": "top refresca la lista y permite seguir consumo de memoria o CPU a lo largo del tiempo. Si buscas un pico transitorio, esa actualización aporta algo que una única instantánea de ps no muestra.",
          "application": "Anota PID, hora y tarea que se estaba ejecutando durante el pico. Si cambia el proceso que encabeza la lista, una sola captura podría llevarte a investigar al candidato equivocado."
        },
        {
          "id": "TEI-2023-022",
          "title": "Perfiles de Windows",
          "body": "Local, móvil y obligatorio describen modos de almacenar y aplicar el entorno del usuario. «Compartido» en el supuesto no es otra categoría equivalente. Un escritorio público puede compartir accesos directos sin transformar el tipo de perfil de nadie.",
          "application": "Un perfil local conserva ajustes en el puesto. Un perfil móvil permite que determinados ajustes acompañen al usuario. Un perfil obligatorio restringe la persistencia de cambios personales. La carpeta pública es un mecanismo adicional de distribución."
        },
        {
          "id": "TEI-2023-084",
          "title": "Demonios de Unix",
          "body": "Un daemon presta servicios en segundo plano sin requerir interacción continua con un usuario. Puede aceptar conexiones o ejecutar trabajos periódicos. El hecho de que no veas una ventana no indica que el proceso esté detenido.",
          "application": "Un demonio puede arrancar durante el inicio del equipo y esperar trabajo sin consumir CPU de forma continua. Estar a la espera es normal para un servidor que en ese momento no recibe solicitudes."
        },
        {
          "id": "TEI-2023-085",
          "title": "Leer la ventana de elevación",
          "body": "El aviso de Windows pregunta si se permite a una aplicación realizar cambios en el dispositivo. Indica una solicitud de privilegios elevados. El editor mostrado aporta contexto, pero la decisión sigue dependiendo de la operación autorizada.",
          "application": "Si habías iniciado una instalación autorizada, compara el programa indicado con el esperado. Si el aviso aparece sin que hayas solicitado una acción administrativa, cancela y comprueba su origen según el procedimiento."
        },
        {
          "id": "TEI-2025-034",
          "title": "Conexiones TCP en Windows 11",
          "body": "netstat permite observar conexiones TCP existentes y sus extremos. Sus opciones amplían la salida con puertos en escucha o procesos. Una lista de conexiones no contiene por sí sola el contenido de los mensajes.",
          "application": "Distingue dirección local y remota en la salida. Una conexión establecida acredita una sesión de transporte en ese instante. El estado de escucha indica que hay un extremo preparado para aceptar conexiones."
        },
        {
          "id": "TEI-2025-041",
          "title": "Consumo interactivo de procesos",
          "body": "top actualiza periódicamente procesos, CPU y memoria. Es útil para observar un pico que aparece y desaparece. Una instantánea tomada antes del pico puede mostrar un resultado completamente normal.",
          "application": "Compara varias actualizaciones. Un proceso puede encabezar el consumo mientras renderiza y volver después a valores bajos. Revisa el trabajo que realiza antes de interpretar el porcentaje como una avería."
        },
        {
          "id": "TEI-2025-058",
          "title": "Qué protege el control de cuentas",
          "body": "UAC avisa o solicita credenciales cuando una acción necesita un token elevado, conforme a la política y el tipo de cuenta. No es un antivirus que determine por sí solo si el programa está libre de código malicioso.",
          "application": "Una solicitud de elevación puede ser normal al instalar un controlador y extraña al abrir un documento de texto. El contexto de la tarea y el origen comprobado importan para decidir si se esperaba esa solicitud."
        },
        {
          "id": "TEI-2025-072",
          "title": "Gestor de entrada y salida",
          "body": "Coordina solicitudes de lectura, escritura y otras operaciones entre componentes del sistema y dispositivos mediante controladores. Este intermediario evita que cada aplicación deba conocer todos los detalles del periférico.",
          "application": "Una aplicación pide leer un archivo. El sistema transforma esa solicitud en operaciones de entrada y salida y coordina la devolución de los datos. El controlador conoce los detalles específicos del dispositivo que debe atenderlas."
        },
        {
          "id": "TEI-2025-090",
          "title": "Responsabilidad del kernel",
          "body": "El núcleo administra recursos privilegiados como memoria, planificación de procesos y acceso a dispositivos. Una orden del shell acaba solicitando al núcleo operaciones concretas. Confundir ambos niveles dificultaría localizar una avería.",
          "application": "Por ejemplo, cuando dos programas quieren ejecutarse en el mismo núcleo, el planificador determina a cuál asignar tiempo. Cuando un proceso solicita memoria, también interviene el sistema para evitar accesos indebidos al espacio de otros."
        },
        {
          "id": "TEI-P2025-016",
          "title": "Reinicio inmediato de Linux",
          "body": "En shutdown -r now, -r solicita reiniciar y now indica que no se difiere. Distingue reiniciar el servidor del reinicio de un servicio concreto. La primera operación interrumpe a todos los usuarios del sistema.",
          "application": "Descompón la orden en programa, acción y momento. Cambiar la acción por apagado puede dejar sin servicio un equipo remoto. Si solo falla una aplicación, evalúa primero si basta una intervención de menor alcance."
        },
        {
          "id": "TEI-P2025-026",
          "title": "Finalización forzada por PID",
          "body": "ps aux permite identificar la ejecución exacta. kill -9 dirigido a ese PID solicita terminación forzada, sin permitir limpieza ordinaria. Por eso el ejercicio exige identificar antes el proceso y reservar esta medida para cuando sea necesario.",
          "application": "Una terminación forzada impide al programa guardar buffers y cerrar ordenadamente sus recursos de aplicación. Confirma usuario y comando del PID justo antes de actuar y valora la posible pérdida de datos."
        },
        {
          "id": "TEI-2020-029",
          "title": "Distinguir demonio de sesión interactiva",
          "body": "Un servidor de impresión puede seguir atendiendo la cola después de cerrar tu sesión. Ese comportamiento ilustra un demonio: presta una función persistente y su ciclo de vida se administra aparte de la consola del usuario.",
          "application": "Para confirmar que el demonio sigue trabajando, consulta su estado y realiza una petición representativa. Ver un proceso en la lista constituye evidencia más limitada que obtener el servicio esperado."
        },
        {
          "id": "TEI-2020-032",
          "title": "Interpretar el segundo aviso UAC",
          "body": "La presencia de botones para permitir o cancelar cambios indica elevación pendiente. Se puede cancelar si no se esperaba la operación. El aviso no significa que el cambio administrativo ya se haya ejecutado.",
          "application": "Una cuenta administradora también puede ver el aviso cuando una tarea necesita elevarse. La aparición del diálogo no permite deducir por sí sola que falte el programa ni que el usuario haya olvidado su contraseña."
        },
        {
          "id": "TEI-2007-084",
          "title": "PID como identidad temporal",
          "body": "El identificador de proceso permite enviar señales o consultar una ejecución concreta aunque haya otras con el mismo nombre. Puede reutilizarse después, por lo que conviene comprobar su identidad justo antes de actuar.",
          "application": "En un informe conserva también hora y nombre. Si el proceso terminó, el mismo número podría asignarse más adelante a otro programa. El PID solo es inequívoco en el sistema y momento pertinentes."
        },
        {
          "id": "TEI-2007-092",
          "title": "El sistema como intermediario",
          "body": "Sigue la apertura de un archivo desde el editor hasta el disco. El editor solicita la operación al sistema. El sistema comprueba primero si esa cuenta tiene permiso y después coordina la lectura mediante el controlador. Así, dos editores distintos pueden abrir archivos con las mismas reglas de acceso y sin conocer el modelo de disco instalado."
        },
        {
          "id": "TEI-2007-093",
          "title": "El intérprete de órdenes",
          "body": "En UNIX el shell es la parte con la que interactúas al escribir una orden. Interpreta variables, redirecciones y argumentos antes de ejecutar el programa. El kernel realiza las operaciones privilegiadas que se solicitan después.",
          "application": "Bash es un ejemplo de shell. Si escribes una variable entre comillas, el intérprete decide qué argumentos recibe la orden. Un mismo programa puede recibir argumentos diferentes según cómo hayas escrito la línea."
        },
        {
          "id": "TEI-2007-096",
          "title": "Enumerar servicios iniciados",
          "body": "net start sin argumentos en cmd muestra los servicios iniciados. Al incluir el nombre de un servicio cambia la operación solicitada. Esta distinción entre consulta y acción importa especialmente en un equipo de producción.",
          "application": "Si falta el nombre en la lista, puede tratarse de un servicio instalado pero detenido. Consulta su estado de configuración antes de concluir que el componente ha desaparecido del equipo."
        },
        {
          "id": "TEI-2007-097",
          "title": "Instantánea con ps",
          "body": "ps presenta información sobre procesos en el momento de la consulta. Las opciones determinan el conjunto y las columnas. Úsalo para localizar una ejecución por usuario o comando. Para observar evolución continua sería más adecuado un monitor interactivo.",
          "application": "La ausencia de un proceso en la salida predeterminada puede deberse al filtro de selección. Amplía el conjunto observado antes de concluir que el proceso no existe o ya terminó."
        }
      ],
      "intro": "Una aplicación puede estar instalada, ejecutándose o prestando un servicio correctamente. Son tres afirmaciones distintas. Las herramientas de este apartado permiten comprobar cada una y reconstruir qué ocurrió antes del fallo."
    },
    {
      "title": "Instalar, actualizar y elegir sistema de archivos",
      "notes": [
        {
          "id": "T02-002",
          "title": "Preparar una reinstalación de Windows",
          "body": "Identifica edición, licencia, requisitos y destino. Una copia «terminada» solo es útil si se puede recuperar el contenido que necesitas. Verifícala antes del paso que sobrescribe la instalación o los datos.",
          "application": "Haz una recuperación de muestra. Abre un documento restaurado y comprueba fecha, contenido y permisos. Identifica también claves de recuperación y configuraciones que harán falta para volver a trabajar."
        },
        {
          "id": "T02-007",
          "title": "Permisos de archivos en Windows",
          "body": "NTFS admite ACL con entradas por usuario o grupo. Puedes permitir lectura a producción y edición a responsables sobre la misma carpeta. El formato del volumen importa porque otros sistemas de archivos no conservan esas ACL nativas.",
          "application": "Una entrada de la ACL relaciona una identidad con operaciones. Un grupo puede abrir un documento sin poder sobrescribirlo. Al evaluar un caso revisa también qué entradas se heredan de la carpeta superior."
        },
        {
          "id": "T02-008",
          "title": "El límite de un solo fichero",
          "body": "FAT32 representa el tamaño del archivo con un campo que llega a 4 GiB menos un byte. Una copia puede fallar con abundante espacio libre. Distingue siempre capacidad del volumen y tamaño máximo de cada objeto.",
          "application": "Un GiB contiene 2 elevado a 30 bytes. Cuatro GiB son 4 294 967 296 bytes. Si el tamaño máximo es un byte menos, incluso un archivo de exactamente cuatro GiB supera el límite."
        },
        {
          "id": "T02-009",
          "title": "Un volumen Linux con diario",
          "body": "ext4 organiza archivos, permisos y metadatos y utiliza journaling para facilitar la recuperación de coherencia. El diario puede ayudar tras un apagón, pero no equivale al historial íntegro de los documentos.",
          "application": "Piensa en una interrupción mientras se modifica la organización de un directorio. El diario ayuda a recuperar un estado coherente de sus estructuras. Para volver al contenido del martes necesitas además una versión conservada de aquel día."
        },
        {
          "id": "T02-016",
          "title": "Índices de paquetes",
          "body": "apt update actualiza la información sobre paquetes disponibles en los repositorios configurados. Es comparable a consultar un catálogo nuevo antes de elegir una versión. El software instalado no queda actualizado solo por renovar ese índice.",
          "application": "Si aparece una actualización en el índice, has aprendido que hay una versión disponible. Para que cambie el programa del equipo hace falta una operación de instalación o actualización posterior."
        },
        {
          "id": "T02-017",
          "title": "Aplicar un parche en producción",
          "body": "Conoce qué aplicación depende del componente, prueba una carga representativa y fija ventana y criterio de reversión. Una corrección de seguridad puede afectar compatibilidad, así que el despliegue necesita comprobación posterior.",
          "application": "Define una prueba de aceptación antes del cambio. En una estación de edición podría consistir en abrir un proyecto, reproducir ambas pistas y exportar una muestra. Así puedes decidir con evidencia si mantener o revertir el parche."
        },
        {
          "id": "T02-018",
          "title": "Restaurar sistema y recuperar archivos",
          "body": "Un punto de restauración permite revertir componentes del sistema. Un documento personal borrado requiere su propia copia o historial recuperable. Antes de confiar en un mecanismo de recuperación, identifica qué objetos incluye.",
          "application": "Si el fallo empieza tras instalar un driver, revertir componentes del sistema puede ser pertinente. Si desapareció una carpeta de grabaciones, busca primero versiones o copias que incluyan expresamente esa carpeta."
        },
        {
          "id": "T02-021",
          "title": "Requisitos de plataforma de Windows 11",
          "body": "Después de CPU, RAM y disco, comprueba TPM 2.0 y firmware UEFI con capacidad de arranque seguro. Son requisitos distintos. Que el equipo tenga suficiente espacio para instalar no acredita la presencia de esas funciones.",
          "application": "TPM significa módulo de plataforma segura. Ofrece funciones protegidas relacionadas con claves y mediciones. UEFI proporciona el entorno del firmware y Secure Boot es una función de comprobación del arranque dentro de ese entorno."
        },
        {
          "id": "T02-022",
          "title": "Instalar Ubuntu en un disco con datos",
          "body": "Antes de confirmar el particionado identifica físicamente el disco y las particiones que deben conservarse. Una opción de instalación que use todo el disco puede eliminar datos ajenos a Linux. Verifica la copia y el resumen de operaciones.",
          "application": "Distingue el disco completo de cada partición y del punto de montaje. Asignar una partición a /home y marcarla además para formatear tiene consecuencias distintas de conservar su contenido existente."
        },
        {
          "id": "H-015",
          "title": "Transportar archivos mayores de 4 GiB",
          "body": "Si los equipos de destino admiten exFAT, ese formato evita el límite individual de FAT32 para vídeos grandes. Verifica además espacio disponible y compatibilidad de lectura y escritura. Cambiar de formato exige proteger los datos existentes.",
          "application": "Comprueba tres límites independientes: tamaño máximo de archivo, espacio libre total y compatibilidad de los dispositivos lectores. Un vídeo puede superar solo el primero. Borrar archivos antiguos resolvería únicamente el segundo."
        },
        {
          "id": "TEI-2023-011",
          "title": "Intercambiar archivos entre sistemas",
          "body": "exFAT resulta útil cuando los sistemas participantes lo admiten y hay archivos que exceden el límite de FAT32. Comprueba compatibilidad en ambos extremos. Un formato muy apropiado para un equipo puede ser ilegible en el otro.",
          "application": "Un ejemplo sería transportar un vídeo de 8 GB entre Windows y macOS compatibles. Comprueba que ambos puedan escribir si el flujo de trabajo exige devolver cambios. Poder leer el volumen en el segundo equipo solo cubre la mitad de esa necesidad."
        },
        {
          "id": "TEI-2023-091",
          "title": "Beneficio de desfragmentar un HDD",
          "body": "Reunir fragmentos dispersos reduce desplazamientos del cabezal y puede acelerar lecturas o escrituras en un disco mecánico. La operación reorganiza la ubicación de datos, sin ampliar la capacidad física de la unidad.",
          "application": "Imagina dos archivos de idéntico tamaño. Uno ocupa una región contigua y el otro cientos de regiones alejadas. La lectura del segundo puede incluir muchos movimientos adicionales aun cuando entregue el mismo número de bytes."
        },
        {
          "id": "TEI-2023-094",
          "title": "Medir el espacio sobrante en el último bloque",
          "body": "Con bloques de 4 KiB, un archivo de 5 KiB necesita dos. Tiene 8 KiB asignados y deja 3 KiB sin usar. Como el espacio sobrante está dentro de un bloque asignado, se llama fragmentación interna. Juntar físicamente los dos bloques no cambia esos tres KiB."
        },
        {
          "id": "TEI-2025-016",
          "title": "Paquetes MSI",
          "body": "La extensión .msi identifica una base de datos de instalación que Windows Installer interpreta para desplegar un producto. No es el ejecutable principal de la aplicación ya instalada. La extensión describe el mecanismo de instalación.",
          "application": "Un paquete de instalación puede incluir instrucciones para copiar archivos y registrar componentes. El programa que se ejecutará a diario puede acabar en un .exe distinto. Identifica si el enunciado describe instalación o uso ordinario."
        },
        {
          "id": "TEI-2020-016",
          "title": "Dispersión física y velocidad",
          "body": "Los fragmentos separados de un archivo obligan al HDD a buscar más posiciones. Reorganizarlos puede reducir esa latencia. La ganancia depende del patrón de lectura y no debe extrapolarse al comportamiento mecánico de un SSD, que carece de cabezal.",
          "application": "Si el síntoma es que un archivo individual supera el límite de FAT32, reunir sus fragmentos no resuelve el problema. Diferencia una limitación de representación de un problema de rendimiento físico."
        }
      ],
      "intro": "Antes de cambiar un sistema responde a tres preguntas. ¿Es compatible el equipo? ¿Qué datos pueden perderse? ¿Cómo sabrás que puedes volver atrás? La elección del formato del disco también depende de qué archivos vas a guardar."
    },
    {
      "title": "Leer permisos, rutas y salidas de consola",
      "walkthroughs": [
        {
          "code": "-rwxr-xr-x   lista\nchmod 0754 lista\n-rwxr-xr--   lista",
          "note": "Compara los grupos en paralelo. Propietario y grupo conservan sus permisos. El resto pasa de lectura y ejecución a solo lectura. El cero inicial representa la ausencia de bits especiales en esta notación. Aquí se trata de un fichero ordinario. En un directorio el permiso de ejecución permite atravesarlo, un significado distinto de ejecutar un programa."
        }
      ],
      "notes": [
        {
          "id": "T02-010",
          "title": "Qué vive en /home",
          "body": "Cada usuario ordinario suele disponer de un directorio personal bajo /home para documentos y preferencias. Las configuraciones globales del sistema y los ejecutables compartidos pertenecen a otros directorios. Por ejemplo, /home/ana puede existir en el mismo sistema que /home/luis sin que una cuenta deba tener permiso para leer los documentos de la otra.",
          "application": "El símbolo ~ del shell suele expandirse al directorio personal de la cuenta actual. Tras cambiar de usuario puede señalar otra ubicación, aunque el comando que escribas sea idéntico."
        },
        {
          "id": "T02-011",
          "title": "Conocer la ubicación en Bash",
          "body": "pwd muestra la ruta del directorio de trabajo. Si una orden con una ruta relativa encuentra el archivo equivocado, ejecutarla permite averiguar desde qué punto se está resolviendo esa ruta.",
          "application": "Si pwd devuelve /home/ana y abres informes/hoy.txt, la ruta se resuelve desde /home/ana. Una ruta que empiece por / se resuelve desde la raíz y deja de depender de esa carpeta inicial."
        },
        {
          "id": "T02-012",
          "title": "Descifrar chmod 640",
          "body": "Separa los dígitos por sujetos. Seis combina lectura y escritura para el propietario. Cuatro da lectura al grupo. Cero deja al resto sin esos permisos. Ninguno de los dígitos incluye ejecución.",
          "application": "Escrito como bits de permiso queda rw-r-----. La primera pareja rw pertenece al propietario. El grupo solo puede consultar el contenido. Si el ejercicio añade ACL extendidas, tendrás que considerar también esas entradas."
        },
        {
          "id": "H-021",
          "title": "Distinguir configuración global de personal",
          "body": "En Linux, /etc suele contener ficheros de configuración del sistema y servicios. Si fallan todas las cuentas tras un cambio general, ese ámbito merece revisión. Un ajuste privado del usuario puede residir en su directorio personal.",
          "application": "Usa el alcance como primera pista. Si una aplicación falla solo para Ana, revisa también sus preferencias en su directorio personal. Si falla para todas las cuentas después de una actualización, la configuración compartida cobra importancia."
        },
        {
          "id": "H-022",
          "title": "De letras a octal sin tabla",
          "body": "Cuenta lectura como 4, escritura como 2 y ejecución como 1. rwx suma 7, r-x suma 5 y r-- vale 4. El orden propietario, grupo y otros da 754. Cambiar solo el permiso del grupo a rwx daría 774.",
          "code": "rwx   r-x   r--\n421   4·1   4··\n 7     5     4"
        },
        {
          "id": "H-036",
          "title": "Leer permisos adicionales del informe",
          "body": "getfacl informe.txt muestra las entradas de la lista de acceso, incluidos usuarios o grupos nombrados y la máscara aplicable. Los tres tríos tradicionales no bastan para explicar todas las concesiones posibles de una ACL extendida.",
          "application": "Si el grupo básico carece de escritura pero existe una entrada específica para Ana, revisa su permiso efectivo antes de explicar el acceso. Una máscara puede limitar una entrada que a primera vista parece suficiente."
        },
        {
          "id": "TEI-2023-068",
          "title": "Orden temporal de ls",
          "body": "ls -t ordena según tiempo de modificación y -r invierte el sentido. Juntas, ls -tr presenta primero los elementos más antiguos. Añadir -l cambiaría la cantidad de información visible, sin ser necesario para ordenar.",
          "application": "Con tres archivos modificados el lunes, miércoles y viernes, el resultado esperado es lunes, miércoles y viernes. La fecha usada normalmente es la de modificación del contenido, que puede diferir de creación o último acceso."
        },
        {
          "id": "TEI-2023-087",
          "title": "Permisos del grupo con 710",
          "body": "El dígito central es 1. Para un archivo ordinario, permite intentar ejecutarlo y deja fuera lectura y escritura. El propietario tiene 7 y otros usuarios 0. Si se trata de un directorio, el permiso de ejecución permite atravesarlo, mientras que listar sus nombres exige lectura."
        },
        {
          "id": "TEI-2025-019",
          "title": "Imprimir la ruta completa",
          "body": "pwd significa print working directory. Usarlo antes de ejecutar una operación relativa permite saber a qué carpeta se aplicará. Una lista de sus archivos, en cambio, no basta para identificar la ruta absoluta.",
          "application": "Dos directorios pueden contener un archivo llamado parte.txt. Consultar la ruta actual antes de referirse a ese nombre permite saber qué archivo se abrirá. Una ruta absoluta elimina esa dependencia."
        },
        {
          "id": "TEI-2025-025",
          "title": "Examinar ACL extendidas",
          "body": "Los bits rwx básicos pueden no reflejar entradas adicionales para personas concretas. getfacl muestra estas entradas y la máscara cuando corresponda. Consulta ambos niveles antes de atribuir una denegación únicamente a los permisos del grupo.",
          "application": "Si una entrada de usuario muestra escritura y la máscara efectiva la restringe, leer únicamente la entrada puede llevar a autorizar mentalmente una operación que el sistema denegará. Busca indicaciones de permisos efectivos."
        },
        {
          "id": "TEI-P2025-010",
          "title": "Ubicación habitual del archivo hosts",
          "body": "En una instalación común está en C:\\Windows\\System32\\drivers\\etc. Allí pueden existir asociaciones locales de nombres con direcciones. Una entrada local antigua puede producir discrepancias con la respuesta de DNS.",
          "application": "Una entrada que asocie un nombre a una dirección equivocada puede afectar a una aplicación aunque una consulta directa mediante nslookup muestre el registro DNS correcto. Compara el mecanismo de resolución que utiliza cada prueba."
        },
        {
          "id": "TEI-P2025-027",
          "title": "Seleccionar líneas con grep",
          "body": "grep busca coincidencias de un patrón en texto y devuelve las líneas correspondientes según opciones. Para analizar un log permite reducir cientos de líneas a las del servicio o error relevante. No edita el archivo por el mero hecho de consultarlo.",
          "application": "El patrón puede ser literal o una expresión regular. Por ejemplo, ^ERROR selecciona líneas que empiezan por ERROR. Buscar solo ERROR también puede encontrar la palabra en mitad de una descripción."
        },
        {
          "id": "TEI-P2025-034",
          "title": "Interpretar una salida larga de ls",
          "body": "En la figura, después del tipo y los permisos aparecen número de enlaces, propietario, grupo, tamaño, fecha y nombre. En ls -lrt las letras t y r cambian el orden. No confundas la cifra de enlaces con el tamaño.",
          "application": "Si ves root dos veces, generalmente estás leyendo propietario y grupo. Que ambos campos contengan el mismo texto no los convierte en una única comprobación. Después se interpretan los permisos pertinentes a cada identidad."
        },
        {
          "id": "TEI-P2025-035",
          "title": "Escritorio común para los usuarios",
          "body": "C:\\Users\\Public\\Desktop aporta accesos directos visibles en los escritorios de distintos usuarios. Colocar un acceso ahí no instala el programa ni concede permisos de ejecución sobre el destino.",
          "application": "Si una persona ve el icono y recibe acceso denegado al abrirlo, ya sabes que la distribución del acceso directo funcionó. Revisa entonces la ubicación de destino y los permisos de esa persona."
        },
        {
          "id": "TEI-2020-011",
          "title": "Configuración en /etc",
          "body": "Este directorio reúne configuración del sistema y de numerosos servicios. La configuración particular de una persona puede residir en su directorio personal. Al diagnosticar un fallo distingue si afecta solo a una cuenta o a toda la máquina.",
          "application": "En /etc/passwd se describen cuentas locales y en /etc/hosts pueden existir nombres y direcciones. Editar una configuración global puede afectar a varias personas o servicios. Identifica el ámbito antes de cambiarla."
        },
        {
          "id": "TEI-2020-012",
          "title": "Aplicar el permiso 754",
          "body": "Para pasar de 750 a 754 solo cambia el acceso de otros usuarios. El 4 final añade lectura del archivo. Si la intención fuera mantenerlo privado para el propietario y su grupo, ese cambio concedería más acceso del previsto. La definición de cada cifra está en el apartado sobre permisos en octal."
        },
        {
          "id": "TEI-2011-057",
          "title": "Cambiar solo el resultado para otros",
          "body": "Partiendo de rwxr-xr-x, el objetivo rwxr-xr-- conserva propietario y grupo y quita ejecución al resto. chmod 0754 lista fija precisamente ese resultado. El cero inicial expresa los bits especiales en esa notación.",
          "application": "El cambio también se puede expresar conceptualmente como retirar x a otros. La forma numérica establece el conjunto final completo. Comprueba el valor de partida antes de usarla si hay permisos especiales que deban conservarse."
        },
        {
          "id": "TEI-2007-085",
          "title": "Un archivo tar",
          "body": "tar agrupa múltiples archivos y directorios en un archivo contenedor y permite extraerlos. La compresión es una operación adicional, a menudo combinada. Un .tar puede agrupar contenido sin reducir su tamaño total.",
          "application": "En un nombre como copias.tar.gz, tar describe la agrupación y gzip la compresión posterior. Esta lectura por capas explica por qué desempaquetar varios documentos y descomprimir bytes son operaciones diferenciables."
        },
        {
          "id": "TEI-2007-086",
          "title": "Ruta portable del fichero hosts",
          "body": "%SystemRoot% representa el directorio real de Windows. Usarlo en %SystemRoot%\\System32\\drivers\\etc evita suponer que siempre comienza por C:\\Windows. El nombre de archivo que se busca dentro es hosts.",
          "application": "Cuando un procedimiento debe servir en equipos instalados en ubicaciones distintas, utilizar la variable evita fijar la letra del disco. En cmd la referencia se escribe entre signos de porcentaje."
        },
        {
          "id": "TEI-2007-088",
          "title": "Editar la política local",
          "body": "gpedit.msc abre el editor local en las ediciones que lo incorporan. Las políticas de dominio pueden influir también en el resultado efectivo. Abrir esta consola no te convierte en administrador del dominio.",
          "application": "Para interpretar una configuración que parece no surtir efecto, pregunta si es local o de dominio y si se aplica a usuario o equipo. La política resultante puede depender de varias fuentes."
        },
        {
          "id": "TEI-2007-090",
          "title": "Variables de cmd.exe",
          "body": "set sin parámetros muestra el entorno de esa consola y también permite asignar o quitar valores según su sintaxis. El entorno afecta a los procesos que se lancen desde ella. Distingue esa sesión de una configuración persistente global.",
          "application": "En cmd, set SEDE=Madrid crea o modifica SEDE en el contexto de esa consola. Una consola nueva e independiente puede tener otro valor. Evita extrapolar una consulta del entorno actual a todos los usuarios."
        },
        {
          "id": "TEI-2007-094",
          "title": "Cuentas en passwd",
          "body": "/etc/passwd contiene información de cuentas locales como nombre, UID y directorio personal. En sistemas habituales el material de contraseña protegido reside aparte, por ejemplo en /etc/shadow. No deduzcas que el nombre passwd implica contraseñas legibles.",
          "application": "Los campos se separan tradicionalmente con dos puntos. El identificador numérico distingue la cuenta internamente y el directorio personal indica su ubicación inicial habitual. Una identidad centralizada puede proceder de otro servicio."
        },
        {
          "id": "TEI-2007-095",
          "title": "Separador de PATH en Windows",
          "body": "En PATH se enumeran directorios separados por punto y coma. Dentro de cada ruta se usa normalmente la barra inversa para separar carpetas. Confundir ambos separadores deja al sistema buscando en ubicaciones mal construidas.",
          "application": "Si PATH contiene C:\\Tools seguido de punto y coma y D:\\Utilidades, hay dos directorios de búsqueda. El orden puede influir en qué ejecutable se encuentra si existe el mismo nombre en ambas ubicaciones."
        }
      ],
      "intro": "En consola importa quién ejecuta la orden, desde dónde y sobre qué objeto. Lee primero la ruta, después los permisos y finalmente las opciones de la herramienta. Esa secuencia evita confundir ubicación, autorización y presentación del resultado."
    },
    {
      "title": "Comprobar la configuración de red del puesto",
      "walkthroughs": [
        {
          "code": "ipconfig /all\nipconfig /displaydns\nnslookup archivo.ejemplo",
          "note": "Lee estas tres salidas en orden. La primera permite identificar la interfaz activa y su DNS configurado. La segunda enseña qué respuestas guardó el cliente. La tercera pregunta al resolvedor. Si la respuesta guardada es antigua y la consulta ya devuelve la dirección nueva, el problema está localizado en la caché del puesto. Vaciarla no modifica el registro publicado en el servidor."
        }
      ],
      "notes": [
        {
          "id": "TEI-2023-063",
          "title": "Purgar resoluciones guardadas",
          "body": "ipconfig /flushdns limpia la caché de resolución del cliente Windows. La próxima búsqueda necesitará obtener de nuevo la información apropiada. No modifica el archivo de zona del servidor ni asigna otra dirección al adaptador.",
          "application": "Si al vaciarla reaparece la misma dirección antigua, pregunta al servidor configurado. El problema puede encontrarse en otra caché o en el registro de origen. Renovar la concesión DHCP aborda una cuestión distinta."
        },
        {
          "id": "TEI-2007-032",
          "title": "Configuración IP básica de Windows",
          "body": "ipconfig permite identificar dirección, máscara y puerta del adaptador. Si hay varias interfaces, localiza la que corresponde al enlace investigado. Leer la configuración del adaptador desconectado conduciría a una conclusión equivocada.",
          "application": "Comprueba si aparece la puerta esperada y a qué interfaz pertenece. Con ipconfig /all puedes ampliar el diagnóstico a servidores DNS y datos de DHCP. Leer estos datos no modifica la configuración."
        }
      ],
      "intro": "Para abrir un servicio por nombre, el puesto necesita configuración de red, resolución y acceso al destino. Una orden puede comprobar solo una de esas condiciones. Relaciona cada salida con la pregunta que realmente responde."
    }
  ],
  [
    {
      "title": "Identidades y políticas de dominio",
      "notes": [
        {
          "id": "T03-001",
          "title": "Servidor y cliente como funciones",
          "body": "Un proceso servidor espera solicitudes y proporciona un recurso. El cliente inicia la solicitud. Una misma máquina puede servir archivos a otros equipos y actuar como cliente de DNS, por lo que el papel depende del intercambio observado.",
          "application": "Un ordenador puede pedir al DNS la dirección de otro servidor y, unos milisegundos después, entregar una noticia a una redactora. Para cada flecha de comunicación identifica quién solicita y quién atiende."
        },
        {
          "id": "T03-002",
          "title": "Administrar un dominio",
          "body": "Active Directory centraliza cuentas, equipos y configuraciones. Dar de baja a una persona en el directorio facilita revisar su acceso en varios sistemas. Una colección de cuentas locales requiere administrar cada equipo por separado.",
          "application": "Imagina veinte equipos con sus propias cuentas de edición. Un cambio de puesto obliga a revisar veinte configuraciones independientes. El directorio permite administrar una identidad común y aplicar permisos mediante grupos."
        },
        {
          "id": "T03-003",
          "title": "El controlador de dominio",
          "body": "El controlador atiende autenticaciones y servicios del directorio y mantiene información de dominio. No es simplemente el servidor por el que sale el tráfico a Internet. Un fallo aquí puede afectar a inicios de sesión sin cortar la red física.",
          "application": "Si una persona entra con credenciales almacenadas localmente, eso no demuestra que el controlador sea alcanzable en ese instante. Contrasta con una operación que requiera consultar el directorio en línea."
        },
        {
          "id": "T03-004",
          "title": "Cuenta local o de dominio",
          "body": "Dos usuarios pueden llamarse igual y pertenecer a autoridades distintas. EQUIPO y DOMINIO pueden mantener cuentas independientes con derechos propios. Para una incidencia de acceso comprueba con cuál se inició sesión.",
          "application": "Cuando una carpeta rechaza a alguien llamado Ana, consulta la identidad completa. Una concesión al usuario local Ana no se transfiere automáticamente a la cuenta Ana del dominio por coincidir las letras."
        },
        {
          "id": "T03-005",
          "title": "Asignar derechos por grupo",
          "body": "Concede a un grupo los permisos de una función y gestiona su pertenencia. Así el cambio de puesto de un usuario se resuelve revisando grupos. Documenta excepciones individuales para evitar privilegios olvidados.",
          "application": "Un grupo Lectores puede tener lectura sobre todo un archivo documental. Incorporar a una persona al grupo le da esa función. Cuando deja el puesto revisa también si conserva accesos por otro grupo."
        },
        {
          "id": "T03-006",
          "title": "Unidad organizativa",
          "body": "Una OU contiene objetos del directorio y permite delegar administración o aplicar políticas en ese ámbito. Su utilidad principal es administrativa. La pertenencia a una OU no reemplaza automáticamente los grupos que conceden acceso a carpetas.",
          "application": "Imagina una OU por sede para delegar la administración de sus equipos. Un grupo transversal puede reunir a las personas autorizadas a editar vídeo en varias sedes. Ambas estructuras pueden coexistir."
        },
        {
          "id": "T03-007",
          "title": "Directivas de grupo",
          "body": "Una GPO reúne configuraciones para usuarios o equipos. Su efecto depende de dónde se vincula y qué filtros cumple el objeto. Crear la directiva sin vincularla al ámbito correcto no garantiza que llegue al puesto.",
          "application": "Un fondo de escritorio de usuario y una restricción de configuración del equipo tienen destinatarios distintos. Comprueba si la opción está en la parte de usuario o de equipo antes de revisar vínculos."
        },
        {
          "id": "T03-008",
          "title": "Navega, pero no encuentra el dominio",
          "body": "Un DNS público puede resolver sitios web y desconocer los registros internos que anuncian los controladores. Revisa qué DNS utiliza el cliente y si resuelve los servicios de dominio antes de reinstalarlo.",
          "application": "Los registros SRV permiten localizar instancias de servicios. Resolver la web de la empresa solo confirma que se resolvió ese nombre. Para diagnosticar el dominio interesa la consulta que utiliza el propio servicio de directorio."
        },
        {
          "id": "H-039",
          "title": "Gestionar una configuración de usuario por GPO",
          "body": "Vincula la directiva al ámbito correspondiente y verifica filtros y resultado sobre el usuario. Una GPO creada pero fuera de su alcance no cambia la sesión. Revisa qué parte de la directiva está habilitada y a quién se aplica.",
          "application": "Para contrastarlo compara una cuenta afectada y otra que sí recibe la configuración. Revisa primero el ámbito y luego qué directivas resultaron aplicables. Evita modificar permisos de carpetas cuando lo que falla es una política de usuario."
        },
        {
          "id": "TEI-2023-040",
          "title": "Parámetros para salir de la red local",
          "body": "La IP identifica la interfaz, la máscara permite decidir qué destinos son vecinos y la puerta de enlace proporciona salida hacia otras redes. El DNS se necesita cuando se utilizan nombres. Un parámetro no reemplaza la función de los demás.",
          "application": "Haz dos pruebas mentales. Para hablar con un vecino de la misma subred puede bastar la ruta local. Para alcanzar un servidor de otra sede sin ruta específica necesitas una puerta accesible. Si además utilizas un nombre, verifica resolución."
        },
        {
          "id": "TEI-2023-073",
          "title": "Quién replica el directorio",
          "body": "La replicación de Active Directory intercambia información entre controladores de dominio. Un puesto unido al dominio consulta servicios y aplica políticas, pero no se convierte por eso en réplica del directorio. Las particiones replicadas dependen del ámbito.",
          "application": "Los controladores de un dominio comparten los datos de ese dominio. Otras particiones tienen alcances de replicación diferentes. Por eso no debes interpretar que cada controlador del bosque conserva una copia completa de todos los datos de todos los dominios."
        },
        {
          "id": "TEI-2023-096",
          "title": "IP de gestión del conmutador",
          "body": "Un switch básico puede reenviar tramas por MAC sin tener una IP de usuario en cada puerto. Una dirección de gestión permite alcanzar su interfaz de administración desde la red autorizada. Son funciones separadas.",
          "application": "Si desaparece la IP de gestión, puede seguir funcionando el tráfico entre terminales del mismo segmento. Una avería de administración y una de conmutación tienen síntomas diferentes y se comprueban por separado."
        },
        {
          "id": "TEI-2025-014",
          "title": "Puerto de LDAP",
          "body": "El puerto habitual de LDAP es 389. El protocolo sirve para consultar y gestionar información de directorio. Identificar ese puerto no demuestra que una consulta esté autorizada ni qué protección utiliza la sesión.",
          "application": "LDAP significa Lightweight Directory Access Protocol. El puerto 389 puede utilizar negociación StartTLS. El 636 se asocia habitualmente a LDAP sobre TLS desde el inicio. Para razonar sobre seguridad comprueba el mecanismo utilizado."
        },
        {
          "id": "TEI-2025-083",
          "title": "Directorio Activo y LDAP",
          "body": "Active Directory Domain Services ofrece servicios de directorio y admite LDAP como protocolo de acceso. LDAP describe cómo consultar entradas. El producto incluye muchas otras funciones, como autenticación y replicación.",
          "application": "Un programa puede buscar en el directorio atributos de una cuenta sin conocer cómo guarda Microsoft esos objetos internamente. Eso ilustra por qué distinguir un protocolo interoperable de una implementación concreta resulta útil."
        },
        {
          "id": "TEI-P2025-001",
          "title": "Aplicación efectiva de una GPO",
          "body": "Las configuraciones del usuario proceden de las GPO aplicables por vínculo, ámbito y filtrado. Investiga esas relaciones y el resultado efectivo. Abrir una ficha de usuario en el directorio no contiene necesariamente toda la configuración que recibe.",
          "application": "Si aplica a unos usuarios y a otros no, compara ubicación en el directorio, pertenencia a grupos y filtros. Consultar el conjunto resultante de políticas permite distinguir una directiva configurada de una realmente recibida."
        },
        {
          "id": "TEI-2020-040",
          "title": "Diagnosticar replicación de AD",
          "body": "repadmin permite examinar replicación y dcdiag evaluar controladores y sus servicios. Son herramientas más informativas que un simple eco IP para saber si dos controladores convergen en sus datos.",
          "application": "Un síntoma posible es que una cuenta nueva aparezca al consultar un controlador y falte al consultar otro. Compara primero qué controlador atendió cada petición y si transcurrió el intervalo esperado de replicación."
        },
        {
          "id": "TEI-2007-083",
          "title": "Varios controladores por dominio",
          "body": "Un dominio puede tener más de un controlador para distribuir autenticaciones y mejorar disponibilidad. Replican la información pertinente. La existencia de varios servidores no significa que cada uno constituya un dominio distinto.",
          "application": "La redundancia exige comprobar que los controladores están sincronizados y que los clientes pueden encontrarlos. Tener dos máquinas encendidas no garantiza por sí solo que una sustituya a la otra correctamente."
        },
        {
          "id": "TEI-2007-100",
          "title": "Consultar al resolvedor desde Windows",
          "body": "nslookup permite preguntar por un nombre y observar qué servidor contestó y qué dirección devolvió. Es útil si solo falla el acceso por nombre. La respuesta no prueba que el servicio de aplicación esté escuchando.",
          "application": "Al comparar resultados de dos servidores DNS, anota cuál respondió, el tipo de registro y el instante. Dos respuestas diferentes pueden deberse a caché, vistas internas y externas o cambios aún en propagación."
        }
      ],
      "intro": "Un dominio permite tratar las identidades y las políticas de muchos puestos como un conjunto. Sigue el recorrido desde localizar un controlador hasta autenticar la cuenta y aplicar la configuración adecuada."
    },
    {
      "title": "Recursos compartidos y administración remota",
      "notes": [
        {
          "id": "T03-009",
          "title": "Compartición mediante SMB",
          "body": "SMB permite abrir y modificar archivos remotos como operaciones sobre un recurso compartido. El servidor mantiene el control del acceso y almacenamiento. No es necesario copiar el disco completo al cliente para abrir un documento.",
          "application": "Cuando guardas un cambio en una carpeta SMB, el servidor comprueba la identidad y la operación solicitada. Ver la carpeta en el explorador acredita menos que poder crear, cambiar de nombre y borrar un archivo dentro."
        },
        {
          "id": "T03-010",
          "title": "Dos capas de permiso",
          "body": "En un acceso Windows por red intervienen permisos de compartición y NTFS. Para guardar deben autorizar la escritura ambas capas. Comprueba la operación concreta con la identidad que falla, incluidos sus grupos.",
          "application": "Haz dos columnas, una por capa, y apunta qué operaciones admite cada una. Una operación por red solo queda disponible si supera ambas. Una prueba local en el servidor puede producir otro resultado porque cambia el camino."
        },
        {
          "id": "T03-011",
          "title": "El caso lectura más modificación",
          "body": "Si el recurso compartido solo permite leer, una ACL NTFS que concede modificar no abre escritura por red. La solicitud debe superar las dos comprobaciones. Por eso el resultado efectivo por esa ruta es lectura.",
          "application": "Invierte ahora los permisos. Si la compartición permite modificar y NTFS solo leer, también podrás leer sin modificar. Lo que cambia es la capa que explica la denegación y, por tanto, dónde revisarla."
        },
        {
          "id": "T03-012",
          "title": "Construir una ruta UNC",
          "body": "Una ruta empieza por dos barras inversas, el nombre del servidor y el nombre compartido. Después vienen las carpetas internas. No des por supuesto que el nombre publicado coincide con una letra de unidad del servidor.",
          "code": "\\\\servidor\\recurso\\carpeta\\archivo.mp4",
          "application": "Si en el servidor la carpeta se llama Material2026 y se publica como Videos, desde el cliente usa Videos. Conocer la ruta física del servidor no basta para deducir el nombre publicado."
        },
        {
          "id": "T03-013",
          "title": "Terminal remoto seguro",
          "body": "SSH cifra la sesión y autentica el extremo conforme a su configuración. Sirve para ejecutar órdenes administrativas sin enviar la conversación en claro. La confianza en la identidad del servidor forma parte de la protección.",
          "application": "En una conexión intervienen dos comprobaciones distintas. La clave de host ayuda al cliente a reconocer al servidor. La autenticación de usuario permite al servidor decidir quién intenta iniciar sesión."
        },
        {
          "id": "T03-014",
          "title": "Un escritorio a distancia",
          "body": "RDP proporciona la interacción gráfica con un equipo remoto. Selecciónalo cuando necesitas manejar ventanas y aplicaciones del otro sistema. Una carpeta SMB comparte datos, pero no transporta por sí sola el escritorio.",
          "application": "Si necesitas cambiar un ajuste que solo aparece en una consola gráfica remota, un escritorio interactivo resuelve esa necesidad. Si solo debes abrir un documento, basta un servicio que publique el recurso adecuado."
        },
        {
          "id": "T03-015",
          "title": "Reducir la exposición administrativa",
          "body": "Un servicio remoto accesible desde muchos orígenes recibe más intentos de acceso. Delimita quién puede conectarse, por qué red y con qué autenticación. Mantén evidencia de los accesos autorizados.",
          "application": "Si únicamente administra el equipo un grupo desde una red de gestión, restringir el acceso a ese ámbito reduce intentos innecesarios. Mantén las autorizaciones revisables cuando cambie el personal."
        },
        {
          "id": "H-035",
          "title": "Corregir la unidad local dentro de una UNC",
          "body": "En la ruta errónea, C: ocupa el lugar reservado al recurso compartido. Si el servidor publica esa carpeta como Archivo, la ruta debe comenzar por dos barras inversas, el servidor y Archivo. A partir de ahí se añaden las carpetas y el fichero que existan dentro de esa compartición.",
          "code": "Ruta incorrecta: \\\\servidor\\C:\\Archivo\\clip.mp4"
        },
        {
          "id": "TEI-2025-095",
          "title": "Deducir el nombre publicado de una carpeta",
          "body": "Si un administrador publica C:\\Repositorio como Videos, el cliente debe solicitar Videos. Repositorio es el nombre local y Videos el que conoce el servicio de archivos. Confirma el nombre publicado antes de investigar si faltan permisos para llegar a Video.mp4."
        },
        {
          "id": "TEI-P2020-007",
          "title": "Asignar una unidad persistente",
          "body": "net use S: seguido de la ruta compartida asocia la letra al recurso. /persistent:yes pide recordar la conexión. La asignación no concede permisos nuevos y depende de que el recurso y la identidad sigan disponibles.",
          "code": "net use S: \\\\SRVDC\\Datos /persistent:yes",
          "application": "Si S: ya corresponde a otro recurso hay que resolver esa asignación antes de interpretarlo como fallo de permisos. Si la letra se crea pero la carpeta deniega escritura, examina compartición y ACL."
        }
      ],
      "intro": "Abrir una carpeta, escribir en ella y manejar el escritorio del servidor son operaciones diferentes. Para decidir qué hace falta, identifica el recurso publicado, el protocolo y la identidad con la que se accede."
    },
    {
      "title": "Tareas programadas y dependencias",
      "notes": [
        {
          "id": "T03-016",
          "title": "Filtrar el diario por unidad",
          "body": "journalctl -u nombre.service limita la consulta a esa unidad de systemd. Es más útil que leer mensajes de todo el servidor cuando ya sabes qué servicio dejó de responder. Ajusta después el periodo a la hora del fallo.",
          "code": "journalctl -u nombre.service",
          "application": "La opción -u identifica la unidad. Si el servicio se reinició a las 09:15, busca el último mensaje anterior y los primeros del arranque siguiente. Así distingues la causa inicial de errores derivados."
        },
        {
          "id": "T03-017",
          "title": "Automatizar en Windows",
          "body": "El Programador de tareas combina un desencadenante, una acción y una cuenta. Para una exportación nocturna pregunta a qué hora se activa, qué ejecuta y con qué permisos podrá escribir el resultado.",
          "application": "Que se dispare la acción y que se cree correctamente el archivo son dos resultados comprobables por separado. Revisa historial de ejecución, código de salida y existencia de la salida esperada."
        },
        {
          "id": "T03-018",
          "title": "Periodicidad en Linux",
          "body": "cron ejecuta tareas conforme a un calendario. El comando debe funcionar con el entorno de ejecución programado. Especificar rutas adecuadas y registrar errores ayuda a distinguir falta de ejecución de fallo del programa.",
          "application": "En un crontab ordinario de usuario, 0 6 * * * indica el minuto cero de las seis, cada día. Los cinco campos temporales representan minuto, hora, día del mes, mes y día de la semana."
        },
        {
          "id": "T03-019",
          "title": "Cuando solo falla la tarea programada",
          "body": "Compara identidad, carpeta inicial, variables y rutas con la sesión interactiva. Una unidad de red montada para tu usuario puede no existir para la cuenta de servicio. Registra la ruta realmente utilizada.",
          "application": "Si el script usa informes/dia.csv, cambiar de directorio inicial modifica el destino. Una ruta absoluta aclara esa dependencia. Si aun así falla, contrasta los permisos de la cuenta programada sobre esa ubicación."
        },
        {
          "id": "T03-020",
          "title": "Reiniciar sin perder dependencias",
          "body": "Antes de intervenir en un servidor de producción identifica clientes y servicios dependientes. Acuerda ventana y recuperación y comprueba las funciones de negocio tras el arranque. Que el servidor responda a ping no significa que la aplicación esté lista.",
          "application": "Imagina que la aplicación necesita DNS, base de datos y almacenamiento. Tras reiniciar, prueba una búsqueda y apertura reales. Eso comprueba más dependencias que observar únicamente la pantalla de inicio del servidor."
        },
        {
          "id": "H-046",
          "title": "Antes de detener un servicio Windows",
          "body": "En las propiedades del servicio, la pestaña Dependencias permite localizar los servicios que necesitan al seleccionado. Lee el sentido correcto de la relación. Los requisitos para arrancarlo no son necesariamente los componentes que caerían al detenerlo.",
          "application": "Si la base de datos depende del almacenamiento y la aplicación depende de la base, detener el almacenamiento puede afectar a ambos niveles. Sigue la cadena completa y coordina el orden de recuperación antes de intervenir."
        },
        {
          "id": "TEI-2025-093",
          "title": "Consultar dependencias de servicios",
          "body": "En la consola Servicios de Windows, abre las propiedades y la pestaña de dependencias. Observa ambas direcciones: qué necesita el servicio y quién lo necesita. Detenerlo puede causar fallos en estos últimos.",
          "application": "Si B depende de A, detener A puede impedir que B funcione. Para recuperar ambas funciones normalmente hay que disponer primero de A. Dibuja la flecha antes de decidir el orden de intervención."
        }
      ],
      "intro": "Una tarea que funciona manualmente y falla de madrugada ofrece una pista. El programa puede ser idéntico mientras cambian cuenta, entorno y servicios disponibles. Reconstruye esas condiciones antes de tocar la configuración."
    }
  ],
  [
    {
      "title": "Del cable a la aplicación",
      "notes": [
        {
          "id": "T04-001",
          "title": "IP en el modelo OSI",
          "body": "La dirección IP permite elegir un camino entre redes. Esa responsabilidad corresponde a red, capa 3. Las direcciones de enlace sirven al tramo local y no sustituyen el direccionamiento extremo a extremo.",
          "application": "Al pasar por un router, la trama se reconstruye para el siguiente enlace. La dirección IP de destino normalmente sigue identificando al equipo final, salvo mecanismos como traducción de direcciones."
        },
        {
          "id": "T04-002",
          "title": "Transporte en el modelo TCP/IP",
          "body": "TCP y UDP entregan datos a procesos mediante puertos. En la versión del modelo con cuatro capas pertenecen a transporte, entre Internet y aplicación. No confundas el protocolo IP con la pila completa TCP/IP.",
          "application": "Un puerto permite entregar los datos al proceso adecuado dentro del destino. Por ejemplo, un mismo servidor puede atender web y correo en la misma IP porque cada servicio utiliza su propio punto de transporte."
        },
        {
          "id": "T04-003",
          "title": "Alcance de una LAN",
          "body": "El término local describe alcance y administración de la red. Una LAN puede usar Ethernet, Wi-Fi o ambos para conectar puestos del edificio. La presencia de un cable no es el criterio que la define.",
          "application": "Dos mesas conectadas por cable y un portátil conectado por Wi-Fi pueden participar en la misma red local si la infraestructura los integra. La separación lógica depende de la configuración de red."
        },
        {
          "id": "T04-004",
          "title": "Qué une una WAN",
          "body": "Una WAN interconecta redes o sedes separadas geográficamente. Un servicio que enlaza estudios de distintas ciudades es un ejemplo. Dentro de cada estudio pueden mantenerse varias LAN independientes.",
          "application": "Una oficina puede seguir imprimiendo localmente durante una caída del enlace entre sedes. Ese contraste ayuda a localizar el problema en el recorrido hacia otra red."
        },
        {
          "id": "T04-005",
          "title": "Obstáculos en Wi-Fi",
          "body": "Un tabique atenúa la señal y otras emisiones pueden interferir o consumir tiempo de radio. Acercarse al punto de acceso o comparar canales ayuda a contrastar el origen. Aumentar velocidad contratada de Internet no elimina una mala cobertura local.",
          "application": "Si los cortes aparecen únicamente al entrar en el plató, compara señal y ocupación en esa zona con las del pasillo usando el mismo equipo. Así reduces las variables que cambian entre mediciones."
        },
        {
          "id": "T04-017",
          "title": "Router y switch básico",
          "body": "El switch decide por MAC en su dominio de enlace. El router consulta el prefijo de destino IP para pasar a otra red. Un equipo multicapa puede asumir ambos papeles según la operación.",
          "application": "Una MAC identifica al vecino del enlace en la trama. Si la aplicación habla con otra ciudad, ese vecino puede ser el router local, aunque el destino IP siga siendo el servidor de la otra ciudad."
        },
        {
          "id": "T04-019",
          "title": "Elegir fibra para kilómetros",
          "body": "La fibra monomodo con ópticas adecuadas permite enlaces largos con baja dispersión modal. Comprueba distancia admitida, longitud de onda y presupuesto de pérdidas. El tipo de conector por sí solo no garantiza el alcance.",
          "application": "Imagina que las ópticas admiten una pérdida total de 10 dB. Si fibra y empalmes consumen 7 dB, quedan 3 dB para el resto de pérdidas y margen. Las cifras exactas deben proceder del diseño del enlace."
        },
        {
          "id": "H-018",
          "title": "Enlace directo de varios kilómetros",
          "body": "Empieza por fibra monomodo y ópticas para la velocidad y distancia requeridas. Suma pérdidas de tramos, conectores y empalmes y compáralas con el margen óptico. La palabra monomodo por sí sola no certifica un enlace concreto.",
          "application": "Por ejemplo, dos tramos con pérdidas de 2 dB y 3 dB ya consumen 5 dB del presupuesto, antes de añadir conectores y margen. La suma en decibelios facilita comprobar el recorrido completo a mano."
        },
        {
          "id": "H-023",
          "title": "El protocolo que hace posible encaminar",
          "body": "IP asigna significado a las direcciones de origen y destino con las que se reenvían paquetes entre redes. TCP y UDP utilizan ese servicio para llegar a aplicaciones. Ethernet resuelve la entrega en el enlace concreto.",
          "application": "Sigue un paquete dirigido a otra sede. El ordenador selecciona su siguiente salto, construye la trama para ese vecino y conserva en el paquete la dirección del destino remoto. El router repite la decisión para el siguiente tramo."
        },
        {
          "id": "TEI-2023-009",
          "title": "Reconocer protocolos de red",
          "body": "IPv4 e IPv6 proporcionan direccionamiento y encaminamiento. ICMP transporta mensajes de control relacionados con IP. En el modelo OSI estudiado se asocian a red, por debajo de los servicios de transporte TCP y UDP.",
          "application": "Ubica ping en este mapa. La utilidad usa mensajes de eco ICMP. Puede responder un equipo que no tenga ninguna aplicación web escuchando, porque la prueba se resuelve en otra capa."
        },
        {
          "id": "TEI-2023-013",
          "title": "Velocidad de 1000BASE-T",
          "body": "El 1000 expresa la tasa nominal de 1000 Mbit/s, equivalente a 1 Gbit/s. La T identifica el uso de par trenzado. El caudal útil de una copia será menor por las cabeceras y otras condiciones del enlace.",
          "application": "Para estimar el techo en bytes divide 1000 entre ocho. Obtienes 125 MB/s decimales antes de cabeceras. Una lectura de 100 MB/s en una copia no equivale a un enlace de solo 100 Mbit/s."
        },
        {
          "id": "TEI-2023-030",
          "title": "Conmutación en capa 2",
          "body": "El switch aprende qué MAC aparece por cada puerto y usa esa información para reenviar tramas. La dirección IP del destino no es el dato necesario para esa decisión en un conmutador básico.",
          "application": "Observa cómo aprende la tabla. Al recibir una trama por el puerto 3, asocia su MAC de origen a ese puerto. Cuando más tarde deba enviar a esa MAC, podrá elegir el puerto aprendido dentro de la VLAN correspondiente."
        },
        {
          "id": "TEI-2023-058",
          "title": "Modos de propagación en fibra",
          "body": "En la fibra multimodo pueden propagarse varios modos de luz, con diferencias de llegada que restringen el alcance. En monomodo se evita esa dispersión modal. No clasifiques estas fibras por el número de conectores del cable.",
          "application": "El número de modos se refiere a cómo se propaga la luz dentro de la fibra. Un cable con muchas fibras físicas puede estar formado íntegramente por fibras monomodo. Son dos formas distintas de contar."
        },
        {
          "id": "TEI-2023-070",
          "title": "Qué agrupa un conector MPO",
          "body": "MPO alinea varias fibras en una única interfaz óptica. Puede servir para enlaces paralelos o distribución de varios canales. No es un conector de pares eléctricos de cobre, aunque un dibujo pequeño pueda sugerir varios conductores.",
          "application": "En una instalación de alta densidad, concentrar varias fibras simplifica el conexionado. Sigue siendo necesario comprobar número de fibras, polaridad y ópticas. El conector no especifica por sí solo un caudal."
        },
        {
          "id": "TEI-2023-079",
          "title": "UDP en el modelo OSI",
          "body": "UDP entrega datagramas a aplicaciones mediante puertos. El datagrama viaja dentro de IP y no añade una conexión fiable con retransmisión. Esa responsabilidad de extremo a extremo lo sitúa en transporte.",
          "application": "Un servicio que use UDP puede implementar su propio control de pérdidas si lo necesita. Al leer una pregunta separa garantías del transporte de mecanismos añadidos por la aplicación."
        },
        {
          "id": "TEI-2023-089",
          "title": "El identificador de una Wi-Fi",
          "body": "SSID es el nombre lógico de la red inalámbrica. Un mismo SSID puede anunciarse desde varios puntos de acceso. No sirve como prueba de identidad ni implica que la red esté cifrada.",
          "application": "En una oficina con varios puntos de acceso, puedes cambiar de radio y seguir viendo el mismo nombre. BSSID identifica el conjunto básico concreto. Esta diferencia ayuda a estudiar itinerancia y cobertura."
        },
        {
          "id": "TEI-2025-006",
          "title": "Enlace óptico entre dos edificios",
          "body": "Para un trayecto de kilómetros elige fibra monomodo y transceptores aptos para la longitud y velocidad requeridas. Comprueba pérdidas totales. El límite de un enlace de cobre de edificio no se amplía solo cambiando su conector.",
          "application": "En el ejercicio de dos edificios, una opción que solo describe el conector deja sin resolver la distancia. Busca la combinación de medio, transmisores y receptores cuya especificación cubra el trayecto."
        },
        {
          "id": "TEI-2025-022",
          "title": "Una tecnología no es una capa",
          "body": "«Inalámbrica» describe el medio de transmisión. Las redes inalámbricas siguen teniendo funciones físicas, de enlace, red y superiores. Por eso no hay un nivel OSI denominado inalámbrico.",
          "application": "Una aplicación web funciona sobre Wi-Fi y sobre Ethernet. Cambiar el acceso físico o de enlace no obliga a cambiar el protocolo de aplicación que entiende el navegador."
        },
        {
          "id": "TEI-2025-042",
          "title": "Pares que utiliza Gigabit Ethernet",
          "body": "1000BASE-T utiliza los cuatro pares del cable de cobre, con transmisión bidireccional. Un cable con contactos ausentes puede impedir negociar la velocidad esperada incluso si funciona a otra velocidad.",
          "application": "Un comprobador puede encontrar continuidad en dos pares y dejar sin verificar los otros dos. Un enlace que funciona a una velocidad inferior no demuestra que el cableado completo cumpla para Gigabit."
        },
        {
          "id": "TEI-2025-057",
          "title": "Las cuatro capas TCP/IP",
          "body": "En la versión solicitada se agrupan acceso a red, Internet, transporte y aplicación. El modelo OSI separa más funciones y tiene siete. Primero identifica el modelo del enunciado y después cuenta sus capas.",
          "application": "Si encuentras una representación de cinco capas, normalmente se ha dividido el acceso en física y enlace. La agrupación cambia entre modelos didácticos. En este supuesto se pide expresamente la de cuatro."
        },
        {
          "id": "TEI-2025-067",
          "title": "TCP como servicio de transporte",
          "body": "TCP mantiene estado de conexión, orden y control de entrega. Una aplicación de transferencia de archivos puede apoyarse en ese flujo. Usar TCP no sustituye el protocolo superior que define el significado de los datos.",
          "application": "Imagina una transferencia donde falta un segmento intermedio. TCP puede retransmitir y entregar a la aplicación el flujo ordenado. El retraso asociado es una de las razones para valorar otros transportes en tiempo real."
        },
        {
          "id": "TEI-P2025-002",
          "title": "Límites de 802.11b en plató",
          "body": "802.11b utiliza la banda de 2,4 GHz y ofrece una tasa nominal baja frente a tecnologías posteriores. El caudal real puede reducirse por interferencia y por compartir el canal. Tener acceso limitado al plató no elimina esas limitaciones radioeléctricas.",
          "application": "La tasa nominal máxima de 802.11b es 11 Mbit/s en condiciones apropiadas. El medio se comparte y parte del tiempo se usa en coordinación. Dividir once entre el número de usuarios solo daría una aproximación muy optimista."
        },
        {
          "id": "TEI-2020-002",
          "title": "Alcance relativo de multimodo",
          "body": "Por la dispersión entre modos, la fibra multimodo suele admitir distancias menores que la monomodo a la misma tasa con ópticas apropiadas. Para un diseño real compara la especificación concreta y no solo el color del latiguillo.",
          "application": "Imagina un pulso que llega repartido en tiempos ligeramente distintos. Si los pulsos son muy próximos, cuesta separarlos al final del enlace. Esto explica la relación entre dispersión, longitud y velocidad."
        },
        {
          "id": "TEI-2020-003",
          "title": "Diez gigabits a distancia",
          "body": "OS2 identifica fibra monomodo apta para enlaces largos cuando se combina con ópticas compatibles. Diez gigabits indica velocidad y no determina por sí solo la distancia. Comprueba alcance nominal y balance de pérdidas del conjunto.",
          "application": "La fibra es el medio pasivo. Los transceptores de ambos extremos fijan cómo se emite y recibe la luz. Verifica que compartan el estándar apropiado y que las pérdidas estén dentro de margen."
        },
        {
          "id": "TEI-2020-007",
          "title": "UDP en la pila TCP/IP",
          "body": "En el esquema de cuatro capas, UDP utiliza IP debajo y ofrece puertos a la aplicación encima. Esa posición es transporte. La falta de conexión no lo desplaza a la capa de Internet.",
          "application": "Piensa en sobres independientes. Cada datagrama tiene su propia longitud y puede llegar antes o después de otro. La aplicación que necesita secuencia debe resolverla si no la proporciona otro mecanismo."
        },
        {
          "id": "TEI-2020-013",
          "title": "IP y el trayecto entre redes",
          "body": "Internet Protocol proporciona las direcciones que consultan los routers al reenviar paquetes. Otros protocolos pueden completar el servicio, pero IP es el que identifica la capa de red en este supuesto.",
          "application": "En una ruta de varios saltos pueden cambiar el medio físico y la tecnología de enlace. Los routers siguen consultando la información de red para continuar hacia el destino. Esa continuidad explica el papel de IP."
        },
        {
          "id": "TEI-2020-014",
          "title": "Qué es un protocolo",
          "body": "Un protocolo fija reglas compartidas de formato, orden y significado de mensajes. Dos equipos unidos por cable necesitan interpretar igual lo transmitido. Coincidir en el soporte físico no basta para que se entiendan las aplicaciones.",
          "application": "Imagina que un emisor interpreta los dos primeros bytes como longitud y el receptor como color. Los bits llegan correctamente y el mensaje sigue siendo incomprensible. Un protocolo evita ese desacuerdo de interpretación."
        },
        {
          "id": "TEI-2020-028",
          "title": "Longitud del canal de cobre",
          "body": "Para el escenario de cableado de categoría 6A, el canal típico de hasta 100 m contempla el conjunto de enlace y latiguillos bajo las condiciones de norma. A mayor recorrido hay que rediseñar el enlace, no asumir que la categoría elimina el límite.",
          "application": "Un reparto de diseño habitual reserva hasta 90 m para el enlace permanente y el resto para latiguillos. No sumes otros diez metros a un canal que ya se ha contado completo."
        },
        {
          "id": "TEI-2011-013",
          "title": "Orden de encapsulación",
          "body": "Al salir por un enlace Ethernet con TCP, se pasa de datos a segmento, paquete, trama y finalmente bits sobre el medio. Cada capa envuelve lo recibido para resolver su propio tramo de la comunicación.",
          "application": "En recepción se recorre el orden inverso. Si el transporte fuera UDP se hablaría de datagrama en lugar de segmento TCP. Fíjate en qué protocolo presupone la secuencia de nombres."
        },
        {
          "id": "TEI-2011-017",
          "title": "Cuatro pares a un gigabit",
          "body": "En el supuesto Ethernet de cobre a 1 Gbit/s intervienen cuatro pares, es decir, ocho conductores. Contar contactos no equivale a contar pares. Otros medios Ethernet, como fibra, tienen otra construcción física.",
          "application": "La cifra de pares no se duplica por hablar de dúplex completo. En 1000BASE-T se transmite y recibe sobre los cuatro pares. Multiplicar cuatro por dos solo sirve aquí para contar conductores."
        },
        {
          "id": "TEI-2011-019",
          "title": "Recorrer las siete capas OSI",
          "body": "De abajo arriba: física, enlace, red, transporte, sesión, presentación y aplicación. Las dos primeras describen funciones locales del enlace y la última es la más próxima al servicio que usa el programa.",
          "application": "Para ubicar protocolos usa referencias conocidas. Ethernet se estudia en los niveles inferiores, IP en el tercero, TCP en el cuarto y HTTP en aplicación. Así puedes reconstruir el orden aunque olvides un nombre intermedio."
        },
        {
          "id": "TEI-2007-024",
          "title": "Distinguir equipos por la decisión",
          "body": "Un router toma decisiones de capa 3 y un switch básico las toma en capa 2. Si el destino está en otra subred, aprender MAC en el switch no reemplaza la necesidad de una ruta IP.",
          "application": "En un dispositivo multicapa, la pregunta puede describir una de esas operaciones concretas. Identifica si se examina la MAC dentro de una VLAN o el prefijo IP al pasar a otra red."
        },
        {
          "id": "TEI-2007-025",
          "title": "El nivel equivalente a IP",
          "body": "La capa de Internet del modelo TCP/IP se corresponde funcionalmente con la capa de red de OSI en este ejercicio. El nombre «Internet» aquí designa una capa y no el conjunto de aplicaciones accesibles públicamente.",
          "application": "La capa de transporte se apoya en IP para llegar al host y utiliza puertos para distinguir aplicaciones. Si el enunciado menciona el camino entre redes, la pista apunta al nivel inferior, red."
        },
        {
          "id": "TEI-2007-027",
          "title": "Responsabilidad del enlace",
          "body": "El enlace organiza el tráfico en tramas para el salto local y puede detectar errores de transmisión. La detección no garantiza corrección o entrega fiable extremo a extremo: eso depende del protocolo y de capas adicionales.",
          "application": "En Ethernet, una comprobación de trama puede revelar corrupción y provocar el descarte. Si hay que recuperar datos perdidos, puede intervenir TCP por encima. Distingue detectar, descartar y retransmitir."
        },
        {
          "id": "TEI-2007-028",
          "title": "Aplicación como capa 7",
          "body": "En OSI la capa de aplicación es la séptima. Ofrece servicios de red a los procesos de usuario. No significa que la interfaz gráfica entera de un programa sea una capa del protocolo.",
          "application": "Cuando un usuario solicita una página, el significado de GET y del estado HTTP pertenece a este nivel. La segmentación, las rutas y la transmisión eléctrica se resuelven en otros niveles."
        },
        {
          "id": "TEI-2007-029",
          "title": "Cableado estructurado",
          "body": "Es una infraestructura organizada y documentada de tramos, tomas y distribuidores para comunicaciones. Su modularidad permite cambiar equipos o servicios en las tomas sin rehacer toda la instalación fija.",
          "application": "Piensa en el recorrido desde la toma de una mesa al panel de distribución. El etiquetado y la documentación permiten reasignar un puesto o aislar un tramo defectuoso sin seguir a ciegas todo el tendido."
        },
        {
          "id": "TEI-2007-031",
          "title": "Ethernet y su norma",
          "body": "IEEE 802.3 define la familia Ethernet. IEEE 802.11 corresponde a redes locales inalámbricas. Ambas pueden transportar IP, por lo que conocer el protocolo superior no identifica automáticamente el medio de acceso.",
          "application": "En una misma comunicación, el portátil puede utilizar Wi-Fi hasta el punto de acceso y Ethernet en el tramo siguiente. La aplicación sigue intercambiando sus mensajes aunque cambie el medio."
        },
        {
          "id": "TEI-2007-033",
          "title": "Cómo trabaja un puente",
          "body": "Un bridge enlaza segmentos y reenvía tramas por direcciones de enlace. Un switch Ethernet desempeña esa función con múltiples puertos. No elige por sí mismo rutas IP entre subredes.",
          "application": "Un puente puede filtrar una trama cuyo destino se encuentra en el mismo segmento de entrada. Evitar que todo cruce a todos los segmentos es una consecuencia práctica del aprendizaje de direcciones."
        }
      ],
      "intro": "Imagina que una cámara envía imágenes a otra sede. La fibra transporta señales, el enlace organiza tramas, IP permite pasar entre redes y el transporte entrega datos a la aplicación. Cada capa resuelve una parte del recorrido."
    },
    {
      "title": "Calcular una subred a mano",
      "walkthroughs": [
        {
          "code": "Puesto       192.168.40.50/24\nGateway      192.168.41.1\nDNS          10.0.0.53",
          "note": "El puesto conoce directamente 192.168.40.0/24. La puerta indicada pertenece a 192.168.41.0/24. Sin una configuración especial, el cliente no puede alcanzar el siguiente salto por su enlace local. Que el DNS pertenezca a otra red es perfectamente posible si hay una ruta válida hacia él. Cambiar solo el DNS no corregiría la puerta."
        }
      ],
      "notes": [
        {
          "id": "T04-006",
          "title": "Longitud de IPv4",
          "body": "Una dirección IPv4 se representa habitualmente con cuatro octetos decimales. Cada octeto contiene ocho bits, de modo que el total es 32. La máscara indica cuántos de esos 32 corresponden al prefijo.",
          "application": "Cada octeto admite de 0 a 255. Por eso 192.168.1.300 no representa una IPv4 válida. Antes de calcular la red verifica que los cuatro valores estén dentro del intervalo."
        },
        {
          "id": "T04-007",
          "title": "Longitud de IPv6",
          "body": "IPv6 dispone de 128 bits y suele escribirse en grupos hexadecimales. Abreviar ceros con dos puntos dobles reduce la escritura, pero no cambia la longitud lógica de la dirección.",
          "application": "Ocho grupos de cuatro dígitos hexadecimales representan 32 dígitos. Cada dígito hexadecimal codifica cuatro bits. La forma ::1 completa los grupos omitidos con ceros hasta sumar 128 bits."
        },
        {
          "id": "T04-008",
          "title": "Reconocer un rango privado",
          "body": "192.168.10.5 cae dentro de 192.168.0.0/16, reservado para uso privado. Puede repetirse en organizaciones independientes. Para determinarlo compara el prefijo completo declarado por RFC 1918.",
          "application": "Recuerda también 10.0.0.0/8 y 172.16.0.0/12. En este último intervalo el segundo octeto puede ir de 16 a 31. Por eso 172.32.0.1 queda fuera de ese bloque."
        },
        {
          "id": "T04-009",
          "title": "Leer la máscara /24",
          "body": "Veinticuatro unos llenan los tres primeros octetos y los ocho ceros finales forman el último. La máscara decimal es 255.255.255.0. Así puedes reconstruirla sin memorizar una tabla.",
          "code": "11111111.11111111.11111111.00000000",
          "application": "El último octeto entero queda para hosts. Hay 256 combinaciones y en la subred convencional se reservan la primera y la última. Quedan 254 direcciones asignables."
        },
        {
          "id": "T04-010",
          "title": "Red de 192.168.10.45",
          "body": "Con /24 conserva los tres primeros octetos y pon a cero los bits de host. El resultado es 192.168.10.0. Esa dirección identifica la red que comparten los hosts del bloque.",
          "application": "El bloque llega hasta 192.168.10.255. La .255 es difusión y .45 un host. La máscara permite deducir ese intervalo, pero no revela qué dirección se ha asignado al router."
        },
        {
          "id": "T04-011",
          "title": "Hosts de una /26",
          "body": "Quedan seis bits libres porque 32 − 26 = 6. Hay 64 combinaciones. Al reservar red y difusión en la subred convencional quedan 62 direcciones para interfaces.",
          "application": "Los inicios del último octeto son 0, 64, 128 y 192. En el segundo bloque la dirección de red es .64, la difusión en .127 y el rango utilizable va de .65 a .126."
        },
        {
          "id": "T04-012",
          "title": "La puerta por defecto",
          "body": "Cuando el destino está fuera del enlace y no existe ruta más específica, el equipo entrega el paquete al gateway. La puerta es el primer salto, no la dirección final del paquete.",
          "application": "Antes de elegir el gateway, el host consulta sus rutas. Si el destino está en la red directamente conectada, puede entregarlo al vecino local. Así se explica que funcione la impresora local pese a una puerta incorrecta."
        },
        {
          "id": "T04-021",
          "title": "Dirección IPv6 de enlace local",
          "body": "El prefijo fe80::/10 identifica direcciones que sirven en el enlace local. Disponer únicamente de una permite comunicarse con vecinos adecuados, pero los routers no la reenvían para llegar a Internet.",
          "application": "Un equipo con varias interfaces puede encontrar direcciones de enlace local en cada una. Para identificar al vecino puede ser necesario indicar también por qué interfaz se debe enviar el tráfico."
        },
        {
          "id": "H-025",
          "title": "Puesto 192.168.40.50 con puerta .41.1",
          "body": "Con /24 el puesto pertenece a 192.168.40.0 y la puerta 192.168.41.1 pertenece a 192.168.41.0. Sin mecanismos especiales queda fuera del enlace directo. Que el DNS esté en 10.0.0.53 no es por sí solo un error: puede alcanzarse mediante una ruta válida.",
          "application": "Una forma de comprobarlo en papel es subrayar los tres primeros octetos. Con /24 deben coincidir para ser vecinos ordinarios de ese bloque. Subrayar solo 192.168 llevaría a pasar por alto la diferencia entre 40 y 41."
        },
        {
          "id": "H-026",
          "title": "Capacidad de una subred .128",
          "body": "La máscara 255.255.255.128 deja siete bits de host. Escribe las potencias de dos hasta 128 y resta dos valores reservados. Las 126 interfaces resultantes corresponden a una sola subred, no a las dos mitades combinadas.",
          "application": "En una subred que empiece en .0 las asignables son .1 a .126. En la que empieza en .128 son .129 a .254. El tamaño permanece igual aunque cambie el inicio del intervalo."
        },
        {
          "id": "H-027",
          "title": "Al menos veinte divisiones de /16",
          "body": "Busca la primera potencia de dos que alcance veinte. Dieciséis es insuficiente y treinta y dos exige cinco bits. Súmalos al prefijo original: /21 o 255.255.248.0. Tomar seis bits también daría suficientes redes, pero cada una sería menor.",
          "application": "Calcula también lo que queda. Un /21 deja once bits libres, 2048 direcciones por subred y 2046 hosts convencionales. Así compruebas a la vez cuántas redes produces y cuánto espacio conserva cada una."
        },
        {
          "id": "H-028",
          "title": "AND para aislar el prefijo",
          "body": "Con máscara binaria 11110000 y octeto 11001000, AND produce 11000000. Los cuatro primeros bits se conservan y los últimos se anulan. Esa propiedad explica por qué se utiliza para hallar la red y no OR o XOR.",
          "application": "Convierte ahora 11000000 a decimal. Los dos primeros bits valen 128 y 64, de modo que la red empieza en 192 en ese octeto. La máscara 11110000 equivale a 240 y los bloques avanzan de 16 en 16."
        },
        {
          "id": "TEI-2023-015",
          "title": "Validar una puerta de enlace",
          "body": "Aplica la máscara a la dirección de la NIC y a la del gateway. Si los prefijos resultantes difieren, la puerta ordinaria no es un vecino directamente alcanzable. La configuración propuesta falla antes de encaminar hacia la red remota.",
          "application": "Si la tarjeta fuese 10.1.2.10/24 y la puerta 10.1.3.1, los prefijos serían 10.1.2.0 y 10.1.3.0. Aunque ambos sean privados, eso no los sitúa en el mismo enlace lógico."
        },
        {
          "id": "TEI-2023-033",
          "title": "Hosts de 255.255.255.128",
          "body": "El último octeto 128 añade un bit de red a los 24 anteriores. Quedan siete bits para hosts, con 128 combinaciones. Al excluir red y difusión resultan 126 asignables en el supuesto convencional.",
          "application": "Si se pregunta por direcciones totales, responde 128. Si se pregunta por equipos asignables, resta las dos reservadas. La diferencia está en la unidad que pide el enunciado."
        },
        {
          "id": "TEI-2023-077",
          "title": "El intervalo privado 172",
          "body": "172.16.0.0/12 abarca desde 172.16.0.0 hasta 172.31.255.255. No todo lo que empiece por 172 es privado. Examina también el segundo octeto para decidir si una dirección cae dentro.",
          "application": "Comprueba los bordes. 172.15.255.255 queda antes del intervalo y 172.32.0.0 queda después. Saber reconocer los límites evita memorizar únicamente un ejemplo como 172.16.0.1."
        },
        {
          "id": "TEI-2023-092",
          "title": "Una dirección fuera de los bloques privados",
          "body": "192.255.33.128 no pertenece a 192.168.0.0/16 ni a los otros bloques privados. En el supuesto es la alternativa de direccionamiento público. Ser pública como dirección no garantiza que responda a conexiones desde Internet.",
          "application": "Evita decidir por el último octeto .128. Puede ser una dirección de red bajo cierta máscara o una dirección de host bajo otra. La clasificación pública o privada y la función dentro del bloque son preguntas independientes."
        },
        {
          "id": "TEI-2025-009",
          "title": "El bloque privado que empieza por 10",
          "body": "10.0.0.0/8 fija el primer octeto y deja variar los otros tres. Su último valor es 10.255.255.255. Muchas redes internas pueden utilizarlo a la vez porque no se anuncia globalmente como espacio público.",
          "application": "Si una sede usa 10.4.0.0/16 y otra 10.5.0.0/16, ambas caben en el bloque privado y son subredes distintas. Su comunicación aún necesita rutas."
        },
        {
          "id": "TEI-2025-028",
          "title": "Contar bits desde hexadecimal",
          "body": "Una IPv6 completa tiene ocho grupos de cuatro dígitos hexadecimales. Cada dígito representa cuatro bits. Ocho por cuatro por cuatro da 128, incluso cuando la notación abreviada omite ceros.",
          "application": "Con ocho bits puedes representar un octeto decimal. IPv6 equivale a dieciséis octetos. Si se pide longitud en bytes, 16 es correcto. Si se pide longitud en bits, multiplica por ocho."
        },
        {
          "id": "TEI-2025-033",
          "title": "Loopback IPv6",
          "body": "::1/128 identifica al propio equipo y el prefijo /128 designa esa única dirección. Probar un servicio sobre loopback verifica el camino local y no la comunicación por cable con otro puesto.",
          "application": "Una aplicación que escucha únicamente en ::1 puede aceptar conexiones desde el propio servidor y resultar inaccesible desde otro equipo. Comprueba la dirección de escucha antes de investigar el enlace físico."
        },
        {
          "id": "TEI-2025-045",
          "title": "Clase histórica y dirección pública",
          "body": "201.55.23.147 encaja en el intervalo histórico de clase C y queda fuera de los bloques privados. La clasificación por clases sirve para entender el enunciado antiguo. Para calcular la red actual usa siempre el prefijo configurado. En la antigua clase C el primer octeto se situaba entre 192 y 223. El 201 del ejemplo cae dentro de ese intervalo.",
          "application": "Para descartar un distractor como 192.168.1.10, comprueba primero si está reservado para uso privado. Que también encaje en la antigua clase C no satisface por sí solo las dos condiciones."
        },
        {
          "id": "TEI-P2025-013",
          "title": "Subdividir desde /16",
          "body": "Desde /16, añadir cinco bits da 32 subredes iguales. El nuevo prefijo /21 se representa con 255.255.248.0. En el tercer octeto los bloques empiezan de ocho en ocho porque 256 menos 248 es ocho.",
          "application": "En 172.20.0.0/16, las dos primeras redes /21 serían 172.20.0.0 y 172.20.8.0. La primera termina en 172.20.7.255. Ese límite se obtiene restando una dirección al inicio de la siguiente."
        },
        {
          "id": "TEI-2020-006",
          "title": "Gateway mal situado en la segunda configuración",
          "body": "Para salir de su subred el puesto debe poder enviar la primera trama al gateway. Si el gateway configurado pertenece a otra subred sin ruta especial, esa primera entrega ya falla. Una dirección DNS remota sí puede ser válida si existe encaminamiento.",
          "application": "Para comprobarlo sin memorizar rangos compara dirección AND máscara en ambos extremos. Si no coincide y el enunciado excluye rutas especiales, el siguiente salto ordinario está mal elegido."
        },
        {
          "id": "TEI-2020-017",
          "title": "Obtener la red bit a bit",
          "body": "AND entre dirección y máscara conserva un bit solo si ambos son uno. Como los bits de host de la máscara valen cero, quedan eliminados del resultado. Así se obtiene el identificador de red.",
          "application": "Prueba con el último octeto 200, que en binario es 11001000. Al aplicar 10000000 queda 10000000, es decir 128. Se obtiene el comienzo del bloque /25 superior."
        },
        {
          "id": "TEI-2020-018",
          "title": "Dos bloques de 128 direcciones",
          "body": "Al dividir un /24 en dos /25 obtienes los bloques .0–.127 y .128–.255. Cada uno aporta 126 direcciones asignables tras reservar sus extremos. Si te piden el total de hosts en ambos bloques, el resultado es 252. Restar solo dos direcciones al conjunto completo daría 254 y contaría dos reservas internas como hosts."
        },
        {
          "id": "TEI-2020-036",
          "title": "Expresar una clase C sin subdividir",
          "body": "En el supuesto histórico 192.168.1.0 conserva 24 bits de red. Escríbelo 192.168.1.0/24 y la máscara será 255.255.255.0. El sufijo informa del tamaño del bloque, no de una dirección concreta de equipo.",
          "application": "Si divides esa red en dos /25, cada mitad tendrá 128 direcciones. El prefijo aumenta una unidad porque se ha tomado un bit que antes podía variar dentro del host."
        },
        {
          "id": "TEI-2020-039",
          "title": "Comparar versiones de IP",
          "body": "IPv4 emplea 32 bits e IPv6 128. Que IPv6 tenga cuatro veces más bits no significa que solo tenga cuatro veces más combinaciones. Cada bit adicional duplica el espacio de direcciones posible.",
          "application": "La notación IPv6 puede ocultar muchos ceros. Cuenta posiciones binarias o reconstruye los ocho grupos antes de comparar longitudes. Medir caracteres de la cadena abreviada daría un resultado dependiente de la escritura."
        },
        {
          "id": "TEI-P2020-003",
          "title": "Ubicar el host .200 en su bloque",
          "body": "En 192.168.30.200/25, doscientos cae entre 128 y 255. La red es 192.168.30.128, la difusión es 192.168.30.255 y los hosts de ese bloque pueden ocupar .129–.254. El resultado identifica el bloque del propio equipo y permite decidir si el destino .100 necesitaría una ruta."
        },
        {
          "id": "TEI-P2020-005",
          "title": "Doce subredes del mayor tamaño",
          "body": "Desde /24, tres bits dan ocho subredes y no alcanzan doce. Cuatro dan dieciséis y dejan el máximo número de bits de host que satisface el encargo. El resultado es /28, equivalente a 255.255.255.240. Cada bloque contiene 16 direcciones y avanza 16 posiciones en el último octeto.",
          "application": "Los inicios del último octeto serán .0, .16, .32 y así hasta .240. Quedan cuatro bits de host, dieciséis direcciones totales y catorce asignables por subred convencional."
        },
        {
          "id": "TEI-P2020-009",
          "title": "Impresora y PC separados por /25",
          "body": "La impresora .20 pertenece a la red .0/25 y el PC .140 a .128/25. Aunque compartan los tres primeros octetos, la máscara usa un bit más. Para intercambiar paquetes entre ambas redes necesitan encaminamiento.",
          "application": "Una solución de diseño puede ser encaminarlas o revisar si deberían pertenecer al mismo bloque. Antes de proponer cambios distingue un problema de máscara del caso legítimo de dos redes que requieren un router."
        },
        {
          "id": "TEI-2011-016",
          "title": "Equivalencia de loopback",
          "body": "127.0.0.1 en IPv4 y ::1 en IPv6 apuntan al propio host. Si el servicio responde ahí pero no desde otro equipo, revisa la dirección de escucha, permisos y red externa al proceso local.",
          "application": "No confundas retorno local con enlace local. ::1 vuelve al propio equipo. Una dirección fe80:: puede identificar a otro vecino de la misma interfaz y necesita contexto de enlace."
        },
        {
          "id": "TEI-2007-021",
          "title": "La máscara como filtro binario",
          "body": "Para hallar la red aplica AND en cada posición. Un uno de máscara deja pasar el bit original y un cero lo apaga. OR no sirve porque impondría unos incluso donde la dirección tenía ceros.",
          "application": "Escribe la tabla mental de AND. Solo 1 con 1 produce 1. Si la máscara vale cero, tanto cero como uno dan cero. Si vale uno, el resultado reproduce el bit original de la dirección."
        },
        {
          "id": "TEI-2007-036",
          "title": "Convertir /21 a decimal",
          "body": "Los dos primeros octetos aportan 16 unos. Faltan cinco, que en el tercero valen 128 + 64 + 32 + 16 + 8 = 248. El cuarto queda a cero: 255.255.248.0.",
          "application": "Comprueba el resultado con el salto de red. 256 − 248 = 8 en el tercer octeto. Quedan once bits de host y por tanto 2048 direcciones en cada bloque."
        }
      ],
      "intro": "En IPv4 escribe primero el prefijo y calcula cuántos de los 32 bits quedan libres. Con esos bits obtienes el tamaño del bloque. Localiza después sus extremos y solo entonces cuenta las direcciones asignables."
    },
    {
      "title": "Rutas, segmentación y diagnóstico",
      "notes": [
        {
          "id": "T04-013",
          "title": "Resolver nombres",
          "body": "DNS responde preguntas sobre nombres mediante tipos de registro. Un fallo de resolución puede impedir abrir un servicio por nombre aunque la red permita llegar a su dirección IP. Aísla ambas funciones al diagnosticar.",
          "application": "Una consulta A pide IPv4, una AAAA pide IPv6 y una MX pregunta por correo. Una respuesta vacía para un tipo concreto no demuestra por sí sola que el nombre carezca de cualquier registro."
        },
        {
          "id": "T04-014",
          "title": "Obtener configuración automáticamente",
          "body": "DHCP puede proporcionar dirección, máscara, puerta y servidores DNS. Sus concesiones tienen vigencia. Recibir una dirección demuestra que se completó parte de la configuración, no que todas las rutas externas funcionen.",
          "application": "En DHCPv4, la negociación inicial típica sigue descubrimiento, oferta, solicitud y confirmación. Múltiples clientes pueden reutilizar direcciones en momentos distintos gracias al plazo de concesión."
        },
        {
          "id": "T04-015",
          "title": "Traducir direcciones",
          "body": "NAT cambia direcciones entre ámbitos de red. Cuando varios equipos comparten una IPv4 pública suele intervenir también traducción de puertos. Esa traducción no sustituye una política explícita de filtrado de tráfico.",
          "application": "Imagina dos equipos que abren conexiones al mismo servidor web. La traducción con puertos conserva asociaciones para devolver cada respuesta al equipo adecuado. Piensa en una tabla que distingue conversaciones simultáneas."
        },
        {
          "id": "T04-016",
          "title": "Dividir dominios de difusión",
          "body": "Una VLAN crea una separación lógica de capa 2. Una trama de difusión queda dentro del dominio correspondiente. Para llegar a otra VLAN hace falta encaminamiento aunque todos los puertos pertenezcan al mismo switch.",
          "application": "Un puerto de acceso puede conectar un puesto a una VLAN. Un troncal transporta varias entre equipos de red. Para decidir qué dispositivos reciben una difusión sigue la pertenencia lógica de los puertos."
        },
        {
          "id": "T04-018",
          "title": "Filtrar con reglas",
          "body": "Un cortafuegos aplica decisiones de permitir o bloquear según criterios como origen, destino, servicio y estado. Su función difiere de asignar direcciones y de resolver nombres. Un fallo de conexión puede ser una denegación intencionada.",
          "application": "Si funciona la web y falla un servicio concreto del mismo servidor, revisa por separado su puerto y las reglas aplicables. Poder llegar a una aplicación no garantiza que estén permitidas todas."
        },
        {
          "id": "T04-020",
          "title": "Herramientas de diagnóstico Windows",
          "body": "Utiliza ipconfig para parámetros locales, ping para respuestas de eco, tracert para el camino observable y nslookup para DNS. Escoge la herramienta que pone a prueba la hipótesis concreta en vez de interpretar todas como pruebas idénticas.",
          "application": "Si nslookup devuelve la dirección correcta y ping no recibe respuesta, aún podría funcionar HTTP. Algunos equipos filtran eco ICMP. Prueba la operación de aplicación antes de concluir que el servidor está caído."
        },
        {
          "id": "H-003",
          "title": "Investigar qué responde DNS",
          "body": "nslookup consulta registros y permite observar qué dirección devuelve un resolvedor. Si la aplicación usa un destino antiguo, compara esa respuesta con la caché y la configuración local. Un ping por IP no responde a la pregunta sobre el nombre.",
          "application": "Anota servidor consultado, tipo de registro y respuesta. Si un resolvedor interno conoce el nombre y otro externo no, puedes explicar por qué un puesto navega y al mismo tiempo falla al localizar un servicio corporativo."
        },
        {
          "id": "H-037",
          "title": "Comprobar si el vaciado de DNS resolvió la incidencia",
          "body": "Tras limpiar la caché con ipconfig /flushdns, vuelve a solicitar el mismo nombre desde la aplicación afectada. Si el resolvedor devuelve la dirección actual pero la aplicación sigue usando la anterior, comprueba si esta mantiene su propia caché o usa otra fuente de resolución."
        },
        {
          "id": "TEI-2023-074",
          "title": "Asignación dinámica de red",
          "body": "DHCP permite que el cliente obtenga una concesión sin introducir manualmente todos los parámetros. Puede incluir DNS y puerta de enlace. Recibir una concesión no confirma que el DNS publicado sea el correcto para el dominio interno.",
          "application": "El servidor puede asignar de manera recurrente una dirección reservada a un cliente. Recibir habitualmente la misma IP no demuestra que esté configurada a mano en el puesto."
        },
        {
          "id": "TEI-2023-081",
          "title": "Reconocer protocolos de encaminamiento",
          "body": "BGP, OSPF y RIP son ejemplos reales de intercambio o cálculo de rutas. ABB es la denominación distractora en el supuesto. Para distinguir opciones fíjate en qué protocolo anuncia destinos o calcula caminos.",
          "application": "Un protocolo de encaminamiento informa al router para que construya rutas. El reenvío de un paquete concreto consulta después la tabla resultante. Son dos momentos distintos del funcionamiento de la red."
        },
        {
          "id": "TEI-2025-032",
          "title": "Supervisión mediante SNMP",
          "body": "Simple Network Management Protocol permite consultar variables y recibir notificaciones de dispositivos gestionados. Un sistema de monitorización puede seguir el estado de interfaces. SNMP no elige por esa función el siguiente salto de los paquetes.",
          "application": "Por ejemplo, un gestor puede consultar contadores de errores de una interfaz y recibir un aviso de cambio de estado. La diferencia es quién inicia el intercambio, el gestor al consultar o el dispositivo al notificar."
        },
        {
          "id": "TEI-2025-035",
          "title": "BGP entre sistemas autónomos",
          "body": "Un sistema autónomo agrupa redes bajo una administración de encaminamiento. BGP anuncia prefijos y atributos entre ellos. Se usa para decidir qué rutas aceptar y anunciar de acuerdo con políticas.",
          "application": "Dos operadores pueden intercambiar anuncios sobre qué redes alcanzan. Sus políticas pueden preferir un camino por razones administrativas aunque otro parezca más corto. BGP incorpora esa posibilidad en sus atributos y decisiones."
        },
        {
          "id": "TEI-2025-043",
          "title": "Difusión frente a colisiones en un switch",
          "body": "Dos puertos de acceso en la misma VLAN comparten dominio de difusión. Cada enlace conmutado constituye un segmento separado. En dúplex completo no se producen colisiones Ethernet ordinarias. Compartir VLAN no convierte el switch en un hub.",
          "application": "Dibuja dos círculos pequeños, uno por enlace, dentro de otro que represente la VLAN. Los interiores ayudan a distinguir segmentos. El exterior indica hasta dónde puede llegar la difusión de capa 2."
        },
        {
          "id": "TEI-2025-054",
          "title": "Encaminamiento externo",
          "body": "BGP se clasifica como protocolo de encaminamiento exterior porque intercambia información entre sistemas autónomos. El adjetivo «exterior» describe la frontera administrativa, no que el router se encuentre físicamente fuera del edificio.",
          "application": "OSPF y RIP se estudian como protocolos interiores. BGP también mantiene sesiones internas para distribuir información BGP. Eso es compatible con su función como protocolo exterior entre sistemas autónomos."
        },
        {
          "id": "TEI-2025-070",
          "title": "La dirección que consulta un router",
          "body": "El router examina la dirección IP de destino para seleccionar una ruta en su tabla. Después construye la trama adecuada para alcanzar el vecino del siguiente enlace. La MAC de ese vecino y la IP final pueden identificar equipos distintos. Para enviar a una sede distante, la trama puede ir dirigida al router del edificio mientras el paquete sigue señalando al servidor remoto.",
          "application": "La dirección de origen puede intervenir en políticas o controles, pero el ejercicio de encaminamiento ordinario busca la dirección de destino. Lee también la máscara de cada entrada candidata."
        },
        {
          "id": "TEI-2025-076",
          "title": "Significado de una métrica",
          "body": "La métrica expresa un coste o preferencia según el protocolo y ayuda a elegir entre rutas comparables. No hay una única unidad universal: puede reflejar saltos u otros costes. Un prefijo más específico tiene prioridad en la búsqueda ordinaria.",
          "application": "Si compiten una ruta /24 y una /16 que cubren el mismo destino, se utiliza la /24 por especificidad. Comparar costes sin mirar antes la longitud de prefijo puede llevar a elegir la salida equivocada."
        },
        {
          "id": "TEI-2025-080",
          "title": "Tráfico sensible al tiempo",
          "body": "En videoconferencia importan latencia, variación del retardo y pérdida, además del caudal. QoS permite clasificar y priorizar tráfico cuando hay congestión. Priorizar no crea capacidad física adicional en el enlace.",
          "application": "Una copia de archivo puede tolerar esperar varios segundos. En una conversación, ese mismo retraso hace que los participantes se interrumpan. La utilidad del dato depende también de cuándo llega."
        },
        {
          "id": "TEI-P2025-005",
          "title": "Cable conectado y puesto sin intranet",
          "body": "Tras verificar el enlace, lee la configuración local con ipconfig. Una dirección o máscara incorrecta puede impedir tanto intranet como Internet. Esa observación aporta más que cambiar inmediatamente el navegador.",
          "application": "Si otros equipos de la sala tampoco funcionan, amplía el alcance a la infraestructura compartida. Si solo falla uno, compara su configuración con la de un vecino que sí funciona, respetando que cada host necesita su propia dirección."
        },
        {
          "id": "TEI-P2025-019",
          "title": "La tabla de R1 y el destino .131",
          "body": "La ruta 172.16.40.0/26 solo llega hasta .63. El destino 172.16.40.131 queda fuera, y las entradas para 172.16.41 y 172.16.42 tampoco coinciden. R1 utiliza entonces la ruta por defecto cuyo siguiente salto es R5.",
          "code": "172.16.40.0/26    R2\n172.16.41.0/26    R2\n172.16.42.0/26    R4\n0.0.0.0/0         R5",
          "application": "Cambia únicamente el destino a 172.16.40.30. Ahora sí entra en el bloque .0–.63 y usaría R2. La comparación demuestra que R5 actúa como salida de reserva cuando ninguna entrada más específica encaja."
        },
        {
          "id": "TEI-P2025-022",
          "title": "Contar enlaces en la malla",
          "body": "Con seis nodos centrales hay seis por cinco relaciones dirigidas, pero cada enlace físico se contaría dos veces. Divide entre dos para obtener 15. Las otras 24 estaciones aportan un enlace cada una: 15 + 24 = 39.",
          "application": "Otra forma de contar la malla sin duplicados consiste en sumar 5 + 4 + 3 + 2 + 1. Cada nodo central recibe además cuatro estaciones periféricas, porque 24 repartidas entre seis da cuatro."
        },
        {
          "id": "TEI-P2025-024",
          "title": "Un troncal hacia el router",
          "body": "Si el switch solo opera en capa 2, pasa las VLAN por un enlace troncal a un router que las distinga. Cada VLAN conserva su dominio y el router realiza el paso entre subredes. Un puerto de acceso ordinario transporta normalmente una sola VLAN.",
          "application": "El router puede representar cada VLAN con una subinterfaz y una dirección que actúa como puerta para los hosts de esa VLAN. Un solo enlace físico transporta así varios segmentos lógicos diferenciados."
        },
        {
          "id": "TEI-2020-021",
          "title": "Dónde configurar el paso entre VLAN",
          "body": "Un conmutador puramente de capa 2 delimita las VLAN, pero no encamina entre ellas. Necesita un router externo según el supuesto. Un switch multicapa sería otro equipo con otra capacidad.",
          "application": "Si dos equipos en VLAN distintas comparten switch, su cercanía física no une sus dominios. Cada uno necesita una ruta hacia el otro y las reglas de filtrado deben permitir esa comunicación."
        },
        {
          "id": "TEI-2011-011",
          "title": "Comprobar un puerto remoto",
          "body": "El cliente Telnet puede intentar abrir una conexión TCP al puerto indicado. Que conecte aporta evidencia de accesibilidad en ese puerto. No certifica por sí solo que la aplicación complete una operación ni que sus credenciales funcionen.",
          "application": "Para comprobar la aplicación completa busca además una respuesta válida de su propio protocolo. Una conexión aceptada y cerrada de inmediato acredita menos que recibir y validar la respuesta esperada."
        },
        {
          "id": "TEI-2011-046",
          "title": "Ruta por defecto clásica en Linux",
          "body": "Con net-tools, la orden route add default gw seguida de la puerta y la interfaz define el camino para destinos sin ruta mejor. Interpreta cada argumento y comprueba el nombre real de la interfaz, que puede variar entre sistemas.",
          "code": "route add default gw 192.168.45.1 eth0",
          "application": "En herramientas modernas puedes reconocer la idea en ip route add default via 192.168.45.1 dev eth0. El ejercicio usa la sintaxis histórica y presupone esa interfaz y un siguiente salto directamente alcanzable."
        },
        {
          "id": "TEI-2007-026",
          "title": "Estadísticas de NetBIOS",
          "body": "nbtstat muestra información de NetBIOS sobre TCP/IP, como nombres o sesiones según sus opciones. netstat es otra herramienta de conexiones y estadísticas generales. La b del nombre ayuda a reconocer el ámbito NetBIOS.",
          "application": "Si investigas una sesión TCP genérica, empieza por netstat. Si la incidencia menciona nombres NetBIOS o su caché, la información especializada de nbtstat pasa a ser pertinente."
        },
        {
          "id": "TEI-2007-030",
          "title": "Observar conexiones activas",
          "body": "netstat permite consultar extremos de conexiones y estados como escucha o conexión establecida según opciones. Si el equipo no muestra un puerto en escucha, comprueba que el servicio esté iniciado y ligado a la interfaz esperada.",
          "application": "Compara los extremos local y remoto para distinguir una sesión de cliente de un servicio que escucha localmente. Una instantánea puede perder conexiones muy breves. Relaciona la hora de consulta con la incidencia."
        },
        {
          "id": "TEI-2007-037",
          "title": "Rastrear saltos con tracert",
          "body": "tracert observa respuestas al incrementar el límite de saltos de las sondas. Permite ubicar hasta dónde llegan respuestas visibles. Un asterisco puede significar filtrado o falta de respuesta y no prueba por sí solo que ese router esté caído.",
          "application": "Si un salto intermedio no contesta pero los siguientes sí, el tráfico está llegando más lejos. Evita diagnosticar un corte en el primer asterisco sin mirar el resto de la salida."
        },
        {
          "id": "TEI-2007-082",
          "title": "Persistencia de una ruta en Windows",
          "body": "La opción -p de route add solicita guardar la ruta para después del reinicio. Una ruta correcta pero solo temporal puede explicar un fallo que reaparece tras arrancar. Verifica destino, máscara y gateway además de la persistencia.",
          "application": "El requisito decisivo es qué sucede tras reiniciar. Una ruta que funciona ahora demuestra conectividad actual. Solo la configuración persistente y su comprobación posterior acreditan que se recuperará tras el arranque."
        }
      ],
      "intro": "Si el destino es vecino, la entrega puede resolverse en el enlace. Si está en otra red, interviene una ruta. Distingue cómo se eligió el camino, qué tráfico se permite y qué observación demuestra que se llegó a cada etapa."
    }
  ],
  [
    {
      "title": "Qué ocurre al abrir una web",
      "notes": [
        {
          "id": "T05-001",
          "title": "Internet y la web",
          "body": "Internet es la infraestructura que conecta redes mediante protocolos comunes. La web es uno de los servicios que circulan por ella. El correo puede funcionar aunque un servidor web concreto esté caído.",
          "application": "Piensa en tres aplicaciones que comparten la misma conexión: un navegador, un cliente de correo y una terminal remota. Si falla solo una, investiga primero su servicio y protocolo antes de atribuirlo a toda la infraestructura."
        },
        {
          "id": "T05-002",
          "title": "El diálogo HTTP",
          "body": "Un cliente envía una petición que identifica recurso y operación. El servidor devuelve estado, cabeceras y, cuando corresponde, contenido. Leer la respuesta permite distinguir un recurso ausente de una conexión que nunca llegó a establecerse.",
          "application": "Una petición GET puede solicitar una imagen. La respuesta incluye un código, un tipo de contenido y, si procede, los bytes de la imagen. El navegador utiliza esas piezas para decidir qué mostrar."
        },
        {
          "id": "T05-003",
          "title": "Añadir TLS a HTTP",
          "body": "HTTPS protege confidencialidad e integridad del intercambio y permite verificar la identidad presentada. Aunque alguien observe el enlace, no debería poder leer o modificar inadvertidamente el contenido protegido.",
          "application": "Durante el establecimiento del canal se acuerdan claves para proteger los datos. Esa protección alcanza el extremo donde termina TLS. Si hay un intermediario autorizado que termina TLS, el trayecto posterior requiere su propia protección."
        },
        {
          "id": "T05-004",
          "title": "Interpretar el candado",
          "body": "El candado corresponde a una conexión protegida con el dominio validado. Un dominio parecido al auténtico puede tener su propio certificado legítimo. Antes de introducir credenciales, lee el nombre que aparece en la dirección.",
          "application": "Compara noticias.ejemplo.org con noticias.ejemplo.org.otro.example. Lee el nombre completo de derecha a izquierda para reconocer bajo qué dominio está cada host. Un prefijo familiar puede inducir a error."
        },
        {
          "id": "T05-010",
          "title": "Flujo fiable de TCP",
          "body": "TCP numera y confirma datos y reordena lo recibido para entregar un flujo de bytes. La aplicación no debe interpretar cada segmento como un mensaje independiente. Si la conexión se rompe, puede ser necesario reanudar el trabajo a nivel de aplicación.",
          "application": "Una llamada que envía cien bytes no obliga a recibirlos en una sola lectura. La aplicación delimita sus propios mensajes con longitudes o separadores. TCP se ocupa del orden del flujo."
        },
        {
          "id": "T05-011",
          "title": "Puerto habitual de HTTPS",
          "body": "Si la URL empieza por https y omite el puerto, se utiliza normalmente el 443. La presencia de ese número en una regla de red permite localizar el servicio esperado, aunque se sigue necesitando validar TLS.",
          "application": "En https://ejemplo.org:8443 el número explícito sustituye al predeterminado. Una regla que permita únicamente 443 podría bloquear esa URL aun cuando ambas utilicen HTTPS."
        },
        {
          "id": "T05-020",
          "title": "Navegación segura en el puesto",
          "body": "Comprueba dominio, contexto del enlace y procedencia de las descargas. Mantén el software actualizado. Un enlace cifrado evita ciertas manipulaciones del tránsito, pero no valida las intenciones del remitente.",
          "application": "Si recibes un aviso de renovación de contraseña, entra desde el acceso corporativo habitual. Así verificas el estado de la cuenta por una vía independiente del enlace que originó la duda."
        },
        {
          "id": "TEI-2023-024",
          "title": "Contenido fuera de los buscadores",
          "body": "La web profunda comprende contenido no indexado por motores convencionales. Una intranet o una consulta tras autenticación pueden encajar. Que algo no aparezca en el buscador no implica por sí mismo ilegalidad ni uso de una red especial.",
          "application": "Un artículo consultable únicamente tras entrar en tu cuenta es un ejemplo cotidiano. La ausencia de indexación tampoco constituye una medida suficiente de confidencialidad. El acceso privado debe estar protegido por autorización."
        },
        {
          "id": "TEI-2023-041",
          "title": "Varios sitios en la misma IP",
          "body": "En HTTP/1.1 la cabecera Host indica el nombre solicitado. El servidor utiliza ese dato para seleccionar entre sitios virtuales que comparten dirección. Conectar a la IP sin el nombre correcto puede mostrar otro sitio.",
          "application": "Dos nombres DNS pueden resolver a la misma IP. Al recibir Host: radio.ejemplo.org, el servidor puede seleccionar la configuración de radio. Una petición con el nombre de archivo documental podría recibir una respuesta distinta desde esa misma IP."
        },
        {
          "id": "TEI-2023-044",
          "title": "Transferencia web protegida",
          "body": "HTTPS transporta las peticiones HTTP sobre una conexión protegida con TLS. Al elegirlo para enviar contenido sensible, comprueba el dominio y la validación del certificado. La protección cubre el trayecto hacia ese extremo.",
          "application": "El navegador comprueba el nombre solicitado y la confianza del certificado. Si esa comprobación falla, el usuario pierde una garantía esencial de con quién está intercambiando los datos."
        },
        {
          "id": "TEI-2023-071",
          "title": "Transporte orientado a conexión",
          "body": "TCP establece una relación entre extremos y mantiene estado para ordenar y retransmitir datos. UDP puede enviar datagramas sin establecer ese flujo. La elección depende de qué garantías necesita la aplicación.",
          "application": "Si dos mensajes llegan desordenados a través de un transporte que no garantiza secuencia, la aplicación deberá preverlo. TCP presenta los bytes en orden, aunque eso pueda retrasar la entrega mientras se recupera una pérdida."
        },
        {
          "id": "TEI-2023-075",
          "title": "HTTP al omitir el puerto",
          "body": "Para una URL http, el puerto convencional es 80. Si el servidor escucha en otro, debe indicarse o existir un intermediario apropiado. La dirección IP identifica el host y el puerto orienta al servicio.",
          "application": "Cuando aparece http://ejemplo.org/inicio, inicio forma parte de la ruta. Para especificar el puerto se coloca tras el host y dos puntos, antes de la barra de la ruta."
        },
        {
          "id": "TEI-2025-026",
          "title": "Puerto estándar frente a obligación",
          "body": "El 80 es el puerto estándar de HTTP en el supuesto. Puede haber un servidor HTTP en 8080 si el cliente lo especifica. La pregunta sobre el valor por defecto no afirma que otros números estén prohibidos.",
          "application": "Si una aplicación escucha en 8080 y pruebas solo el 80, un fallo no demuestra que el servidor esté apagado. Comprueba el destino exacto de la URL y el puerto configurado."
        },
        {
          "id": "TEI-2025-060",
          "title": "El puerto del esquema https",
          "body": "El navegador utiliza 443 como destino por defecto de HTTPS. Esta asociación ayuda a interpretar una URL sin número explícito. La validación del certificado sigue siendo una decisión aparte de llegar al puerto.",
          "application": "Un servicio podría aceptar una conexión TCP en 443 y presentar un certificado caducado. El camino de transporte funciona, pero la validación segura todavía falla. Son fases sucesivas."
        },
        {
          "id": "TEI-2020-023",
          "title": "HTTPS en el modelo OSI",
          "body": "El significado de una petición web y su respuesta pertenece a aplicación. El nombre HTTPS indica que HTTP va protegido. Esa protección no convierte a HTTP en protocolo de capa de red.",
          "application": "Para reconocerlo mira el significado de los datos. Solicitar una página, interpretar un estado 404 y elegir el tipo de contenido son acciones del protocolo de aplicación. IP solo se ocupa del paquete que viaja hacia el destino."
        },
        {
          "id": "TEI-2020-026",
          "title": "Comprobación en UDP",
          "body": "La suma de comprobación de UDP permite detectar corrupción en el datagrama bajo las reglas aplicables a la versión IP. Detectar un error no significa repararlo, ordenar entregas ni retransmitir automáticamente como haría TCP.",
          "application": "Imagina dos datagramas consecutivos y que uno nunca llega. La suma del que sí llegó puede ser correcta. Detectar alteraciones de un datagrama recibido y advertir la ausencia de otro son problemas diferentes."
        },
        {
          "id": "TEI-2011-031",
          "title": "URL canónica",
          "body": "Un enlace rel=\"canonical\" señala al buscador la versión preferida de páginas con contenidos equivalentes. Es una indicación para la indexación. No redirige necesariamente al visitante ni equivale a bloquear el acceso.",
          "code": "<link rel=\"canonical\" href=\"https://example.org/noticia\">",
          "application": "Una noticia puede estar accesible con parámetros de campaña y sin ellos. La referencia canónica puede apuntar a la URL limpia para agrupar señales sobre una versión preferida."
        },
        {
          "id": "TEI-2011-052",
          "title": "Familia de estados 5xx",
          "body": "Un 500 indica error interno y un 503 que el servicio no está disponible en ese momento. Ambos pertenecen a la familia de fallos del servidor al atender la petición. El código aporta una categoría, no la causa técnica exacta.",
          "application": "Si todos los usuarios reciben un 503 al mismo tiempo, revisa servicio y dependencias. Si uno recibe un 404 al abrir un enlace antiguo, empieza por el recurso solicitado. La comparación acota la investigación."
        }
      ],
      "intro": "Al abrir una URL, el navegador identifica un destino, establece la comunicación y pide un recurso. Un error antes de recibir respuesta y un código de estado enviado por el servidor se investigan en etapas distintas."
    },
    {
      "title": "Nombres, correo y servicios de aplicación",
      "notes": [
        {
          "id": "T05-005",
          "title": "Transportar correo",
          "body": "SMTP transmite mensajes hacia su destino o al siguiente servidor de correo. Se parece al servicio de reparto de una carta. Leer las carpetas que ya contiene tu buzón es una operación posterior y utiliza otros protocolos.",
          "application": "Cuando pulsas enviar, tu cliente puede entregar el mensaje a un servidor de envío autenticado. Después interviene la transferencia entre servidores. Son etapas diferentes y pueden utilizar puertos distintos."
        },
        {
          "id": "T05-006",
          "title": "Sincronizar un buzón",
          "body": "IMAP mantiene en el servidor mensajes, carpetas y estados. Marcar un mensaje como leído desde el portátil permite que el teléfono refleje ese estado. Esa coordinación explica su utilidad con varios clientes.",
          "application": "Si archivas una noticia desde el teléfono, otro cliente conectado al mismo buzón puede ver el cambio de carpeta. La sincronización requiere que el cliente vuelva a comunicarse con el servidor."
        },
        {
          "id": "T05-007",
          "title": "Descarga mediante POP3",
          "body": "POP3 recupera mensajes hacia el cliente. Puede configurarse para dejar copias en el servidor. Su modelo se centra en la descarga y no ofrece la misma gestión sincronizada de carpetas que IMAP.",
          "application": "Si un cliente descarga y elimina del servidor, el siguiente dispositivo podría encontrar el buzón vacío. Revisa la política de conservación antes de interpretar esa ausencia como un fallo de reparto."
        },
        {
          "id": "T05-008",
          "title": "El registro MX",
          "body": "Para entregar un correo, el emisor necesita saber qué servidores aceptan mensajes del dominio de destino. El registro MX publica esa información y prioridades. El servidor de correo puede ser distinto del que aloja la web.",
          "application": "El registro MX indica un nombre de servidor. Después hace falta resolver ese nombre a una dirección. Entre valores de preferencia MX diferentes se intenta normalmente primero el de menor número."
        },
        {
          "id": "T05-009",
          "title": "El registro A",
          "body": "Una consulta A devuelve direcciones IPv4 asociadas a un nombre. Si la aplicación necesita IPv6, debe consultar AAAA. Un nombre puede tener más de una dirección y el tipo de respuesta depende de la pregunta. Por ejemplo, una entrada A puede asociar estudio.ejemplo con 192.0.2.8.",
          "application": "Por ejemplo, si una web ofrece A y AAAA y el acceso falla solo por IPv6, compara ambos caminos. El registro correcto puede coexistir con un problema de ruta de una de las familias."
        },
        {
          "id": "T05-012",
          "title": "Puerto habitual de SSH",
          "body": "El servicio SSH escucha convencionalmente en el puerto TCP 22. Un administrador puede configurar otro. Al describir una incidencia anota el puerto efectivo para que la prueba se dirija al servicio real.",
          "application": "En un diagnóstico distingue «conexión rechazada» de «autenticación rechazada». El segundo mensaje normalmente implica que ya se alcanzó el servicio y se llegó a la fase de identidad."
        },
        {
          "id": "T05-013",
          "title": "Credenciales en FTP clásico",
          "body": "FTP sin protección puede enviar usuario, contraseña y datos en claro. Una red interna no convierte automáticamente el canal en confidencial. Para información sensible elige un mecanismo de transferencia protegido y autorizado.",
          "application": "Una contraseña bien elegida puede quedar expuesta si el protocolo la transmite en claro. La fortaleza del secreto y la protección del canal resuelven riesgos distintos."
        },
        {
          "id": "T05-014",
          "title": "SFTP sobre SSH",
          "body": "SFTP realiza operaciones de archivos mediante el transporte seguro de SSH. FTPS usa FTP con TLS. Los nombres se parecen, pero los clientes, la negociación y los requisitos del servidor son diferentes.",
          "application": "Para elegir el cliente de transferencia lee el protocolo exigido por el servidor. Cambiar únicamente el puerto de un cliente FTP no hace que entienda SSH."
        },
        {
          "id": "T05-019",
          "title": "Funciona por IP, falla por nombre",
          "body": "Si varias conexiones por IP funcionan, examina los registros del nombre afectado y el DNS consultado. La prueba acota la investigación sin afirmar que toda la red esté sana. Un servicio puede además depender del nombre para seleccionar el sitio correcto.",
          "application": "Anota qué nombre se consultó, a qué servidor y qué respuesta llegó. Un nombre inexistente, una consulta agotada por tiempo y una dirección desactualizada orientan hacia causas diferentes."
        },
        {
          "id": "H-034",
          "title": "Un TTL de ciento veinte segundos",
          "body": "Al guardar el registro empieza a descontarse su vigencia local. Si se obtuvo a las 10:00, el plazo ordinario llega a las 10:02. Otra consulta al mismo caché a los treinta segundos no reinicia automáticamente los dos minutos.",
          "application": "Si la autoridad cambia el dato a las 10:01, ese cliente puede seguir viendo el antiguo hasta agotar los sesenta segundos restantes. Otros clientes que aún no lo tenían podrían recibir antes el valor nuevo."
        },
        {
          "id": "TEI-2023-010",
          "title": "Nombres de protocolos de correo",
          "body": "SMTP se usa para envío y transferencia, e IMAP y POP3 para acceder al buzón. HLTP es la alternativa ajena a esos protocolos. La hache de HTTP tampoco transforma un servicio web en protocolo de correo aunque uses webmail.",
          "application": "Al usar correo desde el navegador, HTTP comunica navegador y webmail. La plataforma puede utilizar protocolos de correo en otros tramos. Identifica siempre entre qué dos participantes se está intercambiando información."
        },
        {
          "id": "TEI-2023-017",
          "title": "Publicar servicios con UDDI",
          "body": "UDDI se diseñó como registro para publicar y descubrir información sobre servicios web. Una vez encontrado el servicio, su descripción de interfaz puede especificar cómo llamarlo. Registrar y ejecutar la operación son pasos distintos.",
          "application": "Piensa en tres preguntas sucesivas. ¿Dónde encuentro el servicio? El registro ayuda a descubrirlo. ¿Cómo debo llamarlo? Su contrato lo describe. ¿Qué resultado da? Para saberlo ya hay que invocar la operación."
        },
        {
          "id": "TEI-2023-037",
          "title": "Acceso remoto a la consola",
          "body": "SSH permite abrir una sesión de terminal protegida en un host remoto. Es adecuado para administrar mediante órdenes. Deben verificarse la identidad del servidor y la autorización de la cuenta.",
          "application": "Para leer registros mediante órdenes basta una terminal. Si la tarea exige manejar una ventana remota, comprueba qué servicio de escritorio ofrece el sistema. La palabra «remoto» por sí sola no identifica un protocolo."
        },
        {
          "id": "TEI-2023-053",
          "title": "Conversación en tiempo real",
          "body": "IRC permite intercambiar mensajes en canales o conversaciones privadas mediante servidores. Se diferencia del correo por el modelo de conversación en tiempo real y del HTTP básico por el protocolo que organiza los mensajes.",
          "application": "Un usuario entra en un canal y recibe mensajes de sus participantes conectados. La existencia de clientes IRC con interfaz web no cambia el protocolo utilizado por el servicio IRC en su propio tramo."
        },
        {
          "id": "TEI-2025-062",
          "title": "Duración de una entrada DNS",
          "body": "Un registro almacenado con TTL 60 puede conservarse normalmente 60 segundos desde su obtención: un minuto. No confundas TTL con el tiempo que tarda la respuesta en viajar ni con el plazo de registro de un dominio.",
          "application": "Si se consulta la caché veinte segundos después, quedan unos cuarenta segundos de vigencia original. No vuelvas a contar sesenta desde cada lectura intermedia."
        },
        {
          "id": "TEI-2007-022",
          "title": "Puerto de transferencia SMTP",
          "body": "Para intercambio SMTP entre servidores el puerto habitual es 25. La entrega de correo por un usuario autenticado puede usar otros puertos según el servicio. Identifica si el supuesto pregunta por transferencia o por envío del cliente.",
          "application": "La asociación clásica de examen es SMTP entre servidores y 25. Para presentación autenticada de mensajes es habitual el 587. Leer quién envía a quién evita confundir las dos etapas."
        },
        {
          "id": "TEI-2007-035",
          "title": "Cinco servicios en su orden",
          "body": "En el orden Telnet, FTP de control, HTTP, POP3 y SMTP, los valores convencionales son 23, 21, 80, 110 y 25. Asocia cada cifra a su función para no confundir el canal de control FTP con una transferencia de datos.",
          "application": "Agrúpalos por función para reconstruir el orden. Terminal 23, control de archivos 21, página web 80, recogida de correo 110 y transferencia de correo 25. El último par distingue recepción del buzón y reparto."
        },
        {
          "id": "TEI-2007-040",
          "title": "Desarrollar las siglas DNS",
          "body": "Domain Name System es un sistema distribuido de nombres y registros. Resuelve mucho más que direcciones de páginas: también publica destinos de correo y datos de servicios. Traduce «sistema de nombres» antes de elegir su función.",
          "application": "Una consulta DNS puede completarse desde una caché sin preguntar de nuevo al servidor autoritativo. Esa distribución explica por qué dos clientes pueden ver temporalmente valores distintos después de un cambio."
        },
        {
          "id": "TEI-2007-081",
          "title": "Automatizar el cliente FTP clásico",
          "body": "En el cliente Windows ftp -s:archivo servidor lee órdenes del archivo indicado y conecta al host. La s selecciona un guion de órdenes. El uso de un guion no cifra la sesión y obliga a cuidar cualquier secreto que pudiera contener.",
          "application": "El archivo contiene órdenes que el cliente interpreta en secuencia. Si falla una transferencia, comprueba el resultado de la operación concreta. Haber abierto una sesión no demuestra que se haya copiado todo el contenido."
        }
      ],
      "intro": "Para entregar un correo hay que localizar el servidor, transferir el mensaje y permitir que el destinatario lo consulte. Usa ese recorrido para ordenar las siglas y los puertos que aparecen en las preguntas."
    },
    {
      "title": "Cómo se comprueba un certificado",
      "notes": [
        {
          "id": "T05-015",
          "title": "Identidad y clave pública",
          "body": "El emisor firma un certificado que vincula la identidad declarada con una clave pública. El navegador verifica esa vinculación mediante su cadena de confianza. Un certificado no contiene la clave privada que debe custodiar el titular.",
          "application": "La autoridad firma datos del certificado. Durante la conexión, el servidor demuestra que controla la clave correspondiente. Copiar el certificado público de una web no permite por sí solo reproducir esa demostración."
        },
        {
          "id": "T05-016",
          "title": "Error de nombre",
          "body": "Un certificado emitido para un dominio puede ser auténtico y estar vigente y, aun así, no servir para otro. Compara el nombre solicitado con los nombres DNS cubiertos antes de concluir que hay un fallo de red.",
          "application": "Imagina un certificado que incluye archivo.ejemplo.org y radio.ejemplo.org. Si visitas video.ejemplo.org, comprueba si existe otra entrada o comodín que lo cubra. El sufijo común no es prueba suficiente."
        },
        {
          "id": "T05-017",
          "title": "Aviso de caducidad",
          "body": "Primero comprueba el reloj local, que participa en la validación temporal. Revisa después las fechas y la cadena del certificado. Omitir rutinariamente el aviso elimina precisamente la comprobación que detectó el problema.",
          "application": "Si solo falla un puesto, compara su fecha con la de otro equipo fiable. Si falla en varios a la vez, revisa el vencimiento del certificado y los certificados intermedios presentados."
        },
        {
          "id": "T05-018",
          "title": "Custodia de la clave privada",
          "body": "El certificado público se distribuye a los clientes. La clave privada permite demostrar el control de la identidad y debe mantenerse restringida. Si se divulga, cambiar el archivo público de sitio no restablece esa confianza.",
          "application": "Una rotación tras compromiso requiere generar nuevas claves, sustituir el certificado asociado y tramitar la revocación cuando proceda. Emitir otro certificado conservando el secreto divulgado dejaría abierta la misma debilidad."
        },
        {
          "id": "H-033",
          "title": "Nombres alternativos X.509",
          "body": "La extensión SAN, Subject Alternative Name, admite varias identidades DNS en un certificado. Cada conexión debe comprobar que el nombre solicitado esté cubierto. No confundas estas siglas con la red de almacenamiento SAN del tema 13.",
          "application": "Cuando un navegador avise de nombre incorrecto, compara el host escrito con cada identidad admitida. Una cadena de confianza válida y fechas correctas no compensan que ningún nombre corresponda a la URL solicitada."
        },
        {
          "id": "TEI-2025-023",
          "title": "Varios dominios en un certificado",
          "body": "Subject Alternative Name permite indicar los nombres DNS cubiertos por un certificado X.509. El cliente contrasta el nombre pedido con los admitidos. Compartir dirección IP no añade automáticamente todos esos dominios al certificado.",
          "application": "Un certificado podría incluir radio.ejemplo.org y video.ejemplo.org. Que ambos figuren en la lista no añade otro nombre como archivo.ejemplo.org. Comprueba cada coincidencia solicitada."
        }
      ],
      "intro": "Un certificado ayuda a responder con quién se ha establecido la conexión. Comprueba qué nombre solicitaste, quién respalda la clave presentada, durante qué fechas es válida y quién controla el secreto correspondiente."
    }
  ],
  [
    {
      "title": "Del síntoma a la prioridad",
      "notes": [
        {
          "id": "T06-001",
          "title": "Interrupción no prevista",
          "body": "Una incidencia es la degradación o pérdida inesperada de un servicio. La prioridad inicial es que vuelva a estar disponible. Investigar la causa definitiva puede continuar después en otro registro relacionado.",
          "application": "Si se pierde una pista de audio durante la emisión, el servicio está degradado aunque la imagen continúe. Recuperar la pista mediante una ruta alternativa puede resolver la urgencia sin explicar todavía el origen."
        },
        {
          "id": "T06-002",
          "title": "Solicitud habitual",
          "body": "Una petición de servicio sigue un procedimiento conocido, como solicitar acceso autorizado o instalar una herramienta del catálogo. No hace falta que haya una avería para abrirla y darle seguimiento.",
          "application": "Compara «necesito una impresora nueva» con «la impresora asignada dejó de responder». La primera frase solicita una prestación. La segunda describe una interrupción de una prestación existente."
        },
        {
          "id": "T06-003",
          "title": "La causa tras varios fallos",
          "body": "Un problema representa la causa real o potencial de incidencias. Si varias estaciones repiten el mismo error, vincular los casos ayuda a estimar alcance y comprobar hipótesis comunes.",
          "application": "La causa puede seguir siendo desconocida al abrir el problema. Relaciona horas, versiones y equipos afectados para comprobar si los casos comparten una dependencia o simplemente un mensaje parecido."
        },
        {
          "id": "T06-004",
          "title": "Modificar un servicio",
          "body": "Un cambio puede añadir, modificar o retirar algo que afecte al servicio. Valóralo incluso cuando se presenta como mejora. Una actualización beneficiosa puede interrumpir dependencias durante el despliegue.",
          "application": "Sustituir un componente de red puede restaurar un servicio y modificar al mismo tiempo su configuración. Registra el cambio y enlázalo con la incidencia que lo motivó para mantener el historial."
        },
        {
          "id": "T06-005",
          "title": "Instalar software aprobado",
          "body": "Cuando el usuario pide una aplicación ya autorizada y no hay servicio degradado, tramita una petición. Comprueba requisitos, licencia y destinatario según el catálogo antes de instalar.",
          "application": "Si esa misma aplicación ya estaba instalada y ha dejado de abrirse, cambia la clasificación. El objetivo pasa a ser recuperar una función que antes estaba disponible."
        },
        {
          "id": "T06-006",
          "title": "Incidencias que vuelven",
          "body": "Restaurar repetidamente cada puesto deja sin resolver la causa compartida. Registra relaciones entre incidencias y abre investigación del problema. Su resultado puede justificar un cambio planificado.",
          "application": "Cuenta también los casos que no se repiten tras la corrección. Una tendencia descendente durante un periodo representativo aporta más evidencia que un único reinicio satisfactorio."
        },
        {
          "id": "T06-007",
          "title": "Identificador de ticket",
          "body": "Un identificador estable enlaza comunicaciones, pruebas y decisiones aunque cambie el técnico asignado. Dos incidencias con títulos parecidos pueden pertenecer a equipos y momentos distintos.",
          "application": "Imagina dos fallos llamados «audio bajo». Al citar sus números puedes asociar al correcto la captura del mezclador y evitar cerrar por error el que sigue pendiente."
        },
        {
          "id": "T06-008",
          "title": "Información de apertura",
          "body": "Registra servicio afectado, síntomas observables, inicio, alcance y contacto necesario. «Todo va mal» no permite contrastar el fallo. «Dos puestos pierden audio desde las 14:08» ya delimita una investigación.",
          "application": "Añade una comparación cuando sea posible. Saber que el mismo archivo se escucha bien en otra sala ayuda a separar un problema del material de uno del puesto."
        },
        {
          "id": "T06-009",
          "title": "Prioridad operativa",
          "body": "Combina impacto y urgencia. Una avería extensa con alternativa hasta mañana puede exigir menos inmediatez que la pérdida de la única salida de emisión en el minuto previo al directo.",
          "application": "Impacto pregunta qué consecuencias tiene el fallo. Urgencia pregunta cuánto puede esperar la intervención. La matriz de la organización combina ambos criterios para asignar prioridad."
        },
        {
          "id": "T06-010",
          "title": "La incidencia durante el directo",
          "body": "Si el servicio bloquea la emisión actual y carece de sustituto, el impacto funcional y la urgencia son altos. Un problema visible para más personas pero con solución inmediata puede tener otra prioridad.",
          "application": "Si aparece una vía alternativa fiable, vuelve a valorar la urgencia. El registro debe explicar por qué cambió la prioridad aun cuando la avería física siga pendiente."
        },
        {
          "id": "T06-019",
          "title": "Herramienta de seguimiento",
          "body": "El sistema de tickets conserva responsables, estados, tiempos y relaciones entre actuaciones. Resulta especialmente útil en el relevo de turnos, cuando la memoria del técnico anterior ya no está disponible.",
          "application": "Una cola con muchos casos abiertos puede ocultar diferencias de gravedad. Los campos de prioridad, responsable y siguiente actuación permiten organizar el trabajo sin depender del orden de llegada."
        },
        {
          "id": "H-047",
          "title": "Dos cambios que se solapan",
          "body": "Un calendario común permite comprobar que dos intervenciones coinciden sobre el mismo servicio. Reprogramar una puede conservar continuidad o facilitar diagnóstico. La mera existencia de tickets separados no garantiza coordinación temporal.",
          "application": "Si ambos cambios requieren reiniciar la misma dependencia, acuerda secuencia, responsables y criterio para detener el segundo si falla el primero. El calendario permite ver el conflicto y la coordinación decide cómo resolverlo."
        },
        {
          "id": "TEI-2025-003",
          "title": "Dónde encaja el cambio en ITIL v3",
          "body": "En el modelo de ciclo de vida de ITIL v3, la gestión del cambio se estudia en Transición del Servicio. Operación del Servicio se centra en prestar y restaurar el servicio cotidiano. El enunciado pide identificar el proceso que queda fuera de operación.",
          "application": "Un ejemplo aclara la frontera. Restablecer una aplicación caída corresponde a la operación diaria. Evaluar, autorizar y coordinar una modificación permanente para evitar nuevas caídas requiere gestionar el cambio. Conserva la referencia a v3 porque otras versiones organizan el marco de otra manera."
        },
        {
          "id": "TEI-2025-085",
          "title": "Un calendario compartido",
          "body": "Dos intervenciones inocuas por separado pueden dejar sin servicio simultáneamente la línea principal y la de respaldo. Un calendario de cambios permite detectar el solapamiento y recolocar una ventana antes de ejecutar.",
          "application": "Añade servicio afectado, duración estimada, responsable y dependencias. Dos cambios de equipos distintos pueden competir por el mismo respaldo. Comparar solo el nombre de los equipos ocultaría ese conflicto."
        },
        {
          "id": "TEI-2007-108",
          "title": "Alcance de ITIL",
          "body": "ITIL reúne prácticas de gestión de servicios adaptables al contexto. No promulga por sí mismo normativa obligatoria para todos los servicios. Una organización puede adoptar internamente procesos inspirados en ese marco.",
          "application": "Distingue la procedencia de una obligación. El marco recomienda prácticas. La política interna, un contrato o una disposición aplicable pueden exigir un procedimiento concreto. Esa exigencia debe poder rastrearse hasta su fuente."
        }
      ],
      "intro": "En soporte, recuperar la emisión, descubrir por qué se cortó y programar una modificación pueden generar registros relacionados. Clasifica el objetivo de cada actuación antes de asignarle prioridad."
    },
    {
      "title": "Investigar, escalar y entregar el servicio",
      "notes": [
        {
          "id": "T06-011",
          "title": "Escalado funcional",
          "body": "Se transfiere el caso a quien posee el conocimiento o medios técnicos necesarios. Acompaña la derivación con pruebas y contexto para que el especialista no vuelva a empezar desde cero.",
          "application": "Un ejemplo sería pasar el caso a redes cuando el puesto y el cable funcionan y varias salas pierden la misma ruta. El motivo de la derivación es la competencia técnica requerida."
        },
        {
          "id": "T06-012",
          "title": "Escalado jerárquico",
          "body": "Se implica a responsables cuando hacen falta decisiones sobre prioridad, recursos, plazo o impacto. El técnico puede continuar investigando mientras otra persona coordina comunicación y decisiones.",
          "application": "Si dos emisiones compiten por el único equipo de reserva, una persona responsable debe decidir la asignación. La necesidad es de coordinación aunque ya se conozca la causa técnica."
        },
        {
          "id": "T06-013",
          "title": "El paquete de escalado",
          "body": "Incluye síntomas, entorno, alcance, cronología, acciones y resultados. Una prueba que descartó el cable también es evidencia útil. Protege credenciales y datos personales al adjuntar registros.",
          "application": "Una entrega útil permite contestar tres preguntas. ¿Qué queda afectado? ¿Qué se ha probado y con qué resultado? ¿Qué decisión o comprobación se solicita al siguiente equipo?"
        },
        {
          "id": "T06-014",
          "title": "Ante «no funciona»",
          "body": "Pide primero qué acción esperaba completar, qué ve en su lugar, desde cuándo y a quién más ocurre. Así conviertes una descripción general en una diferencia observable entre estado esperado y real.",
          "application": "Evita empezar sugiriendo una causa. Si preguntas «¿se ha caído la red?» puedes perder el dato de que el problema solo aparece con un formato concreto de archivo."
        },
        {
          "id": "T06-015",
          "title": "Aislar una variable",
          "body": "Formula una hipótesis y modifica un elemento cada vez. Si sustituyes cable y monitor a la vez y desaparece el fallo, has recuperado el puesto, pero no puedes atribuir qué cambio lo resolvió.",
          "application": "Cuando sea seguro, compara con un elemento de funcionamiento conocido. Si el defecto acompaña al cable al cambiar de puesto, aumenta la evidencia a favor del cable como causa."
        },
        {
          "id": "T06-016",
          "title": "La solución temporal",
          "body": "Un workaround permite continuar con un límite conocido, como usar otra salida de audio. Escribe qué recuperó, cómo se comprobó y qué investigación sigue abierta para evitar que lo provisional parezca definitivo.",
          "application": "Imagina que la salida alternativa solo admite estéreo. Esa limitación importa para la próxima producción multicanal, aunque la emisión de hoy haya quedado restaurada."
        },
        {
          "id": "T06-017",
          "title": "Comunicar durante la avería",
          "body": "Separa hechos verificados, efectos conocidos y siguiente actualización prevista. Dar una hora de resolución inventada puede alterar la planificación de producción y erosionar la confianza.",
          "application": "Una actualización útil podría indicar que la señal volvió por el enlace de reserva, que se sigue investigando el principal y que habrá otro parte al finalizar la prueba en curso."
        },
        {
          "id": "T06-018",
          "title": "Criterio de cierre",
          "body": "Verifica con una operación representativa que se ha recuperado el servicio y documenta lo realizado. Que un equipo vuelva a encenderse no demuestra que pueda prestar la función que originó el ticket.",
          "application": "Si fallaba la exportación, abre una pieza de prueba, expórtala y reproduce el resultado. Esa secuencia verifica la función completa y permite documentar qué se dio por recuperado."
        },
        {
          "id": "T06-020",
          "title": "Credenciales del usuario",
          "body": "Aunque la persona ofrezca su contraseña, emplea el mecanismo de soporte autorizado. Trabajar bajo una identidad ajena impide atribuir actuaciones y expone un secreto que quizá sirva en otros servicios.",
          "application": "En una asistencia supervisada, cada participante conserva su identidad y el técnico utiliza la autorización prevista. Esto permite saber quién realizó una modificación si hay que revisarla después."
        }
      ],
      "intro": "Una investigación útil transforma un relato impreciso en una prueba que otro técnico pueda repetir. Documenta lo que cambió, el resultado observado y qué decisión permite tomar ese resultado."
    }
  ],
  [
    {
      "title": "Identidad, permisos y propiedades de seguridad",
      "notes": [
        {
          "id": "T07-001",
          "title": "Las tres propiedades CIA",
          "body": "Confidencialidad se refiere a quién puede conocer los datos, integridad a conservarlos correctamente y disponibilidad a poder usarlos cuando hacen falta. Una noticia puede estar íntegra y seguir siendo inaccesible por una caída.",
          "application": "Un mismo incidente puede comprometer varias propiedades. Si se roba un archivo y luego se cifra la única copia disponible, se han afectado tanto la confidencialidad como la disponibilidad."
        },
        {
          "id": "T07-002",
          "title": "Lectura sin autorización",
          "body": "Si una persona accede a un documento reservado, se compromete su confidencialidad aunque el fichero permanezca intacto. El control pertinente restringe la lectura a los destinatarios autorizados.",
          "application": "Piensa en una pantalla visible desde un pasillo. Aunque los permisos del archivo sean correctos, la información puede quedar expuesta al verla otra persona. La protección también incluye el entorno físico."
        },
        {
          "id": "T07-003",
          "title": "Modificar una noticia",
          "body": "Cambiar una cifra sin permiso compromete la integridad. Para investigarlo interesa saber qué versión cambió, quién podía escribir y qué registros o copias permiten restablecer el contenido correcto.",
          "application": "Una cifra errónea introducida por accidente plantea igualmente un problema de integridad. El concepto describe el estado de la información, independientemente de la intención de quien la modificó."
        },
        {
          "id": "T07-004",
          "title": "Servicio inaccesible",
          "body": "Una caída que impide consultar documentos afecta a disponibilidad aunque nadie los haya leído ni modificado. Redundancia, tolerancia a fallos y restauración actúan sobre ese problema.",
          "application": "La duración tolerable depende del uso. Cinco minutos de caída durante una emisión pueden ser críticos y los mismos cinco minutos en una consulta de archivo podrían tener un impacto menor."
        },
        {
          "id": "T07-005",
          "title": "Una contraseña por servicio",
          "body": "Una clave larga y difícil de adivinar reduce los aciertos por tanteo. La unicidad evita que una filtración ajena abra otras cuentas. Un gestor autorizado puede ayudar a mantener ambas condiciones.",
          "application": "Si un proveedor comunica una filtración, una clave exclusiva limita la reutilización del secreto en otros servicios. Comprueba también las sesiones y el procedimiento de respuesta de la organización."
        },
        {
          "id": "T07-006",
          "title": "Dos factores independientes",
          "body": "Una contraseña demuestra conocimiento y una llave física demuestra posesión. Dos contraseñas siguen siendo dos pruebas del mismo tipo. Para valorar MFA clasifica el factor, no el número de pantallas.",
          "application": "Una huella es un ejemplo de inherencia, lo que la persona es. Saber, tener y ser permiten clasificar los factores aunque cambie el aspecto de la pantalla de autenticación."
        },
        {
          "id": "T07-007",
          "title": "Una aprobación MFA inesperada",
          "body": "Una solicitud que no has iniciado podría corresponder a un intento de uso de tu identidad. Recházala y comunícala por el canal previsto. Aprobar para silenciar la notificación concede la operación solicitada.",
          "application": "Conserva la hora y el servicio indicado por el aviso. Estos datos permiten al equipo de seguridad relacionarlo con registros de inicio de sesión y valorar si debe revocar accesos."
        },
        {
          "id": "T07-008",
          "title": "Permiso mínimo necesario",
          "body": "Asigna solo las facultades requeridas para la función y retíralas al cambiar de puesto. Revisa permisos heredados y de grupo, porque varias concesiones pequeñas pueden sumar un acceso excesivo.",
          "application": "Un redactor puede necesitar publicar en su sección y consultar el archivo común. Darle administración del servidor para esas dos tareas ampliaría el daño posible de un error o de una cuenta comprometida."
        },
        {
          "id": "T07-015",
          "title": "Debilidad y amenaza",
          "body": "Un sistema desactualizado puede contener una vulnerabilidad. La amenaza es el agente o situación capaz de aprovecharla. El impacto dependerá de qué servicio y datos quedan afectados.",
          "application": "Un parche reduce la debilidad. Limitar permisos reduce el alcance del daño. Una copia recuperable reduce parte de sus consecuencias. Son formas distintas de reducir riesgo."
        },
        {
          "id": "H-010",
          "title": "Separar categorías de autenticación",
          "body": "Una clave recordada acredita conocimiento. Una llave física acredita posesión. Juntas aportan dos categorías. Pedir una contraseña y un segundo dato memorizado podría añadir otra comprobación, pero seguiría dentro de conocimiento.",
          "application": "Clasifica también un código temporal por el mecanismo que demuestra. Si procede de un dispositivo bajo control de la persona puede aportar posesión. La longitud del código por sí sola no identifica la categoría."
        },
        {
          "id": "TEI-2023-047",
          "title": "Quinta dimensión del ENS",
          "body": "A disponibilidad, integridad, confidencialidad y trazabilidad se suma autenticidad. Pregunta si el usuario, servicio o dato procede de quien afirma proceder. La trazabilidad responde a otra cuestión: reconstruir qué ocurrió y quién intervino.",
          "application": "Un correo puede conservar exactamente el texto que escribió el remitente y aun así proceder de un impostor. La integridad del contenido no resuelve por sí sola la autenticidad de su origen."
        },
        {
          "id": "TEI-2025-091",
          "title": "Autenticidad frente a trazabilidad en el ENS",
          "body": "Si recibes una orden firmada, verificar quién la emitió se relaciona con autenticidad. Reconstruir después quién la recibió, modificó o ejecutó y a qué hora se relaciona con trazabilidad. Junto a ambas, el Esquema Nacional de Seguridad contempla disponibilidad, integridad y confidencialidad.",
          "application": "Prueba a variar un detalle del caso. Si conoces al emisor pero se alteró el importe de la orden, la dimensión afectada pasa a ser integridad. Si la orden no puede consultarse cuando hace falta, examina disponibilidad. Si la lee una persona sin permiso, examina confidencialidad."
        },
        {
          "id": "TEI-2023-065",
          "title": "Las tres A",
          "body": "Authentication verifica identidad, Authorization decide las operaciones permitidas y Accounting registra actividad o uso. Una persona puede autenticarse correctamente, recibir una denegación de escritura y quedar constancia de ese intento.",
          "application": "En un registro de soporte, el inicio de sesión pertenece a la primera A, el permiso para consultar historiales a la segunda y la evidencia de la consulta efectuada a la tercera. Accounting aquí significa registro de uso."
        },
        {
          "id": "TEI-2025-020",
          "title": "Tres segmentos en un JWS compacto",
          "body": "Un JWT firmado con la representación compacta JWS concatena cabecera, carga y firma con puntos. Cabecera y carga están codificadas y pueden leerse. No generalices el número de segmentos a un token cifrado con otra representación.",
          "application": "Dos puntos separadores producen tres partes. Comprueba también el tipo de token antes de memorizar la cifra. Un JWT protegido mediante cifrado JWE compacto tiene una estructura diferente."
        },
        {
          "id": "TEI-P2025-032",
          "title": "Uso de tokens en una API",
          "body": "Un JWT puede transportar afirmaciones sobre la identidad tras una autenticación. Antes de fiarse, la API verifica firma, emisor, audiencia y vigencia y aplica la autorización de la operación. Aceptar cualquier texto con forma de token no autentica al usuario.",
          "application": "Si el token está caducado o destinado a otra API, una firma criptográficamente válida no basta. La aplicación debe evaluar también qué operación se solicita y qué permisos expresa la identidad aceptada."
        }
      ],
      "intro": "Para estudiar seguridad, empieza por la propiedad afectada. Después distingue qué identidad se presentó, qué permiso tenía y qué evidencia permite reconstruir la operación."
    },
    {
      "title": "Cifrado y barreras de red",
      "notes": [
        {
          "id": "T07-016",
          "title": "Cifrado del portátil apagado",
          "body": "El cifrado de disco dificulta leer la unidad extraída sin las claves al perderse el equipo. No impide que una sesión abierta y autorizada lea los archivos, por lo que sigue haciendo falta bloqueo de sesión.",
          "application": "La ubicación de la clave de recuperación es importante. Si se guarda junto al equipo perdido y resulta accesible, parte de la protección esperada puede desaparecer."
        },
        {
          "id": "T07-017",
          "title": "Acceso por VPN",
          "body": "El túnel protege la comunicación hasta el extremo de la VPN. A partir de ahí siguen aplicando las políticas corporativas. Autenticar a un usuario no implica darle acceso a todas las redes internas.",
          "application": "En un túnel dividido solo determinados destinos viajan por la VPN. Para razonar qué tramo queda protegido, identifica la ruta efectiva de la aplicación y el punto donde termina el túnel."
        },
        {
          "id": "T07-018",
          "title": "Regla de cortafuegos acotada",
          "body": "Expresa origen, destino y servicio precisos para el flujo necesario. Permitir cualquier tráfico para arreglar un fallo puntual ampliaría la exposición de otros servicios sin justificarla.",
          "application": "Si una aplicación necesita consultar una base interna, identifica qué servidor inicia la conexión y a qué servicio debe llegar. Así puedes justificar una regla concreta y revisar su necesidad después."
        },
        {
          "id": "TEI-2023-042",
          "title": "Protección inalámbrica con WPA3",
          "body": "WPA3 establece mecanismos de seguridad para redes Wi-Fi. Se aplica al acceso inalámbrico y no sustituye la autorización dentro de una aplicación. La seguridad efectiva depende también del modo y la configuración de la red.",
          "application": "Asocia WPA3 al tramo entre el dispositivo y la infraestructura inalámbrica. Cuando el tráfico sale de ese tramo, su confidencialidad hacia el servidor depende de las protecciones de los demás niveles."
        },
        {
          "id": "TEI-2023-056",
          "title": "La función del túnel privado",
          "body": "Una VPN protege comunicaciones a través de una infraestructura compartida y permite acceder a recursos de una red autorizada. Es importante saber qué tráfico entra en el túnel y dónde termina la protección.",
          "application": "Si el túnel termina en la organización, protege ese recorrido. Desde allí puede existir otro tramo hacia la aplicación. Dibuja ambos antes de valorar qué protección aporta HTTPS adicionalmente."
        },
        {
          "id": "TEI-2023-064",
          "title": "Entorno aislado de pruebas",
          "body": "Una sandbox impone límites al software que se ejecuta en ella. Permite observar el comportamiento reduciendo el alcance sobre el anfitrión. El aislamiento depende de los permisos y recursos que se hayan compartido.",
          "application": "Por ejemplo, conceder a un entorno de pruebas escritura sobre una carpeta compartida permite que sus programas alteren esa carpeta. Revisa los recursos accesibles al interpretar qué aislamiento ofrece realmente."
        },
        {
          "id": "TEI-2023-086",
          "title": "RSA y el par de claves",
          "body": "RSA es un algoritmo asimétrico basado en claves pública y privada relacionadas. Es la alternativa que no depende de que todos compartan una única clave secreta. La operación concreta depende del esquema criptográfico empleado.",
          "application": "Para verificar una firma, muchas personas pueden disponer de la clave pública de verificación sin adquirir la capacidad de firmar como el titular. Esa asimetría ayuda a recordar por qué las claves tienen funciones diferentes."
        },
        {
          "id": "TEI-2025-015",
          "title": "La DMZ como separación",
          "body": "Una zona desmilitarizada aloja servicios expuestos y restringe sus conexiones con la red interna. El objetivo es limitar qué alcance tendría un problema en esa zona. Su nivel de protección efectivo depende de reglas y diseño, no del nombre.",
          "application": "Piensa en un servidor web público que necesita una única consulta interna. La regla entre zonas debe reflejar esa comunicación concreta. Colocarlo en una DMZ sin restringir sus conexiones dejaría incompleta la separación."
        },
        {
          "id": "TEI-2025-036",
          "title": "Aislar la ejecución",
          "body": "Sandboxing designa la técnica, mientras que sandbox nombra el entorno resultante. Una aplicación sometida a límites de archivos, red y procesos tiene una superficie de acción menor. El aislamiento no certifica por sí solo que el software sea benigno.",
          "application": "Un navegador puede restringir qué recursos puede utilizar un proceso que interpreta contenido. Si ese proceso necesita una operación adicional, la política decide si se concede. El alcance permitido forma parte del diseño."
        },
        {
          "id": "TEI-2025-037",
          "title": "BitLocker y datos en reposo",
          "body": "BitLocker cifra unidades en Windows. Su utilidad aparece si se extrae el disco o se pierde un equipo cuyas claves permanecen protegidas. Una vez desbloqueada la unidad, los permisos y el estado de sesión siguen siendo relevantes.",
          "application": "Si se pierde un portátil, interesa saber si la unidad estaba cifrada, en qué estado quedó el equipo y si las claves estaban protegidas. Solo conocer que Windows dispone de BitLocker no demuestra que estuviera activo."
        },
        {
          "id": "TEI-2025-039",
          "title": "Filtrado específico de aplicaciones web",
          "body": "Un Web Application Firewall examina solicitudes y respuestas web de acuerdo con reglas. Aporta una capa de protección ante patrones problemáticos. Siguen siendo necesarias la validación de entradas y una gestión correcta de permisos en la aplicación.",
          "application": "WAF significa Web Application Firewall. Puede valorar elementos de la petición HTTP que un filtro basado únicamente en origen, destino y puerto no distingue. Una conexión al puerto permitido puede contener solicitudes muy diferentes."
        },
        {
          "id": "TEI-2025-077",
          "title": "Qué ve un observador de una WLAN abierta",
          "body": "Si la comunicación hacia la intranet viaja dentro de una VPN cifrada, otro usuario del Wi-Fi local no puede leer su contenido interno simplemente observando ese enlace. Puede ver metadatos externos del túnel. HTTP tras la terminación de la VPN tendría una protección distinta de HTTPS.",
          "application": "Dibuja tres puntos: portátil, extremo VPN y servidor interno. La observación del ejercicio ocurre entre los dos primeros. Si cambias el observador al tercer tramo o el tráfico queda fuera del túnel, debes revisar las premisas."
        },
        {
          "id": "TEI-2025-096",
          "title": "IDEA como cifrado simétrico",
          "body": "IDEA utiliza una clave secreta compartida y por ello se clasifica como simétrico. El ejercicio pide reconocer la familia, no proponerlo como opción actual de despliegue. El problema de distribución de la clave es propio de este modelo.",
          "application": "Prueba a clasificar los algoritmos por quién necesita conocer cada clave. En un cifrado simétrico las dos partes necesitan el secreto compartido. En RSA hay material público que se puede distribuir sin entregar la clave privada. Esa diferencia permite reconocer IDEA entre las alternativas del ejercicio."
        },
        {
          "id": "TEI-P2025-009",
          "title": "Sobrecarga de una VPN",
          "body": "Cifrar y encapsular requiere procesamiento y añade bytes y, a veces, un trayecto adicional. Esto puede contribuir a latencia o menor velocidad. En un diagnóstico real mide también carga del concentrador, pérdida y ruta antes de atribuirlo todo al cifrado.",
          "application": "Mide si el retraso aparece al activar la VPN, si afecta a todos y si coincide con saturación. El ejercicio propone una causa plausible. En producción, atribuir el retraso al cifrado exige descartar alternativas."
        },
        {
          "id": "TEI-2007-034",
          "title": "Significado de VPN",
          "body": "Virtual Private Network describe una red privada construida sobre otra infraestructura. «Virtual» explica que no hace falta una línea física dedicada de extremo a extremo. Los recursos accesibles siguen dependiendo de autenticación y reglas.",
          "application": "El nombre no dice si todo Internet pasa por ese túnel. La política de rutas determina qué destinos utilizan la conexión privada. Esa distinción es especialmente importante en los supuestos de Wi-Fi público."
        },
        {
          "id": "TEI-2007-102",
          "title": "Distribuir un secreto compartido",
          "body": "En cifrado simétrico ambas partes necesitan la clave. Enviarla en claro por el mismo canal inseguro permitiría a quien observa recuperar después el contenido cifrado. El enunciado presenta esa práctica como la afirmación incorrecta.",
          "application": "Piensa en dos sedes que ya comparten el secreto mediante un procedimiento protegido. Ambas pueden utilizarlo para el intercambio. Si cambia el conjunto autorizado, revisa quién conserva copias y si debe renovarse."
        },
        {
          "id": "TEI-2007-103",
          "title": "Dos piezas con papeles distintos",
          "body": "En criptografía asimétrica se comparte la clave pública y se protege la privada. Ambas están relacionadas matemáticamente. Según el esquema se usan para funciones como firma o cifrado, sin intercambiar libremente sus cometidos.",
          "application": "Al estudiar una firma, la privada del firmante se custodia y la pública ayuda a verificar. En un esquema de cifrado para un destinatario se utiliza material público de ese destinatario y este protege su capacidad de descifrado."
        }
      ],
      "intro": "Dibuja dónde están los datos en cada momento. Un disco apagado, un enlace inalámbrico y una sesión web plantean exposiciones diferentes. Identifica qué protege cada medida y dónde termina esa protección."
    },
    {
      "title": "Detección y respuesta a incidentes",
      "notes": [
        {
          "id": "T07-009",
          "title": "Parches de seguridad",
          "body": "Una actualización puede corregir una vulnerabilidad conocida. Su eficacia depende de instalar una versión que contenga la corrección y comprobar el resultado. Documenta los equipos pendientes para que no queden expuestos sin seguimiento.",
          "application": "Un parche aplicado a nueve de diez equipos deja una excepción que debe tener responsable y seguimiento. Confirma versión efectiva, especialmente si la actualización requiere reinicio."
        },
        {
          "id": "T07-010",
          "title": "Qué aporta EDR",
          "body": "La telemetría de procesos, archivos y conexiones del equipo ayuda a reconstruir una secuencia y responder. Esto aporta información adicional a una alerta aislada de antivirus y permite investigar el alcance del incidente.",
          "application": "EDR significa Endpoint Detection and Response. El endpoint es el equipo observado. Una cronología que relacione un proceso con cambios en varios archivos ayuda a distinguir acciones aisladas de un incidente más amplio."
        },
        {
          "id": "T07-011",
          "title": "Ransomware y extorsión",
          "body": "El objetivo es presionar a la víctima bloqueando recursos, cifrando datos o amenazando con publicarlos. Una copia permite recuperar disponibilidad, pero no revierte una posible divulgación de información.",
          "application": "Compara dos preguntas de recuperación. ¿Podemos volver a abrir los archivos? ¿Se ha expuesto información a terceros? Restaurar la copia puede resolver la primera mientras la segunda sigue abierta."
        },
        {
          "id": "T07-012",
          "title": "Respuesta ante cifrado masivo",
          "body": "Aísla el equipo conforme al procedimiento, avisa y conserva evidencias. La prioridad es limitar la propagación y evaluar alcance. Empezar a restaurar antes de contener la causa puede exponer también los datos recuperados.",
          "application": "Registra qué equipo mostró los primeros síntomas y cuándo. Esa información ayuda a delimitar el incidente sin retrasar el aviso. Las decisiones sobre apagado o conservación corresponden al protocolo aplicable."
        },
        {
          "id": "T07-013",
          "title": "Engaño de phishing",
          "body": "El mensaje intenta inducir una acción aprovechando una identidad o contexto creíble. Puede buscar claves, pagos o aperturas de archivos. Verifica por un canal independiente los cambios sensibles o urgentes.",
          "application": "Una petición realista puede utilizar nombres de compañeros y datos públicos. La familiaridad del texto aporta menos garantía que confirmar la operación desde un contacto registrado previamente."
        },
        {
          "id": "T07-014",
          "title": "Enlace urgente de cambio de clave",
          "body": "Accede al servicio desde una ruta corporativa ya conocida y contrasta la solicitud. Responder al mismo remitente aparente o pulsar el enlace mantiene la verificación bajo el control de quien preparó el mensaje.",
          "application": "Si ya se introdujeron datos, comunica también ese hecho y su hora. Cambia el alcance de la respuesta porque ahora puede haber credenciales o sesiones comprometidas."
        },
        {
          "id": "T07-019",
          "title": "Backup frente al cifrado",
          "body": "Una copia siempre montada con escritura desde el puesto puede sufrir el mismo daño que el original. Aislamiento o inmutabilidad, credenciales restringidas y restauración probada aportan una vía de recuperación independiente.",
          "application": "Inmutable significa que una versión queda protegida frente a cambios durante un periodo definido. Comprueba que ese periodo permita volver a un punto anterior al incidente, incluso si tardó en detectarse."
        },
        {
          "id": "T07-020",
          "title": "Portátil perdido",
          "body": "Comunica la pérdida de inmediato para revisar cifrado, sesiones, cuentas y datos presentes. Cambiar una contraseña puede ser necesario, pero no localiza qué información quedó expuesta ni revoca por sí solo todas las sesiones.",
          "application": "Si es posible, facilita el identificador de inventario y el último momento de uso. Permite relacionar la pérdida con las medidas aplicadas al equipo concreto y con sus accesos corporativos."
        },
        {
          "id": "TEI-2023-014",
          "title": "Suplantación como engaño",
          "body": "El phishing explota la confianza para conseguir que la persona revele información o realice una acción. Una petición urgente con aspecto de soporte debe contrastarse por un canal previamente conocido, no usando el enlace recibido.",
          "application": "La urgencia intenta reducir el tiempo dedicado a comprobar la petición. Si el mensaje pide una acción delicada, identifica primero al solicitante real y después comprueba si tiene autoridad para pedirla."
        },
        {
          "id": "TEI-P2025-018",
          "title": "Una distribución de evaluación",
          "body": "Kali Linux reúne utilidades para realizar evaluaciones y auditorías de seguridad autorizadas. La distribución es el entorno que agrupa herramientas. Su nombre no identifica un protocolo de protección ni una propiedad de seguridad de una red.",
          "application": "Asocia cada término con su categoría. Una distribución agrupa sistema y programas. Una herramienta realiza una tarea y una metodología define cómo organizar una evaluación. Esta distinción evita confundir el entorno con una utilidad individual."
        },
        {
          "id": "TEI-2011-043",
          "title": "Interpretación insegura de contenido web",
          "body": "En XSS, contenido no confiable puede llegar a interpretarse como código en el navegador. La lección defensiva es separar datos de código y codificar o sanear según el contexto de salida. El mecanismo se ubica en la interpretación web.",
          "application": "Ejemplo defensivo: un campo que contiene texto con símbolos de marcado debe mostrarse como texto cuando esa es su función. Usar una salida que lo interprete como estructura cambia el significado y puede introducir riesgo."
        },
        {
          "id": "TEI-2007-107",
          "title": "Reconocer un rootkit",
          "body": "Un rootkit es software malicioso que busca mantener u ocultar acceso y actividad en el sistema. Esa ocultación puede dificultar confiar en observaciones locales. La respuesta debe seguir el procedimiento de análisis y recuperación de la organización.",
          "application": "Una señal que indique compromiso requiere una evaluación controlada. Que una única utilidad local no muestre anomalías aporta evidencia limitada cuando precisamente se sospecha una alteración de la visibilidad del sistema."
        },
        {
          "id": "TEI-2007-109",
          "title": "Phishing y datos privados",
          "body": "La grafía «phising» del ejercicio alude a phishing. La característica relevante es el engaño dirigido a obtener datos o inducir una acción. Contrasta el destino y el contexto aunque el mensaje reproduzca una marca conocida.",
          "application": "Una prueba útil es preguntarse qué está intentando conseguir el mensaje. Si pretende que entregues un secreto o autorices un cambio aprovechando una identidad aparente, encaja con el mecanismo de ingeniería social descrito."
        },
        {
          "id": "TEI-2007-110",
          "title": "Detección de intrusiones",
          "body": "Un IDS analiza actividad o tráfico y genera alertas por patrones sospechosos. La detección requiere interpretación y no implica que el sistema haya bloqueado el flujo. Distingue observación, decisión de respuesta y contención.",
          "application": "Una alarma puede referirse a actividad legítima. Correlaciónala con hora, origen y cambios previstos. Un sistema de prevención IPS añade capacidad de intervención según configuración. El nombre IDS por sí solo indica detección."
        }
      ],
      "intro": "Un indicio requiere interpretación. Distingue la señal inicial, el alcance observado y la actuación que limita daños mientras se conserva información para investigar y recuperar el servicio."
    }
  ],
  [
    {
      "title": "Diseñar las entidades antes de escribir SQL",
      "notes": [
        {
          "id": "T08-001",
          "title": "Registro como ocurrencia",
          "body": "Una fila representa una ocurrencia concreta, por ejemplo la emisión de un programa a las 20:00. Los campos de esa fila describen el mismo hecho. Añadir otra emisión normalmente genera otra fila.",
          "application": "Si un programa se emite tres veces, una tabla cuya unidad sea la emisión tendrá tres filas. Pregúntate siempre qué representa exactamente una fila antes de contar o combinar resultados."
        },
        {
          "id": "T08-002",
          "title": "Columna y dominio",
          "body": "Una columna representa una característica compartida por todas las filas. Definir su tipo y restricciones evita introducir fechas imposibles o texto en una cantidad. Cada celda aporta el valor de ese atributo para una ocurrencia.",
          "application": "La columna duración puede expresarse en segundos enteros y exigir valores mayores o iguales a cero. El tipo entero evita texto arbitrario y la restricción adicional evita duraciones negativas."
        },
        {
          "id": "T08-003",
          "title": "Identificar una fila",
          "body": "La clave primaria debe distinguir cada fila y no admitir nulos. Un título puede repetirse o cambiar. Un identificador estable permite seguir referenciando la misma pieza incluso después de corregir su título.",
          "application": "Dos emisiones del mismo título el mismo día obligan a reconsiderar si título y fecha bastan como clave. Una clave candidata debe distinguir todos los casos permitidos, no solo la muestra de hoy."
        },
        {
          "id": "T08-004",
          "title": "Referencia entre tablas",
          "body": "Una clave foránea expresa que un valor debe corresponder a una clave admitida en el destino. Así una emisión puede apuntar al programa sin duplicar todos sus datos en cada fila.",
          "application": "Si Programa contiene los códigos 10 y 20, una emisión con código 30 requiere que exista ese programa o que se corrija la referencia. Los nulos dependen de si la relación se declaró opcional."
        },
        {
          "id": "T08-005",
          "title": "De uno a muchos",
          "body": "Un departamento puede tener muchos empleados y cada empleado del supuesto pertenece a un departamento. Guarda la referencia en empleado, el lado múltiple. Una columna por cada empleado crearía una estructura variable e incómoda.",
          "application": "Con cinco personas en Sonido, el código de Sonido aparecerá cinco veces en empleado y una vez en departamento. La repetición de la referencia es intencionada y no duplica la descripción completa."
        },
        {
          "id": "T08-006",
          "title": "De muchos a muchos",
          "body": "Si muchos técnicos participan en muchos programas, crea una tabla intermedia con ambas referencias. Cada fila indica una participación y admite atributos de esa relación, como la función desempeñada.",
          "application": "Si Ana participa en A y B y Luis participa en B, la tabla intermedia contiene tres pares. Contar personas, programas y participaciones da respectivamente dos, dos y tres."
        },
        {
          "id": "T08-007",
          "title": "Rechazo por integridad referencial",
          "body": "Con comprobación inmediata y una referencia obligatoria a un padre inexistente, se rechaza la inserción. Introducir primero el padre válido permite crear después las filas dependientes sin referencias huérfanas.",
          "application": "La palabra «inmediata» importa. Algunos gestores permiten diferir determinadas comprobaciones dentro de una transacción. En ese caso cambia el momento de validación, aunque la referencia deba acabar siendo válida."
        },
        {
          "id": "T08-008",
          "title": "Normalización y anomalías",
          "body": "Si el teléfono de un proveedor se repite en cada factura, corregir solo algunas filas crea datos contradictorios. Guárdalo en la ficha del proveedor y usa una referencia desde las facturas. Así también puedes conservar la ficha después de borrar la última factura."
        },
        {
          "id": "T08-009",
          "title": "Primera forma normal",
          "body": "Evita almacenar una lista de teléfonos dentro de una sola celda cuando necesitas tratar cada teléfono por separado. Una fila por asociación permite buscar, validar y actualizar un valor sin descomponer texto manualmente.",
          "application": "El criterio depende del uso del dato. Una dirección completa puede tratarse como texto en una etiqueta postal. Si debes filtrar por municipio, conviene representar ese atributo de manera accesible."
        },
        {
          "id": "T08-020",
          "title": "Documentos NoSQL",
          "body": "En un modelo documental una pieza puede contener campos anidados y distintos documentos pueden usar estructuras diferentes. Sigue siendo necesario definir qué espera la aplicación al leerlos y validarlos.",
          "application": "Una noticia de radio puede incluir duración y locutor, y una fotografía dimensiones y autor. La flexibilidad facilita aceptar estructuras distintas, pero las búsquedas requieren nombres y tipos coherentes."
        },
        {
          "id": "H-007",
          "title": "Clave formada por código y versión",
          "body": "Los pares (A,1) y (A,2) son distintos y pueden convivir. Repetir (A,1) viola la unicidad. Si ambos campos integran la clave primaria, ninguno admite NULL aunque el otro baste para distinguir algunos registros.",
          "application": "Para decidir si cabe (B,1), compara el par con los existentes. Que 1 ya figure en (A,1) no basta para rechazarlo. Pregunta siempre si la restricción recae sobre una columna o sobre una combinación."
        },
        {
          "id": "H-020",
          "title": "MongoDB como modelo de documentos",
          "body": "Una ficha de programa puede guardar atributos y subdocumentos relacionados en un mismo documento. MongoDB es un ejemplo de ese modelo. Que se puedan realizar búsquedas por campos no lo convierte por ello en una base relacional clásica.",
          "application": "Un documento de vídeo podría incluir una lista de idiomas dentro de su ficha. Para decidir si esa estructura sirve, estudia las consultas y actualizaciones habituales. El término documental describe cómo se modelan los datos."
        },
        {
          "id": "TEI-2023-051",
          "title": "MySQL y el modelo relacional",
          "body": "MySQL es un gestor que organiza datos en tablas y admite SQL. No confundas el producto con el lenguaje: otros gestores también aceptan SQL y una aplicación puede utilizar MySQL sin ser ella misma una base de datos.",
          "application": "Imagina una aplicación web que registra emisiones. El navegador recoge el formulario, el servidor construye una operación parametrizada y MySQL verifica restricciones y guarda la fila. Cada componente ocupa una posición distinta."
        },
        {
          "id": "TEI-2023-078",
          "title": "Clave simple o compuesta",
          "body": "Una clave primaria puede ser una sola columna o varias. La unicidad debe cumplirse en el conjunto declarado. Dos registros pueden repetir un componente de una clave compuesta siempre que la combinación completa siga siendo distinta.",
          "application": "En una tabla de emisiones puede repetirse el programa y también la fecha. Si existen dos pases el mismo día, la pareja tampoco distingue cada emisión. Necesitas identificar una ocurrencia concreta, por ejemplo mediante un código de pase."
        },
        {
          "id": "TEI-2023-080",
          "title": "Qué expresa SQL",
          "body": "Structured Query Language permite expresar consultas y operaciones sobre datos y estructuras de bases relacionales. En una consulta declarativa indicas qué resultado quieres. El gestor decide un plan de ejecución compatible.",
          "application": "Dos consultas equivalentes pueden utilizar planes de ejecución diferentes según índices y estadísticas. Para un ejercicio de resultados céntrate primero en filtros, emparejamientos y agregaciones, independientemente del camino físico elegido."
        },
        {
          "id": "TEI-2023-093",
          "title": "El software que gestiona los datos",
          "body": "DBMS son las siglas inglesas de Database Management System. Es el software que ofrece almacenamiento, consulta, control de acceso y concurrencia. Los datos almacenados y el software que los administra no son la misma entidad.",
          "application": "Separa tres nombres. La base contiene la información, el gestor administra su acceso y SQL es un lenguaje con el que muchas aplicaciones formulan peticiones al gestor. Una herramienta gráfica puede actuar solo como cliente."
        },
        {
          "id": "TEI-2025-007",
          "title": "Tomcat en la arquitectura",
          "body": "Apache Tomcat ejecuta aplicaciones y componentes web Java. Una aplicación desplegada allí puede consultar PostgreSQL o MySQL. El servidor de aplicaciones y el gestor que responde a las consultas cumplen funciones diferentes.",
          "application": "Si Tomcat responde con una página de error al consultar audiencias, puede estar operativo como servidor web y tener un fallo en la conexión al gestor. Revisa ambos servicios antes de atribuir el incidente."
        },
        {
          "id": "TEI-2025-010",
          "title": "Un modelo documental",
          "body": "MongoDB almacena documentos con campos y estructuras anidadas. Se clasifica normalmente como gestor NoSQL documental. Que los documentos puedan compartir estructura no lo convierte automáticamente en una tabla relacional clásica.",
          "application": "Por ejemplo, un programa puede almacenar sus etiquetas en un array dentro del documento. En un diseño relacional normalizado, una asociación consultable entre programas y etiquetas podría representarse con una tabla de enlace."
        },
        {
          "id": "TEI-2025-017",
          "title": "Contar registros conceptualmente",
          "body": "Cada registro de la tabla agrupa los valores relativos a una ocurrencia. Si una tabla de contactos tiene una fila por persona, añadir una persona aumenta el número de registros, aunque deje algún atributo opcional vacío.",
          "application": "Una fila puede contener una columna opcional nula y seguir contando como registro. Esto explica por qué contar filas y contar valores presentes de un atributo opcional pueden dar cantidades distintas."
        },
        {
          "id": "TEI-P2025-004",
          "title": "Corregir redundancia en clientes",
          "body": "Si un atributo del cliente se repite en filas de otras entidades, separarlo y referenciar una clave reduce inconsistencias. Antes de dividir una tabla identifica de qué clave depende cada atributo para no perder información de la relación.",
          "application": "Si guardas la ciudad del cliente en cada pedido, un cambio de domicilio puede obligar a actualizar muchas filas. Si necesitas conservar el domicilio histórico de entrega, ese es otro hecho y debes modelarlo expresamente."
        },
        {
          "id": "TEI-2020-004",
          "title": "Un lenguaje específico de datos",
          "body": "SQL proporciona expresiones para trabajar con bases relacionales. Java o Python pueden enviar consultas SQL desde una aplicación. El lenguaje anfitrión y el que interpreta el gestor cooperan pero no desempeñan el mismo papel.",
          "application": "Una petición como «obtener todos los títulos del viernes» se expresa indicando columnas, tabla y condición. El código que muestra los resultados al usuario puede estar escrito en otro lenguaje completamente distinto."
        },
        {
          "id": "TEI-2020-015",
          "title": "Unicidad por clave primaria",
          "body": "El gestor impide que dos filas compartan la misma clave primaria y exige valores no nulos en sus componentes. No obliga a que todas las demás columnas sean únicas. Muchos empleados pueden tener el mismo apellido.",
          "application": "En un parte de presencia puedes tener muchos registros del mismo empleado. Si la clave se limita al empleado, impedirías registrar un segundo día. Elige una clave acorde con la ocurrencia que representa la fila."
        },
        {
          "id": "TEI-2011-001",
          "title": "Qué persiguen las formas normales",
          "body": "Buscan organizar dependencias para que cada hecho se almacene coherentemente y disminuir anomalías al modificar datos. La meta no es producir el mayor número posible de tablas, sino separar hechos que dependen de claves distintas.",
          "application": "La primera forma normal trata los valores atómicos. En el estudio introductorio, la segunda aborda dependencias parciales de claves compuestas y la tercera dependencias transitivas problemáticas. Comprueba de qué depende cada dato antes de dividir."
        },
        {
          "id": "TEI-2011-004",
          "title": "Relación en el modelo conceptual",
          "body": "Una relación expresa una asociación, por ejemplo «técnico participa en programa». Las entidades representan los participantes y los atributos describen propiedades. El diseño lógico posterior decidirá cómo implementar la asociación.",
          "application": "La fecha de participación puede pertenecer a la relación, porque depende a la vez del técnico y del programa. Colocarla solo en Técnico haría difícil representar dos programas con fechas diferentes."
        },
        {
          "id": "TEI-2007-001",
          "title": "Atomicidad de atributos en primera forma normal",
          "body": "Una celda debe representar un valor del dominio considerado, sin grupos repetidos que se quieran tratar como valores separados. Esta atomicidad del atributo es distinta de la atomicidad de una transacción completa.",
          "application": "Una transacción atómica evita resultados parciales entre varias operaciones. Un atributo atómico trata su valor como una unidad dentro del modelo. La palabra es la misma y el nivel al que se aplica es diferente."
        },
        {
          "id": "TEI-2007-002",
          "title": "El modelo antes de la implementación",
          "body": "El diagrama entidad-relación abstrae el ámbito del negocio antes de elegir tablas, índices y archivos físicos. Permite revisar con usuarios si las entidades y asociaciones describen realmente el trabajo.",
          "application": "Primero pregunta si un programa admite varios presentadores y si un presentador puede intervenir en varios programas. Solo después decide si necesitas una tabla intermedia. La regla de negocio determina la estructura."
        },
        {
          "id": "TEI-2007-003",
          "title": "Cardinalidades estándar",
          "body": "La notación introductoria usa 1:1, 1:N y N:M para distinguir uno y muchos. «2:M» no es una de esas categorías generales. Un límite concreto de dos puede expresarse como restricción de participación en un diseño más detallado.",
          "application": "Para deducir la multiplicidad, lee la asociación en ambos sentidos. ¿Cuántos programas puede presentar una persona? ¿Cuántas personas pueden presentar un programa? Si ambas respuestas permiten varios, tienes N:M."
        },
        {
          "id": "TEI-2007-006",
          "title": "Funciones de un SGBD",
          "body": "Sistema Gestor de Bases de Datos es el componente que arbitra el acceso a los datos persistentes. Una hoja o una aplicación cliente puede presentar información, pero el SGBD aplica las restricciones y transacciones del almacén.",
          "application": "Si dos personas intentan reservar simultáneamente la misma sala, las reglas y transacciones del gestor pueden impedir una doble asignación. Mostrar un aviso únicamente en la pantalla de un usuario no protege al otro."
        },
        {
          "id": "TEI-2007-007",
          "title": "Un estándar con dialectos",
          "body": "SQL es el lenguaje estándar de acceso a datos relacionales del ejercicio. Los motores añaden variantes, por ejemplo para limitar filas o definir procedimientos. Comprueba el motor antes de trasladar literalmente una consulta específica.",
          "application": "Por ejemplo, ORDER BY expresa cómo ordenar. La forma exacta de limitar el número de resultados puede variar. Si el enunciado menciona PostgreSQL, LIMIT es una construcción apropiada en ese entorno."
        },
        {
          "id": "TEI-2007-008",
          "title": "La tabla como unidad lógica",
          "body": "Una tabla agrupa filas con las mismas columnas declaradas. El almacenamiento físico puede repartirse en páginas o archivos, pero la unidad lógica que consulta el usuario en este supuesto es la tabla.",
          "application": "Los índices ayudan a encontrar filas y una vista puede presentar un resultado derivado. La tabla base es la que define los atributos de los registros en el modelo sencillo que plantea el examen."
        },
        {
          "id": "TEI-2007-009",
          "title": "Nombre del identificador único",
          "body": "La denominación pedida es clave primaria. Si se usa un código de persona, el código identifica una fila aunque otras dos columnas coincidan por completo con las de otro registro.",
          "application": "Puede haber varias claves candidatas capaces de identificar sin ambigüedad. Una se designa primaria. Si se necesita preservar también la unicidad de otra, se declara la restricción adecuada."
        },
        {
          "id": "TEI-2007-011",
          "title": "Diseño y administración como tareas compartidas",
          "body": "Un DBA puede participar en el diseño, pero no posee esa función en exclusiva. Analistas y especialistas del negocio ayudan a determinar entidades, claves y reglas. El administrador aporta operación y restricciones técnicas.",
          "application": "Por ejemplo, solo quien conoce el proceso editorial puede aclarar si una emisión tiene varios responsables. El administrador puede traducir esa respuesta a restricciones, índices y una estrategia de operación."
        },
        {
          "id": "TEI-2007-012",
          "title": "Traducir una asociación N:M",
          "body": "Para dos entidades relacionadas muchos a muchos se conservan sus dos tablas y se añade una tercera de enlace. En ella caben las dos claves foráneas y atributos propios de la asociación, como la fecha de participación.",
          "application": "Si hay dos técnicos y tres programas posibles, existen hasta seis parejas diferentes bajo una relación simple. La tabla de enlace guarda únicamente las parejas que realmente participan, no todas las combinaciones posibles."
        },
        {
          "id": "TEI-2007-014",
          "title": "Qué no exige el modelo relacional",
          "body": "En el modelo relacional no existe una regla que imponga que los atributos de tablas distintas estén «ordenados» entre sí. Sí importan dominios, unicidad e integridad referencial. La presentación visual no constituye una restricción de integridad.",
          "application": "Cambiar el orden de las columnas en una presentación no destruye la referencia entre empleado y departamento. En cambio, introducir un departamento inexistente sí puede infringir integridad referencial si hay una clave foránea activa."
        },
        {
          "id": "TEI-2007-015",
          "title": "Modelo conceptual entidad-relación",
          "body": "Para describir el problema sin comprometerse aún con un motor, dibuja entidades, atributos y asociaciones. Después traduce ese esquema al modelo lógico. Confundir los niveles lleva a elegir índices antes de haber definido qué hecho se guarda.",
          "application": "Una entidad puede ser algo físico, como un equipo, o un hecho, como una emisión. Una relación explica cómo se vinculan. Dibujar ambos elementos ayuda a detectar datos que de otro modo quedarían sin propietario lógico."
        },
        {
          "id": "TEI-2007-020",
          "title": "Grado y cardinalidad de una tabla",
          "body": "Grado tres significa tres atributos o columnas. Cardinalidad diez significa diez tuplas o filas. No inviertas ambos términos ni confundas la cardinalidad de una tabla con la notación de multiplicidad de una asociación.",
          "application": "Si añades una cuarta columna, cambia el grado y pueden seguir existiendo diez filas. Si insertas otra fila, la cardinalidad aumenta a once y el grado permanece igual. Esta variación separa las dos magnitudes."
        }
      ],
      "intro": "Antes de dibujar columnas, completa la frase «cada fila representa…». Esa decisión determina qué clave distingue las filas, qué valores pueden repetirse y dónde deben aparecer las referencias a otras tablas."
    },
    {
      "title": "Seleccionar, contar y combinar resultados",
      "walkthroughs": [
        {
          "code": "SELECT programa\nFROM audiencias\nWHERE fecha = '2026-10-01'\nORDER BY espectadores DESC\nLIMIT 5;",
          "note": "Esta variante del banco pide cinco programas de un día concreto. Filtrar antes de ordenar impide que un récord de otro día desplace a un programa válido. DESC sitúa la audiencia mayor al principio. Si se esperan empates y se requiere un orden reproducible, añade un criterio secundario estable."
        },
        {
          "code": "SELECT departamento, SUM(importe) AS total\nFROM gastos\nGROUP BY departamento\nHAVING SUM(importe) > 1000;",
          "note": "Con dos gastos de 600 y 550 en Sonido y uno de 900 en Vídeo, los totales son 1150 y 900. HAVING deja solo Sonido. Si sustituyes esa condición por WHERE importe > 1000, desaparecen las tres filas antes de poder sumarlas. El momento en que filtras cambia la pregunta que responde la consulta."
        }
      ],
      "notes": [
        {
          "id": "T08-010",
          "title": "Elegir una única columna de salida",
          "body": "SELECT nombre FROM personas devuelve una columna. Si hay tres filas, dos llamadas Ana y una Luis, salen los tres valores porque se eligió la columna sin pedir que se eliminen repeticiones. Con DISTINCT quedarían dos nombres. Con WHERE podrías seleccionar antes a una parte de las personas."
        },
        {
          "id": "T08-014",
          "title": "Ausencia de correo",
          "body": "NULL expresa ausencia de valor conocido. WHERE correo IS NULL localiza esas filas. Una cadena vacía sigue siendo un valor de texto y no satisface la misma condición.",
          "application": "En SQL la comparación ordinaria con un valor desconocido no da un verdadero utilizable como filtro. Por eso correo = NULL no sustituye a IS NULL. Para exigir presencia utiliza IS NOT NULL."
        },
        {
          "id": "T08-015",
          "title": "Patrón de prefijo",
          "body": "LIKE 'a%' exige la a inicial y admite cualquier continuación, incluso ninguna. Colocar el comodín al principio buscaría otra relación con el texto. La sensibilidad a mayúsculas depende del motor y configuración.",
          "application": "Compara a%, %a y %a%. Buscan respectivamente comienzo, final y presencia en cualquier posición. El guion bajo de LIKE representa un único carácter, útil si se pide una longitud concreta."
        },
        {
          "id": "T08-016",
          "title": "Orden descendente",
          "body": "ORDER BY salario DESC coloca primero los salarios mayores. Añade un segundo criterio si quieres un orden estable entre empates. El orden de inserción no sustituye una cláusula de ordenación.",
          "application": "En un listado de los cinco primeros, decidir el criterio de desempate importa especialmente en la quinta posición. Si deben incluirse todos los empatados, el requisito cambia respecto a devolver exactamente cinco filas."
        },
        {
          "id": "T08-017",
          "title": "Contar filas y valores",
          "body": "Con cinco filas y dos valores nulos en correo, COUNT(*) cuenta cinco filas y COUNT(correo) tres valores presentes. Si dos de esos tres correos coinciden, COUNT(DISTINCT correo) da dos. La pregunta es si quieres contar filas, valores presentes o valores presentes distintos."
        },
        {
          "id": "T08-018",
          "title": "Filtrar antes o después de agrupar",
          "body": "WHERE selecciona operaciones individuales. HAVING selecciona grupos una vez calculados sus agregados. Para conservar departamentos cuya suma supera 1000, la comparación corresponde al grupo, aunque cada gasto individual sea menor.",
          "application": "Con gastos de 600 y 550 del mismo departamento, su suma supera 1000 aunque ninguno lo haga individualmente. Aplicar WHERE importe > 1000 antes de agrupar eliminaría precisamente las dos filas necesarias."
        },
        {
          "id": "T08-019",
          "title": "Conservar filas sin pareja",
          "body": "LEFT JOIN mantiene todas las filas del lado izquierdo. Cuando no existe coincidencia, las columnas derechas aparecen con NULL. Esto permite listar también departamentos que aún no tienen empleados.",
          "application": "Un filtro posterior que exija un valor derecho puede eliminar esas filas sin pareja. Si quieres conservarlas, distingue condiciones de emparejamiento en ON de condiciones finales en WHERE."
        },
        {
          "id": "T08-021",
          "title": "Sumar por departamento",
          "body": "SELECT departamento, SUM(importe) FROM gastos GROUP BY departamento produce un total por valor de departamento. SUM acumula los importes dentro de cada grupo. Sin agrupación se obtendría un único total global si solo se seleccionara el agregado.",
          "application": "Si Sonido tiene gastos de 30 y 40 y Vídeo uno de 50, salen dos filas con 70 y 50. Sumar solo los totales devuelve 120, pero ya no informa del reparto."
        },
        {
          "id": "T08-022",
          "title": "Dos coincidencias reales",
          "body": "Ana apunta al departamento 1 y Luis al 2. Eva tiene NULL. Un INNER JOIN por igualdad devuelve dos filas porque el tercer valor no produce coincidencia verdadera con ningún identificador. No multipliques filas sin considerar la condición ON.",
          "code": "empleados                  departamentos\nAna   → 1                  1\nLuis  → 2                  2\nEva   → NULL",
          "application": "Si cada empleado pudiera enlazar varias filas del otro lado, una persona podría producir varias filas de salida. Aquí el identificador del departamento es único y garantiza como máximo una pareja por empleado."
        },
        {
          "id": "H-008",
          "title": "Buscar el prefijo literal rt",
          "body": "nombre LIKE 'rt%' exige las letras iniciales seguidas de cualquier continuación permitida, incluida la cadena vacía. Colocar % antes de rt admitiría coincidencias con texto previo. Comprueba la sensibilidad a mayúsculas del motor utilizado.",
          "application": "Comprueba el patrón con tres entradas. rt y rtve encajan. arte empieza por a y no encaja aunque contenga rt. Si el requisito fuera «contiene rt», el patrón cambiaría a %rt%."
        },
        {
          "id": "H-040",
          "title": "Cinco programas con más espectadores",
          "body": "Filtra fecha = '2026-10-01', proyecta programa y ordena por espectadores DESC antes de LIMIT 5. La tabla ya tiene una fila por programa y día, de modo que el ejercicio no necesita sumar emisiones. Sin orden, LIMIT no garantiza los líderes.",
          "code": "SELECT programa FROM audiencias\nWHERE fecha = '2026-10-01'\nORDER BY espectadores DESC LIMIT 5;",
          "application": "Cambia la unidad de la tabla a una fila por pase. Ahora un programa podría ocupar dos posiciones del listado. Antes de agrupar habría que decidir si se busca suma, media o máximo por programa. Esa decisión no se deduce de LIMIT."
        },
        {
          "id": "TEI-2023-027",
          "title": "Seis filas en el diseñador de consultas",
          "body": "La primera alternativa acepta cuatro filas de Madrid. La segunda exige Valencia y edad superior a 40, condición que cumplen Jorge y Silvia. Al ser ciudades distintas no hay solapamiento, por lo que el resultado contiene 4 + 2 = 6 registros.",
          "code": "Nombre      Edad  Ciudad\nJorge        55   Valencia\nMiguel       23   Sevilla\nMartin       25   Valencia\nGonzalo      32   Barcelona\nDavid        51   Madrid\nMaria        40   Madrid\nJuan         35   Sevilla\nCatalina     28   Madrid\nEsther       37   Madrid\nSilvia       44   Valencia\nJose         25   Valencia\nAntonio      49   Bilbao\n\nSELECT Nombre, Edad, Ciudad FROM empleados\nWHERE Ciudad = 'Madrid'\n   OR (Edad > 40 AND Ciudad = 'Valencia');",
          "application": "Prueba qué pasaría con una persona de Madrid de 30 años. Cumple la primera alternativa y entra. Una persona de Valencia de exactamente 40 queda fuera porque el límite es estricto. Esa comparación revela a qué rama se aplica la edad."
        },
        {
          "id": "TEI-2023-034",
          "title": "Qué selecciona SELECT",
          "body": "SELECT obtiene información de una o varias tablas. La lista de selección decide las columnas mostradas y WHERE puede reducir filas. Leer un resultado no modifica por sí mismo los registros consultados.",
          "code": "SELECT titulo FROM programas;",
          "application": "Con SELECT titulo FROM programas WHERE activo = 1 se lee una propiedad de cada programa activo. Si quieres además su código, cambia la lista de columnas. Si quieres otra población, modifica la condición."
        },
        {
          "id": "TEI-2023-083",
          "title": "Unir mediante una condición",
          "body": "JOIN empareja filas de tablas según ON u otra condición apropiada. Enlazar factura.cliente con cliente.id incorpora información del cliente correspondiente. Sin la condición correcta pueden aparecer filas sobrantes o desaparecer coincidencias reales.",
          "application": "Si un cliente tiene tres facturas, al unirlo con ellas sus datos pueden aparecer tres veces. Eso es una consecuencia de la relación 1:N. Antes de deduplicar decide si buscas una fila por factura o una por cliente."
        },
        {
          "id": "TEI-2025-013",
          "title": "Leer el asterisco en SELECT",
          "body": "En SELECT * FROM nombreTabla, el asterisco pide todas las columnas. Como no hay WHERE, entran también todas las filas. Si una tabla tiene tres columnas y diez filas, obtienes esas tres columnas en las diez filas. Para cambiar qué datos se muestran por fila modifica la proyección. Para cambiar qué filas entran, añade un filtro."
        },
        {
          "id": "TEI-2025-024",
          "title": "Distinguir contar de listar",
          "body": "SELECT COUNT(*) FROM tabla produce un resultado agregado de una fila. Si la tabla está vacía, esa fila contiene 0. SELECT * devuelve cero filas en el mismo caso. La diferencia es la forma del resultado, además de los datos que contiene."
        },
        {
          "id": "TEI-P2025-021",
          "title": "BETWEEN incluye los extremos",
          "body": "WHERE salario BETWEEN 5000 AND 10000 conserva también salarios iguales a 5000 o 10000. SELECT * mantiene todas las columnas de las filas que pasan ese filtro. No devuelve todos los empleados ni solo la columna salario.",
          "application": "Para comprobar los límites inventa cinco salarios: 4999, 5000, 7500, 10000 y 10001. Pasan los tres centrales. Esta prueba distingue BETWEEN de una comparación estricta por ambos extremos."
        },
        {
          "id": "TEI-P2025-031",
          "title": "Los diez primeros de una fecha",
          "body": "Filtra primero fecha = '2025-01-01'. Ordena las filas restantes por audiencia DESC y limita el resultado a diez. LIMIT sin ORDER BY podría elegir cualquier decena y ordenar antes de filtrar conceptualmente no responde a la clasificación pedida.",
          "code": "SELECT * FROM audiencias\nWHERE fecha = '2025-01-01'\nORDER BY audiencia DESC LIMIT 10;",
          "application": "La premisa de una fila por programa y día evita agrupar antes de ordenar. Si hubiera varias emisiones por programa, primero habría que decidir qué medida representa la audiencia del programa."
        },
        {
          "id": "TEI-P2020-001",
          "title": "La subconsulta devuelve 17",
          "body": "Fuera de Dirección quedan antigüedades 6, 17 y 9. Su máximo es 17. La consulta exterior busca la fila con ese valor y obtiene Martín. Perder el filtro de departamento habría hecho ganar al valor 21 de Rodríguez.",
          "code": "Antigüedad por departamento\nComercial 6 · Dirección 21 · Ingeniería 17 · Recursos humanos 9\n\nSELECT apellido FROM empleados\nWHERE antiguedad = (\n  SELECT MAX(antiguedad) FROM empleados\n  WHERE departamento <> 'Dirección'\n);",
          "application": "Observa que el filtro de departamento pertenece a la consulta interior. Si otra persona, incluso de Dirección, tuviera también 17, la comparación exterior del ejemplo podría devolver más de un apellido. Los datos concretos hacen que salga uno."
        },
        {
          "id": "TEI-2011-005",
          "title": "Máximos por categoría con empates",
          "body": "La subconsulta forma pares de categoría y máxima duración. La consulta exterior selecciona los vídeos cuyo par figura en ese conjunto. Si dos vídeos de la misma categoría empatan en la duración máxima, ambos satisfacen la condición.",
          "code": "SELECT categoria, idvideo, titulo, duracion\nFROM t_videos\nWHERE (categoria, duracion) IN (\n  SELECT categoria, MAX(duracion)\n  FROM t_videos GROUP BY categoria\n);",
          "application": "Imagina que Radio tiene piezas de 60 y 45 minutos y Deportes una de 45. La subconsulta devuelve (Radio,60) y (Deportes,45). Si comparases solo duraciones, aceptarías por error los 45 minutos de Radio. Comparar los dos campos conserva el máximo de cada categoría."
        },
        {
          "id": "TEI-2007-017",
          "title": "Construir un SELECT con filtro y orden",
          "body": "Para listar nombre y edad de contactos de Madrid, selecciona ambas columnas, indica FROM contactos y filtra ciudad en WHERE. ORDER BY se coloca después del filtro y fija el orden pedido. Respeta la secuencia sintáctica de cláusulas. En el ejemplo queda SELECT nombre, edad FROM contactos WHERE ciudad = 'Madrid' ORDER BY nombre.",
          "application": "La consulta pide dos columnas y solo registros de Madrid. ORDER BY nombre organiza esas filas por nombre en sentido ascendente por defecto. Si dos nombres coinciden, no se ha especificado cómo deshacer ese empate."
        }
      ],
      "intro": "Resuelve SQL sobre una tabla pequeña de papel. Empareja las filas, elimina las que incumplan el filtro, forma los grupos y calcula sus valores. Al final elige columnas, orden y límite. Es un método de razonamiento sobre el resultado."
    },
    {
      "title": "Cambiar datos y conservar la consistencia",
      "walkthroughs": [
        {
          "code": "INSERT INTO personas(nombre) VALUES ('Ana');\nSELECT nombre FROM personas WHERE correo IS NULL;",
          "note": "La primera instrucción crea una fila si las demás columnas tienen valores permitidos o predeterminados. La segunda proyecta una sola columna y filtra las filas cuyo correo falta. Si en cambio quieres todas las columnas, el asterisco en SELECT cambia la proyección. El filtro sigue decidiendo qué filas aparecen."
        }
      ],
      "notes": [
        {
          "id": "T08-011",
          "title": "Insertar una persona",
          "body": "INSERT INTO personas(nombre) VALUES ('Ana') añade una fila y asigna Ana al campo indicado. Los demás campos deben poder tomar sus valores predeterminados, generados o nulos según el esquema.",
          "application": "Si el esquema exige correo y no hay valor predeterminado, esa inserción puede rechazarse. Para anticipar el resultado consulta las restricciones de las columnas omitidas."
        },
        {
          "id": "T08-012",
          "title": "Actualizar sin filtro",
          "body": "UPDATE personas SET activo=0 intenta modificar todas las filas porque no hay condición WHERE. Antes de una modificación real comprueba el conjunto objetivo y las restricciones o transacciones aplicables.",
          "code": "UPDATE personas SET activo = 0;",
          "application": "Para desactivar únicamente a la persona 5 habría que añadir WHERE id=5. Puedes anticipar el alcance consultando con el mismo filtro y comprobando qué identificadores aparecen."
        },
        {
          "id": "T08-013",
          "title": "Borrar por identificador",
          "body": "DELETE FROM personas WHERE id=5 elimina las filas que cumplan esa igualdad si las restricciones lo permiten. Mantiene la estructura de la tabla. Si el identificador no existe, la operación puede afectar a cero filas.",
          "application": "Si hay otras filas que la referencian, una restricción puede impedir el borrado o aplicar una acción declarada, como cascada. Comprueba esa relación antes de afirmar que solo cambiará una tabla."
        },
        {
          "id": "TEI-2025-012",
          "title": "Crear la estructura",
          "body": "CREATE pertenece a DDL cuando define objetos como tablas o vistas. Establece qué estructuras existen. INSERT, por el contrario, añade valores a una estructura ya definida.",
          "application": "CREATE TABLE sala (id INTEGER PRIMARY KEY) define la estructura y puede dejarla vacía. INSERT INTO sala (id) VALUES (1) incorpora la primera fila. Estudia la diferencia observando qué existe después de cada paso."
        },
        {
          "id": "TEI-2025-047",
          "title": "Sentencias de manipulación",
          "body": "INSERT, UPDATE y DELETE operan sobre el contenido. En la clasificación amplia del ejercicio también se agrupa SELECT en DML. Otras clasificaciones distinguen DQL para consultas. Identifica primero si se trata de datos o de definición de estructuras.",
          "application": "Un truco de razonamiento consiste en observar el sustantivo afectado. Añadir una columna cambia el esquema. Modificar el valor de esa columna en una fila cambia datos. La palabra «modificar» aislada no basta para clasificar."
        },
        {
          "id": "TEI-2020-008",
          "title": "Deshacer una transacción",
          "body": "ROLLBACK cancela los cambios aún no confirmados de la transacción según su ámbito. Una vez confirmado el trabajo con COMMIT, otro ROLLBACK ordinario no deshace aquel commit pasado. Identifica el límite de la transacción.",
          "application": "Si una operación descuenta saldo y la siguiente no puede abonarlo, ambas deben haberse incluido en la misma transacción para cancelar el conjunto. Confirmar la primera por separado rompe esa posibilidad de vuelta atrás conjunta."
        },
        {
          "id": "TEI-2020-025",
          "title": "Procedimiento almacenado",
          "body": "CREATE PROCEDURE define una rutina en el gestor para poder invocarla posteriormente. Definirla y ejecutarla son pasos distintos. La sintaxis de parámetros y llamada depende del motor.",
          "application": "Una rutina podría recibir una fecha de cierre y ejecutar varias operaciones relacionadas. CREATE PROCEDURE registra la definición. Para obtener el efecto hay que invocar después el procedimiento según la sintaxis de la plataforma."
        },
        {
          "id": "TEI-2011-003",
          "title": "Desarrollar el acrónimo DML",
          "body": "Data Manipulation Language reúne operaciones sobre los datos de una estructura existente. En un ejercicio de clasificación, pregunta si cambia una fila o la definición de la tabla. Esa decisión separa DML de DDL.",
          "application": "Cuando una pregunta diga «crear», averigua qué se crea. Crear una tabla es definición. Crear un registro dentro de una tabla existente suele expresarse con INSERT y corresponde a manipulación."
        },
        {
          "id": "TEI-2011-008",
          "title": "Vaciar datos y mantener tabla",
          "body": "DELETE sin WHERE solicita eliminar todas las filas y conserva la definición de columnas y restricciones. DROP TABLE eliminaría el objeto. Las restricciones y permisos siguen pudiendo condicionar la operación.",
          "application": "Si después deseas volver a insertar personas en la tabla vacía, la definición sigue disponible. Esa prueba mental sirve para distinguir una operación sobre contenido de la eliminación del propio objeto."
        },
        {
          "id": "TEI-2011-009",
          "title": "Descuento condicionado de veinte unidades",
          "body": "UPDATE productos SET precio = precio - 20 WHERE precio >= 100 evalúa el umbral para cada fila. Un precio 100 pasa a 80 y uno de 90 queda intacto. El descuento es una cantidad fija y no un porcentaje.",
          "application": "Si repites la operación sobre un precio inicial de 150, pasa a 130 y después a 110. Una actualización repetida puede producir otro descuento. Comprueba el estado de partida cuando se reintenta una operación."
        },
        {
          "id": "TEI-2007-004",
          "title": "Trabajo transaccional operativo",
          "body": "OLTP significa Online Transaction Processing. Atiende operaciones frecuentes, como registrar una reserva o actualizar existencias. Interesan respuesta rápida, consistencia y concurrencia entre transacciones cortas.",
          "application": "Una consulta analítica que agrega años completos de audiencias plantea una carga distinta, asociada a OLAP. Reconoce OLTP cuando predominan altas, reservas y cambios pequeños que deben quedar confirmados de forma consistente."
        },
        {
          "id": "TEI-2007-010",
          "title": "Las garantías ACID",
          "body": "Atomicidad agrupa todo o nada, consistencia conserva las reglas, aislamiento coordina concurrencia y durabilidad preserva lo confirmado frente a los fallos previstos. En una transferencia ambas cuentas deben recoger un único resultado válido.",
          "application": "El aislamiento admite niveles con garantías diferentes frente a concurrencia. La durabilidad protege lo confirmado ante los fallos previstos, pero no conserva todas las versiones frente a borrados posteriores autorizados."
        },
        {
          "id": "TEI-2007-013",
          "title": "Cambiar el esquema con DDL",
          "body": "CREATE TABLE y DROP TABLE definen o eliminan la estructura. Pertenecen al lenguaje de definición de datos. Armar o desmontar la tabla es una decisión distinta de insertar o borrar las filas que contiene.",
          "application": "ALTER TABLE permite modificar una estructura existente. Añadir una columna con ALTER y rellenarla después con UPDATE son dos fases y pertenecen a categorías distintas de SQL."
        },
        {
          "id": "TEI-2007-018",
          "title": "Eliminar una vista",
          "body": "DROP VIEW elimina la definición del objeto vista. En una vista ordinaria, los datos de las tablas base permanecen. No uses DELETE para expresar que se quiere retirar la propia definición.",
          "application": "Una vista puede ocultar columnas o reunir varias tablas. Retirarla puede romper consultas que dependan de ese nombre aunque las tablas sigan intactas. Revisa dependencias antes de una modificación del esquema."
        }
      ],
      "intro": "Distingue tres escalas de cambio. Puedes modificar la definición de una tabla, actualizar filas concretas o agrupar varias operaciones para que se confirmen juntas. Comprueba qué quedaría si algo fallase a mitad."
    }
  ],
  [
    {
      "title": "Seguir los valores de un programa",
      "walkthroughs": [
        {
          "code": "[...Array(5).keys()].slice(1, 2)\n[0, 1, 2, 3].slice(1, 3)",
          "note": "Los índices del primer array son 0, 1, 2, 3 y 4. El intervalo comienza en 1 y para antes de 2, por lo que devuelve el array [1]. En la segunda línea el extremo final es 3 y el resultado es [1, 2]. En ambos casos se obtiene un array nuevo. No se extrae un número suelto ni se modifica el original."
        }
      ],
      "notes": [
        {
          "id": "T09-001",
          "title": "Automatizar con resultados comprobables",
          "body": "Un script expresa los mismos pasos de modo repetible. Reduce el trabajo manual, pero también puede repetir un error a gran escala. Define entradas, resultado esperado y comportamiento ante fallos antes de programar la tarea.",
          "application": "Si el trabajo se reintenta tras una interrupción, comprueba si ya existe parte del resultado. Un buen diseño evita duplicar registros o sobrescribir el único original al repetir la ejecución."
        },
        {
          "id": "T09-002",
          "title": "Seguir una reasignación",
          "body": "cantidad empieza en 3. La asignación compuesta += 2 lee el valor anterior y guarda 5. En la última línea se calcula primero 5 × 2 y luego se resta 1. El valor final almacenado es 9.",
          "code": "cantidad = 3\ncantidad += 2\ncantidad = cantidad * 2 - 1",
          "application": "Escribe una columna con el valor después de cada línea y otra con la expresión que lo produjo. Una asignación utiliza el valor anterior del lado derecho antes de sustituirlo."
        },
        {
          "id": "T09-003",
          "title": "Sumar cadenas",
          "body": "En Python las comillas convierten \"12\" y \"3\" en texto. El operador + aplicado a cadenas concatena sus caracteres. El resultado es \"123\" y sigue siendo str. Para obtener 15 haría falta convertir los operandos a números.",
          "application": "La representación visual puede engañar. Para comprobarlo mentalmente intenta otra suma. Añadir el texto \"4\" produce \"1234\", mientras sumar cuatro al entero 123 produciría 127."
        },
        {
          "id": "T09-004",
          "title": "Elegir una rama",
          "body": "if evalúa una condición y ejecuta el bloque correspondiente. else cubre el caso restante. Una rama decide qué instrucciones se ejecutan en esta ocasión, mientras un bucle puede repetirlas varias veces.",
          "application": "Para clasificar una temperatura, prueba justo el umbral. Con temperatura > 80 el valor 80 va a la alternativa. Con >= entra en la rama principal. Esa igualdad suele decidir los casos de examen."
        },
        {
          "id": "T09-005",
          "title": "Límite exclusivo de range",
          "body": "range(1,6,2) empieza en 1 y avanza de dos en dos. Visita 1, 3 y 5. El siguiente candidato sería 7 y queda fuera. El extremo 6 marca el límite excluido.",
          "application": "Prueba ahora range(6,1,-2). El paso negativo recorre 6, 4 y 2. Se detiene al llegar o pasar el límite inferior excluido. Marca siempre inicio, límite y signo del paso."
        },
        {
          "id": "T09-006",
          "title": "Una condición que nunca cambia",
          "body": "Si n vale 3 y el cuerpo de while n > 0 nunca modifica n ni sale del bucle, la condición sigue siendo verdadera. Traza el valor al inicio y al final de una vuelta para detectar este fallo.",
          "code": "n = 3\nwhile n > 0:\n    print(n)",
          "application": "Si después de imprimir restas uno a n dentro del bucle, la secuencia pasa a ser 3, 2, 1 y se detiene cuando n vale cero. Colocar esa resta fuera del cuerpo no resolvería el problema."
        },
        {
          "id": "T09-007",
          "title": "Dar nombre a un cálculo",
          "body": "Una función encapsula instrucciones bajo un nombre y recibe parámetros. Una vez probado el cálculo, distintos sitios pueden invocarlo con entradas distintas. Devolver el resultado permite que la llamada participe en otro cálculo.",
          "application": "Una función que convierte segundos a milisegundos recibe 3 y devuelve 3000. Otra parte del programa puede reutilizar el valor para programar un temporizador. Imprimirlo sin devolverlo no proporciona ese dato al llamador."
        },
        {
          "id": "T09-008",
          "title": "Conversión inválida",
          "body": "int('abc') recibe una cadena, pero su contenido no representa un entero. Python genera ValueError. Un programa de entrada de datos puede capturarlo para solicitar un valor válido sin confundir el fallo con un cero real.",
          "application": "Distingue un dato mal escrito de uno válido pero fuera del intervalo. int('150') puede convertirse correctamente y aun así incumplir una edad máxima de 120. Son dos validaciones sucesivas."
        },
        {
          "id": "T09-009",
          "title": "Fallo de una copia",
          "body": "Si falla el traslado, conserva el original, registra el error y comunica que el destino no quedó verificado. Un script que sigue como si hubiera terminado puede provocar que alguien borre la única copia íntegra.",
          "application": "Imagina que se llena el destino a mitad de una grabación. Ver un archivo con el nombre esperado no demuestra que esté completo. Comprueba el resultado y permite distinguirlo de una copia válida."
        },
        {
          "id": "H-041",
          "title": "Acumulador de Python",
          "body": "Con total inicialmente cero, range(1,5) aporta 1, 2, 3 y 4. Después de cada suma los estados son 1, 3, 6 y 10. Incluir el 5 daría 15, pero ese límite está excluido.",
          "code": "total = 0\nfor n in range(1, 5):\n    total += n",
          "application": "Una comprobación sin ejecutar Python consiste en emparejar extremos. Uno más cuatro da cinco y dos más tres también da cinco. El total diez confirma la traza y demuestra que el límite superior no se incluyó."
        },
        {
          "id": "H-043",
          "title": "Extraer un intervalo en JavaScript",
          "body": "Sobre [0,1,2,3], slice(1,3) empieza en el índice 1 y se detiene antes del 3. Copia los valores 1 y 2 en un nuevo array. El parámetro final es un índice excluido, no el número de elementos que quieres copiar.",
          "code": "[0, 1, 2, 3].slice(1, 3)",
          "application": "Para tomar hasta el final se puede omitir el segundo argumento. Sobre el mismo array, slice(1) devuelve [1,2,3]. Comparar ambos resultados muestra exactamente qué elemento excluye el límite 3."
        },
        {
          "id": "TEI-P2025-008",
          "title": "Usar el resto para comprobar paridad",
          "body": "En Python, num % 2 == 0 es verdadero para enteros pares. El operador % calcula el resto y == compara ese resultado con cero. Un solo signo igual expresaría asignación en otros contextos y no esta comparación.",
          "application": "Prueba con 8 y 9. Ocho dividido entre dos deja resto cero y entra en la rama. Nueve deja resto uno y la omite. El cero también es par, un caso frontera útil para comprobar la condición."
        },
        {
          "id": "TEI-P2025-014",
          "title": "Desenrollar la recursión MiFunc",
          "body": "MiFunc(10) delega en 9 porque 10 es par. Los pares siguientes también delegan y los impares se suman hasta el caso base 1. La suma 9 + 7 + 5 + 3 + 1 produce 25. No se están sumando todos los enteros.",
          "code": "def MiFunc(x):\n    if x == 1:\n        return 1\n    if x % 2 == 0:\n        return MiFunc(x - 1)\n    return x + MiFunc(x - 1)\n\nprint(MiFunc(10))",
          "application": "Haz una columna con x y otra con la contribución. Para 10, 9, 8 y 7 anota 0, 9, 0 y 7. Continúa hasta 1. El caso base devuelve uno y evita que la cadena siga descendiendo indefinidamente."
        },
        {
          "id": "TEI-P2025-015",
          "title": "Un slice de un solo elemento",
          "body": "Array(5).keys() enumera 0, 1, 2, 3 y 4. Al expandirlos obtienes un array. slice(1,2) toma el elemento de índice 1 y excluye el 2. Devuelve [1], que sigue siendo un array.",
          "application": "Cambia solo el extremo final a 4. El resultado pasa a ser [1,2,3]. Esta variante demuestra por qué interpretar el segundo argumento como cantidad de elementos produce respuestas erróneas."
        },
        {
          "id": "TEI-P2025-017",
          "title": "Construir una tupla",
          "body": "En Python, (9,6,3) crea una tupla de tres elementos ordenados. Puedes leerlos por índice y no reasignar posiciones como en una lista. Los paréntesis y las comas del ejemplo no representan una llamada a función.",
          "application": "Una tupla de un único elemento necesita la coma, como (9,). La expresión (9) sigue siendo un entero agrupado con paréntesis. Para varias entradas las comas ya hacen visible la estructura."
        },
        {
          "id": "TEI-P2025-029",
          "title": "El factor omitido en C",
          "body": "El código disminuye n antes de multiplicar el acumulador. Con n = 4 multiplica por 3, 2 y 1, produciendo 6 en vez de 24. El defecto se localiza comparando los factores que entran con los que exige la definición.",
          "code": "int S = 1;\nwhile (n > 1) {\n    n--;\n    S *= n;\n}",
          "application": "Para detectarlo basta una entrada pequeña. Con n igual a 2, debería salir 2 y el cálculo multiplica por 1. Probar únicamente n igual a 1 ocultaría el defecto porque el acumulador ya empieza en uno."
        },
        {
          "id": "TEI-P2025-030",
          "title": "Seguir array_reduce en PHP",
          "body": "range(5,1) genera 5,4,3,2,1. Desde cero se multiplica por 5, se suma 4, se multiplica por 3, se suma 2 y se multiplica por 1. El acumulador pasa por 0,4,12,14,14 y se imprime 14.",
          "code": "<?php\necho \"El resultado es: \", array_reduce(\n  range(5, 1),\n  function($acumulado, $numero) {\n    return ($numero % 2)\n      ? ($acumulado * $numero)\n      : ($acumulado + $numero);\n  },\n  0\n), PHP_EOL;",
          "application": "La rama se elige según el número recorrido y no según el acumulador. En la primera vuelta, el cinco impar multiplica por cero y deja cero. Esa primera operación explica por qué empezar sumando cinco alteraría toda la traza."
        },
        {
          "id": "TEI-2020-034",
          "title": "Igualdad flexible de PHP",
          "body": "$x == $y evalúa si ambos valores son iguales según las reglas de comparación y conversión de PHP. No exige la misma identidad de tipo que ===. Presta atención al operador exacto antes de razonar sobre números y cadenas.",
          "application": "El entero 7 y la cadena numérica \"7\" pueden dar verdadero con == y falso con === por su distinto tipo. No confundas ninguno con =, que se utiliza para asignar un valor."
        },
        {
          "id": "TEI-P2020-002",
          "title": "Concatenar las escrituras de dos bucles",
          "body": "Con el primer valor de i se escriben 0, 1 y 2. Con el segundo se escriben 1, 2 y 3. Como la salida no incluye espacios ni saltos, el lector ve 012123. No se pidió sumar los seis valores.",
          "code": "for (let i = 0; i < 2; i++) {\n  for (let j = 0; j < 3; j++) {\n    document.write(i + j);\n  }\n}",
          "application": "Para entenderlo, separa los dos niveles. En cada vuelta exterior, j empieza de nuevo en cero y llega a dos. La expresión i + j calcula un número por vuelta interior y document.write lo añade inmediatamente a la salida."
        },
        {
          "id": "TEI-P2020-008",
          "title": "El factorial recursivo",
          "body": "La llamada factorial(5) multiplica 5 × 4 × 3 × 2 × 1 y alcanza factorial(0), que devuelve 1. El caso base cierra la recursión y no altera el producto. El valor impreso es 120.",
          "code": "function factorial(n) {\n  if (n === 0) return 1;\n  return n * factorial(n - 1);\n}\nconsole.log(factorial(5));",
          "application": "Escribe las llamadas descendentes hasta cero y después las devoluciones ascendentes: 1, 1, 2, 6, 24 y 120. Esto permite distinguir el valor devuelto por una llamada intermedia del resultado final mostrado por console.log."
        },
        {
          "id": "TEI-2011-027",
          "title": "El resto en JavaScript",
          "body": "El operador % calcula el resto de la división, por ejemplo 17 % 5 da 2. Se utiliza para ciclos o paridad. El símbolo no aplica automáticamente porcentajes sobre un precio.",
          "application": "Por ejemplo, i % 3 para i igual a 0, 1, 2, 3 y 4 produce 0, 1, 2, 0 y 1. Esa repetición explica cómo usar el operador para agrupar turnos de tres en tres."
        },
        {
          "id": "TEI-2011-044",
          "title": "Índices anidados del array PHP",
          "body": "Primero resuelve array[i] para i de 0 a 4: produce 1, 2, 3, 5 y 8. Usa ahora esos valores como índices exteriores. Sus elementos valen 2, 3, 5, 13 y 55. El total es 78. Sumar solo los índices daría otro resultado.",
          "code": "<?php\n$array = array(1, 2, 3, 5, 8, 13, 21, 34, 55);\n$sum = 0;\nfor ($i = 0; $i < 5; $i++) {\n    $sum += $array[$array[$i]];\n}\necho $sum;\n?>",
          "application": "Traza una vuelta completa. Cuando i vale 3, el valor interior es 5 y el elemento de índice 5 es 13. Cuando i vale 4, se accede al índice 8 y se suma 55. Recuerda que el primer elemento tiene índice cero."
        }
      ],
      "intro": "Para leer un programa sin ejecutarlo, dibuja una columna por variable y una fila por vuelta o llamada. Lleva aparte lo que se imprime. Un valor intermedio, el retorno y el texto visible pueden ser diferentes."
    },
    {
      "title": "Consolas, paquetes y transformación de texto",
      "walkthroughs": [
        {
          "code": "ruta=\"Partes de emisión/datos.txt\"\nsed 's/error/aviso/g' \"$ruta\"",
          "note": "La primera línea guarda una ruta con espacios. La segunda pasa esa ruta como un único argumento. Sobre la línea «error de audio, error de vídeo», la salida será «aviso de audio, aviso de vídeo». El archivo original conserva su contenido. Sin la g solo cambiaría la primera coincidencia de esa línea."
        }
      ],
      "notes": [
        {
          "id": "T09-010",
          "title": "Variables de PowerShell",
          "body": "El prefijo $ indica que se quiere el contenido de la variable, como en $nombre. Sin él, según el contexto, el texto puede interpretarse como palabra literal u orden. Identifica primero en qué shell se ejecuta el ejemplo.",
          "application": "En $nombre = \"Ana\", el nombre de la variable es nombre y el valor es Ana. La asignación cambia el valor que leerán las expresiones posteriores en el ámbito correspondiente."
        },
        {
          "id": "T09-011",
          "title": "Objetos en la tubería",
          "body": "Un cmdlet puede entregar al siguiente objetos con propiedades y tipos. Así el filtro puede usar una propiedad numérica directamente. La tabla que ves en pantalla es una presentación de los datos y no necesariamente lo que circula entre cmdlets.",
          "application": "Si filtras procesos por consumo, es preferible comparar la propiedad numérica antes de pedir una presentación formateada. Una cadena que contiene unidades puede ordenarse alfabéticamente y producir un orden inesperado."
        },
        {
          "id": "T09-012",
          "title": "Asignación en Bash",
          "body": "nombre=\"Ana\" asigna una cadena sin espacios alrededor de =. Añadir espacios cambia la separación de palabras que realiza el shell y puede hacer que intente ejecutar nombre como orden.",
          "application": "Para utilizar después la variable se expande con el signo dólar. La línea de asignación introduce el nombre y la lectura recupera lo que se guardó. Distingue ambas fases al trasladar ejemplos desde PowerShell."
        },
        {
          "id": "T09-013",
          "title": "Una ruta con espacios",
          "body": "Al pasar una variable de ruta entre comillas dobles se conserva como un solo argumento. Sin comillas los espacios y ciertos patrones pueden cambiar el número de argumentos entregados. El problema ocurre antes de que el programa abra el archivo.",
          "application": "Una carpeta llamada Partes de emisión debe llegar a la orden como una sola ruta. Escribir \"$ruta\" permite expandir su valor conservando los espacios. Entre comillas simples se conservaría literalmente el signo dólar."
        },
        {
          "id": "H-042",
          "title": "Sustituir todas las coincidencias con sed",
          "body": "En sed 's/error/aviso/g' datos.txt, s indica sustitución y g extiende el cambio a todas las coincidencias de cada línea. La salida muestra el resultado transformado. Como no se solicita edición en el archivo, el original permanece intacto.",
          "application": "Con la entrada «error uno, error dos» esperas «aviso uno, aviso dos». Si quitas la g, la segunda coincidencia de esa misma línea permanece intacta. La siguiente línea vuelve a empezar su propia búsqueda."
        },
        {
          "id": "TEI-2023-059",
          "title": "PowerShell como herramienta administrativa",
          "body": "PowerShell combina shell y lenguaje de scripting. Permite consultar recursos y automatizar su administración con comandos reutilizables. Los cmdlets reciben y entregan objetos, facilitando operaciones sobre propiedades concretas.",
          "application": "Un ejemplo es obtener servicios, seleccionar los detenidos y presentar sus nombres. Cada etapa trabaja con propiedades del resultado anterior. Esto evita depender del espaciado de las columnas que ve una persona."
        },
        {
          "id": "TEI-2023-076",
          "title": "Sustituciones con sed",
          "body": "sed aplica transformaciones a un flujo de líneas. Una orden de sustitución busca un patrón y escribe el texto reemplazado en su salida. Para decidir si cambia el archivo original hay que leer las opciones de invocación.",
          "application": "Para leer s/ayer/hoy/g, identifica operación s, patrón ayer, sustitución hoy y modificador global. Sin g, una línea que contenga dos veces la palabra conservará la segunda aparición sin cambiar."
        },
        {
          "id": "TEI-2025-084",
          "title": "Instalar dependencias Python",
          "body": "pip obtiene e instala distribuciones de paquetes Python. Conviene vincularlo al intérprete o entorno virtual que ejecutará el proyecto. Instalar en otro entorno explica que el paquete figure instalado y aun así falle el import.",
          "application": "La forma python -m pip vincula la ejecución al intérprete indicado. Si trabajas con varios entornos, revisa cuál ejecuta el programa y en cuál instalaste la dependencia antes de repetir la instalación."
        },
        {
          "id": "TEI-2025-094",
          "title": "Dependencias de PHP",
          "body": "Composer lee las dependencias declaradas para un proyecto PHP y resuelve versiones compatibles. Diferéncialo de pip para Python y de un servidor web. Instalar una biblioteca no inicia por sí solo un servicio HTTP.",
          "application": "El manifiesto composer.json expresa requisitos y el archivo de bloqueo recoge la resolución concreta. Distinguir ambos ayuda a comprender por qué dos instalaciones con restricciones amplias podrían terminar usando versiones diferentes."
        },
        {
          "id": "TEI-P2025-003",
          "title": "Editar sin interfaz interactiva",
          "body": "sed permite describir una transformación y aplicarla sin abrir un editor visual. Normalmente emite el texto modificado por la salida. Si se pretende escribir sobre el archivo, comprueba la opción apropiada a la plataforma y conserva el original necesario.",
          "application": "Para una primera comprobación compara la salida con una línea conocida. Si solo quieres visualizar el cambio, basta la salida estándar. Si quieres conservar otra copia, debes decidir expresamente el destino de esa salida."
        },
        {
          "id": "TEI-P2025-033",
          "title": "Entorno de automatización Windows",
          "body": "PowerShell permite guardar órdenes en scripts y encadenar cmdlets que administran el sistema. Para reconocerlo en un ejemplo observa variables con $ y órdenes del estilo verbo-nombre. No lo confundas con las reglas sintácticas de cmd.exe.",
          "application": "En una cadena de cmdlets distingue obtener datos, filtrarlos y actuar. Comprobar primero la selección permite saber sobre qué equipos se aplicaría una operación administrativa antes de cambiar su estado."
        }
      ],
      "intro": "Una orden recibe argumentos, lee datos y produce una salida. Antes de interpretar los símbolos identifica el lenguaje. Las reglas de Bash, PowerShell y un lenguaje como Python asignan significados distintos a los mismos caracteres."
    },
    {
      "title": "La página que recibe el navegador",
      "walkthroughs": [
        {
          "code": "<link rel=\"stylesheet\" href=\"/estilo.css\">\n<a href=\"#emision\">Ir a emisión</a>\n<section id=\"emision\">\n  <img src=\"niveles.png\" alt=\"El canal derecho permanece en silencio\">\n</section>",
          "note": "El navegador solicita la hoja de estilo como recurso aparte. El enlace interior utiliza el identificador emision para desplazarse por la página. El texto alternativo comunica la observación que aporta la imagen incluso si no puede verse. Describirla solo como «gráfico» perdería precisamente la información que necesita quien intenta diagnosticar el canal."
        }
      ],
      "notes": [
        {
          "id": "T09-014",
          "title": "Semántica HTML",
          "body": "HTML describe qué representa cada elemento: un encabezado, un párrafo, un enlace o una imagen. Elegir una etiqueta adecuada transmite esa estructura a navegadores y tecnologías de asistencia aunque cambie el aspecto visual.",
          "application": "Un título que solo parece grande por su estilo puede carecer de nivel de encabezado. Usar h1, h2 y h3 según la jerarquía permite recorrer el documento y entender qué secciones dependen de otras."
        },
        {
          "id": "T09-015",
          "title": "Presentación con CSS",
          "body": "CSS asocia selectores con propiedades como alineación, tamaño y disposición. Una misma estructura HTML puede adoptar una columna en móvil y varias en escritorio modificando estilos, sin cambiar el contenido semántico.",
          "application": "En .aviso { text-align: center; } el selector escoge elementos y la declaración alinea su contenido. Si el estilo no aparece, comprueba por separado que el selector coincida y que otra regla no prevalezca."
        },
        {
          "id": "T09-016",
          "title": "Comportamiento en JavaScript",
          "body": "Un manejador de evento puede leer una selección y actualizar el DOM sin cargar otro documento. Esa capacidad de ejecutar lógica distingue JavaScript del marcado que define la estructura inicial.",
          "application": "Al seleccionar otro canal en una lista, el manejador puede recuperar su identificador, solicitar datos y sustituir el texto visible. El DOM es la representación en memoria sobre la que opera ese código."
        },
        {
          "id": "T09-017",
          "title": "Petición y respuesta",
          "body": "El cliente solicita un recurso u operación. El servidor comprueba la petición, realiza el trabajo correspondiente y devuelve una respuesta. La conexión entre ambos no expone necesariamente el código ni la base de datos del servidor.",
          "application": "Si el servidor ya ha enviado el resultado, cambiar el texto localmente en el navegador solo modifica la presentación de esa sesión. Para persistir un cambio, la aplicación debe enviarlo y el servidor aceptarlo."
        },
        {
          "id": "H-004",
          "title": "Alternativa textual de una imagen",
          "body": "En img el atributo alt aporta una alternativa al contenido informativo. Describe lo que hace falta saber para entender la página, por ejemplo que el canal derecho no presenta señal. El nombre del archivo rara vez transmite ese dato.",
          "application": "En una gráfica cuyo mensaje sea «las incidencias bajan de 20 a 8», esa tendencia comunica más información que «gráfica azul». Si una imagen es puramente decorativa, el tratamiento habitual es alt vacío. El supuesto original especifica que es informativa."
        },
        {
          "id": "H-006",
          "title": "Selector de clase CSS",
          "body": ".aviso selecciona los elementos cuya lista de clases contiene aviso. También coincide con class=\"aviso urgente\". El punto marca una clase y la almohadilla un identificador. No exige que aviso sea la única clase del elemento.",
          "application": "Un elemento con class=\"preaviso\" no coincide porque preaviso es otro nombre de clase. Un párrafo y un título sí pueden coincidir a la vez si ambos contienen aviso como clase independiente."
        },
        {
          "id": "H-017",
          "title": "Posiciones pares entre etiquetas mezcladas",
          "body": "Con hermanos h2, p, img y p, :nth-child(2n) selecciona las posiciones 2 y 4 contando todas las etiquetas. :nth-of-type calcula la posición dentro del mismo tipo y puede producir otra selección.",
          "application": "Añade un encabezado antes del primer hermano y vuelve a contar. Todos los elementos originales cambian de posición y de paridad. Esto explica por qué un estilo alterno puede desplazarse al modificar el marcado."
        },
        {
          "id": "TEI-2023-031",
          "title": "Enlazar una hoja externa",
          "body": "En HTML, link con rel=\"stylesheet\" identifica una hoja de estilo y href indica su URL. La ruta /estilo.css parte de la raíz del sitio. Definir el atributo correcto importa porque script y link cargan recursos de naturaleza diferente.",
          "application": "La forma mínima es <link rel=\"stylesheet\" href=\"/estilo.css\"> dentro de la cabecera. Las comillas de código son rectas. Si los estilos faltan, comprueba que el navegador recibió el archivo de la ruta indicada."
        },
        {
          "id": "TEI-2023-072",
          "title": "Codificar un formulario GET",
          "body": "El campo mensaje y el valor «hola a todos» forman la consulta ?mensaje=hola+a+todos en la codificación de formulario del ejemplo. Con GET los datos quedan en la URL. Un signo más aquí representa espacio codificado, no suma aritmética.",
          "application": "Separa la URL en origen, ruta y consulta. El interrogante inicia los parámetros, el igual separa nombre y valor y un ampersand permite añadir otro campo. Un signo más literal en el texto se codificaría como %2B."
        },
        {
          "id": "TEI-2025-004",
          "title": "Elementos en posición par",
          "body": ":nth-child(2n) coincide con los hijos en posiciones 2, 4, 6 y sucesivas de su padre. La cuenta empieza en uno y considera hermanos de cualquier etiqueta. No significa «el segundo elemento de cada clase».",
          "application": "Si el padre contiene un título y tres párrafos, el primer párrafo ocupa la segunda posición y el tercero la cuarta. Ambos coinciden con la posición par aunque, contando solo párrafos, sean primero y tercero."
        },
        {
          "id": "TEI-2025-040",
          "title": "Audio nativo de HTML",
          "body": "El elemento audio permite incluir una fuente que el navegador reproduce sin un complemento externo. Los controles pueden exponerse con el atributo controls. El navegador sigue necesitando un formato que pueda decodificar.",
          "application": "Una forma breve es <audio controls src=\"parte.mp3\"></audio>. La etiqueta crea el reproductor, src indica el recurso y controls solicita los mandos del navegador. Un fallo de descarga y un códec incompatible son diagnósticos separados."
        },
        {
          "id": "TEI-2025-046",
          "title": "Reconocer qué recibe el navegador",
          "body": "Si PHP genera un encabezado con el nombre de un programa, el navegador recibe el encabezado terminado en la respuesta. Inspeccionar esa respuesta permite leer el nombre y las etiquetas enviadas, mientras que para revisar cómo se eligió el programa hay que acudir a la lógica del servidor."
        },
        {
          "id": "TEI-2025-050",
          "title": "Alineación del texto",
          "body": "text-align actúa sobre la disposición horizontal del contenido en línea dentro de su caja. Para centrar las letras de un párrafo usa esa propiedad. Para reposicionar el bloque completo interesan otras propiedades de layout.",
          "application": "Imagina un párrafo que ocupa todo el ancho de una caja. Centrar sus letras deja la caja donde estaba. Para distinguir ambas tareas, dibuja el borde del párrafo y observa qué debe desplazarse."
        },
        {
          "id": "TEI-2025-066",
          "title": "La ventana del navegador",
          "body": "window representa el contexto global de una ventana del navegador y da acceso a servicios como temporizadores y ubicación. document representa el documento cargado. Acceder a una etiqueta de la página suele implicar este último objeto.",
          "application": "En un navegador se puede escribir window.document para llegar al documento. Evita generalizar que toda variable declarada en JavaScript se convierte en propiedad de window. El ámbito de módulos, let y const introduce diferencias."
        },
        {
          "id": "TEI-P2025-011",
          "title": "Abrir un enlace en otro contexto",
          "body": "target=\"_blank\" en un enlace solicita otro contexto de navegación, que el navegador suele mostrar como pestaña. No altera el recurso de destino. href sigue siendo el atributo que determina a qué dirección se navega.",
          "application": "Un enlace puede combinar href con target. El primero determina adónde se navega y el segundo dónde se presenta. El guion bajo forma parte del valor especial _blank y debe conservarse."
        },
        {
          "id": "TEI-2020-035",
          "title": "Consultar configuración PHP",
          "body": "phpinfo() produce información de versión, módulos y configuración del entorno. Ayuda a comprobar qué intérprete atiende una aplicación. Esa salida puede revelar información sensible y debe tratarse como diagnóstico restringido.",
          "application": "Un servidor puede tener una configuración para la línea de comandos y otra para las peticiones web. Al comparar versiones y extensiones asegúrate de mirar el entorno que realmente ejecuta la página afectada."
        },
        {
          "id": "TEI-2011-023",
          "title": "Esperar al DOM con jQuery",
          "body": "$(document).ready(...) registra una función que puede trabajar cuando el árbol del documento está preparado. Es útil si el script aparece antes de los elementos que quiere seleccionar. No necesita esperar a que terminen imágenes u otros recursos accesorios.",
          "application": "Si el selector busca un botón que aún no se ha analizado, la selección puede estar vacía. Retrasar esa consulta hasta que el documento esté preparado resuelve el problema de orden de construcción."
        },
        {
          "id": "TEI-2011-029",
          "title": "Diagnosticar una salida PHP incorrecta",
          "body": "Si el servidor entrega una cifra equivocada dentro del HTML, comprueba primero la respuesta recibida. Si ya contiene el error, revisa el cálculo, los datos y la plantilla que ejecutó el servidor. Si la cifra cambia después de recibir un valor correcto, estudia el código que modifica la página en el navegador."
        },
        {
          "id": "TEI-2011-032",
          "title": "Reducir bytes de JavaScript",
          "body": "Quitar espacios y comentarios prescindibles es minificar. Aplicar compresión de transporte reduce los bytes del envío. La opción del examen agrupa ofuscación y compresión, pero ofuscar pretende dificultar la lectura y por sí solo no garantiza menor tamaño.",
          "application": "Minificar acorta el texto fuente. Comprimir el transporte codifica esos bytes para enviarlos y el navegador los descomprime al recibirlos. Una reducción de transferencia tampoco garantiza que el algoritmo complete antes sus cálculos."
        },
        {
          "id": "TEI-2011-033",
          "title": "Leer un archivo completo desde PHP",
          "body": "file_get_contents devuelve el contenido como cadena si la lectura tiene éxito. Que devuelva texto no implica que lo haya interpretado como JSON o HTML. Comprueba además los errores de acceso antes de procesar el resultado.",
          "application": "El resultado de error puede ser false y un archivo vacío puede producir una cadena vacía válida. Distinguirlos mediante comparación estricta evita informar de un fallo cuando la lectura se completó sin contenido."
        },
        {
          "id": "TEI-2011-035",
          "title": "Modificar todos los embed encontrados",
          "body": "En $(\"embed\").attr('width','100%'), el selector localiza elementos por etiqueta y attr asigna el atributo a la colección encontrada. No modifica solo el primer objeto ni sustituye el contenido de las etiquetas.",
          "application": "Si hay tres elementos embed, el atributo width se escribe en los tres. Si no hay coincidencias, la selección está vacía y esa línea no crea un elemento nuevo. Las reglas CSS pueden influir además en el tamaño final visible."
        },
        {
          "id": "TEI-2007-041",
          "title": "Incluir un script en HTML",
          "body": "La etiqueta script delimita código o referencia un recurso de script mediante src. El navegador lo interpreta según su tipo y reglas de carga. Escribir las mismas instrucciones como párrafo las mostraría como texto.",
          "application": "En <script src=\"app.js\"></script>, el recurso se solicita aparte. En <script>console.log(1)</script>, el código forma parte del documento. Distingue ambas formas de enlazar o incluir la lógica."
        },
        {
          "id": "TEI-2007-044",
          "title": "Valor de una opción seleccionada",
          "body": "selectedIndex indica la posición elegida en la colección options. sel.options[sel.selectedIndex].value lee el valor de esa opción. El valor enviado por un formulario puede diferir de la etiqueta visible que leyó el usuario.",
          "application": "Si la opción visible «Madrid» tiene value=\"MAD\", la expresión devuelve MAD. Si no hay selección, selectedIndex puede ser −1. Comprueba ese caso antes de acceder a la propiedad de una opción inexistente."
        },
        {
          "id": "TEI-2007-048",
          "title": "Localizar el lugar de ejecución de PHP",
          "body": "Un navegador puede abrir la respuesta desde otro equipo sin tener PHP instalado. El equipo que necesita el intérprete es el servidor que genera esa respuesta. Por eso una página puede funcionar en un navegador recién instalado aunque dependa de extensiones PHP en el servidor."
        },
        {
          "id": "TEI-2007-053",
          "title": "Las capas del modelo de caja",
          "body": "CSS dispone contenido, padding, borde y margen. El padding separa contenido y borde y el margen separa la caja de sus vecinas. Distinguirlos permite corregir si el espacio sobrante está dentro o fuera del borde.",
          "application": "Con ancho de contenido de 100 píxeles, relleno de 10 y borde de 2 por cada lado, la caja exterior mide 124 antes de márgenes bajo content-box. Con border-box el ancho declarado ya incluye relleno y borde."
        },
        {
          "id": "TEI-2007-064",
          "title": "Código del servidor y respuesta pública",
          "body": "ASP y PHP ejecutados en el servidor pueden generar una respuesta sin entregar sus fuentes completos al cliente. El HTML, CSS y JavaScript enviados sí quedan accesibles al navegador. No coloques secretos en esa parte entregada.",
          "application": "Imagina que una página muestra el precio final calculado en PHP. El cliente puede leer esa cifra y todo script que la página le entregue. La fórmula que solo se ejecutó en el servidor permanece allí si se configuró correctamente."
        },
        {
          "id": "TEI-2007-080",
          "title": "Fragmento dentro de una página",
          "body": "En un enlace como href=\"#emision\", el signo # introduce el identificador de fragmento. El navegador busca el elemento con ese id en el documento. La almohadilla pertenece al destino del enlace y no al nombre del atributo id.",
          "application": "Para apuntar a un elemento de otra página puedes combinar ruta y fragmento, como programa.html#horarios. El fragmento guía al navegador dentro del recurso y normalmente no se envía como parte de la petición HTTP."
        }
      ],
      "intro": "Separa el documento que llega del servidor de lo que acaba mostrando la pantalla. HTML aporta estructura, CSS controla la presentación y JavaScript puede modificar el documento al responder a una acción."
    },
    {
      "title": "Comunicación entre programas",
      "notes": [
        {
          "id": "T09-018",
          "title": "Contrato de una API",
          "body": "Una API especifica operaciones utilizables, parámetros y resultados. Permite sustituir la implementación interna conservando el contrato. Si cambia el nombre de un campo o su tipo, un cliente que dependía de él puede dejar de funcionar.",
          "application": "Por ejemplo, una operación de parrilla recibe una fecha y devuelve emisiones con hora, título y canal. Una lista vacía puede indicar que ese día no hay emisiones. Un error de servicio tiene un significado diferente."
        },
        {
          "id": "T09-019",
          "title": "Recurso no encontrado",
          "body": "HTTP 404 significa que no se encontró el recurso solicitado en esa petición. Haber recibido el código indica que hubo respuesta HTTP. Antes de investigar el cable comprueba URL, ruta y disponibilidad de la pieza concreta.",
          "application": "Compara el alcance. Un único enlace roto sugiere revisar la dirección del recurso. Muchos errores 503 simultáneos apuntan a indisponibilidad de servicio. Sin respuesta HTTP todavía falta diagnosticar el transporte."
        },
        {
          "id": "T09-020",
          "title": "Validar en el servidor",
          "body": "La validación en el navegador orienta al usuario, pero el servidor puede recibir peticiones creadas por otros clientes. Debe comprobar por sí mismo tipos, límites, autorización y reglas de negocio antes de aceptar los datos.",
          "application": "Un formulario puede exigir una cantidad positiva y mostrar el error al instante. El servidor repite la comprobación para todas las peticiones y debe decidir también si la persona puede modificar ese registro concreto."
        },
        {
          "id": "TEI-2023-023",
          "title": "Una promesa representa trabajo pendiente",
          "body": "En JavaScript una Promise puede estar pendiente, cumplirse con un valor o rechazarse con un motivo. Permite describir qué hacer cuando termine una operación sin disponer aún del resultado. await permite esperar su resolución dentro del contexto adecuado.",
          "application": "Piensa en una consulta de parrilla. Mientras la respuesta está pendiente puedes mostrar el resto de la página. Cuando llega, utilizas sus datos. Si se rechaza, debes ofrecer una salida para el error en lugar de dejar una espera indefinida."
        },
        {
          "id": "TEI-2025-051",
          "title": "Describir una interfaz SOAP",
          "body": "Un documento WSDL declara las operaciones disponibles y los mensajes y tipos esperados. Sirve para construir una llamada compatible. No contiene por ello la implementación interna del servicio ni ejecuta la operación.",
          "application": "Por ejemplo, el contrato puede exigir una fecha y devolver una lista de programas. Un cliente puede usar esa descripción para preparar los mensajes. La dirección del servicio indica dónde enviarlos y los tipos determinan cómo interpretar la respuesta."
        },
        {
          "id": "TEI-2025-059",
          "title": "WebSocket orientado a eventos",
          "body": "Se registra un manejador para eventos como message. Cuando llega un mensaje por la conexión abierta, el navegador invoca el callback. El cliente puede recibir así datos sin iniciar una petición HTTP nueva para cada aviso.",
          "application": "Con addEventListener se asocia una función a un tipo de evento. Una propiedad como onmessage también permite reaccionar a la llegada de datos. La función se registra ahora y se ejecuta cuando el evento ocurre."
        },
        {
          "id": "TEI-2025-061",
          "title": "El significado de WSDL",
          "body": "Web Services Description Language nombra el lenguaje de descripción de servicios. Piensa en un contrato con operaciones, entradas y salidas. El protocolo que transporta los mensajes y el directorio que anuncia el servicio cumplen otras funciones. En un servicio de parrilla, por ejemplo, el contrato puede exigir una fecha de entrada y devolver una secuencia de emisiones.",
          "application": "Relaciona las siglas de los ejercicios históricos. UDDI ayuda a descubrir, WSDL describe y SOAP define una estructura de mensajería. Esta separación evita elegir el registro cuando se pregunta por los tipos de las operaciones."
        },
        {
          "id": "TEI-2007-043",
          "title": "Retrollamada en Ajax",
          "body": "La función de callback expresa cómo continuar cuando ya se dispone de la respuesta o surge un error. Se entrega como función para invocación posterior. Ejecutarla al preparar la petición usaría datos que quizá aún no han llegado.",
          "application": "Si una petición tarda dos segundos, la instrucción siguiente al envío puede ejecutarse antes de la respuesta. Sitúa el trabajo que depende del dato en la continuación correspondiente y contempla también el camino de error."
        }
      ],
      "intro": "Piensa en una página que pide una parrilla y después recibe avisos de última hora. Identifica qué contrato describe los mensajes, quién inicia cada intercambio y cómo se ejecuta la función que procesa el resultado."
    }
  ],
  [
    {
      "title": "Leer un documento XML y consultar sus nodos",
      "walkthroughs": [
        {
          "code": "/biblioteca/libro[géneros/género='Fantasía']/@id",
          "note": "Empieza en biblioteca, baja a sus hijos libro y conserva solo los que tengan un género con el texto Fantasía. En la figura lo cumplen los dos primeros libros. El último paso cambia la clase de resultado: se devuelven los atributos id con valores 1 y 2. Si la expresión terminara tras el corchete, devolvería los nodos libro completos."
        }
      ],
      "notes": [
        {
          "id": "T10-001",
          "title": "La forma de un árbol",
          "body": "XML representa jerarquía mediante elementos que contienen texto u otros elementos. Los atributos añaden datos al elemento que los lleva. Dibuja primero padre e hijos para entender una estructura anidada.",
          "application": "Lee <programa><titulo>Radio</titulo></programa> desde fuera hacia dentro. Programa contiene un elemento titulo y dentro se encuentra el texto Radio. Así se distingue el nombre de la etiqueta del valor almacenado."
        },
        {
          "id": "T10-002",
          "title": "Cerrar en orden inverso",
          "body": "En <equipo><id>7</id></equipo> se cierra id antes que equipo porque fue el último elemento abierto. Intercambiar los cierres cruzaría los límites del árbol y haría que el documento dejase de estar bien formado.",
          "application": "Imagina una pila de etiquetas abiertas. Cada apertura añade un nombre encima. Cada cierre debe retirar el último. Al terminar el documento la pila debe estar vacía y debe haber existido una sola raíz."
        },
        {
          "id": "T10-003",
          "title": "Una raíz documental",
          "body": "Todos los elementos de un documento XML deben quedar dentro de un único elemento raíz. Dos fragmentos bien anidados puestos como dos raíces consecutivas no forman por sí solos un documento XML bien formado.",
          "application": "Dos elementos programa pueden convivir como hermanos bajo una raíz parrilla. Si eliminas esa envoltura aparecen dos candidatos a raíz. Ambos programas podrían estar bien cerrados y el documento completo seguiría fallando."
        },
        {
          "id": "T10-004",
          "title": "Validación adicional",
          "body": "Que un analizador lea el XML demuestra corrección sintáctica. Para ser válido respecto de un esquema debe cumplir además sus reglas, como que cada equipo contenga un identificador y que no aparezcan elementos inesperados.",
          "application": "Un esquema puede exigir que la duración sea un entero. El texto «larga» entre etiquetas correctamente cerradas pasa la prueba de sintaxis y falla la de tipo. Identifica qué comprobación pide el enunciado."
        },
        {
          "id": "T10-005",
          "title": "Nombre y valor de atributo",
          "body": "En <equipo id=\"7\">, equipo es el nombre del elemento, id es el nombre del atributo y 7 es su valor textual. El aspecto numérico de 7 no convierte por sí mismo el atributo en un nodo de texto hijo.",
          "application": "Para obtener ese valor mediante XPath se utiliza @id dentro del contexto del equipo. Si estuviera escrito como <id>7</id>, la ruta tendría que seleccionar un elemento hijo."
        },
        {
          "id": "T10-006",
          "title": "Separar vocabularios XML",
          "body": "Dos organizaciones pueden usar el nombre titulo con significados distintos. Un espacio de nombres asocia los nombres a un identificador de vocabulario. El prefijo escrito es un alias local y debe interpretarse según su declaración.",
          "application": "Una biblioteca y una discográfica pueden publicar elementos titulo. Si cada prefijo apunta a un espacio distinto, el lector distingue el libro de la pista aun cuando el nombre local coincida."
        },
        {
          "id": "H-014",
          "title": "La pareja exacta de titulo",
          "body": "Si la apertura es <titulo>, el cierre correcto es </titulo>. Cambiar mayúsculas modifica el nombre en XML. Escribir <titulo/> crearía un elemento vacío adicional en lugar de cerrar la apertura pendiente.",
          "application": "En <titulo>Diario</titulo> hay un nodo con contenido. En <titulo/> existe un nodo vacío. Si el título es obligatorio y debe contener texto, un documento bien formado con el segundo caso podría incumplir el esquema."
        },
        {
          "id": "TEI-2023-008",
          "title": "Emparejar apertura y cierre en XML",
          "body": "Al leer <Titulo>, el nombre pendiente es Titulo con mayúscula. </titulo> falla aunque las letras se parezcan. Escribe </Titulo> para cerrar el elemento. Cuando haya varias aperturas, cierra primero la más interna y luego su padre."
        },
        {
          "id": "TEI-2023-036",
          "title": "La función de una DTD",
          "body": "Una DTD describe qué elementos y atributos se permiten y cómo pueden anidarse. Usarla sirve para comprobar un vocabulario acordado entre aplicaciones. No se necesita una DTD para reconocer un simple error de cierre.",
          "application": "Si la regla exige un título seguido de un director, un documento con los dos elementos en el orden inverso puede estar perfectamente anidado y ser inválido para esa DTD. Comprueba sintaxis y contrato en ese orden."
        },
        {
          "id": "TEI-2025-001",
          "title": "Rigidez sintáctica de XML",
          "body": "La obligación de cerrar y anidar correctamente cada elemento puede resultar laboriosa. El enunciado pide la opción que no describe una ventaja. La estructura explícita facilita intercambio, mientras que la rigidez exige cuidado en la escritura.",
          "application": "La extensibilidad permite inventar nombres de elementos propios de una emisora, como parrilla o franja. Una vez elegido el vocabulario, emisor y receptor deben respetar la estructura acordada para interpretarlo igual."
        },
        {
          "id": "TEI-2025-078",
          "title": "XPath selecciona nodos",
          "body": "Una ruta XPath recorre relaciones del árbol y aplica filtros. Puede seleccionar elementos, atributos o texto según la expresión. No define por sí misma las reglas de validez del documento, función que cumplen esquemas y DTD.",
          "application": "En /biblioteca/libro/@id cada paso cambia el contexto. Entras en biblioteca, recorres sus hijos libro y finalmente seleccionas atributos. Leer de izquierda a derecha ayuda a anticipar también qué clase de resultado recibirás."
        },
        {
          "id": "TEI-2025-089",
          "title": "Qué declara una definición de tipo",
          "body": "Document Type Definition establece el tipo de documento en términos de elementos, atributos y contenido permitido. Un documento puede ser legible como XML y aun así incumplir la DTD porque falta un elemento obligatorio.",
          "application": "Un elemento opcional puede faltar sin invalidar el documento si así se ha declarado. Uno obligatorio ausente infringe el contrato. Leer la DTD permite distinguir esas dos situaciones aunque ambos documentos cierren todas las etiquetas."
        },
        {
          "id": "TEI-P2025-007",
          "title": "Comprobar cuatro árboles XML",
          "body": "En A el valor del atributo Drama carece de comillas. En B se intenta cerrar el catálogo antes que la película. En C faltan nombres en los cierres. D combina atributo entrecomillado, cierres con nombre y anidación correcta.",
          "code": "A:\n<catalogo>\n  <pelicula genero=Drama>\n    <titulo>Ciudadano Kane</titulo>\n    <director>Orson Welles</director>\n  </pelicula>\n</catalogo>\n\nB:\n<catalogo>\n  <pelicula genero=\"Drama\">\n    <titulo>Ciudadano Kane</titulo>\n    <director>Orson Welles</director>\n</catalogo>\n  </pelicula>\n\nC:\n<catalogo>\n  <pelicula genero=\"Drama\">\n    <titulo>Ciudadano Kane</>\n    <director>Orson Welles</>\n  </>\n</>\n\nD:\n<catalogo>\n  <pelicula genero='Drama'>\n    <titulo>Ciudadano Kane</titulo>\n    <director>Orson Welles</director>\n  </pelicula>\n</catalogo>",
          "application": "Para resolver variantes, comprueba primero que cada atributo tenga comillas simples o dobles emparejadas. Después recorre cada apertura y tacha su cierre desde el interior hacia la raíz. No descartes una opción solo por usar comillas simples."
        },
        {
          "id": "TEI-P2025-025",
          "title": "Atributos de los libros de fantasía",
          "body": "La ruta parte de biblioteca/libro y filtra libros que contengan el género Fantasía. En la figura lo cumplen los libros 1 y 2. El paso final /@id devuelve sus atributos id y no los elementos libro completos.",
          "application": "Si quitaras /@id obtendrías los elementos libro que cumplen la condición. Si lo sustituyeras por /titulo obtendrías sus elementos título. La selección de libros sigue siendo la misma y cambia únicamente lo proyectado."
        },
        {
          "id": "TEI-P2025-036",
          "title": "Buscar nombres en cualquier profundidad",
          "body": "La expresión //nombre selecciona elementos llamados nombre aunque estén bajo distintos productos. Una ruta absoluta con todos los niveles sería más restrictiva. El resultado son nodos, no una simple búsqueda de letras en el archivo.",
          "application": "Compara //nombre con /productos/producto/nombre. La segunda expresión exige la jerarquía indicada. La primera también podría encontrar un nombre dentro de un proveedor. Elige según el alcance que pida el problema."
        },
        {
          "id": "TEI-2020-022",
          "title": "El contenido estructurado de XML",
          "body": "XML es texto en el que las marcas organizan datos. Las etiquetas pueden representar conceptos del dominio que emisor y receptor hayan acordado. No trae una lista fija de etiquetas de presentación como las de HTML.",
          "application": "Dos documentos pueden utilizar vocabularios distintos y seguir respetando XML. Para intercambiarlos hace falta acordar qué significa cada elemento. La sintaxis común hace posible leer el árbol, pero no determina el significado de negocio."
        },
        {
          "id": "TEI-P2020-006",
          "title": "Una única raíz para corresponsalías",
          "body": "Abre directorio una vez, coloca dentro cada corresponsalia con su ciudad y cierra la raíz al final. Crear dos raíces o cerrar ciudad después de su padre rompería el árbol. El orden correcto se comprueba siguiendo la pila de aperturas.",
          "application": "Dibuja directorio arriba, dos ramas corresponsalia debajo y una ciudad por rama. Después recorre el dibujo entrando y saliendo de cada nodo. Cada entrada abre una etiqueta y cada salida la cierra."
        },
        {
          "id": "TEI-2011-026",
          "title": "Distinguir un elemento vacío de uno ausente",
          "body": "<nombre/> y <nombre></nombre> representan un elemento existente sin contenido. Si omites la etiqueta, una consulta que comprueba si existe nombre dará otro resultado. Un esquema puede exigir su presencia y, por separado, exigir que contenga texto."
        },
        {
          "id": "TEI-2011-041",
          "title": "Filtrar el árbol de emisoras",
          "body": "La consulta incluye la categoría inicial y sus descendientes, exige order distinto de 2 y ausencia de comment y termina en @name. Radio Clásica queda fuera por orden y Radio 4 por tener atributo comment. Quedan Radio Nacional, Radio 3, Radio 5 y Radio Exterior. Incluso comment=\"null\" cuenta como atributo presente.",
          "code": "//category[@uid='CAD_RNE']/descendant-or-self::category\n  [@order != 2 and not(@comment)]/@name",
          "application": "El eje descendant-or-self incluye también la categoría inicial. Esta queda descartada porque sí tiene comentario. La conjunción and exige que se satisfagan simultáneamente ambos filtros antes de recuperar los nombres."
        },
        {
          "id": "TEI-2007-050",
          "title": "DTD frente a sintaxis universal",
          "body": "El analizador ya sabe qué es una etiqueta XML. La DTD añade qué etiquetas admite este documento y en qué estructura. Por ello puede rechazar un árbol sintácticamente correcto que use un elemento ajeno al vocabulario.",
          "application": "Si el ejercicio menciona nombres permitidos, orden de los hijos o atributos requeridos, piensa en reglas de estructura. Si pide localizar ciertos nodos ya existentes, la tarea se acerca a una consulta XPath."
        },
        {
          "id": "TEI-2007-068",
          "title": "WSDL para la aplicación consumidora",
          "body": "Leyendo la descripción WSDL, el cliente conoce operaciones, mensajes y tipos que debe intercambiar para usar el servicio. Ese contrato ayuda a construir peticiones compatibles sin conocer el código interno de la otra aplicación.",
          "application": "Imagina una llamada que requiere código de programa y devuelve una lista de emisiones. El contrato indica qué entregar y cómo leer la respuesta. El propio archivo WSDL no contiene la parrilla actual que devolverá el servidor."
        },
        {
          "id": "TEI-2007-078",
          "title": "Las siglas XML",
          "body": "Extensible Markup Language significa lenguaje de marcado extensible. La extensibilidad se refiere a poder definir vocabularios propios. No significa que se puedan omitir arbitrariamente comillas, cierres o la única raíz.",
          "application": "Un equipo puede elegir <emision> para su vocabulario y otro <broadcast>. Ambos son nombres posibles. Para que sus aplicaciones intercambien información deberán acordar una correspondencia o transformación."
        }
      ],
      "intro": "Dibuja XML como una familia de nodos. Primero verifica que el árbol pueda construirse. Después comprueba las reglas del vocabulario. Solo entonces recorre las ramas que indica XPath y observa si pide elementos, atributos o texto."
    },
    {
      "title": "Intercambiar valores en JSON",
      "notes": [
        {
          "id": "T10-007",
          "title": "Un objeto JSON válido",
          "body": "{\"nombre\":\"Ana\"} es un objeto con una propiedad cuyo nombre y valor textual usan comillas dobles. JSON tiene su propia gramática. Que una expresión se pueda escribir en JavaScript no garantiza que sea texto JSON válido.",
          "code": "{\"nombre\": \"Ana\"}",
          "application": "Un objeto vacío se escribe {}. Una lista vacía se escribe []. Ambos son válidos y tienen significado diferente. Si la API espera una ficha individual, enviar una colección puede romper el contrato."
        },
        {
          "id": "T10-008",
          "title": "Una secuencia en JSON",
          "body": "Los corchetes delimitan un array y la posición mantiene el orden. Una lista de escenas puede representarse así cuando la primera debe conservarse como primera. Un objeto se usa para asociar nombres a valores.",
          "application": "En [\"intro\",\"directo\",\"cierre\"] cambiar el orden cambia la secuencia prevista. Para recuperar la segunda entrada en JavaScript utiliza el índice 1, porque el primer índice es cero."
        },
        {
          "id": "T10-009",
          "title": "Datos frente a código",
          "body": "JSON admite objetos, arrays, cadenas, números, booleanos y null. Una función expresa comportamiento ejecutable y no es un valor de ese formato. Para intercambiar una acción suele transmitirse un dato que la aplicación interprete según un contrato.",
          "application": "La palabra function entre comillas sería una cadena perfectamente válida, pero el receptor solo recibiría caracteres. La diferencia está en el tipo representado, no en que determinadas palabras estén prohibidas dentro de texto."
        },
        {
          "id": "T10-010",
          "title": "Verdadero como booleano",
          "body": "true sin comillas representa el booleano verdadero. \"true\" contiene cuatro caracteres y es texto. Un validador que espera un booleano debe distinguir ambos aunque se vean parecidos en un formulario.",
          "application": "En {\"activo\":false} el campo está presente con valor falso. En {\"activo\":null} está presente sin valor booleano. En {} se ha omitido. El programa debe decidir qué admite en cada situación."
        },
        {
          "id": "T10-011",
          "title": "Analizar texto JSON",
          "body": "JSON.parse recibe una cadena y construye el valor representado. Si la cadena contiene un objeto, después podrás acceder a sus propiedades. Un error de sintaxis impide el análisis antes de discutir si el contenido sirve al negocio.",
          "application": "Analizar el texto [1,2] da una colección de dos números. Analizar un JSON cuyo valor es la cadena \"12\" devuelve una cadena. El resultado depende del valor representado y no tiene por qué ser siempre un objeto."
        },
        {
          "id": "T10-012",
          "title": "Serializar un objeto",
          "body": "JSON.stringify({id: 7}) produce texto JSON que representa el objeto. Puede enviarse como cuerpo de una petición o guardarse. Para operar de nuevo sobre sus propiedades en otro proceso habrá que interpretar ese texto.",
          "application": "El texto producido para el ejemplo es {\"id\":7}. Las comillas alrededor de id forman parte de la representación JSON. Si vuelves a serializar ese texto, obtendrás una cadena codificada y no la misma estructura original."
        },
        {
          "id": "T10-018",
          "title": "Edad válida para la API",
          "body": "Después de analizar el mensaje, comprueba que edad sea entero y que esté entre 0 y 120. El texto puede tener perfecta sintaxis JSON y contener una edad imposible o del tipo equivocado.",
          "application": "Prueba 0 y 120 como extremos admitidos, −1 y 121 como vecinos inválidos y \"18\" como tipo incorrecto. Cada caso somete a prueba una parte distinta del contrato."
        },
        {
          "id": "H-012",
          "title": "Fabricar el texto que viaja a la API",
          "body": "JSON.stringify(valor) serializa un valor compatible de JavaScript. El resultado puede enviarse como texto. JSON.parse recorre el camino de regreso. Recuerda la dirección pensando si ya tienes el objeto o todavía tienes caracteres.",
          "application": "Con el objeto {id:7}, la representación enviada es {\"id\":7}. El receptor obtiene de nuevo un número al analizar ese campo. Si el identificador debía conservar ceros iniciales, habría sido mejor representarlo como texto desde el principio."
        },
        {
          "id": "TEI-2025-048",
          "title": "Nombre completo de JSON",
          "body": "JavaScript Object Notation identifica una notación textual de datos. Su origen en la notación de objetos de JavaScript no restringe su lectura a ese lenguaje. Python o PHP pueden intercambiar mensajes JSON con un navegador.",
          "application": "Compara JSON y el objeto que representa. El texto enviado lleva comillas dobles en los nombres de propiedades. Cada receptor lo convierte después a los tipos disponibles en su propio lenguaje."
        }
      ],
      "intro": "Para interpretar JSON fíjate en los signos exteriores y las comillas. Un objeto agrupa propiedades, un array conserva una secuencia y una cadena contiene texto. Distingue el valor en memoria de los caracteres que se envían."
    },
    {
      "title": "Importar sin alterar el significado",
      "notes": [
        {
          "id": "T10-013",
          "title": "Filas en un CSV",
          "body": "Cada registro reúne campos delimitados y suele representar una fila tabular. Un encabezado puede aportar nombres, pero el formato por sí solo no fija tipos de dominio. La aplicación importadora debe decidir qué columna es identificador, fecha o importe.",
          "application": "Considera la fila 003,2026-12-12,7. El primer campo puede ser un código textual, el segundo una fecha y el tercero una cantidad. Los caracteres por sí solos no explican qué operaciones son válidas para cada columna."
        },
        {
          "id": "T10-014",
          "title": "Coma dentro del dato",
          "body": "Con coma como delimitador y comillas dobles como calificador, \"Madrid, España\" ocupa un solo campo. Si quitas las comillas, el lector podría separar ciudad y país en columnas diferentes.",
          "application": "En la convención habitual una comilla literal dentro de un campo entrecomillado se representa duplicándola. Conviene probar con nombres que contengan tanto comas como comillas antes de importar miles de filas."
        },
        {
          "id": "T10-015",
          "title": "Reproducir los parámetros de exportación",
          "body": "Si el origen usó punto y coma y Windows-1252, el destino debe interpretar ambos. Un solo campo enorme sugiere delimitador incorrecto, mientras que nombres con tildes dañadas sugieren revisar la codificación.",
          "application": "Si los nombres se ven bien pero todas las columnas aparecen juntas, conserva la codificación y revisa primero el separador. Cambiar un parámetro cada vez ayuda a identificar el origen de la incidencia."
        },
        {
          "id": "T10-016",
          "title": "Bytes variables en UTF-8",
          "body": "UTF-8 representa puntos de código Unicode con secuencias de uno a cuatro bytes. Por ello el número de caracteres visibles y el número de bytes pueden diferir. Especifica en qué unidad se mide un límite de tamaño.",
          "application": "La letra A ocupa un byte en UTF-8 y ñ ocupa dos en su forma precompuesta. La palabra año contiene tres letras y ocupa cuatro bytes en esa representación. Cuenta lo que realmente limita la aplicación."
        },
        {
          "id": "T10-017",
          "title": "Reconocer texto mal decodificado",
          "body": "España convertido en EspaÃ±a es un indicio de que se interpretaron bytes con una codificación distinta. Conserva el original y prueba la lectura correcta antes de reemplazar caracteres, pues un reemplazo puede dañar texto que ya estaba bien.",
          "application": "Una pista es que las letras ASCII se vean bien y solo fallen tildes o eñes. Si aún tienes los bytes originales puedes probar otra interpretación sin alterar el fichero. Guarda el resultado una vez comprobado."
        },
        {
          "id": "T10-019",
          "title": "Identificador con ceros",
          "body": "0012 es un código de cuatro posiciones. Convertirlo a número produce 12 y pierde la representación original. Configura la columna como texto antes de importar, especialmente si otros códigos tienen longitudes diferentes.",
          "application": "Si el archivo contiene 012 y 0012, la conversión numérica hace que ambos se conviertan en 12. Después no podrás reconstruir la identidad original solo mirando ese número."
        },
        {
          "id": "T10-020",
          "title": "Actualizar desde una importación",
          "body": "Ensaya con una muestra, valida tipos y claves y guarda una copia recuperable del destino. Un delimitador erróneo puede asociar valores a columnas incorrectas y una clave mal interpretada puede actualizar el registro equivocado.",
          "application": "Compara cuántas filas se esperaba crear, modificar y rechazar. Un total global correcto puede ocultar que dos códigos acabaron vinculados a la misma persona. Comprueba además una muestra de claves y valores."
        }
      ],
      "intro": "Una importación traduce bytes a caracteres, caracteres a campos y campos a valores de negocio. Si los datos aparecen dañados, identifica en cuál de esas tres transformaciones se perdió el significado."
    }
  ],
  [
    {
      "title": "Valores, control y estructuras de datos",
      "notes": [
        {
          "id": "T11-001",
          "title": "El nombre de un valor",
          "body": "Una variable permite referirse a un valor y, si es reasignable, sustituirlo después. Sigue su valor en el instante de cada expresión. El nombre puede mantenerse aunque cambie el dato al que se refiere.",
          "application": "En un contador que pasa de 4 a 5, el nombre contador sirve para localizar el valor vigente. Si el programa imprimió 4 antes de la reasignación, aquella salida ya producida no cambia."
        },
        {
          "id": "T11-002",
          "title": "Tipo booleano",
          "body": "Un booleano representa verdadero o falso y se utiliza directamente en condiciones. El texto \"false\" es una secuencia de letras. No des por hecho que todos los lenguajes o validadores lo tratan como el valor lógico falso.",
          "application": "La expresión edad >= 18 devuelve un booleano. En una condición compuesta puedes exigir además que haya autorización. Con una conjunción deben cumplirse ambas y con una disyunción basta una de ellas."
        },
        {
          "id": "T11-003",
          "title": "Entero y cadena en Java",
          "body": "12 participa en aritmética como entero y \"12\" es una cadena. El tipo interviene en qué operación selecciona el lenguaje. Por eso añadir 3 puede representar una suma o una concatenación según los operandos.",
          "application": "Con 12 + 3 obtienes 15. Con \"12\" + 3 obtienes \"123\". En \"total \" + (12 + 3), los paréntesis hacen que se calcule primero el número y después se forme el texto."
        },
        {
          "id": "T11-004",
          "title": "Condición y bloque",
          "body": "if comprueba una expresión y decide si entra en el bloque. Una condición falsa no detiene necesariamente el programa: el control pasa a la alternativa o a la instrucción siguiente.",
          "application": "Dibuja dos caminos que vuelven a encontrarse. Las instrucciones situadas después de ese punto se ejecutan tanto si se tomó la primera rama como si se tomó la segunda, salvo que alguna termine antes la función."
        },
        {
          "id": "T11-005",
          "title": "Iterar sobre elementos",
          "body": "Un bucle repite un bloque según una condición o colección. Para contar ejecuciones identifica el valor inicial, la prueba y la actualización. El cuerpo puede ejecutarse cero veces si la prueba inicial falla.",
          "application": "Para i que empieza en cero y aumenta uno mientras i < 3, el cuerpo ve 0, 1 y 2. Cuando i llega a 3 se comprueba la condición una vez más, pero ya no entra."
        },
        {
          "id": "T11-006",
          "title": "Leer una llamada con parámetros con nombre",
          "body": "En sumar(a,b), a y b son los parámetros de la definición. Al llamar sumar(2,3), los argumentos 2 y 3 se asignan a esos parámetros y la función devuelve 5. Cambiar la llamada altera los valores de esa ejecución sin cambiar el significado de la definición.",
          "code": "def sumar(a, b):\n    return a + b\n\nsumar(2, 3)"
        },
        {
          "id": "T11-007",
          "title": "Terminar una llamada",
          "body": "return entrega un valor al código que llamó a la función y termina esa ejecución. Las instrucciones posteriores en el mismo camino no se ejecutan. Mostrar un valor por pantalla es un efecto distinto de devolverlo.",
          "application": "Si el llamador escribe total = sumar(2,3), espera poder usar después total en otra operación. Una función que únicamente muestra 5 en pantalla no satisface ese contrato de devolución."
        },
        {
          "id": "T11-008",
          "title": "Visibilidad de una variable",
          "body": "Una variable local Java declarada en un bloque está disponible desde su declaración hasta el final del bloque conforme a sus reglas de ámbito. Declararla dentro de un if no la hace accesible en todo el método.",
          "application": "Si necesitas utilizar el resultado fuera de una condición, decide en qué ámbito debe declararse y asegúrate de asignarle valor en todos los caminos pertinentes. Visibilidad e inicialización son comprobaciones distintas."
        },
        {
          "id": "TEI-2025-081",
          "title": "El árbol como estructura no lineal",
          "body": "Un nodo puede tener varios hijos y representar una jerarquía, como carpetas dentro de otras. Por ello el recorrido no sigue necesariamente una única sucesión. Su tamaño puede variar al añadir o quitar nodos.",
          "application": "En una parrilla podrías organizar canal, día y programa como niveles. Recorrer primero todos los días y después sus programas es distinto de agotar una rama antes de pasar a la siguiente."
        },
        {
          "id": "TEI-2020-001",
          "title": "El extremo por el que sale un elemento",
          "body": "En una pila LIFO sale primero lo último añadido. En la cola FIFO ordinaria sale primero lo que llegó antes. Inserta A y después B: extraer una vez da B en la pila y A en la cola.",
          "application": "Asocia pila al historial de llamadas pendientes y cola ordinaria a turnos de atención por orden de llegada. Si aparece prioridad explícita, revisa el supuesto, porque una cola con prioridad puede elegir otro orden."
        },
        {
          "id": "TEI-2011-024",
          "title": "Tipos primitivos de Java",
          "body": "Los primitivos representan directamente valores como números, caracteres y booleanos. No son instancias ordinarias con métodos propios. Java también proporciona clases envoltorio, lo que no cambia la distinción entre int e Integer.",
          "application": "Una variable int almacena un valor entero primitivo. Una referencia Integer representa un objeto envoltorio y puede ser nula. Esta diferencia afecta a las operaciones y posibles errores del programa."
        },
        {
          "id": "TEI-2007-059",
          "title": "continue en un while",
          "body": "Al encontrar continue se omite el resto del cuerpo de esa iteración y se vuelve a evaluar la condición del while. Si la actualización de la variable estaba después del continue, podría no ejecutarse y el bucle no progresar.",
          "application": "Compara continue con break. El primero intenta la iteración siguiente. El segundo sale del bucle correspondiente. Si la condición pasa a ser falsa, ambos caminos pueden terminar el bucle, pero por motivos distintos."
        }
      ],
      "intro": "En cada línea de un programa pregunta qué valor existe, qué tipo tiene y desde dónde se puede usar. Después sigue el camino elegido por las condiciones y qué sucede al volver de una función."
    },
    {
      "title": "Objetos y reutilización de comportamiento",
      "notes": [
        {
          "id": "T11-009",
          "title": "Clase como definición",
          "body": "La clase describe campos y métodos comunes. Crear la definición de Equipo establece qué podrá tener un equipo, pero todavía no identifica una máquina concreta con su propio número de serie.",
          "application": "Piensa en una ficha en blanco que especifica número de serie y sala, junto con operaciones como trasladar. La ficha rellenada para el equipo A tiene identidad y valores propios."
        },
        {
          "id": "T11-010",
          "title": "Crear una instancia",
          "body": "new Equipo() crea un objeto y e conserva una referencia a él. Otro new Equipo() puede tener valores distintos en sus campos. El tipo compartido no obliga a compartir el estado de cada instancia.",
          "application": "Si otra variable recibe la referencia e, ambas pueden señalar la misma instancia. En ese caso un cambio de estado visible mediante una puede observarse desde la otra. Copiar una referencia y construir otro objeto son operaciones distintas."
        },
        {
          "id": "T11-011",
          "title": "Método y comportamiento",
          "body": "Un método es una operación definida en la clase que puede consultar o modificar estado o calcular un resultado. Distingue el campo volumen, que almacena un valor, de ajustarVolumen, que realiza una acción.",
          "application": "Por ejemplo, silenciar() puede cambiar el estado y nivelActual() devolverlo. Ambos son métodos, aunque solo uno modifique el objeto. Mira los paréntesis y la operación descrita."
        },
        {
          "id": "T11-012",
          "title": "Proteger el estado interno",
          "body": "Si volumen es privado y solo cambia mediante un método, este puede rechazar valores fuera de rango. Esa frontera evita que cada llamador tenga que recordar todas las reglas de consistencia.",
          "application": "Si se admite un volumen entre 0 y 100, la operación puede rechazar 130 o ajustarlo según su contrato. El llamador conoce la regla pública y la clase conserva el control de cómo aplicarla."
        },
        {
          "id": "T11-013",
          "title": "Especializar una clase",
          "body": "Tecnico puede heredar de Empleado y añadir conocimientos o funciones específicas. La relación tiene sentido si un técnico puede usarse donde se espera un empleado. Compartir un campo aislado no basta para justificarla.",
          "application": "Compara Tecnico es un Empleado con Tecnico utiliza un Equipo. La primera frase expresa especialización. La segunda expresa colaboración o asociación y no convierte al técnico en una clase de equipo."
        },
        {
          "id": "T11-014",
          "title": "La misma llamada con efectos distintos",
          "body": "Dos clases pueden implementar reproducir() de forma adecuada a sus datos. El código cliente invoca la misma operación y el objeto determina la implementación. Esto permite extender el conjunto de tipos sin duplicar cada llamada.",
          "application": "Añadir una clase de subtítulos que implemente la misma operación permite al bucle seguir llamando a reproducir(). El comportamiento específico vive en cada implementación y se elige según el objeto."
        },
        {
          "id": "H-044",
          "title": "ClipVideo como especialización",
          "body": "Si ClipVideo deriva de Activo y añade duración, existe herencia. Conserva lo que corresponde a cualquier activo y añade estado específico del vídeo. Si solo guardara una referencia a otro activo, la relación sería distinta.",
          "application": "Piensa en Código y Título como atributos comunes. Solo ClipVideo necesita además una duración audiovisual en este ejemplo. Una consulta general del catálogo puede tratarlo como Activo sin conocer esa especialización."
        },
        {
          "id": "TEI-2023-035",
          "title": "La herencia sí pertenece a POO",
          "body": "La programación orientada a objetos puede modelar una clase especializada a partir de otra y reutilizar o redefinir comportamiento. Si el enunciado pide la afirmación incorrecta, «no admite herencia» contradice precisamente ese mecanismo.",
          "application": "Por ejemplo, una clase Reportero puede especializar Empleado y heredar su operación de identificación. La existencia de esa posibilidad basta para descartar una negación absoluta, aunque un diseño concreto prefiera composición."
        },
        {
          "id": "TEI-2023-045",
          "title": "Responder al mismo mensaje",
          "body": "El polimorfismo permite que dos objetos contesten de forma distinta a una operación común. Un reproductor recorre activos y llama reproducir() sin conocer de antemano el detalle de audio o vídeo del objeto concreto.",
          "application": "Prueba a añadir un tercer tipo de activo. Si satisface el mismo contrato, el código que recorre la colección puede invocar la operación sin conocer el tipo nuevo. Esa posibilidad explica la utilidad práctica del polimorfismo."
        },
        {
          "id": "TEI-2023-052",
          "title": "Una instancia con Singleton",
          "body": "El patrón Singleton controla la creación para obtener una instancia única dentro del ámbito previsto y ofrecer acceso a ella. No significa que cada atributo de aplicación sea global ni que existan automáticamente garantías entre procesos diferentes.",
          "application": "Distingue una clase con un único objeto controlado de una clase con una variable estática. Compartir un contador entre instancias no impide crear muchas instancias. El patrón se ocupa de controlar esa creación."
        },
        {
          "id": "TEI-2023-082",
          "title": "Abstraer un objeto",
          "body": "La abstracción retiene las características relevantes para el problema y deja fuera otras. Para catalogar un vídeo pueden bastar identificador, duración y derechos. No necesitas modelar la electrónica que produjo los fotogramas.",
          "application": "Si cambia la finalidad y ahora gestionas mantenimiento de cámaras, las propiedades relevantes cambian. Esa dependencia del propósito distingue abstraer de limitar quién puede leer o modificar un campo."
        },
        {
          "id": "TEI-2023-088",
          "title": "Ocultar la representación",
          "body": "Encapsular separa la interfaz pública del estado interno. Si el volumen solo cambia mediante un método, la clase puede imponer límites aunque cambie su representación interna. Los clientes conservan el contrato.",
          "application": "Imagina que antes se almacenaba el volumen de 0 a 100 y ahora internamente se guarda entre 0 y 1. Un método puede convertir las unidades y conservar la misma interfaz pública. Los demás módulos no necesitan conocer el cambio."
        },
        {
          "id": "TEI-2023-095",
          "title": "Clasificar XSL",
          "body": "XSL designa tecnologías para transformación y presentación de documentos XML. En el conjunto propuesto es la alternativa que no se clasifica como lenguaje de programación orientado a objetos. Usar una tecnología dentro de un proyecto Java no la convierte en Java.",
          "application": "XSLT, dentro de la familia, permite transformar un documento XML en otra representación, como una página HTML. Esa finalidad ayuda a separarlo de lenguajes generalistas que modelan clases y objetos."
        },
        {
          "id": "TEI-2025-018",
          "title": "Python admite varios estilos",
          "body": "Python permite crear clases y objetos y también escribir procedimientos y estructuras imperativas. Un lenguaje multiparadigma puede ofrecer POO sin exigir que todo programa de usuario se organice alrededor de clases propias.",
          "application": "Por ejemplo, puedes resolver un cálculo con una función independiente y representar una parrilla mediante una clase en el mismo programa. El uso de una técnica en un fragmento no excluye la otra en el lenguaje."
        },
        {
          "id": "TEI-2025-038",
          "title": "Clases en Java",
          "body": "Java ofrece clases, objetos, herencia y métodos, rasgos que encajan con la descripción orientada a objetos del ejercicio. La presencia de tipos primitivos no elimina ese soporte del lenguaje.",
          "application": "Para reconocer una relación orientada a objetos busca una definición de clase, creación de instancias y llamadas a sus métodos. Una simple lista de tipos primitivos describe datos, pero no toda la organización del programa."
        },
        {
          "id": "TEI-2025-068",
          "title": "La raíz de tipos en .NET",
          "body": "System.Object es la base del sistema común de tipos .NET. Permite razonar sobre operaciones compartidas por objetos de tipos distintos. En tipos valor entran además reglas como el boxing cuando se tratan como object.",
          "application": "Por ejemplo, una referencia de tipo object puede contener un valor entero mediante boxing. Recuperarlo como el tipo apropiado exige respetar el tipo real almacenado. Una raíz común no vuelve intercambiables todas las operaciones."
        },
        {
          "id": "TEI-2025-092",
          "title": "Sobrecargar un método",
          "body": "Conservar el nombre y cambiar la lista de parámetros permite varias firmas. El compilador puede elegir según los argumentos de la llamada. Redefinir en una subclase una operación heredada es otro mecanismo.",
          "application": "Por ejemplo, buscar(int id) y buscar(String titulo) se distinguen por el parámetro. En Java cambiar solo el tipo de retorno sin modificar los parámetros no basta para crear una sobrecarga válida."
        },
        {
          "id": "TEI-P2025-012",
          "title": "Especializar Empleado",
          "body": "Si Tecnico conserva nombre y salario de Empleado y añade atributos propios, se utiliza herencia. La relación expresa que un técnico es un empleado. Que dos objetos colaboren no implica este vínculo entre sus tipos.",
          "application": "Una instancia de Técnico puede tratarse como Empleado donde se espera el tipo base. En cambio, un equipo asignado a esa persona se representa mediante una relación de uso o posesión. No corresponde heredar Equipo."
        },
        {
          "id": "TEI-P2020-010",
          "title": "Perro, gato y despacho dinámico",
          "body": "El bucle invoca comunicarse() tres veces sobre objetos perro, gato y perro. La implementación que se ejecuta depende del tipo real de cada objeto. El resultado es ladrido, maullido y ladrido, aunque la línea de llamada sea la misma.",
          "code": "bobby.comunicarse();\nbigotes.comunicarse();\nscruffie.comunicarse();",
          "application": "Para trazarlo escribe dos columnas, nombre de variable y clase de la instancia. La instrucción puede ser idéntica en las tres líneas. Es la segunda columna la que determina qué mensaje produce cada una."
        },
        {
          "id": "TEI-2011-038",
          "title": "Qué hace un constructor",
          "body": "Al crear una instancia se ejecuta su constructor para inicializarla de acuerdo con sus reglas. En Java lleva el nombre de la clase y carece de tipo de retorno declarado. No es un método que deba devolver explícitamente el nuevo objeto.",
          "application": "Una clase puede ofrecer constructores con parámetros distintos para admitir varias formas de inicialización. Comprueba que en todos los caminos quede un objeto con estado válido para empezar a utilizarlo."
        },
        {
          "id": "TEI-2007-045",
          "title": "El lenguaje C",
          "body": "En la clasificación del examen, C es procedimental y no incorpora clases y herencia como mecanismos propios equivalentes a los de Java. Que puedan construirse convenciones para representar objetos no cambia esa clasificación del lenguaje.",
          "application": "Una estructura de C puede agrupar campos y una función puede operar sobre ella. Esa combinación permite modelar datos y acciones, pero la pregunta clasifica las construcciones propias del lenguaje frente a las de los distractores."
        },
        {
          "id": "TEI-2007-054",
          "title": "Espacios de nombres en .NET",
          "body": "Los namespaces agrupan tipos y evitan choques de nombres entre bibliotecas. Dos clases pueden llamarse Informe y distinguirse por su nombre cualificado. Esta organización no modifica los permisos del sistema operativo.",
          "application": "Si dos módulos definen Informe, nombres como Radio.Informe y Television.Informe expresan cuál se solicita. Un espacio de nombres evita ambigüedad lógica aunque ambos módulos estén instalados en el mismo equipo."
        },
        {
          "id": "TEI-2007-063",
          "title": "Una clase abstracta",
          "body": "Sirve de base a tipos concretos y puede reunir estado, métodos implementados y operaciones abstractas. No puede instanciarse directamente. Una referencia de ese tipo sí puede apuntar a una instancia de una subclase concreta.",
          "application": "Piensa en Activo como contrato y en Audio como clase que sabe implementar reproducir(). Puedes declarar una colección de activos y llenarla con audios y vídeos aunque no puedas construir directamente un Activo abstracto."
        }
      ],
      "intro": "Para modelar un catálogo, distingue la definición de un tipo de pieza, los datos de cada ejemplar y las operaciones disponibles. Después decide qué comparten los tipos y qué comportamiento debe variar entre ellos."
    },
    {
      "title": "Dónde se ejecuta cada componente",
      "notes": [
        {
          "id": "T11-015",
          "title": "Ejecutar bytecode Java",
          "body": "El compilador produce una representación intermedia. La JVM compatible del sistema ejecuta ese bytecode y puede optimizarlo. La portabilidad depende también de disponer de las bibliotecas y funciones que necesita el programa.",
          "application": "Distingue las etapas. El compilador transforma fuentes .java en bytecode .class. La JVM del destino carga y ejecuta las clases. Si falta una biblioteca, haber compilado en el equipo original no garantiza que la clase esté disponible allí."
        },
        {
          "id": "T11-016",
          "title": "Entender por qué PHP es una tecnología de servidor",
          "body": "Imagina que la parrilla depende de los permisos de quien consulta. El servidor identifica al solicitante, decide qué registros puede ver y genera la respuesta. El navegador presenta esos registros. Este reparto explica por qué las reglas de autorización se comprueban en el servidor."
        },
        {
          "id": "T11-017",
          "title": "Qué aporta un framework",
          "body": "Un marco de trabajo ofrece componentes, estructura y convenciones para construir una aplicación. Además de reutilizar código, determina dónde encajar partes como rutas, vistas o controladores.",
          "application": "En un framework web puedes declarar qué función atiende una ruta. El marco recibe la petición y llama a tu función en el momento oportuno. Esa inversión del control ayuda a reconocerlo frente a una utilidad que invocas tú."
        },
        {
          "id": "T11-018",
          "title": "Aplicación móvil nativa",
          "body": "Utiliza el SDK y las API del sistema de destino para interactuar con funciones como cámara o audio. Acceder al hardware sigue sujeto al modelo de permisos de la plataforma.",
          "application": "SDK significa kit de desarrollo. Una API define cómo solicitar la captura y el SDK proporciona herramientas para construir y probar la app. El permiso lo resuelve el sistema cuando corresponde."
        },
        {
          "id": "T11-019",
          "title": "Desarrollo multiplataforma",
          "body": "Compartir una base de código reduce duplicación entre sistemas. Determinadas funciones pueden requerir adaptaciones nativas. Comprueba permisos y comportamiento real en cada plataforma prevista.",
          "application": "Un algoritmo para calcular duración de audio puede compartirse entre Android e iOS. La solicitud de acceso al micrófono y el tratamiento de interrupciones pueden requerir componentes propios de cada plataforma."
        },
        {
          "id": "T11-020",
          "title": "Micrófono opcional denegado",
          "body": "Si la grabación es opcional, explica que quedó desactivada y conserva las funciones que no dependen de ella. Volver a pedir permiso sin contexto o bloquear toda la app empeora la experiencia sin necesidad técnica.",
          "application": "Una prueba útil consiste en denegar el permiso durante el primer uso y comprobar que se puede navegar y consultar grabaciones permitidas. Añade el caso en que el permiso se revoca después de haber sido concedido."
        },
        {
          "id": "H-009",
          "title": "Qué hay debajo de Android",
          "body": "Android se apoya en un núcleo Linux para funciones de bajo nivel como procesos, memoria y dispositivos. Las API de aplicación y el entorno de ejecución móvil se sitúan encima. Usar ese núcleo no implica que se trate de una distribución de escritorio.",
          "application": "En una pregunta de capas separa el núcleo, el entorno de ejecución y las API de aplicación. Que una aplicación se escriba en Kotlin o Java no cambia qué núcleo gestiona los recursos del dispositivo."
        },
        {
          "id": "H-016",
          "title": "Qué necesita un programa ya compilado",
          "body": "El bytecode Java necesita una JVM compatible y sus dependencias de ejecución. Disponer solo del fuente o de un editor no ejecuta los archivos compilados. Comprueba también la versión de bytecode que admite el entorno instalado.",
          "application": "Si falla al arrancar con un mensaje de clase ausente, comprueba primero dependencias y rutas de carga. Si el mensaje indica una versión de clase no admitida, compara la versión del compilador objetivo con la JVM instalada."
        },
        {
          "id": "H-045",
          "title": "Angular y su ecosistema",
          "body": "Angular organiza aplicaciones web mediante componentes, plantillas y servicios en el ecosistema JavaScript/TypeScript. Identificar el entorno es más fiable que asociar una herramienta a cualquier lenguaje presente en el mismo proyecto.",
          "application": "Una aplicación Angular puede consumir una API construida con Java o PHP. Esa colaboración no cambia el ecosistema de Angular. Distingue el framework de interfaz de la tecnología que envía los datos desde el servidor."
        },
        {
          "id": "TEI-2023-012",
          "title": "Portabilidad del bytecode",
          "body": "Una JVM implementada para cada plataforma ejecuta una representación común del programa. No se distribuye necesariamente un binario nativo distinto por CPU. Las bibliotecas y la versión compatibles siguen formando parte de los requisitos.",
          "application": "Si una clase depende de una biblioteca que solo existe en el sistema original, el bytecode común no basta. Comprueba el entorno de ejecución y todas las dependencias antes de atribuir un error a la portabilidad del lenguaje."
        },
        {
          "id": "TEI-2023-066",
          "title": "Marco de trabajo",
          "body": "Un framework proporciona piezas y una estructura de aplicación coherente. El equipo añade su lógica en puntos previstos por ese marco. Una biblioteca aislada puede ser reutilizable sin organizar el ciclo completo del programa.",
          "application": "En un framework web registras una función para una ruta y el marco decide cuándo llamarla al recibir una petición. Así reutilizas tanto componentes como la organización general del programa."
        },
        {
          "id": "TEI-2025-053",
          "title": "Middleware entre aplicaciones",
          "body": "El middleware facilita que componentes distintos intercambien datos o servicios de proceso. Puede ocultar diferencias de transporte y entorno. Se sitúa entre participantes y no equivale al contenido de negocio que intercambian.",
          "application": "Un intermediario de mensajería puede recibir trabajos del sistema de ingesta y entregarlos al transcodificador. Esta separación permite que cada aplicación esté organizada internamente de forma diferente y acuerde solo el formato de intercambio."
        },
        {
          "id": "TEI-2025-055",
          "title": "Una JVM por entorno",
          "body": "El mismo bytecode puede ejecutarse en otra plataforma si esta proporciona una JVM compatible. La JVM local interpreta o compila durante la ejecución según implementación. «Independiente de plataforma» no significa «sin entorno de ejecución».",
          "application": "En una pregunta sobre desarrollo identifica si se parte del fuente o de una clase ya compilada. En la primera situación hay que compilar. En la segunda interesa la compatibilidad del entorno donde se ejecutará."
        },
        {
          "id": "TEI-2025-073",
          "title": "Angular y aplicaciones de página única",
          "body": "Angular organiza la interfaz web en componentes y puede actualizar vistas del cliente sin recargar una página completa por cada acción. Está vinculado al ecosistema JavaScript/TypeScript. No lo confundas con una tecnología de base de datos.",
          "application": "En una SPA, cambiar de la lista de programas a la ficha de uno puede actualizar la vista usando datos recién solicitados. Que no haya recarga completa no significa que se hayan dejado de hacer peticiones al servidor."
        },
        {
          "id": "TEI-2025-074",
          "title": "JSP y contenido dinámico",
          "body": "JavaServer Pages permite generar contenido web en el servidor dentro del entorno Java empresarial. El navegador recibe el resultado. El archivo fuente JSP no necesita ejecutarse como JavaScript en el cliente.",
          "application": "En términos de ejecución, el contenedor puede traducir y compilar la página como servlet. Cuando llega la solicitud genera la salida usando los datos disponibles. La presentación final podría ser HTML ordinario."
        },
        {
          "id": "TEI-2025-075",
          "title": "Qué contiene el JDK",
          "body": "Java Development Kit reúne herramientas de desarrollo Java, incluido el compilador. Si necesitas transformar fuentes en bytecode busca un kit de desarrollo. Ejecutar bytecode ya construido es una necesidad distinta.",
          "application": "En la terminología de herramientas, javac compila y java inicia la ejecución de la aplicación en el entorno correspondiente. Distingue un fallo al construir las clases de uno al intentar cargarlas después."
        },
        {
          "id": "TEI-2025-086",
          "title": "Struts y MVC",
          "body": "Struts se asocia al patrón modelo-vista-controlador. El controlador recibe la acción, el modelo representa reglas o datos y la vista presenta la respuesta. Mantener estas responsabilidades separadas facilita cambiar una vista sin rehacer todas las reglas.",
          "application": "En una petición para editar una pieza, el controlador interpreta la acción, el modelo aplica las reglas y la vista representa el resultado. Una modificación puramente visual debería requerir menos cambios en las reglas del negocio."
        },
        {
          "id": "TEI-P2025-006",
          "title": "Componentes EJB en J2EE",
          "body": "Enterprise JavaBeans proporciona componentes de servidor para lógica empresarial dentro de un contenedor con servicios como gestión de transacciones. En el contexto histórico J2EE se asocia también al tratamiento de persistencia. La pantalla de presentación corresponde a otra capa.",
          "application": "Distingue la respuesta histórica de la responsabilidad concreta. Los componentes empresariales pueden coordinar operaciones y transacciones. La persistencia de entidades también se ha articulado mediante JPA en plataformas posteriores."
        }
      ],
      "intro": "Sigue el código desde el lenguaje en que se escribe hasta la máquina que lo ejecuta. Por el camino pueden intervenir un compilador, un entorno de ejecución, bibliotecas y servicios que generan respuestas para otros equipos."
    }
  ],
  [
    {
      "title": "Localizar la causa de un fallo",
      "notes": [
        {
          "id": "T12-001",
          "title": "IDE como entorno integrado",
          "body": "Un IDE reúne editor, ejecución, construcción y depurador bajo un mismo entorno. Puede invocar herramientas externas para realizar esas tareas. Cambiar de editor no cambia por sí solo las reglas del compilador.",
          "application": "Cuando un botón del IDE dice «Ejecutar», puede iniciar varias etapas. Lee cuál falló: resolución de dependencias, compilación o arranque. Cada etapa produce un diagnóstico y un remedio diferentes."
        },
        {
          "id": "T12-002",
          "title": "Lo que traduce el compilador",
          "body": "La compilación transforma fuentes en código objeto, bytecode u otra representación. Puede rechazar programas mal formados. Una traducción correcta no demuestra que el algoritmo calcule el resultado deseado.",
          "application": "Un compilador puede aceptar una fórmula de descuento que suma en vez de restar, porque ambas operaciones son válidas para números. La comparación con el resultado esperado pertenece a las pruebas."
        },
        {
          "id": "T12-003",
          "title": "Fallo lógico sin excepción",
          "body": "Si el programa compila y devuelve una cifra equivocada, compara con una entrada cuyo resultado conozcas a mano. Un operador incorrecto puede producir una cifra válida para el tipo y aun así ser errónea para el negocio.",
          "application": "Para un artículo de 100 con un descuento del 10 %, el resultado esperado es 90. Si el programa devuelve 110, comprueba el signo. Si devuelve 99,9, revisa también la escala en que se representa el porcentaje."
        },
        {
          "id": "T12-004",
          "title": "Inspeccionar durante la ejecución",
          "body": "El depurador permite observar el estado interno mientras corre el programa. Si el resultado final es incorrecto, busca el primer paso cuyo valor difiere del esperado. El último sitio que muestra el error puede limitarse a presentarlo.",
          "application": "Detén la ejecución antes del cálculo sospechoso. Si los parámetros ya llegan mal, sube a la llamada anterior. Si son correctos, avanza hasta identificar qué instrucción cambia el valor de manera inesperada."
        },
        {
          "id": "T12-005",
          "title": "Una pausa intencionada",
          "body": "Un breakpoint solicita detenerse al llegar a un punto del código. Que no se alcance puede indicar que se tomó otra rama. En ese caso revisa condiciones y punto de entrada antes de culpar al depurador.",
          "application": "Si se procesan diez mil filas y falla una concreta, un punto condicional puede detenerse cuando aparezca su identificador. Eso facilita reproducir el estado sin recorrer manualmente todo el lote."
        },
        {
          "id": "T12-006",
          "title": "Avanzar paso a paso",
          "body": "Ejecutar una instrucción y observar después las variables permite atribuir un cambio a una operación concreta. Distingue entrar en una función de ejecutarla como una sola unidad desde el nivel de quien la llama.",
          "application": "Usa el paso que entra cuando sospechas de una función auxiliar. Si ya verificaste esa función y quieres observar el resultado que recibe el llamador, avanza sobre la llamada completa."
        },
        {
          "id": "T12-007",
          "title": "La pila de llamadas",
          "body": "La pila muestra funciones activas y sus llamadoras en el punto detenido. Ayuda a responder de dónde vino un argumento. No es una lista completa de todas las funciones que se ejecutaron en el pasado.",
          "application": "Al detenerte dentro de convertir(), podrías ver que fue llamada desde importar() y esta desde principal(). Cada nivel conserva su propio contexto. La última llamada todavía activa suele aparecer en la parte superior."
        },
        {
          "id": "TEI-2025-082",
          "title": "Composer pertenece a PHP",
          "body": "Entre herramientas de dependencias de otros ecosistemas, Composer corresponde a proyectos PHP. El criterio es qué manifiesto y paquetes gestiona. Compartir una aplicación web con JavaScript no lo convierte en gestor de paquetes JavaScript.",
          "application": "En un mismo proyecto pueden convivir varios gestores. Una aplicación PHP con interfaz web puede usar Composer para el servidor y npm para herramientas JavaScript. Identifica qué parte del proyecto menciona la pregunta."
        },
        {
          "id": "TEI-2011-045",
          "title": "Qué queda fuera de Maven",
          "body": "Maven gestiona el proyecto Java, dependencias y fases de construcción. Resolver o automatizar fusiones de ramas pertenece al control de versiones y su flujo de integración. El ejercicio pide detectar la atribución falsa.",
          "application": "Un proceso de integración continua puede ejecutar Git y después Maven. Observar ambas acciones en el mismo registro no implica que las realice la misma herramienta. Identifica qué componente produce cada salida."
        }
      ],
      "intro": "Un error puede impedir construir el programa, detener su ejecución o producir silenciosamente un cálculo equivocado. Elige la herramienta según el primer punto en que el comportamiento se aparta del esperado."
    },
    {
      "title": "Guardar e integrar cambios con Git",
      "notes": [
        {
          "id": "T12-008",
          "title": "Historial de versiones",
          "body": "Git registra estados compartibles del código y permite comparar cambios y coordinar ramas. Guardar un archivo en el editor cambia el árbol de trabajo, pero no crea por sí solo una revisión histórica.",
          "application": "Para investigar cuándo dejó de funcionar un cálculo, compara una revisión conocida como correcta con la primera donde falla. El historial aporta diferencias y contexto que una única copia final no conserva."
        },
        {
          "id": "T12-009",
          "title": "Instantánea confirmada",
          "body": "Un commit representa el contenido preparado y sus metadatos, como autor, mensaje y relación con sus padres. Describe qué quedó registrado y por qué. Puede existir localmente antes de enviarse a cualquier remoto.",
          "application": "Si el índice contiene la corrección A y el árbol contiene además un experimento B, un commit normal registra A. Lee el contenido preparado antes de describirlo en el mensaje."
        },
        {
          "id": "T12-010",
          "title": "Preparar un archivo",
          "body": "git add app.js copia su contenido actual al índice. Si editas luego otra línea, esa modificación posterior requiere una nueva preparación para entrar en el mismo commit.",
          "application": "Puedes imaginar tres fotografías del archivo. La última confirmada contiene A, el índice contiene B y el editor muestra C. Al confirmar ahora se conserva B y C queda pendiente."
        },
        {
          "id": "T12-011",
          "title": "Consultar el estado",
          "body": "git status distingue archivos sin seguimiento, cambios preparados y cambios aún pendientes. Úsalo para comprobar qué entraría en el siguiente commit antes de confirmar.",
          "application": "Un archivo puede figurar en dos apartados a la vez. Una parte de sus cambios ya está preparada y otra se hizo después. Revisa el diff preparado y el pendiente por separado."
        },
        {
          "id": "T12-012",
          "title": "Registrar y transferir",
          "body": "Commit registra una revisión en el historial local. Push intenta enviar las revisiones al remoto configurado. Una red caída puede impedir el segundo paso sin destruir el commit local ya creado.",
          "application": "Si un compañero todavía no ve tu corrección, comprueba en qué rama confirmaste y qué revisión se envió. Incluso después del envío, el compañero deberá actualizar su copia para incorporar la revisión."
        },
        {
          "id": "T12-013",
          "title": "Una línea de desarrollo",
          "body": "Una rama mantiene una referencia móvil al último commit de esa línea. Permite trabajar en una variante mientras otras líneas avanzan. Crear una rama no copia físicamente todo el proyecto a otro servidor.",
          "application": "Dos ramas pueden empezar apuntando al mismo commit. Al confirmar en una de ellas avanza su referencia y la otra permanece en el punto anterior. La historia común sigue siendo compartida."
        },
        {
          "id": "T12-014",
          "title": "Conflicto de integración",
          "body": "Si Git no puede combinar automáticamente dos modificaciones incompatibles, deja la decisión pendiente. Revisa la intención de ambos cambios, edita el resultado y comprueba su comportamiento antes de registrar la resolución.",
          "application": "Si una rama corrige una fórmula y otra añade validación en la misma línea, elegir a ciegas una versión puede perder la otra mejora. Prueba ambos comportamientos después de combinar el código."
        },
        {
          "id": "T12-015",
          "title": "Patrones de exclusión",
          "body": ".gitignore indica qué archivos aún no rastreados deben ignorarse. Añadir un patrón después de haber confirmado un archivo no elimina sus versiones históricas ni revoca credenciales que contuviera.",
          "application": "Por ejemplo, excluir un fichero local de configuración evita añadirlo accidentalmente cuando todavía no está rastreado. Revisa siempre qué se ha preparado antes de publicar con Git."
        },
        {
          "id": "T12-016",
          "title": "Una clave expuesta en un remoto",
          "body": "Trata la clave activa como comprometida: revócala, emite otra cuando corresponda y revisa uso y alcance. Borrar el texto del último fichero no impide usar las copias que ya existan.",
          "application": "La rotación invalida la credencial anterior. Después revisa dónde se usaba, actualiza las integraciones autorizadas y verifica registros de actividad según el procedimiento. El historial requiere tratamiento separado."
        }
      ],
      "intro": "Dibuja cuatro lugares para seguir una edición. El archivo de trabajo, el índice, el historial local y el remoto pueden contener versiones diferentes de la misma línea. Cada orden mueve o registra cambios en una parte de ese recorrido."
    },
    {
      "title": "Diseñar pruebas que distingan fallos",
      "notes": [
        {
          "id": "T12-017",
          "title": "Prueba de unidad",
          "body": "Aísla un comportamiento pequeño para que una entrada conocida produzca un resultado comprobable. Controlar las dependencias reduce falsos fallos por red o servicios externos y facilita localizar la causa.",
          "application": "Para calcular el precio con impuestos puedes pasar directamente precio y tipo conocidos. Si el cálculo suele consultar un servicio de tarifas, sustitúyelo por una respuesta fija para aislar la aritmética."
        },
        {
          "id": "T12-018",
          "title": "Prueba de integración",
          "body": "Conectar el módulo de pedidos con la base de pruebas comprueba formatos, consultas y transacciones en su frontera real. Puede descubrir incompatibilidades invisibles cuando cada pieza se prueba con sustitutos.",
          "application": "Un caso típico es que la aplicación envíe una fecha en un formato que el motor rechaza. Ambos componentes podrían superar sus pruebas por separado y fallar justo al intercambiar el dato."
        },
        {
          "id": "T12-019",
          "title": "Prueba de regresión",
          "body": "Después de corregir un fallo, vuelve a ejecutar comportamientos ya aceptados. Así detectas si la modificación reparó un caso y dañó otro. Conviene conservar como caso permanente el defecto que se acaba de corregir.",
          "application": "Si acabas de corregir las cadenas vacías, vuelve a comprobar cadenas válidas, Unicode y longitud máxima. Una regresión se detecta al romperse algo que ya funcionaba antes del cambio."
        },
        {
          "id": "T12-020",
          "title": "Valores frontera",
          "body": "Para longitudes admitidas de 1 a 100 prueba 0, 1, 100 y 101. Dos están justo dentro y dos justo fuera. Esa elección detecta comparaciones estrictas donde debían ser inclusivas y viceversa.",
          "code": "Longitud    0       1       100     101\nEsperado    error   válida  válida  error",
          "application": "Anota el resultado esperado antes de ejecutar. Cero y 101 deben rechazarse, mientras 1 y 100 deben aceptarse. Comprobar únicamente que el programa no se bloquea dejaría pasar errores de validación."
        },
        {
          "id": "H-005",
          "title": "Caja negra",
          "body": "Diseña la prueba a partir del contrato observable: entradas, salidas y errores esperados. Para un conversor comprueba valores límite y entradas inválidas sin depender de la estructura interna del código. Puedes mantener la misma prueba si cambia la implementación.",
          "application": "Caja negra describe cómo eliges los casos. Unitaria o de integración describe el alcance de lo que pruebas. Por eso una prueba puede centrarse en entradas y salidas visibles y aplicarse tanto a una función como a un servicio completo."
        },
        {
          "id": "TEI-2011-036",
          "title": "Volver a probar tras el cambio",
          "body": "Las pruebas de regresión comprueban que siguen funcionando comportamientos anteriores después de modificar el sistema. Pueden incluir pruebas unitarias, de integración o de extremo a extremo. El término indica el objetivo de repetirlas.",
          "application": "Una comprobación centrada únicamente en el defecto reparado demuestra que ese ejemplo vuelve a funcionar. Para detectar regresiones añade rutas vecinas y comportamientos antiguos que dependan del código modificado."
        }
      ],
      "intro": "Cada prueba debe especificar una entrada y un resultado esperado. Decide qué componentes participan, qué comportamiento observas y si pretendes descubrir un defecto nuevo o evitar que vuelva uno ya corregido."
    }
  ],
  [
    {
      "title": "Compartir un servidor físico",
      "notes": [
        {
          "id": "T13-001",
          "title": "Un equipo dentro de otro",
          "body": "Una VM presenta hardware virtual sobre el que arranca un sistema invitado. Desde dentro se ven discos, memoria y red. Físicamente esos recursos pueden estar compartidos con otros invitados.",
          "application": "Si dos invitados muestran un disco de 100 GB, eso describe la capacidad que cada uno ve. El uso físico depende de cómo se hayan aprovisionado y de cuánto hayan escrito. Distingue recursos presentados de recursos consumidos."
        },
        {
          "id": "T13-002",
          "title": "El repartidor de recursos",
          "body": "El hipervisor arbitra CPU, memoria y dispositivos y mantiene separación entre máquinas virtuales. Si varios invitados compiten por el mismo recurso físico, la asignación y la carga pueden afectar a su rendimiento.",
          "application": "Si dos máquinas solicitan mucha CPU al mismo tiempo, ambas compiten por procesadores físicos. Asignar más procesadores virtuales en una pantalla de configuración no crea nuevos núcleos físicos."
        },
        {
          "id": "T13-003",
          "title": "Hipervisor nativo",
          "body": "Un hipervisor tipo 1 se ejecuta directamente sobre el hardware y gestiona invitados. La clave de la clasificación es qué capa se encuentra debajo del hipervisor, no cuántas máquinas admite.",
          "application": "Dibuja las capas desde el suelo. Primero va el servidor, después el hipervisor nativo y encima los invitados. Una consola gráfica de administración no altera por sí sola esa clasificación."
        },
        {
          "id": "T13-004",
          "title": "Hipervisor alojado",
          "body": "Un tipo 2 funciona como aplicación sobre un sistema anfitrión. Resulta práctico para un entorno de pruebas en el portátil. El anfitrión sigue participando en el acceso a recursos físicos.",
          "application": "En un portátil puedes abrir VirtualBox y arrancar Linux dentro de otro sistema. Si reinicias el anfitrión interrumpes también al invitado, por lo que debes gestionar su estado antes de hacerlo."
        },
        {
          "id": "T13-005",
          "title": "Dependencia de la instantánea",
          "body": "Un snapshot de una VM apagada puede conservar un estado coherente en su almacenamiento. Si se pierde el conjunto que contiene discos base y cambios, esa instantánea no reconstruye por sí sola los datos ausentes.",
          "application": "Piensa qué ficheros necesitarías para reconstruir el estado en otra cabina. Si la instantánea solo conserva diferencias, necesitas también la base a la que se refieren. Apagar la VM mejora ciertas condiciones de captura, pero no separa destinos."
        },
        {
          "id": "T13-006",
          "title": "Coste de las cadenas de snapshots",
          "body": "Mantener muchos cambios diferenciales incrementa espacio y puede hacer que una lectura necesite consultar varias capas. Controla crecimiento y consolidación conforme a la plataforma para evitar agotar almacenamiento.",
          "application": "Si cada día se modifican muchos bloques de una base de datos, el espacio diferencial puede crecer deprisa aunque el tamaño lógico del disco invitado permanezca constante. Supervisa el almacenamiento del anfitrión."
        },
        {
          "id": "H-024",
          "title": "Identificar un hipervisor nativo por su ubicación",
          "body": "Dibuja hardware, hipervisor y máquinas invitadas de abajo arriba. Si no aparece un sistema operativo anfitrión de propósito general entre hardware e hipervisor, la clasificación del ejercicio es tipo 1 o bare-metal.",
          "application": "Si un programa de virtualización se abre dentro de tu sistema de escritorio, dibuja ese sistema entre el hardware y el virtualizador. La capa adicional explica su clasificación como alojado aunque el invitado parezca una máquina completa."
        },
        {
          "id": "TEI-2023-021",
          "title": "Bare-metal y capa de control",
          "body": "Un hipervisor nativo ocupa directamente la capa sobre el hardware y controla la ejecución de invitados. El término bare-metal describe esa posición en la arquitectura. No implica que todas las máquinas invitadas usen el mismo sistema operativo.",
          "application": "Para comparar con tipo 2 añade una capa de sistema anfitrión entre el hardware y el virtualizador. La diferencia se ve en el dibujo incluso si ambos sistemas muestran una consola de administración parecida."
        },
        {
          "id": "TEI-2023-038",
          "title": "Reconocer VMware ESXi",
          "body": "ESXi es el ejemplo propuesto de hipervisor de tipo 1. Se instala sobre el servidor para ejecutar invitados. No lo confundas con productos que funcionan como aplicación dentro del escritorio de un anfitrión.",
          "application": "Si una alternativa propone VirtualBox ejecutado dentro de un sistema de escritorio, identifica esa capa anfitriona. Esa pista permite clasificar el producto aunque no recuerdes todas las marcas."
        },
        {
          "id": "TEI-2023-039",
          "title": "VM frente a contenedor",
          "body": "La VM arranca un núcleo invitado sobre hardware virtual. Los contenedores habituales comparten el núcleo del anfitrión y aíslan procesos y recursos. Esto influye en compatibilidad, arranque y tipo de aislamiento.",
          "application": "Un contenedor necesita un núcleo compatible con lo que espera la aplicación. Una VM puede arrancar un sistema invitado con su propio núcleo. Esta diferencia explica por qué la elección depende del entorno que quieras reproducir."
        },
        {
          "id": "TEI-P2025-028",
          "title": "Crear invitados con VirtualBox",
          "body": "VirtualBox proporciona hardware virtual para instalar varios sistemas invitados en un anfitrión compatible. Es la herramienta de virtualización de las alternativas. Para dimensionarla añade las necesidades del sistema anfitrión y las VM simultáneas.",
          "application": "Si el enunciado pregunta en cambio por un hipervisor nativo directamente sobre hardware, revisa la clasificación. Poder crear varias máquinas no identifica por sí solo el tipo de hipervisor."
        },
        {
          "id": "TEI-2020-037",
          "title": "Tipo 1 en un servidor dedicado",
          "body": "Si la descripción dice que el hipervisor se instala directamente sobre el equipo y administra el hardware, corresponde a tipo 1. Si primero arranca un sistema de propósito general y dentro se abre el virtualizador, encaja en tipo 2.",
          "application": "En una instalación nativa puede existir una máquina de administración separada. La ubicación de la consola que maneja el técnico no determina dónde se ejecuta el hipervisor. Sigue el camino desde los invitados al hardware."
        },
        {
          "id": "TEI-2011-054",
          "title": "Qué virtualiza el hipervisor",
          "body": "El hipervisor permite ejecutar varios sistemas invitados sobre un equipo coordinando sus recursos. El usuario de cada VM ve dispositivos virtuales. El hipervisor no es la aplicación de negocio que se ejecuta dentro del invitado.",
          "application": "Si una VM consume recursos intensamente, otras pueden notar contención aunque sus sistemas operativos estén separados. El aislamiento lógico no significa disponer de un servidor físico exclusivo para cada invitado."
        }
      ],
      "intro": "Dibuja el equipo físico y las capas que se apoyan en él. La posición del hipervisor ayuda a clasificarlo. La ubicación de los discos y de las instantáneas determina qué se pierde si falla el almacenamiento."
    },
    {
      "title": "Archivos, bloques y tolerancia a fallos",
      "notes": [
        {
          "id": "T13-007",
          "title": "El servicio de un NAS",
          "body": "El cliente solicita archivos y carpetas al NAS a través de protocolos como SMB o NFS. El NAS gestiona su sistema de archivos. El cliente no tiene que particionar un disco remoto para abrir un documento.",
          "application": "Una redactora abre una carpeta y solicita una pieza por nombre. El NAS decide qué bloques contienen ese archivo y comprueba permisos. El cliente utiliza la ruta compartida sin conocer la geometría de los discos."
        },
        {
          "id": "T13-008",
          "title": "Acceso por bloques",
          "body": "Una LUN presentada al servidor aparece como dispositivo lógico sobre el que se leen y escriben bloques. El servidor puede colocar su propio sistema de archivos. Esto difiere de recibir una carpeta ya compartida.",
          "application": "Si varios servidores reciben la misma unidad, necesitan coordinación y un sistema apropiado para escritura compartida. Presentar bloques a dos equipos no proporciona automáticamente las garantías de una carpeta compartida."
        },
        {
          "id": "T13-009",
          "title": "SCSI sobre una red IP",
          "body": "iSCSI transporta órdenes SCSI mediante conexiones TCP/IP. Permite acceso por bloques usando infraestructura IP. Que viaje por Ethernet no la convierte en una compartición de archivos SMB.",
          "application": "Para clasificarlo pregunta qué solicita el cliente. Leer un bloque de una unidad lógica apunta a almacenamiento de bloques. Abrir una ruta de archivo apunta a un protocolo de archivos, aunque ambos viajen sobre IP."
        },
        {
          "id": "T13-010",
          "title": "Qué delimita una partición",
          "body": "Una partición reserva una región lógica del espacio direccionable del disco. Esa frontera no define todavía cómo se llamarán o localizarán los archivos en su interior.",
          "application": "Un disco de 1 TB puede dividirse en dos regiones. Si la unidad física falla, ambas se ven afectadas. Separar particiones facilita organizar datos, pero no aporta independencia frente a ese fallo."
        },
        {
          "id": "T13-011",
          "title": "Particionar y formatear",
          "body": "Particionar crea límites y formatear establece estructuras del sistema de archivos. Antes de ambas operaciones identifica destino y datos que conservar. Formatear el volumen equivocado puede inutilizar acceso a su contenido anterior.",
          "application": "Una partición puede existir y carecer todavía de un sistema de archivos utilizable. Tras formatearla también puede ser necesario montarla o asignarle letra para acceder a ella desde una aplicación."
        },
        {
          "id": "T13-012",
          "title": "Distribuir sin redundancia",
          "body": "RAID 0 reparte bloques entre unidades para aprovecharlas conjuntamente. Como no mantiene espejo ni paridad, perder una unidad deja incompleta la información distribuida por el conjunto.",
          "application": "Dos discos iguales de 2 TB ofrecen unos 4 TB nominales en RAID 0. Un archivo repartido entre ambos depende de las dos unidades. La capacidad se aprovecha a costa de esa dependencia."
        },
        {
          "id": "T13-013",
          "title": "Capacidad de dos discos desiguales",
          "body": "En RAID 1 de dos vías los mismos datos deben caber en ambas unidades. Con 2 TB y 4 TB, la capacidad del espejo ordinario queda limitada a 2 TB. Sumar ambas capacidades describiría otro esquema.",
          "application": "Prueba el razonamiento con dos unidades de 4 TB. Cada escritura de 1 TB consume 1 TB en cada disco. El espejo ofrece 4 TB lógicos antes de metadatos, aunque el total físico sea 8 TB."
        },
        {
          "id": "T13-014",
          "title": "Calcular RAID 5",
          "body": "Cuatro discos de 2 TB suman 8 TB físicos. La paridad distribuida consume el equivalente a uno, de modo que quedan 6 TB antes de reservas. La paridad rota entre discos y no exige uno dedicado físicamente.",
          "application": "Con el mismo tamaño de disco y cinco unidades, el cálculo sería (5 − 1) × 2 = 8 TB. La tolerancia ordinaria sigue siendo un fallo de disco. Un segundo fallo durante la reconstrucción puede perder el conjunto."
        },
        {
          "id": "T13-015",
          "title": "Espejo y borrado accidental",
          "body": "Si borras una carpeta, RAID 1 reproduce esa operación válida en ambas copias. Una copia histórica recuperable permite volver a antes del borrado. Son mecanismos dirigidos a tipos de fallo distintos.",
          "application": "Una avería física de una unidad y una orden de borrado válida provocan efectos distintos. El espejo permite seguir leyendo ante la primera dentro de su tolerancia. Para el segundo caso hace falta otra versión."
        },
        {
          "id": "H-002",
          "title": "Evitar un único camino a la SAN",
          "body": "Dispón de rutas realmente independientes y configura multipath para reconocer que llevan al mismo volumen. Prueba la continuidad al perder una ruta conforme al plan. Dos cables que comparten el mismo punto crítico pueden fallar juntos.",
          "application": "Dibuja adaptador, cable, conmutador y puerto de cabina de cada camino. Si ambos dibujos pasan por el mismo conmutador, su caída puede cortar los dos. El software de multipath debe reconocer la unidad común y gestionar la ruta superviviente."
        },
        {
          "id": "TEI-2023-054",
          "title": "Identidad en una red de almacenamiento",
          "body": "World Wide Name identifica de forma global nodos o puertos en tecnologías como Fibre Channel. Ayuda a distinguir los extremos que participan en el acceso. No mide capacidad ni equivale al número lógico de una unidad presentada.",
          "application": "Distingue WWNN para identidad de nodo y WWPN para puerto. Un nodo puede disponer de varios puertos y, por tanto, observar varios identificadores relacionados sin que haya varios servidores físicos."
        },
        {
          "id": "TEI-2023-055",
          "title": "Mínimo para un espejo",
          "body": "RAID 1 necesita al menos dos discos para tener dos copias del mismo contenido. Un solo disco no puede mantener una réplica independiente frente a su propio fallo físico.",
          "application": "Con dos unidades de 1 TB, guardar el mismo bloque en ambas deja alrededor de 1 TB lógico antes de reservas. Si una unidad falla, la otra mantiene la copia y hay que recuperar la redundancia."
        },
        {
          "id": "TEI-2023-069",
          "title": "Para qué agrupar discos en RAID",
          "body": "RAID presenta varias unidades como una organización conjunta. El nivel elegido determina si se busca rendimiento, tolerancia a fallos o ambos. La sigla no garantiza redundancia en todos los niveles, como muestra RAID 0.",
          "application": "Pregunta cuántos discos pueden fallar y qué sucede si se borra una carpeta. La primera cuestión depende del nivel RAID. La segunda requiere analizar si se conservan versiones anteriores recuperables."
        },
        {
          "id": "TEI-P2025-020",
          "title": "Deducir el tamaño de cada disco en RAID 10",
          "body": "Ocho discos forman cuatro parejas en espejo. Con 16 TiB útiles, cada pareja aporta 4 TiB y cada disco mide 4 TiB. Si los mismos discos configuraran un RAID 5, el almacenamiento útil sería el equivalente de siete discos, 28 TiB antes de reservas. El dato intermedio que hay que recuperar es el tamaño de cada disco."
        },
        {
          "id": "TEI-2011-047",
          "title": "Un archivo de siete gigabytes",
          "body": "FAT32 impone un máximo individual inferior a 4 GiB, de modo que 7 GB no caben en un solo archivo aunque la unidad esté vacía. Elegir otro formato compatible resuelve el límite estructural. Liberar espacio no lo cambia.",
          "application": "El límite de FAT32 es 4 GiB menos un byte. Aunque GB y GiB tengan tamaños distintos, siete mil millones de bytes superan igualmente ese máximo. En este caso la conclusión no depende de escoger una u otra unidad."
        },
        {
          "id": "TEI-2011-049",
          "title": "Un cliente Linux en un dominio Windows",
          "body": "Es posible integrarlo mediante herramientas compatibles, como Samba y componentes de identidad correctamente configurados. Deben funcionar nombres, hora, autenticación y permisos. El sistema cliente no tiene que ser Windows por definición.",
          "application": "Ver una carpeta compartida desde Linux demuestra cierta interoperabilidad de archivos. Participar en la identidad central del dominio exige además una integración adecuada de cuentas y autenticación. Son dos comprobaciones diferentes."
        },
        {
          "id": "TEI-2011-053",
          "title": "Protocolos de archivos del NAS",
          "body": "CIFS, denominación histórica ligada a SMB, y NFS ofrecen acceso por archivos. El cliente abre rutas y el servidor opera su sistema de archivos. No los confundas con protocolos que presentan discos por bloques.",
          "application": "NFS se asocia frecuentemente a entornos Unix y SMB a Windows, aunque hay implementaciones cruzadas. La elección depende de los clientes y del modelo de permisos y autenticación disponible en la organización."
        },
        {
          "id": "TEI-2011-060",
          "title": "El mínimo de RAID 5",
          "body": "Se necesitan al menos tres unidades para distribuir datos y paridad según RAID 5. La capacidad útil se aproxima a la de N − 1 discos iguales. Con solo dos discos, el esquema habitual de protección inmediata es el espejo.",
          "application": "Con tres discos iguales y sin reservas se aprovecha el equivalente a dos. Si se pierde uno, la información restante permite reconstrucción dentro de la tolerancia prevista. Mientras se reconstruye, otra pérdida puede superar esa tolerancia."
        }
      ],
      "intro": "Estudia el almacenamiento desde ambos extremos. El cliente puede ver archivos o bloques. Por debajo, los discos físicos pueden distribuir y duplicar datos o guardar paridad. Son decisiones independientes."
    },
    {
      "title": "Diseñar la restauración antes de la copia",
      "notes": [
        {
          "id": "T13-016",
          "title": "La regla 3-2-1",
          "body": "Cuenta el dato principal dentro de las tres copias totales. Usa dos tipos de soporte y mantén una copia en otra ubicación. Separar destinos evita que un único incendio o pérdida de sala destruya todas a la vez.",
          "application": "Una distribución posible es el original en producción, una copia en otro soporte local y otra en un destino externo protegido. Comprueba además que una sola cuenta comprometida no pueda borrar las tres."
        },
        {
          "id": "T13-017",
          "title": "Incrementales encadenadas",
          "body": "Cada incremental clásica guarda lo cambiado desde la última copia de la cadena. Para restaurar el viernes necesitas la completa y los incrementos sucesivos hasta ese punto. Una pieza ausente puede interrumpir la reconstrucción.",
          "application": "Si el domingo se hizo la completa y el martes se borró la incremental del lunes, conservar solo la del martes puede dejar fuera archivos que cambiaron el lunes y después permanecieron iguales."
        },
        {
          "id": "T13-018",
          "title": "Diferencial acumulada",
          "body": "Cada diferencial recoge cambios desde la última completa. Al avanzar la semana puede crecer, pero para restaurar normalmente bastan la completa y la diferencial del punto elegido. No confundas su referencia temporal con la incremental.",
          "application": "Si un documento cambió el lunes y el martes quedó intacto, la diferencial del martes todavía lo incluye respecto de la completa del domingo. Una incremental del martes normalmente no volvería a incluir ese cambio."
        },
        {
          "id": "T13-019",
          "title": "Probar que se recupera",
          "body": "Un trabajo finalizado informa sobre la ejecución de la copia. Restaurar una muestra y abrirla con la aplicación verifica además legibilidad, permisos y utilidad. Registra tiempo y resultado de la prueba.",
          "application": "Para una aplicación, prueba también que puede consultar la base restaurada y que las cuentas adecuadas acceden. Un conjunto de archivos legibles puede seguir siendo inconsistente si pertenecen a momentos incompatibles."
        },
        {
          "id": "T13-020",
          "title": "RPO y RTO por separado",
          "body": "RPO mide pérdida temporal admisible de datos y RTO el tiempo objetivo para reanudar servicio. Puedes recuperar datos muy recientes y tardar horas en arrancar. Cumplir un objetivo no implica cumplir el otro.",
          "application": "Si el fallo ocurre a las 12:00 y el último estado recuperable es de las 10:30, se pierden 90 minutos. Si vuelve el servicio a las 12:20, la parada es de 20 minutos. Compara cada cifra con su objetivo."
        }
      ],
      "intro": "Empieza el plan de copias imaginando el día de la avería. ¿Qué versión necesitas recuperar, qué piezas hacen falta para reconstruirla y cuánto tardará el servicio en volver a funcionar?"
    }
  ],
  [
    {
      "title": "Quién administra cada capa de la nube",
      "notes": [
        {
          "id": "T14-001",
          "title": "Recursos bajo demanda",
          "body": "La nube permite obtener recursos compartidos por red según necesidad. La capacidad puede cambiar con la carga. Tener simplemente un servidor en otra sala no acredita por sí solo ese modelo de provisión.",
          "application": "Imagina que una redacción necesita capacidad adicional solo durante una jornada electoral. Poder obtenerla y liberarla según la demanda ilustra elasticidad. La forma de medir el consumo depende del servicio contratado."
        },
        {
          "id": "T14-002",
          "title": "Correo como SaaS",
          "body": "Con correo web gestionado utilizas una aplicación terminada. El proveedor mantiene el software de servicio. La organización debe seguir configurando cuentas, permisos y reglas de uso.",
          "application": "Si hay que corregir el motor de correo, interviene el proveedor del SaaS. Si hay que retirar a una persona de un grupo de distribución, normalmente interviene quien administra las cuentas de la organización."
        },
        {
          "id": "T14-003",
          "title": "Infraestructura como servicio",
          "body": "IaaS ofrece máquinas virtuales, red y almacenamiento. El cliente administra el sistema operativo invitado y sus aplicaciones. El proveedor mantiene la infraestructura subyacente conforme al servicio contratado.",
          "application": "En una migración a IaaS todavía debes decidir cuándo parchear el invitado, cómo respaldar la aplicación y qué puertos necesita. Alquilar la VM cambia quién mantiene el hardware físico."
        },
        {
          "id": "T14-004",
          "title": "Plataforma para desplegar código",
          "body": "En PaaS aportas el código de la aplicación y usas un entorno de ejecución administrado. No tienes que operar cada VM subyacente. A cambio debes respetar los entornos y límites que admite la plataforma.",
          "application": "Un equipo entrega su aplicación y declara una versión del entorno de ejecución. La plataforma se ocupa de arrancarla sobre infraestructura gestionada. Si exige un componente del sistema que el entorno impide instalar, revisa el modelo elegido."
        },
        {
          "id": "T14-005",
          "title": "Elegir cuando se necesita controlar el sistema",
          "body": "Si el proyecto exige instalar componentes concretos en el sistema operativo de una VM, IaaS ofrece ese nivel de administración. Una aplicación SaaS prediseñada no suele exponerlo al cliente.",
          "application": "La pista decisiva es quién administra el sistema invitado. Si necesitas elegir su configuración, aplicar sus parches y controlar sus servicios, el caso encaja con infraestructura como servicio."
        },
        {
          "id": "T14-006",
          "title": "Suite colaborativa lista para usar",
          "body": "Correo, calendario y coedición mantenidos por el proveedor encajan en SaaS. El equipo consume funciones ya disponibles sin desplegar su propia aplicación de correo sobre una plataforma.",
          "application": "Clasifica desde la perspectiva de quien contrata. El proveedor de la suite puede usar internamente máquinas virtuales. Para quien solo utiliza correo y documentos terminados, la oferta sigue siendo SaaS."
        },
        {
          "id": "T14-007",
          "title": "Quién concede acceso en SaaS",
          "body": "La organización determina quién puede consultar sus documentos y con qué rol. Que el proveedor opere la aplicación no le transfiere las decisiones internas de autorización de cada empleado.",
          "application": "Si una carpeta quedó accesible a toda la plantilla por un grupo demasiado amplio, la corrección empieza por revisar miembros y permisos en el entorno de la organización."
        },
        {
          "id": "T14-020",
          "title": "Evaluar un servicio externo",
          "body": "Antes de subir documentación verifica autorización corporativa, condiciones de tratamiento, acceso y recuperación. Una herramienta técnicamente cómoda puede carecer de los controles o garantías requeridos para ese documento.",
          "application": "Incluye una prueba de salida. Averigua cómo exportar contenido y permisos, qué conserva el proveedor y cómo recuperar una versión si se pierde acceso a una cuenta. Esto afecta a la continuidad del trabajo."
        }
      ],
      "intro": "Para clasificar una oferta de nube, averigua qué recibe el cliente y qué sigue teniendo que administrar. Tener una máquina, desplegar código y abrir una aplicación terminada implican responsabilidades diferentes."
    },
    {
      "title": "Identidad, versiones y colaboración",
      "notes": [
        {
          "id": "T14-008",
          "title": "Retención independiente",
          "body": "Una copia con versiones retenidas puede conservar un estado anterior a un borrado propagado. Comprueba cuánto dura la retención y quién puede eliminarla antes de asumir que cualquier versión seguirá disponible.",
          "application": "Supón que el historial conserva treinta días y descubres el borrado seis semanas después. Antes de contar con ese historial, compara la fecha requerida con la ventana realmente disponible."
        },
        {
          "id": "T14-009",
          "title": "Borrado bidireccional",
          "body": "En una carpeta sincronizada en ambos sentidos, borrar localmente puede hacer desaparecer el archivo de la nube y del segundo puesto. La convergencia es un comportamiento esperado, aunque el usuario pretendiera liberar solo espacio local.",
          "application": "Para liberar espacio en un único equipo busca la función de conservar solo en línea cuando el servicio la admita. Verifica primero el significado de la acción. Eliminar la entrada compartida puede afectar a todas las réplicas."
        },
        {
          "id": "T14-010",
          "title": "Identidad central",
          "body": "Un directorio común facilita aplicar grupos y bajas de manera coherente entre servicios. Si cada herramienta mantiene cuentas aisladas, quitar acceso en una no elimina automáticamente las otras.",
          "application": "Si una persona cambia de sección, revisa tanto los permisos recibidos por grupos como las invitaciones directas que cada aplicación conserve. Estas últimas pueden sobrevivir al cambio de grupo."
        },
        {
          "id": "T14-011",
          "title": "Sesión única",
          "body": "SSO permite que varias aplicaciones confíen en una autenticación común. Evita repetir el inicio de sesión en cada aplicación compatible. Cada una sigue decidiendo qué recursos puede usar esa identidad.",
          "application": "Imagina que entras al correo y al calendario sin escribir dos veces la clave. Si al abrir Finanzas se deniega el acceso, la sesión única puede estar funcionando correctamente. Lo que falta es autorización para ese recurso."
        },
        {
          "id": "T14-012",
          "title": "Baja de una persona",
          "body": "Retira accesos y sesiones vigentes y tramita el destino de los datos conforme al procedimiento. Revisa permisos heredados, tokens e invitaciones. Borrar inmediatamente todos los documentos podría perjudicar al equipo.",
          "application": "Incluye en el relevo la propiedad de carpetas y tareas automatizadas. Si una automatización dependía de una cuenta personal, retirar esa cuenta puede afectar a un servicio que debe continuar."
        },
        {
          "id": "T14-013",
          "title": "Coeditar un original",
          "body": "Varias personas editan el mismo documento compartido y ven los cambios conforme se sincronizan. Se reducen adjuntos divergentes y dudas sobre la versión vigente. El historial permite revisar lo ocurrido.",
          "application": "Si dos personas corrigen cifras en un mismo documento, el historial permite comprobar quién modificó cada parte. Una copia descargada y enviada por correo vuelve a crear una rama que después habrá que reconciliar."
        },
        {
          "id": "T14-014",
          "title": "Elegir permiso de lectura",
          "body": "Para consultar un informe sin modificarlo, concede visualización. Escoger edición por comodidad ampliaría la capacidad de alterar el contenido. Ajusta el rol a la acción que exige el encargo.",
          "application": "Distingue visualizar, comentar y editar. Si el trabajo exige devolver observaciones sin alterar el texto original, comentar puede ser suficiente. Para una lectura puramente informativa basta visualizar."
        },
        {
          "id": "T14-015",
          "title": "Invitar a dos colaboradores",
          "body": "Comparte el documento sensible con sus cuentas concretas y limita permiso y duración. De ese modo puedes retirar uno sin cortar al otro y comprobar posteriormente a quién se había autorizado.",
          "application": "Supón que uno de los colaboradores termina hoy y el otro continúa un mes. Las invitaciones identificadas permiten retirar el primero y conservar al segundo sin volver a distribuir una URL abierta."
        },
        {
          "id": "T14-016",
          "title": "Riesgo del enlace anónimo",
          "body": "Un enlace que admite a cualquiera funciona también cuando se reenvía. La nueva persona puede abrir el documento sin invitación nominativa. Tener una URL difícil de adivinar no evita su difusión.",
          "application": "Hazte esta prueba mental. Si otra persona recibe el mensaje reenviado y puede abrir el documento sin identificarse, el enlace funciona como una credencial transferible y el control del destinatario es limitado."
        },
        {
          "id": "T14-017",
          "title": "Petición inusual de compartir",
          "body": "Confirma el encargo con el responsable por un canal corporativo conocido. Comprueba también que el destino esté autorizado para ese tipo de información. La apariencia de un correo no demuestra la identidad del solicitante.",
          "application": "Un supuesto responsable pide compartir de inmediato con una dirección externa nueva. Antes de cambiar permisos comprueba quién lo solicita y si esa dirección debe recibir exactamente ese contenido."
        },
        {
          "id": "T14-018",
          "title": "Volver a una revisión",
          "body": "El historial permite comparar o recuperar estados anteriores dentro de la retención del servicio. Identifica la versión correcta antes de restaurar, porque podría sobrescribir modificaciones legítimas más recientes.",
          "application": "Si ayer se borró un párrafo y hoy se corrigieron cifras, restaurar el documento entero de anteayer podría perder las cifras nuevas. Quizá convenga recuperar solo el fragmento y conservar la revisión actual."
        },
        {
          "id": "T14-019",
          "title": "Conflicto tras trabajar sin conexión",
          "body": "Conserva ambas versiones mientras comparas qué cambió en cada una. Integra los cambios necesarios y confirma la versión final. Elegir simplemente el archivo con fecha más reciente podría perder trabajo de la otra sede.",
          "application": "Una delegación puede haber corregido títulos y otra fechas. La comparación por contenido permite conservar ambas aportaciones. El instante de última escritura solo informa de cuál se guardó más tarde."
        }
      ],
      "intro": "Sigue un documento desde la invitación inicial hasta la salida del colaborador. En cada etapa interesa quién conserva acceso, qué puede modificar y qué versión se podría recuperar si se comete un error."
    }
  ],
  [
    {
      "title": "Del sonido a un número de bytes",
      "notes": [
        {
          "id": "T15-001",
          "title": "Frecuencia de muestreo",
          "body": "Los hercios indican cuántas medidas de amplitud se toman por segundo y canal. A 48 kHz se registran 48 000 instantes por segundo. Esa cifra no indica aún cuántos bits se gastan en cada medida.",
          "application": "Entre dos muestras de un mismo canal transcurren 1/48 000 de segundo, unos 20,8 microsegundos. Si duplicas la frecuencia, el intervalo se reduce a la mitad. La duración de la grabación puede seguir siendo la misma."
        },
        {
          "id": "T15-002",
          "title": "Profundidad de bits",
          "body": "La profundidad determina cuántos bits representan una muestra. Con 16 bits hay 65 536 códigos posibles. Aumentarla mejora la resolución de amplitud y aumenta el caudal si se conservan frecuencia y canales.",
          "application": "Cada bit añade dos posibilidades por cada código previo. Pasar de 16 a 24 bits multiplica los códigos posibles por 256, aunque el almacenamiento por muestra solo aumenta en la proporción 24/16."
        },
        {
          "id": "T15-003",
          "title": "PCM estéreo de 16 bits",
          "body": "Multiplica 48 000 muestras por 16 bits y dos canales. El resultado es 1 536 000 bit/s, o 1,536 Mbit/s decimales. No dividas entre ocho salvo que la respuesta pida bytes.",
          "application": "En bytes son 192 000 por segundo. Un minuto ocupa 11 520 000 bytes, es decir, 11,52 MB decimales de muestras. Comprueba que las unidades de tiempo se cancelen al multiplicar por 60 segundos."
        },
        {
          "id": "H-029",
          "title": "Audio estéreo de 24 bits",
          "body": "48 000 instantes por segundo por 24 bits y dos canales son 2 304 000 bit/s. En Mbit/s decimales da 2,304. Si te sale 1,152, solo has contado un canal. En MB/s la misma señal serían 0,288.",
          "application": "Calcula por parejas de muestras. Cada instante estéreo ocupa 48 bits, equivalentes a seis bytes. Multiplica seis por 48 000 para obtener 288 000 bytes por segundo. Es la misma tasa expresada desde el principio en otra unidad."
        },
        {
          "id": "H-030",
          "title": "Calcular Nyquist con un decimal",
          "body": "Para audio a 44,1 kHz, la mitad de 44 es 22 y la mitad de 0,1 es 0,05. Suma ambas para obtener 22,05 kHz. La profundidad de bits y el número de canales intervienen en el cálculo del caudal, mientras que aquí solo necesitas la frecuencia de muestreo."
        },
        {
          "id": "TEI-2025-044",
          "title": "Reconocer la frontera de Nyquist a 48 kHz",
          "body": "La mitad de 48 000 muestras por segundo es 24 000 Hz. Si una ficha afirma que el audio a 48 kHz representa sin problemas una componente de 30 kHz, esa componente supera la frontera teórica. Los filtros reales requieren margen y la cifra de 24 kHz no fija por sí sola la banda útil."
        },
        {
          "id": "TEI-2020-019",
          "title": "Resolver PCM cuando se piden bytes por segundo",
          "body": "A 32 kHz, cada segundo contiene 32 000 parejas de muestras estéreo. Cada muestra de 16 bits ocupa dos bytes. La pareja ocupa cuatro bytes y 32 000 × 4 da 128 000 bytes/s, o 128 kB/s decimales. Si el enunciado pidiera bits, serían 1 024 000 bit/s."
        },
        {
          "id": "TEI-2011-066",
          "title": "Muestrear una banda de 4 kHz",
          "body": "En el supuesto de señal de banda base cuya componente más alta llega a 4 kHz, la referencia es el doble: 8 kHz. El enunciado pide superar ese umbral. En la práctica se reserva margen para el filtro antialias.",
          "application": "El aliasing ocurre cuando componentes demasiado altas aparecen representadas como frecuencias distintas. Filtrar antes del muestreo limita ese riesgo. Aumentar la profundidad de bits no corrige un muestreo insuficiente."
        }
      ],
      "intro": "Imagina una tabla con una fila por instante de muestreo y una columna por canal. La profundidad indica los bits de cada celda. Contar las celdas de un segundo y multiplicar por sus bits da el caudal PCM."
    },
    {
      "title": "Imagen, compresión y tamaño de los archivos",
      "notes": [
        {
          "id": "T15-004",
          "title": "Qué hace cada capa audiovisual",
          "body": "El códec convierte la señal en una representación codificada y permite reconstruirla. El contenedor organiza las pistas y sus metadatos. Dos archivos con la misma extensión pueden necesitar códecs diferentes.",
          "application": "Un reproductor puede reconocer el índice del contenedor, mostrar la duración y reproducir el audio pero fallar al decodificar el vídeo. Ese síntoma orienta a revisar la pista y su códec antes de culpar a todo el archivo."
        },
        {
          "id": "T15-005",
          "title": "H.264 como códec",
          "body": "H.264/AVC define codificación de vídeo. Puede emplearse como pista dentro de varios contenedores. Saber que el reproductor admite MP4 no garantiza por sí solo que admita cualquier pista codificada en su interior.",
          "application": "Comprueba además perfil y nivel. Dos dispositivos que anuncian H.264 pueden admitir conjuntos distintos de herramientas, resoluciones o tasas. El nombre general reduce las posibilidades, pero aún quedan parámetros que verificar."
        },
        {
          "id": "T15-006",
          "title": "MP4 como contenedor",
          "body": "MP4 puede agrupar vídeo, audio y otros datos. Describe su organización en el archivo. La calidad y tasa dependen también de cómo se codificaron las pistas que se introdujeron.",
          "application": "Piensa en una película con dos idiomas y subtítulos. Cambiar la pista de audio elegida no altera los fotogramas. El contenedor mantiene la relación temporal entre esos componentes."
        },
        {
          "id": "T15-007",
          "title": "Compresión con pérdidas",
          "body": "El codificador descarta parte de la información para reducir el caudal. El resultado puede ser perceptualmente aceptable y aun así no permitir recuperar las muestras originales una por una.",
          "application": "Una segunda codificación con pérdidas parte de lo que quedó después de la primera. Aumentar luego el bitrate puede reducir pérdidas adicionales, pero no recuperar el detalle que ya se descartó."
        },
        {
          "id": "T15-008",
          "title": "Recuperación exacta del audio",
          "body": "Si comprimes PCM con FLAC o ALAC y lo decodificas sin otros procesos, obtienes las mismas muestras digitales. La tasa comprimida puede variar con el contenido, pero la reconstrucción debe coincidir.",
          "application": "Un tramo de silencio y una señal compleja pueden ocupar tamaños comprimidos distintos. La propiedad que debe mantenerse en ambos es la igualdad de las muestras al decodificar. La proporción de ahorro es otra cuestión."
        },
        {
          "id": "T15-009",
          "title": "Dimensiones del fotograma",
          "body": "La resolución especifica anchura y altura en píxeles. No indica por sí misma cuántos fotogramas se muestran por segundo ni el caudal del vídeo comprimido. Lee cada magnitud con su unidad.",
          "application": "Una imagen de 1920 × 1080 tiene 2 073 600 píxeles. Duplicar anchura y altura cuadruplica los píxeles. Para estimar caudal sin comprimir hacen falta además la representación de color y la cadencia."
        },
        {
          "id": "T15-010",
          "title": "Cadencia de 25 fps",
          "body": "Veinticinco fps significa que un segundo contiene 25 fotogramas. Cada intervalo dura 1/25 de segundo, unos 40 ms. No confundas esa cadencia con líneas verticales o frecuencia de muestreo de sonido.",
          "application": "En cuatro segundos se muestran 100 fotogramas. Si necesitas hallar la duración de 250 fotogramas a esa cadencia, divide 250 entre 25 y obtendrás diez segundos."
        },
        {
          "id": "T15-011",
          "title": "Qué mide el bitrate",
          "body": "La tasa de bits relaciona cantidad de información con tiempo. Dos vídeos con igual resolución pueden tener tasas diferentes por códec y parámetros. Para obtener tamaño hace falta además la duración.",
          "application": "Con tasa variable usa la media del intervalo para estimar volumen total. Para dimensionar una conexión en directo también importan los picos y el búfer que puede absorberlos."
        },
        {
          "id": "T15-012",
          "title": "Un minuto a ocho megabits",
          "body": "8 Mbit/s por 60 s son 480 Mbit. Dividir entre ocho da 60 MB decimales. El cálculo considera solo la pista indicada, sin sumar otros audios, metadatos o sobrecarga.",
          "application": "Puedes comprobarlo sin multiplicaciones grandes. Ocho megabits equivalen a un megabyte. A un megabyte cada segundo, el tamaño en MB coincide numéricamente con la duración en segundos."
        },
        {
          "id": "T15-013",
          "title": "Progresivo y entrelazado",
          "body": "El progresivo entrega todas las líneas de cada imagen. En el entrelazado las líneas alternas se separan en campos. Al comparar cifras de cadencia comprueba si se habla de campos o de fotogramas completos.",
          "application": "En una señal entrelazada con movimiento, combinar campos tomados en momentos diferentes puede producir bordes en peine. El desentrelazado intenta reconstruir imágenes progresivas a partir de esos campos."
        },
        {
          "id": "H-013",
          "title": "Un archivo audiovisual para la web",
          "body": "WebM puede contener audio y vídeo destinados a distribución web. Para decidir si un dispositivo reproducirá la pieza revisa también las pistas. El nombre del contenedor no identifica un único algoritmo de compresión.",
          "application": "Si un usuario oye audio pero no ve imagen, comprueba qué códec utiliza la pista de vídeo y qué admite su dispositivo. Reconocer el contenedor o reproducir una pista no prueba la compatibilidad con todas."
        },
        {
          "id": "H-031",
          "title": "Dos códecs que conservan las muestras",
          "body": "FLAC y ALAC permiten recuperar el PCM original después de descomprimir. Una prueba de igualdad de muestras debe coincidir si no hubo otro procesamiento. Que dos versiones suenen iguales al oído es un criterio menos exigente.",
          "application": "Si el material de partida procede de una fuente con pérdidas, ambos códecs pueden conservar fielmente esa señal ya alterada. Distingue el original de la sesión de grabación de la entrada concreta al codificador."
        },
        {
          "id": "H-032",
          "title": "Proporción de 3840 por 2160",
          "body": "Con píxeles cuadrados la relación visible es anchura dividida por altura. Divide ambos términos por 240 para obtener 16 y 9. También puedes reducir primero a 1920 por 1080. La proporción permanece 16:9 al escalar ambos ejes por igual.",
          "application": "Si el ejercicio cambia el supuesto de píxel cuadrado, también importa la proporción física del píxel. La relación de presentación se obtiene multiplicando ancho entre alto por esa proporción. Aquí el factor vale uno."
        },
        {
          "id": "TEI-2023-007",
          "title": "WebM para distribuir vídeo",
          "body": "WebM es un contenedor concebido para contenido audiovisual en la web. Puede reunir pistas de vídeo y audio compatibles. Seleccionarlo describe el formato de entrega, pero todavía hay que comprobar qué códecs admite el reproductor.",
          "application": "Piensa en una entrega que combina vídeo VP9 y audio Opus. WebM puede reunir esas pistas. Para investigar una reproducción incompleta, identifica por separado contenedor, pista de imagen y pista de sonido."
        },
        {
          "id": "TEI-2023-016",
          "title": "Eficiencia de H.265",
          "body": "H.265 o HEVC incorpora herramientas de compresión capaces de conseguir calidad similar con menos bits que generaciones anteriores en condiciones comparables. El ahorro concreto depende del contenido y de los ajustes. No confundas eficiencia con ausencia de pérdidas.",
          "application": "Para comparar con H.264 fija primero resolución, cadencia, material y criterio de calidad. Si uno utiliza menos bits para ese objetivo, es más eficiente en esa comparación. También conviene valorar coste de proceso y compatibilidad."
        },
        {
          "id": "TEI-2023-043",
          "title": "Reconstrucción sin pérdida",
          "body": "Si codificas y después decodificas sin pérdida, recuperas las muestras digitales que entraron al codificador. No significa recuperar el sonido analógico original con precisión infinita. La captación y cuantificación ocurrieron antes.",
          "application": "Imagina una secuencia de muestras 12, 14, 14 y 11. Tras una compresión sin pérdida debes volver a obtener exactamente esos cuatro valores en ese orden, aunque los bytes del archivo comprimido sean muy diferentes."
        },
        {
          "id": "TEI-2023-048",
          "title": "Resolución Full HD",
          "body": "Full HD corresponde a 1920 píxeles horizontales por 1080 verticales. Multiplicarlos da 2 073 600 posiciones por imagen. Esa cifra no fija el número de fotogramas por segundo ni la compresión.",
          "application": "Si duplicas ambas dimensiones pasas a 3840 × 2160. Cada píxel de la cuadrícula original se corresponde espacialmente con cuatro posiciones de la cuadrícula nueva. Aumentar resolución por interpolación no inventa el detalle original que no se captó."
        },
        {
          "id": "TEI-2025-027",
          "title": "La proporción panorámica",
          "body": "16:9 expresa anchura dividida por altura. Una pantalla de 1920 por 1080 con píxel cuadrado cumple esa relación. Dos pantallas de tamaños físicos diferentes pueden conservar exactamente la misma proporción.",
          "application": "Para hallar la altura de una imagen 16:9 con ancho 1280, divide 1280 entre 16 y multiplica por 9. Sale 720. El mismo método sirve para comprobar si dos resoluciones conservan proporción."
        },
        {
          "id": "TEI-2025-064",
          "title": "Qué comparten FLAC y ALAC",
          "body": "Ambos comprimen sin pérdida. Pueden producir tamaños de archivo diferentes para el mismo PCM y aun así reconstruir exactamente las mismas muestras. Para juzgar fidelidad compara la salida decodificada, no el tamaño comprimido.",
          "application": "Si el original ya procedía de una compresión con pérdidas, el resultado sin pérdida conserva esa versión de partida. La etiqueta lossless describe lo ocurrido en esa transformación concreta."
        },
        {
          "id": "TEI-2025-069",
          "title": "La señal digital de HDMI",
          "body": "HDMI es una interfaz digital de audio y vídeo. La opción que le atribuye transporte directo tanto de vídeo analógico como digital es incorrecta. Un conversor externo puede transformar una señal y eso no altera la naturaleza de HDMI.",
          "application": "Un adaptador pasivo puede cambiar la forma de conexión cuando las señales son compatibles. Para obtener una señal analógica a partir de una salida exclusivamente digital hace falta conversión. La forma externa del adaptador no decide qué ocurre dentro."
        },
        {
          "id": "TEI-P2020-004",
          "title": "Diez horas diarias durante trescientos días",
          "body": "A 8 Mbit/s se genera 1 MB por segundo. Diez horas son 36 000 segundos, es decir, 36 000 MB al día. Por 300 días resultan 10 800 000 MB o 10,8 TB decimales, sin sobrecarga.",
          "application": "Si también hubiera una pista de sonido separada, suma primero sus tasas para el mismo intervalo o calcula sus tamaños por separado. Añade después la política de copias. Tres copias completas del vídeo solo ocuparían 32,4 TB nominales."
        },
        {
          "id": "TEI-2011-063",
          "title": "Perfiles de H.264",
          "body": "Baseline, Main y High son nombres reconocibles de perfiles que delimitan herramientas de codificación y requisitos del decodificador. «Cluster profile» es la opción inventada. Un perfil tampoco expresa por sí solo una resolución única.",
          "application": "Distingue perfil de nivel. El perfil acota las herramientas de codificación y el nivel limita parámetros de capacidad que debe admitir el decodificador. Conocer solo el nombre del códec puede dejar sin resolver una incompatibilidad."
        },
        {
          "id": "TEI-2011-064",
          "title": "Por qué MKV queda fuera de los códecs",
          "body": "MKV identifica el contenedor Matroska. Puede reunir varias pistas, capítulos y subtítulos. Saber que un archivo es MKV no permite deducir qué algoritmo de vídeo necesita el reproductor para decodificarlo.",
          "application": "Un MKV podría incluir una pista H.264, varias pistas de idioma y subtítulos. Si cambias de contenedor copiando esas pistas, el códec de vídeo sigue siendo el mismo. La extensión y la codificación responden a preguntas diferentes."
        },
        {
          "id": "TEI-2011-065",
          "title": "La recomendación H.264",
          "body": "H.264, también llamada AVC, especifica codificación de vídeo con alta compresión. No prescribe por sí misma el contenedor en el que debe distribuirse cada pista ni el protocolo de red utilizado para entregarla.",
          "application": "AVC significa Advanced Video Coding. En la práctica puedes encontrar una misma pista H.264 dentro de MP4 o Matroska. Para clasificar una ficha técnica, separa siempre el algoritmo de la envoltura del archivo."
        },
        {
          "id": "TEI-2011-069",
          "title": "Imagen fija con JPEG",
          "body": "JPEG se utiliza ampliamente para fotografías e imágenes estáticas. Su compresión habitual reduce tamaño descartando parte del detalle. El enunciado pide reconocer un formato de imagen entre alternativas de otras categorías.",
          "application": "Para un gráfico con texto fino y bordes uniformes, los artefactos de JPEG pueden resultar visibles. El tipo de contenido orienta la elección entre una compresión fotográfica habitual y un formato como PNG."
        },
        {
          "id": "TEI-2011-070",
          "title": "Adaptar una imagen con pan and scan",
          "body": "Para encajar una imagen panorámica en un marco más estrecho se recorta parte del ancho y se desplaza el encuadre para seguir la acción. Puede perderse información de los laterales. Mantener toda la imagen con bandas sería otra técnica.",
          "application": "Compara con letterbox. Si ajustas toda la anchura de una imagen 16:9 en una pantalla 4:3, quedan bandas arriba y abajo. Si llenas la altura, recortas laterales y debes decidir qué región conservar."
        },
        {
          "id": "TEI-2007-055",
          "title": "PNG como imagen",
          "body": "PNG almacena imágenes rasterizadas y admite compresión sin pérdida y transparencia. Si se pide identificar qué formato no es audio, PNG es la excepción. La propiedad «sin pérdida» puede describir tanto imágenes como sonido.",
          "application": "El mismo proyecto puede incluir un PNG para el logotipo y un FLAC para la música. Ambos preservan información de su respectivo medio. Para diferenciarlos pregunta qué se reconstruye al decodificar, píxeles o muestras sonoras."
        },
        {
          "id": "TEI-2007-070",
          "title": "El coste de recomprimir JPEG",
          "body": "La compresión JPEG habitual elimina información visual. Abrir y guardar repetidamente con nueva compresión puede acumular artefactos, incluso aunque no cambie la resolución. Conserva una fuente apropiada para sucesivas ediciones.",
          "application": "Una cifra constante de 1920 × 1080 solo garantiza el número de posiciones. Los valores de color pueden haber cambiado. Inspecciona bordes y gradientes al comparar una fotografía con una copia muy comprimida."
        }
      ],
      "intro": "Para leer una ficha de vídeo separa tamaño de imagen, ritmo de presentación, representación de las pistas y archivo que las reúne. Para calcular almacenamiento a partir del caudal necesitas también la duración."
    },
    {
      "title": "De la captación al archivo y la emisión",
      "notes": [
        {
          "id": "T15-014",
          "title": "Reproducir mientras llega",
          "body": "El streaming permite iniciar la reproducción antes de recibir todo el contenido. El reproductor mantiene un búfer para absorber variaciones de entrega. Una descarga lenta respecto al bitrate puede acabar en pausas.",
          "application": "Si durante diez segundos recibes menos datos de los que consumes, el búfer disminuye. Cuando vuelve a sobrar caudal puede rellenarse. Esa reserva explica por qué un descenso breve no siempre produce un corte."
        },
        {
          "id": "T15-015",
          "title": "Adaptación de la tasa",
          "body": "El servicio dispone de varias versiones codificadas de la pieza. El reproductor elige la que puede sostener con su conexión y capacidad. Bajar de calidad puede evitar interrupciones sin cambiar el montaje del programa.",
          "application": "Imagina versiones de 1, 3 y 6 Mbit/s y una conexión estable de 4 Mbit/s. La de 3 deja margen y la de 6 agotaría el búfer si la situación se mantiene. También influyen las capacidades del dispositivo."
        },
        {
          "id": "T15-016",
          "title": "Recodificar una pieza",
          "body": "La transcodificación decodifica y codifica de nuevo con otro formato o parámetros. Consume procesamiento y una recodificación con pérdidas puede degradar el contenido. Cambiar solo el nombre del archivo no realiza esa transformación.",
          "application": "Reducir de 1920 × 1080 a 1280 × 720 requiere generar otros fotogramas. Aunque conserves H.264 como códec de salida, has cambiado la representación de vídeo y se necesita volver a codificar."
        },
        {
          "id": "T15-017",
          "title": "Mover pistas o volver a codificarlas",
          "body": "Pasar de MP4 a Matroska conservando intactas las pistas es remultiplexación. Crear después otra pista con distinta tasa o códec sí requiere transcodificación. Observa si cambiaron los datos de la esencia.",
          "application": "Una entrega puede combinar ambas técnicas. Por ejemplo, se copia la pista de vídeo sin tocar y se convierte solo el audio por incompatibilidad. Clasifica cada pista por la operación real."
        },
        {
          "id": "T15-018",
          "title": "Orden de producción",
          "body": "Primero se captura el material y se ingresa en el sistema. Tras la edición se obtiene la pieza para emisión y posteriormente se archiva. Los metadatos deben acompañarla para poder localizarla en otra producción.",
          "application": "Durante la ingesta se pueden registrar identificadores y crear copias de trabajo. Tras editar interesa distinguir proyecto, máster aprobado y derivados de distribución para recuperar la versión apropiada."
        },
        {
          "id": "T15-019",
          "title": "Gestión de activos",
          "body": "MAM y DAM permiten buscar, catalogar y gestionar piezas y sus metadatos. Un disco de gran capacidad guarda bytes, pero no resuelve por sí solo búsqueda por derechos, versión o fecha.",
          "application": "MAM significa Media Asset Management y DAM, Digital Asset Management. El primero suele especializarse en medios temporales y flujos audiovisuales. El segundo puede abarcar además fotografías, documentos y otros recursos."
        },
        {
          "id": "T15-020",
          "title": "Metadatos que permiten reutilizar",
          "body": "Identificador, título, fechas y formato ayudan a localizar la pieza y abrirla correctamente. Los derechos indican si puede utilizarse para la nueva emisión. Encontrar un vídeo no equivale a disponer de permiso para emitirlo.",
          "application": "Incluye vigencia, territorio y usos autorizados cuando proceda. Una pieza puede estar autorizada para una emisión concreta y requerir otra revisión para publicarla en Internet."
        },
        {
          "id": "TEI-2023-026",
          "title": "La parte de audio de ST 2110",
          "body": "ST 2110-30 se ocupa de transportar audio PCM en redes IP gestionadas. El sufijo identifica la esencia de la que trata esa parte de la familia. El vídeo sin comprimir se asocia a la parte 20. La parte 40 trata datos auxiliares. Identificar primero la esencia evita confundir los sufijos de la familia.",
          "application": "En una instalación puedes enviar el audio hacia una consola y la imagen a un mezclador de vídeo. Para reunirlos después necesitas referencias de tiempo coherentes. Separar flujos no elimina la necesidad de sincronización."
        },
        {
          "id": "TEI-2025-030",
          "title": "Producción profesional sobre IP",
          "body": "SMPTE ST 2110 es una familia de estándares para intercambiar esencias audiovisuales sobre redes IP gestionadas. Separar vídeo, audio y datos auxiliares facilita dirigir cada flujo al equipo que lo necesita, manteniendo la referencia temporal.",
          "application": "Una contribución profesional dentro de un centro y la entrega al público por Internet tienen exigencias diferentes. En el primer contexto aparecen sincronización y esencias separadas. En el segundo son habituales segmentos y adaptación al caudal del espectador."
        },
        {
          "id": "TEI-2025-063",
          "title": "Interoperabilidad AES67",
          "body": "AES67 especifica condiciones comunes para intercambiar audio de alta calidad sobre IP entre sistemas compatibles. Ayuda a que equipos de distintos fabricantes compartan flujos. No es un formato doméstico de archivo de audio comprimido.",
          "application": "En el contexto del temario, relaciónalo con el transporte profesional de audio y con ST 2110-30. HLS, por ejemplo, resuelve una necesidad diferente de distribución mediante segmentos HTTP."
        },
        {
          "id": "TEI-2020-020",
          "title": "Tres funciones en una llamada IP",
          "body": "El esquema del examen enumera SIP para señalización, RTP para transporte y Opus para codificación. Interprétalo por responsabilidades. En el emisor, las muestras se codifican antes de introducirse en los paquetes RTP, aunque la enumeración de capas termine en el códec.",
          "application": "En recepción resulta fácil recordar el orden funcional. Se establece la comunicación, se reciben paquetes con el flujo y se decodifica el audio para escucharlo. La señalización puede seguir interviniendo al modificar o terminar la llamada."
        },
        {
          "id": "TEI-2020-030",
          "title": "Qué define la telefonía IP",
          "body": "La voz se representa digitalmente y viaja en paquetes por una red IP. Puede funcionar en una red corporativa privada sin atravesar Internet público. Señalización, transporte y codificación son problemas separados.",
          "application": "La voz en directo tolera peor una gran espera que una descarga. Si los paquetes llegan con separación irregular, un pequeño búfer puede estabilizar la reproducción a costa de añadir retardo."
        },
        {
          "id": "TEI-2011-018",
          "title": "Control de sesiones con RTSP",
          "body": "Real Time Streaming Protocol permite solicitar operaciones como iniciar o pausar la reproducción. Los datos multimedia pueden circular por otro protocolo, como RTP. El protocolo que manda reproducir no determina cómo está comprimido el vídeo.",
          "application": "Usa la analogía de un mando. Una orden de pausa cambia el estado de reproducción, pero no describe los píxeles del siguiente fotograma. Separar control y contenido evita confundir RTSP con RTP o con H.264."
        },
        {
          "id": "TEI-2011-061",
          "title": "Segmentar la entrega con HLS",
          "body": "HTTP Live Streaming divide el contenido en segmentos que el reproductor descubre mediante listas. Puede escoger entre representaciones de distinta tasa. Entregar fragmentos por HTTP facilita servir directo sin descargar un archivo completo de antemano.",
          "application": "Una lista puede actualizarse a medida que aparecen fragmentos nuevos del directo. El reproductor solicita los segmentos sucesivos y puede elegir otra representación al cambiar la conexión, siempre que se haya preparado esa alternativa."
        },
        {
          "id": "TEI-2011-067",
          "title": "Descarga progresiva de un archivo finito",
          "body": "El reproductor comienza cuando ya ha recibido suficiente parte inicial del archivo y sigue descargando el resto. No exige disponer desde el principio de todas las partes. Distingue este caso de seleccionar entre variantes segmentadas adaptativas.",
          "application": "Si el usuario consume la parte descargada más deprisa de lo que llega el resto, tendrá que esperar. Poder empezar pronto y poder terminar sin interrupciones dependen de condiciones distintas."
        },
        {
          "id": "TEI-2011-068",
          "title": "SWF y la distribución en directo",
          "body": "SWF es un formato asociado históricamente a Flash. La opción queda fuera de la categoría de protocolos de retransmisión. Un formato puede intervenir en un reproductor sin definir el diálogo por el que llega el directo.",
          "application": "Para clasificar una tecnología de vídeo pregunta si define un archivo, un algoritmo de codificación, una señalización o una entrega de datos. En este caso SWF pertenece al primer grupo, aunque históricamente se asociara a reproductores web."
        }
      ],
      "intro": "Una pieza puede viajar dentro de un estudio, llegar a un espectador y quedar archivada para reutilizarse. Cada recorrido impone requisitos distintos de sincronización, distribución y descripción del material."
    }
  ],
  [
    {
      "title": "Seguir un activo desde el alta hasta la baja",
      "notes": [
        {
          "id": "T16-001",
          "title": "Inventariar activos",
          "body": "El inventario reúne equipos y recursos con datos útiles para administrarlos. Debe poder responder qué existe, dónde está y quién lo tiene asignado. Una lista de modelos sin identidad individual no basta para incidencias.",
          "application": "Prueba a localizar un equipo a partir de una incidencia antigua. Si solo encuentras «portátil gris», faltan identificadores. Si localizas su ficha y responsable actuales, el inventario ya permite actuar."
        },
        {
          "id": "T16-002",
          "title": "Identificación estable",
          "body": "Combina identificador corporativo de activo y número de serie para reconocer la unidad física. El nombre de red puede cambiar o reutilizarse. El historial debe seguir al mismo equipo tras ese cambio.",
          "application": "Dos máquinas pueden compartir modelo y nombre descriptivo. Al contrastar etiqueta y serie se reduce el riesgo de intervenir en la equivocada o asociarle la garantía de otra unidad."
        },
        {
          "id": "T16-003",
          "title": "Campos mínimos de gestión",
          "body": "Identificador, ubicación, responsable y características técnicas permiten encontrar el equipo y decidir si sirve para una tarea. Completa la ficha con datos verificables y revisa los que varían con el tiempo.",
          "application": "Para planificar una ampliación necesitas conocer memoria instalada y compatibilidad. Para recoger el equipo necesitas ubicación y contacto. Decide qué campos mantener según las operaciones que deban resolverse."
        },
        {
          "id": "T16-004",
          "title": "Traslado a otra sala",
          "body": "Actualiza ubicación y asignación conservando el mismo identificador. Registra la transición para que se pueda averiguar dónde estaba el equipo cuando ocurrió una incidencia anterior.",
          "application": "Un historial con fecha de salida de la sala A y entrada en la B permite reconstruir el uso anterior. Sobrescribir solo el nombre de sala elimina ese contexto aunque la ubicación actual sea correcta."
        },
        {
          "id": "T16-005",
          "title": "Etiqueta de inventario",
          "body": "La etiqueta enlaza el objeto que tienes delante con su ficha. Escanearla debe conducir al registro correcto incluso si varias máquinas tienen aspecto idéntico. Evita poner información sensible visible innecesariamente.",
          "application": "Si una etiqueta está deteriorada, contrasta la serie y el registro antes de reponerla. Asignar un identificador nuevo sin vinculación rompería la continuidad del historial del activo."
        },
        {
          "id": "T16-016",
          "title": "Convención de nombres",
          "body": "Una pauta estable facilita distinguir sala, función o entorno y reduce confusiones durante el soporte. Debe acompañar al identificador de inventario, ya que un nombre descriptivo puede cambiar con el uso.",
          "application": "Si existe un servidor de pruebas y otro de producción, una convención que distinga el entorno ayuda a evitar operar en el equivocado. Confirma siempre la identidad antes de cambios de impacto."
        },
        {
          "id": "T16-018",
          "title": "Retirada de un soporte",
          "body": "Registra qué activo se dio de baja, su destino y qué tratamiento seguro recibieron los datos. Comprueba el resultado antes de reutilizar o entregar el soporte. La baja administrativa sola no borra información.",
          "application": "Distingue reutilización interna, devolución y destrucción. El método y la evidencia requeridos pueden variar según el soporte, la sensibilidad de la información y el destino acordado."
        }
      ],
      "intro": "Un activo conserva su identidad mientras cambian su nombre de red, ubicación y responsable. Para reconstruir su historia hay que distinguir el identificador permanente de los datos que describen su situación actual."
    },
    {
      "title": "Escribir instrucciones que otro turno pueda ejecutar",
      "notes": [
        {
          "id": "T16-006",
          "title": "Procedimiento ejecutable",
          "body": "Define a qué entorno se aplica, requisitos, pasos y comprobación final. Incluye cuándo detenerse y a quién escalar. Sin criterio de éxito el técnico puede terminar todos los pasos sin saber si recuperó el servicio.",
          "application": "Un criterio verificable para una guía de red sería «el puesto abre el recurso con su cuenta habitual». La frase «comprueba la red» deja a cada turno decidir qué prueba considera suficiente."
        },
        {
          "id": "T16-007",
          "title": "Antes de borrar un disco",
          "body": "La guía debe exigir destino identificado, autorización y respaldo comprobado antes de la operación destructiva. Indicar solo «reinstala» omite la decisión crítica que protege los datos anteriores del usuario.",
          "application": "Incluye una condición de parada. Si hay dos unidades de igual tamaño y no se ha confirmado su identidad, se debe aclarar el destino antes de continuar aunque ambos discos parezcan vacíos."
        },
        {
          "id": "T16-008",
          "title": "Base de conocimiento",
          "body": "Conserva soluciones y procedimientos validados para que otros puedan reutilizarlos. Un relato aislado de una avería puede ser evidencia, pero requiere identificar entorno y comprobaciones antes de convertirlo en guía.",
          "application": "Distingue el registro de un caso individual de la guía reutilizable. El primero conserva qué ocurrió a una persona y cuándo. La segunda extrae condiciones comunes y elimina detalles privados innecesarios."
        },
        {
          "id": "T16-009",
          "title": "Reconocer un caso conocido",
          "body": "Documenta síntomas y condiciones en que aparece el fallo, solución y verificación. Así otro turno puede distinguir dos problemas que muestran el mismo mensaje de error pero tienen causas diferentes.",
          "application": "Una guía puede empezar por una prueba de discriminación. Si falla solo un usuario, revisa perfil. Si fallan todos los usuarios de la sala, comprueba primero los recursos que comparten."
        },
        {
          "id": "T16-010",
          "title": "Una guía que da resultados erróneos",
          "body": "Advierte a quienes pudieran usarla, valida la corrección en el entorno apropiado y publica una revisión identificable. Modificarla en silencio dificulta saber qué instrucciones se siguieron en intervenciones previas.",
          "application": "Si la guía antigua sigue enlazada desde tickets previos, añade una indicación visible de sustitución. Conviene conservar la relación histórica y dirigir las nuevas intervenciones a la revisión válida."
        },
        {
          "id": "T16-015",
          "title": "Documentación de recuperación",
          "body": "Identifica servicios dependientes, responsables y orden de puesta en marcha. Saber reinstalar un solo servidor no basta si la aplicación necesita primero directorio, red y base de datos disponibles.",
          "application": "Documenta qué señal indica que cada dependencia está lista. Un proceso de base de datos iniciado puede seguir recuperando información y rechazar temporalmente consultas de la aplicación."
        },
        {
          "id": "T16-017",
          "title": "Dos guías incompatibles",
          "body": "Establece una referencia común a la revisión validada y retira o marca las obsoletas. La fecha del último correo reenviado no demuestra que su adjunto sea la versión autorizada.",
          "application": "Designa responsable de la guía y registra la fecha de validación. Así puede saberse a quién consultar si una nueva versión del sistema vuelve a invalidar parte del procedimiento."
        },
        {
          "id": "T16-020",
          "title": "Publicar conocimiento para una audiencia",
          "body": "Revisa qué puede conocer el destinatario y elimina información restringida antes de publicar. Un procedimiento puede ser válido para personal autorizado y resultar inadecuado para una base accesible a toda la organización.",
          "application": "Una versión pública puede explicar cómo reconocer un problema y solicitar ayuda. La versión interna puede incluir rutas y responsables restringidos. Ajusta el nivel de detalle antes de distribuir cada documento."
        }
      ],
      "intro": "Imagina que entrega la guardia la única persona que conoce una intervención. La guía debe permitir reconocer cuándo aplicarla, ejecutarla con seguridad, comprobar el resultado y saber cuándo pedir ayuda."
    },
    {
      "title": "Reconstruir un cambio y entregar una incidencia",
      "notes": [
        {
          "id": "T16-011",
          "title": "Registrar la ejecución de un cambio",
          "body": "Anota qué cambió, quién lo autorizó y realizó, cuándo y con qué motivo. El registro debe distinguir lo planificado de lo efectivamente ejecutado. Esa diferencia puede explicar un resultado inesperado.",
          "application": "Si se preveía actualizar cuatro equipos y se terminó en tres, registra cuál quedó pendiente y en qué versión. Un plan aprobado sin resultado no prueba que la operación ocurriera."
        },
        {
          "id": "T16-012",
          "title": "Avería posterior a un cambio",
          "body": "Compara configuración anterior y posterior y relaciona las horas con el comienzo del fallo. Una coincidencia temporal aporta una hipótesis, no una causalidad garantizada. Una comprobación controlada debe confirmarla.",
          "application": "Comprueba si los registros usan hora local o UTC. Dos marcas separadas aparentemente una hora pueden describir el mismo instante. Normaliza la referencia temporal antes de reconstruir la secuencia."
        },
        {
          "id": "T16-013",
          "title": "Reconstruir un historial",
          "body": "La trazabilidad nace al relacionar activo, ticket, intervención, responsable y evidencias. Un registro sin identificadores compartidos puede ser correcto pero imposible de conectar con lo sucedido en otro sistema.",
          "application": "Una buena cadena permite ir desde el síntoma al ticket, del ticket al cambio aprobado y de este a una prueba de recuperación. Si falta un enlace, indica qué dato sigue pendiente de confirmar."
        },
        {
          "id": "T16-014",
          "title": "Evidencia suficiente y depurada",
          "body": "Selecciona fragmentos de log y capturas que muestren el fallo y contexto necesario. Oculta secretos y datos ajenos antes de adjuntarlos. Enviar más volumen no garantiza un diagnóstico más preciso.",
          "application": "Una captura útil conserva mensaje, código y contexto relevante. Revisa también pestañas, rutas y nombres visibles en segundo plano. Pueden revelar datos aunque hayas ocultado el campo principal."
        },
        {
          "id": "T16-019",
          "title": "Relevo de turno",
          "body": "Transmite estado, impacto, acciones realizadas, resultados y próximo paso con responsable. Incluye también las hipótesis descartadas. El objetivo es que la siguiente persona pueda continuar sin repetir intervenciones innecesarias.",
          "application": "«Pendiente de proveedor» aporta poco por sí solo. Añade número de caso, hora del último contacto, plazo de revisión y medida temporal en uso. Así el turno siguiente sabe cuándo debe intervenir."
        }
      ],
      "intro": "Para explicar una avería posterior a un cambio reconstruye la secuencia temporal. Relaciona cada afirmación con una evidencia y deja al siguiente turno una hipótesis o una acción concreta que pueda comprobar."
    }
  ],
  [
    {
      "title": "Reconocer un tratamiento y justificarlo",
      "notes": [
        {
          "id": "T17-001",
          "title": "Persona identificable",
          "body": "Un dato es personal si se refiere a una persona física identificada o identificable. No hace falta que contenga su nombre completo. Un identificador que permita vincular registros a alguien puede cumplir la definición.",
          "application": "Piensa en una tabla con turno, sala y hora. Si solo trabajó una persona en esa combinación, podría identificarse al cruzarla con el cuadrante. El análisis debe considerar los medios razonablemente disponibles para establecer ese vínculo."
        },
        {
          "id": "T17-002",
          "title": "Correos nominativos",
          "body": "Una lista laboral que asocia empleados con sus direcciones nominativas permite reconocer personas. El contexto profesional no elimina su carácter personal. Concede acceso a la lista según la función y finalidad.",
          "application": "Una dirección genérica de un departamento exige analizar el contexto. Si se vincula a una persona concreta junto con otros datos, la valoración puede cambiar. Evita clasificar por la mera presencia o ausencia del apellido."
        },
        {
          "id": "T17-003",
          "title": "Consultar es tratar",
          "body": "Abrir y leer un fichero con datos personales es una operación de tratamiento aunque no se modifique ni copie. El acceso de diagnóstico también necesita justificación y debe limitarse a lo necesario.",
          "application": "Recoger, registrar, consultar, comunicar y suprimir son ejemplos de operaciones de tratamiento. Si un técnico únicamente necesita comprobar el formato de un campo, puede bastar una muestra ficticia."
        },
        {
          "id": "T17-004",
          "title": "Minimizar los campos",
          "body": "Para verificar el formato de un correo no se necesita la historia laboral de su titular. Recoge datos adecuados, pertinentes y limitados a la finalidad. La posibilidad de almacenarlos no justifica incorporarlos.",
          "application": "Para avisar de una interrupción puede bastar un correo corporativo. Añadir domicilio, documento de identidad y teléfono privado incrementa exposición sin ayudar a entregar ese aviso."
        },
        {
          "id": "T17-005",
          "title": "Finalidad definida",
          "body": "Explica para qué se recoge la información y evita reutilizaciones posteriores incompatibles. Un listado preparado para avisar de una interrupción no se convierte automáticamente en una lista para cualquier comunicación.",
          "application": "Antes de un uso posterior pregunta si es compatible con el inicial y qué base lo ampara. La finalidad describe para qué se hace. La base jurídica explica por qué puede hacerse lícitamente."
        },
        {
          "id": "T17-006",
          "title": "Cuánto tiempo conservar",
          "body": "Determina el plazo según la finalidad y las obligaciones aplicables y revisa qué sucede al terminar. Conservar indefinidamente solo porque el almacenamiento es barato no responde a ese criterio.",
          "application": "Distingue mantener datos disponibles para trabajo cotidiano de conservarlos con acceso restringido por una obligación legal. Documenta qué se retiene, por qué y cuándo debe revisarse esa situación."
        },
        {
          "id": "T17-011",
          "title": "Seudonimizar con una tabla aparte",
          "body": "Sustituir un nombre por E017 limita la exposición directa. Si existe una tabla que permite recuperar la identidad, los datos siguen siendo personales. La seudonimización exige proteger esa información adicional por separado. Eliminar una tabla no acredita anonimización si todavía existen otras maneras razonables de identificar a la persona."
        },
        {
          "id": "T17-012",
          "title": "Autoridad estatal",
          "body": "La Agencia Española de Protección de Datos ejerce funciones de autoridad estatal de control. No la confundas con el delegado de protección de datos interno, que desempeña un papel dentro de la organización.",
          "application": "El delegado asesora y supervisa desde su función en la organización. La autoridad de control ejerce las competencias públicas que le corresponden. Identifica cuál de esos papeles pide el supuesto."
        },
        {
          "id": "H-019",
          "title": "Finalidad y duración de los datos",
          "body": "Una lista de acceso a un evento y una documentación sujeta a conservación legal pueden requerir plazos distintos. Identifica finalidad y obligaciones antes de fijar fecha de revisión. No elijas un periodo universal por comodidad.",
          "application": "Si el propósito termina hoy, identifica qué información todavía debe conservarse por otra obligación y qué uso sigue permitido. La mera existencia de una copia histórica no autoriza reutilizar sus datos para otra finalidad."
        },
        {
          "id": "TEI-2023-019",
          "title": "La falsa maximización de datos",
          "body": "El RGPD exige minimización: solo datos adecuados, pertinentes y necesarios para los fines definidos. «Maximización» invierte la regla y es el distractor que debe identificarse. Que un dato sea fácil de recoger no basta para justificarlo.",
          "application": "Si el objetivo es confirmar asistencia a una sesión, puede bastar nombre y confirmación. Solicitar identidad completa, domicilio y datos familiares exige justificar qué necesidad concreta satisface cada campo. El principio se recoge en el artículo 5.1.c del RGPD."
        },
        {
          "id": "TEI-2023-046",
          "title": "Limitar el periodo de conservación",
          "body": "Mantener información identificable requiere una finalidad y un plazo justificables, con las obligaciones y excepciones legales aplicables. Cuando termina la necesidad, revisa supresión, bloqueo u otro tratamiento legalmente procedente. No existe un único plazo general para todos los ficheros.",
          "application": "El artículo 5.1.e del RGPD se centra en cuánto tiempo se mantiene identificable a una persona. Una estadística agregada suficientemente anónima y el listado nominativo que permitió calcularla requieren análisis distintos."
        },
        {
          "id": "TEI-2025-008",
          "title": "Aplicar la conservación a un caso concreto",
          "body": "Un listado para organizar accesos temporales tiene una finalidad que termina. Cuando acaba, revisa si existe obligación de conservar algún dato y durante cuánto tiempo. El principio de limitación del plazo no establece un número de años idéntico para todos los tratamientos. La finalidad y las obligaciones aplicables justifican el periodo.",
          "application": "Imagina que el listado se creó para acreditar entrada a un estudio un día concreto. Justificar la identificación al entrar no explica por sí solo conservar la lista durante años. Documenta por separado la finalidad de cualquier conservación posterior y el plazo de revisión."
        },
        {
          "id": "TEI-2025-065",
          "title": "Identificar la norma española",
          "body": "Si el enunciado pide la norma española que desarrolla este marco y garantiza derechos digitales, reconoce la Ley Orgánica 3/2018, de 5 de diciembre. Si pide el reglamento europeo, la referencia es el Reglamento (UE) 2016/679. Leer primero el ámbito evita intercambiar los números."
        },
        {
          "id": "TEI-2025-088",
          "title": "Consentimiento de menores en España",
          "body": "La referencia general del artículo 7 de la Ley Orgánica 3/2018 es 14 años para el supuesto basado en el consentimiento del menor. Por debajo se requiere el de quienes ejercen patria potestad o tutela en los términos legales. Existen actos para los que la ley exige asistencia adicional.",
          "application": "Si el supuesto pregunta por otra base jurídica, por ejemplo una obligación legal, no apliques automáticamente la regla de edad del consentimiento. Primero identifica por qué se tratan los datos y después qué requisitos tiene esa base."
        },
        {
          "id": "TEI-2020-038",
          "title": "La excepción personal o doméstica",
          "body": "Un fichero mantenido por una persona física en actividades exclusivamente personales o domésticas entra en la excepción correspondiente. El calificativo exclusivamente es decisivo. Publicar para una audiencia indeterminada o tratar datos en una actividad profesional cambia el análisis.",
          "application": "Piensa en una agenda familiar utilizada de manera privada y en una base de contactos gestionada para una empresa. Que ambas estén guardadas en el mismo portátil no iguala sus finalidades. La referencia europea es el artículo 2.2.c del RGPD."
        },
        {
          "id": "TEI-2007-104",
          "title": "Ejercer el derecho de acceso",
          "body": "La persona puede obtener confirmación de si se tratan datos que le conciernen y, cuando proceda, acceder a ellos y a información sobre ese tratamiento. Rectificación persigue corregir datos y supresión eliminarlos en los casos previstos.",
          "application": "El artículo 15 del RGPD contempla también información como fines, categorías de datos y destinatarios en los términos previstos. Si alguien pregunta «qué información conserváis sobre mí», identifica primero acceso. Si después impugna una fecha errónea, aparece la rectificación."
        }
      ],
      "intro": "Antes de tratar un dato, identifica si puede vincularse con una persona, para qué sirve, qué justifica utilizarlo y durante cuánto tiempo hace falta. Cada pregunta conduce a una obligación diferente."
    },
    {
      "title": "Decidir qué información necesita soporte",
      "notes": [
        {
          "id": "T17-007",
          "title": "Evitar divulgaciones indebidas",
          "body": "La confidencialidad exige que solo acceda quien está autorizado. Incluye impedir tanto lectura directa como reenvío a destinatarios inadecuados. Cifrar el transporte no corrige un destinatario equivocado.",
          "application": "Una impresora compartida puede dejar listados accesibles en la bandeja. La protección incluye medios físicos, mensajes y pantallas, además del control de acceso a los archivos electrónicos."
        },
        {
          "id": "T17-008",
          "title": "Poder técnico y motivo legítimo",
          "body": "Que un administrador tenga permisos para abrir documentos no justifica curiosear. El acceso debe ser necesario para una tarea autorizada. Cuando baste información técnica menos intrusiva, utiliza esa vía.",
          "application": "Para comprobar si existe un archivo puede bastar su ruta o su tamaño. Antes de abrir el contenido identifica qué hipótesis requiere leerlo y si tu función permite hacerlo."
        },
        {
          "id": "T17-009",
          "title": "Enviar un listado",
          "body": "Comprueba primero quién debe recibirlo, después qué campos necesita y por último el canal apropiado. Verificar solo la dirección de correo no resuelve un exceso de datos o una finalidad injustificada.",
          "application": "Si varias personas necesitan información diferente, prepara vistas o extractos adecuados. Enviar la hoja completa y pedir que cada una ignore las demás columnas ya expone datos innecesarios."
        },
        {
          "id": "T17-010",
          "title": "Envío accidental",
          "body": "Comunica sin demora el incidente por el canal interno para que se valore alcance, contención y obligaciones. Facilita datos comprobados de lo ocurrido. La persona que detecta el fallo no debe ocultarlo ni asumir sola la evaluación.",
          "application": "Distingue el aviso interno de la eventual notificación externa. El equipo responsable evalúa el riesgo y las obligaciones del RGPD. El técnico aporta hechos, conserva evidencia pertinente y sigue el canal previsto."
        },
        {
          "id": "T17-013",
          "title": "Diagnóstico sin datos superfluos",
          "body": "Si la persona ya está identificada y autorizada, solicita únicamente lo necesario para el fallo concreto. Pedir otra vez información personal que no interviene en la comprobación desperdicia esfuerzo y aumenta exposición.",
          "application": "Si soporte ya verificó la cuenta y quiere reproducir un fallo de impresión, es más útil conocer impresora y mensaje de error que recopilar de nuevo una identificación personal completa."
        },
        {
          "id": "T17-014",
          "title": "Ausentarse del puesto",
          "body": "Bloquea la sesión de modo que se requiera autenticación para reanudarla. Apagar solo la pantalla puede dejar el equipo utilizable por cualquiera que se acerque y atribuirte sus acciones.",
          "application": "Una sesión bloqueada conserva el trabajo abierto y exige volver a autenticarse. Un protector de pantalla que desaparece al mover el ratón no ofrece esa garantía si no solicita credenciales."
        },
        {
          "id": "T17-015",
          "title": "Uso aceptable",
          "body": "Los recursos corporativos se usan para finalidades autorizadas y según las políticas aplicables. Que una operación sea técnicamente posible o frecuente entre compañeros no la convierte en aprobada.",
          "application": "Ante una duda consulta el procedimiento y el responsable del servicio. Una autorización para usar una carpeta de trabajo no implica permiso para transferir su contenido a una cuenta personal."
        },
        {
          "id": "T17-016",
          "title": "Necesidad de una app nueva",
          "body": "Solicita evaluación y autorización antes de instalar una herramienta no aprobada. Deben valorarse seguridad, licencias y tratamiento de datos. Evita trasladar documentación a servicios externos para sortear la espera.",
          "application": "Incluye en la solicitud la función que falta, qué información tratará y quién la usará. Con esos datos se puede valorar una herramienta aprobada equivalente o evaluar el nuevo producto."
        },
        {
          "id": "T17-017",
          "title": "Soporte USB encontrado",
          "body": "Entrégalo por el procedimiento previsto sin conectarlo al puesto. Examinar su contenido en un equipo de producción puede exponer tanto el sistema como información privada de otra persona.",
          "application": "El propietario aparente de una unidad encontrada tampoco garantiza su procedencia. Anota dónde y cuándo apareció si el procedimiento lo exige y deja la revisión a personal autorizado."
        },
        {
          "id": "T17-018",
          "title": "Sanitizar antes de reutilizar",
          "body": "Selecciona el método aprobado para la tecnología del soporte y verifica el resultado. Eliminar nombres de archivo o vaciar la papelera puede dejar datos recuperables. Conserva la evidencia que exija el procedimiento.",
          "application": "El medio importa. Una técnica adecuada para un disco magnético puede no cubrir todas las áreas gestionadas internamente por un SSD. La verificación debe corresponder al método y al destino."
        },
        {
          "id": "T17-019",
          "title": "Cuentas compartidas y atribución",
          "body": "Si varios técnicos usan la misma cuenta, el registro identifica una credencial y no a la persona concreta. Las identidades individuales permiten revisar actuaciones y retirar acceso a una persona sin afectar al resto.",
          "application": "Una marca de hora puede demostrar que la cuenta compartida realizó una acción sin aclarar qué técnico estaba detrás. Separar identidades mejora tanto la investigación como la retirada selectiva de acceso."
        },
        {
          "id": "T17-020",
          "title": "Probar con datos sintéticos",
          "body": "Para verificar si un formulario acepta códigos y fechas, fabrica ejemplos representativos sin personas reales. Si se usan datos anonimizados, la anonimización debe ofrecer garantías suficientes frente a la reidentificación.",
          "application": "Genera casos que incluyan tildes, longitudes límite y valores vacíos. Así puedes probar situaciones difíciles con datos preparados deliberadamente, sin trasladar un conjunto de producción al entorno de pruebas."
        }
      ],
      "intro": "En un diagnóstico, poder acceder técnicamente a un dato es solo una parte de la decisión. Identifica qué necesita el técnico, a quién puede comunicárselo y cómo quedará registrada su intervención."
    }
  ],
  [
    {
      "title": "Derechos, participación y jerarquía preventiva",
      "notes": [
        {
          "id": "T18-001",
          "title": "Protección eficaz",
          "body": "El artículo 14 reconoce el derecho de los trabajadores a una protección eficaz y el correspondiente deber empresarial. Entregar un documento no basta si el puesto sigue exponiendo a riesgos sin evaluar o controlar.",
          "application": "Relaciona ese derecho con decisiones concretas. Si cambia una tarea, hay que considerar los nuevos riesgos y adaptar las medidas. La firma de recepción de una guía no acredita por sí sola que el entorno sea seguro."
        },
        {
          "id": "T18-002",
          "title": "Uso correcto de los medios",
          "body": "El artículo 29 exige usar equipos y protecciones de acuerdo con la formación e instrucciones. Anular una protección para terminar antes altera las condiciones previstas de seguridad y debe evitarse.",
          "application": "Si una protección está deteriorada, comunica el defecto siguiendo el procedimiento. La cooperación del trabajador complementa la responsabilidad de la empresa de organizar medios y formación adecuados."
        },
        {
          "id": "T18-003",
          "title": "Aislamiento deteriorado",
          "body": "Si ves un cable dañado, comunica el peligro de inmediato y evita su utilización según el procedimiento seguro. No hace falta esperar a que alguien reciba una descarga para iniciar la intervención preventiva.",
          "application": "Distingue detectar de reparar. Cualquier trabajador puede advertir del peligro. La intervención técnica requiere la competencia prevista. Evita que otras personas utilicen el elemento mientras se tramita la incidencia."
        },
        {
          "id": "T18-004",
          "title": "Riesgo grave e inminente",
          "body": "El artículo 21 permite interrumpir la actividad y abandonar el lugar si es necesario ante un riesgo grave e inminente en los términos de la ley. Identifica gravedad y proximidad del daño en el supuesto. Por ejemplo, si aumenta el humo en la sala, no esperes a que la avería técnica produzca una lesión para seguir el plan de emergencia.",
          "application": "Por ejemplo, humo creciente junto al puesto requiere seguir el plan de emergencia sin esperar a terminar una exportación. Una molestia ordinaria también se comunica, pero no describe automáticamente el mismo supuesto de gravedad e inmediatez."
        },
        {
          "id": "T18-021",
          "title": "Formación del puesto",
          "body": "El artículo 19 exige formación teórica y práctica suficiente y adecuada, centrada en el trabajo y sin coste para el trabajador. Debe adaptarse a cambios de funciones o tecnologías que introduzcan nuevos riesgos.",
          "application": "La formación debe actualizarse cuando evolucionen los riesgos y repetirse cuando haga falta. Piensa en un técnico que pasa de soporte de oficina a mover equipos pesados. Cambia la exposición y debe cambiar la preparación."
        },
        {
          "id": "H-011",
          "title": "Cooperación preventiva",
          "body": "El trabajador debe cooperar, usar medios según instrucciones y comunicar situaciones peligrosas. Si una medida dificulta la tarea, informa para que se revise en lugar de inutilizarla. Esta obligación convive con el deber empresarial de protección.",
          "application": "Imagina una protección colectiva que ha quedado desplazada al mover un equipo. Comunicarlo y evitar la exposición según el procedimiento ayuda también a las personas del siguiente turno. El deber incluye atender a los efectos de las propias actuaciones sobre terceros."
        },
        {
          "id": "H-048",
          "title": "Prioridad de la protección colectiva",
          "body": "El artículo 15 de la Ley 31/1995 prioriza la protección colectiva frente a la individual. Una barrera que protege a todas las personas expuestas ilustra ese principio. Antes de elegir protección, estudia si el peligro se puede eliminar en origen.",
          "application": "Si una medida colectiva deja riesgo residual, pueden seguir siendo necesarios equipos individuales adecuados. Priorizar significa decidir el orden de las medidas y comprobar su eficacia conjunta. No implica que debas elegir exclusivamente una de las dos categorías."
        },
        {
          "id": "TEI-2023-003",
          "title": "La definición legal de prevención",
          "body": "El artículo 4 de la Ley 31/1995 engloba actuaciones previstas y ya aplicadas a lo largo de la actividad para evitar o reducir riesgos laborales. Incluye decisiones de planificación anteriores al daño. Un equipo de protección concreto es una medida posible dentro de ese conjunto.",
          "application": "Distingue riesgo de daño. La posibilidad de sufrir una lesión es riesgo y la lesión ya producida es daño. Organizar el puesto para impedirla es prevención, aunque todavía no haya ocurrido ningún accidente."
        },
        {
          "id": "TEI-2023-005",
          "title": "Alcance de las excepciones del artículo 3",
          "body": "La ley contempla funciones públicas cuyas particularidades impidan su aplicación, entre ellas Fuerzas Armadas y actividades militares de la Guardia Civil en esos términos. La ley inspira su regulación específica. No cabe excluir indiscriminadamente a todas las personas que trabajen en instalaciones militares.",
          "application": "El artículo 3 diferencia determinadas actividades y el propio centro de trabajo. Que una oficina esté en un establecimiento militar no resuelve por sí solo el supuesto. Examina las funciones desarrolladas y la normativa específica que corresponda."
        },
        {
          "id": "TEI-2025-002",
          "title": "Participación a partir de seis trabajadores",
          "body": "El artículo 34 prevé que en empresas o centros de seis o más trabajadores la participación se canalice mediante representantes y representación especializada. Ese umbral se refiere al cauce de participación, no al nacimiento del derecho a protección.",
          "application": "«Seis o más» incluye exactamente seis. Si el ejercicio cambia el tamaño del centro a cinco personas, no concluyas que desaparecen las obligaciones preventivas de la empresa. Lo que se estaba evaluando era un mecanismo de participación."
        },
        {
          "id": "TEI-2025-029",
          "title": "Sustituir en el origen",
          "body": "El artículo 15 incluye sustituir lo peligroso por lo que suponga poco o ningún peligro. Cambiar un material o proceso puede reducir exposición para todos antes de recurrir a equipos individuales. La decisión actúa sobre la fuente del riesgo.",
          "application": "Imagina un proceso que exige transportar manualmente un servidor pesado cada día. Rediseñar la ubicación para eliminar el traslado actúa antes que enseñar cómo levantarlo. Cuando persisten riesgos, se valoran medidas adicionales."
        }
      ],
      "intro": "La Ley 31/1995 distribuye derechos y obligaciones entre empresa y trabajadores. Para resolver un supuesto identifica quién debe actuar, qué peligro existe y si es posible eliminarlo antes de elegir una protección."
    },
    {
      "title": "Organizar el puesto y mover equipos",
      "notes": [
        {
          "id": "T18-005",
          "title": "Evaluar pantallas",
          "body": "El RD 488/1997 considera riesgos para la vista, problemas físicos y carga mental. Un monitor nuevo puede resolver un defecto visual sin resolver una silla inadecuada o una tarea prolongada sin alternancia.",
          "application": "Al estudiar un caso, revisa iluminación y reflejos para la vista, postura y alcance para el aparato locomotor y organización y exigencia para la carga mental. Varias dimensiones pueden verse afectadas a la vez."
        },
        {
          "id": "T18-006",
          "title": "Reflejo de una ventana",
          "body": "Reorienta pantalla o puesto y regula la entrada de luz para eliminar la causa del reflejo. Subir el brillo sin cambiar la geometría puede mantener el reflejo y aumentar la fatiga.",
          "application": "Observa el puesto en la franja horaria del problema. La posición del sol puede explicar que el reflejo aparezca por la tarde aunque la pantalla se vea perfectamente durante una comprobación matinal."
        },
        {
          "id": "T18-007",
          "title": "Un asiento ajustable",
          "body": "El asiento debe ser estable, de altura regulable y con respaldo reclinable y ajustable en altura. Ajustarlo a la persona facilita apoyar el tronco y alcanzar teclado y ratón sin forzar hombros.",
          "application": "Comprueba el resultado con la persona sentada. Debe poder apoyar los pies y alcanzar los dispositivos con una postura adecuada. Cuando corresponda, un reposapiés ayuda a compatibilizar altura de mesa y apoyo."
        },
        {
          "id": "T18-008",
          "title": "Alternar exposición",
          "body": "Organiza cambios de actividad o las pausas necesarias conforme a la evaluación. Detener momentáneamente la aplicación mientras se continúa mirando otra pantalla puede no reducir la exposición que se pretende controlar.",
          "application": "El RD contempla organizar la actividad para interrumpir periódicamente el trabajo con cambios o pausas cuando resulte necesario. Evita deducir una duración universal de descanso sin atender a la evaluación y las reglas aplicables."
        },
        {
          "id": "T18-009",
          "title": "Molestias en muñecas",
          "body": "Observa postura, altura y distancia del teclado, apoyo y frecuencia de movimientos. Corregir el alcance del ratón puede evitar mantener la muñeca desviada durante muchas repeticiones.",
          "application": "Observa una secuencia de trabajo completa. Un teclado bien situado sirve de poco si la persona estira el brazo cientos de veces para alcanzar el ratón. Ajusta los elementos que utiliza conjuntamente."
        },
        {
          "id": "T18-010",
          "title": "Factores musculoesqueléticos",
          "body": "Repetición elevada, fuerza y postura forzada pueden acumularse en la misma tarea. Un gesto tolerable una vez puede provocar riesgo al repetirse durante horas. Evalúa conjuntamente intensidad y exposición.",
          "application": "Ordena las medidas por lo que modifican. Una herramienta adecuada puede reducir fuerza, un apoyo puede mejorar postura y alternar tareas puede reducir repetición. Comprueba después si disminuyó la exposición real."
        },
        {
          "id": "T18-011",
          "title": "Evitar manipulación manual",
          "body": "El primer paso es valorar medios técnicos u organizativos que eviten levantar la carga a mano. Una carretilla o un cambio de ubicación puede eliminar el esfuerzo antes de discutir la técnica de levantamiento.",
          "application": "El RD 487/1997 sigue una secuencia. Primero intenta evitar la manipulación manual. Si resulta inevitable, evalúa la tarea y adopta medidas para reducir el riesgo restante."
        },
        {
          "id": "T18-012",
          "title": "Mover un servidor pesado",
          "body": "Evalúa peso, agarres, altura inicial y final, espacio y recorrido. Decide si se necesita ayuda mecánica o coordinación especial. El peso por sí solo no describe los riesgos de un pasillo estrecho con obstáculos.",
          "application": "Revisa también el lugar donde terminará la carga. Una balda alta o un espacio que obliga a girar con el equipo pueden exigir otra ayuda aunque el transporte por el pasillo sea sencillo."
        },
        {
          "id": "T18-013",
          "title": "Carga cerca del cuerpo",
          "body": "Si la evaluación permite levantar manualmente, aproxima la carga y evita girar el tronco. Alejarla aumenta el brazo de palanca sobre la espalda. Cambia de dirección con los pies cuando corresponda.",
          "application": "Piensa en sostener el mismo libro junto al pecho y después con los brazos extendidos. El peso se mantiene, pero aumenta la distancia al cuerpo y con ella el momento que debe compensarse."
        }
      ],
      "intro": "Observa a la persona realizando la tarea completa. El riesgo depende de la postura, la fuerza, la frecuencia y la duración, además del entorno. Relaciona cada medida con el factor que pretende reducir."
    },
    {
      "title": "Electricidad, evacuación y desplazamientos",
      "notes": [
        {
          "id": "T18-014",
          "title": "Trabajo eléctrico sin tensión",
          "body": "Debe intervenir personal con la competencia y autorización necesarias conforme al procedimiento, incluida la verificación de ausencia de tensión. Un interruptor en posición de apagado no constituye por sí solo esa comprobación.",
          "application": "El RD 614/2001 distingue funciones y cualificaciones según el trabajo. Para el supuesto de estudio separa tres ideas: autorización de quien interviene, control del riesgo de realimentación y comprobación de la condición segura."
        },
        {
          "id": "T18-015",
          "title": "Energía almacenada en una fuente",
          "body": "Los condensadores pueden conservar carga peligrosa después de desenchufar. La ausencia de alimentación externa no asegura que tocar el interior sea seguro. Deriva la intervención al personal y procedimiento correspondientes.",
          "application": "No deduzcas un tiempo universal de seguridad desde el desenchufado. La energía residual depende del diseño y estado del equipo. El dato relevante para el examen es que puede persistir un peligro interno."
        },
        {
          "id": "T18-016",
          "title": "Regleta sobrecalentada",
          "body": "Calentamiento excesivo y marcas de quemadura son señales de peligro. Retira el elemento de uso de forma segura y comunícalo. Disimular la marca o cambiarlo de sala mantendría el riesgo.",
          "application": "Anota qué se observó y en qué ubicación, sin exponerte para recopilar datos. El equipo responsable podrá evaluar el elemento y las condiciones de la instalación antes de devolverla al uso."
        },
        {
          "id": "T18-017",
          "title": "Incendio con humo creciente",
          "body": "Alerta y evacua conforme al plan sin exponerte. Prioriza que las personas alcancen un lugar seguro. Un intento improvisado de recuperar equipos puede retrasar la salida cuando aumenta el humo.",
          "application": "Conoce de antemano el itinerario y punto de encuentro del centro. Sigue las indicaciones de emergencia y evita volver a entrar por pertenencias o material de trabajo."
        },
        {
          "id": "T18-018",
          "title": "Vías de evacuación",
          "body": "Mantén pasos y salidas señalizados, despejados y disponibles. Un embalaje colocado «solo un momento» puede obstaculizar una evacuación precisamente en ese intervalo.",
          "application": "Comprueba el recorrido completo desde el puesto hasta la salida. Una puerta señalizada al final no resuelve un pasillo bloqueado en el tramo anterior. Considera también obstáculos temporales durante montajes."
        },
        {
          "id": "T18-019",
          "title": "Accidente in itinere",
          "body": "La figura se refiere al accidente al ir o volver del trabajo cuando se cumplen las condiciones exigidas. Examina el nexo con el desplazamiento laboral. No basta con que la lesión ocurra en cualquier vía pública.",
          "application": "El artículo 156 de la Ley General de la Seguridad Social recoge el accidente al ir o volver del lugar de trabajo. Para valorar un caso concreto importan las circunstancias del trayecto y su conexión con el trabajo."
        },
        {
          "id": "T18-020",
          "title": "Accidente en misión",
          "body": "La lesión se vincula al encargo o desplazamiento profesional. Un técnico enviado a intervenir en otra sede realiza una actividad encomendada, diferente del trayecto habitual entre su casa y el centro.",
          "application": "Para distinguirlo, reconstruye quién ordenó la tarea, con qué finalidad se viajaba y qué se hacía cuando ocurrió la lesión. Estar fuera de la sede por sí solo no determina la clasificación."
        },
        {
          "id": "T18-022",
          "title": "Planificar el trayecto habitual",
          "body": "Prevé margen, descanso, ruta y posibles incidencias para evitar conducir bajo presión. Resolver avisos en el móvil mientras se circula introduce distracción aunque el aviso sea laboral.",
          "application": "Si hay obras previstas, consulta el recorrido antes de salir y considera una alternativa. La planificación reduce la necesidad de improvisar o consultar la pantalla durante la conducción."
        },
        {
          "id": "T18-023",
          "title": "Viaje entre sedes",
          "body": "Al planificar una misión incluye estado del vehículo, tiempos y descansos además del objetivo técnico. Si necesitas atender comunicaciones, hazlo detenido en un lugar adecuado. La urgencia de la avería no elimina el riesgo vial.",
          "application": "Si la agenda de intervenciones no deja margen para un desplazamiento seguro, comunícalo para reorganizar tiempos. La prevención también abarca cómo se planifica la tarea, además de la conducta al volante."
        },
        {
          "id": "H-001",
          "title": "Lesión durante un encargo en otra sede",
          "body": "La intervención forma parte de una tarea ordenada por la empresa. El vínculo con la misión profesional es lo determinante en el supuesto. No se trata del recorrido ordinario entre domicilio y puesto habitual, que remitiría al análisis de in itinere.",
          "application": "Compara los itinerarios de una misma mañana. Primero la persona va desde su domicilio al centro habitual. Después viaja al segundo estudio por orden de trabajo. Identificar en qué tramo ocurrió la lesión permite razonar el supuesto sin atribuir automáticamente la misma categoría a ambos."
        }
      ],
      "intro": "Ante una situación peligrosa distingue la actuación inmediata de la investigación posterior. En desplazamientos, reconstruye además el motivo del viaje y su relación con el trabajo antes de clasificar el supuesto."
    }
  ]
];

const GUIDE_FOUNDATIONS = [
  "Un ordenador recibe datos, ejecuta instrucciones y entrega resultados. Llamamos hardware a las piezas que puedes tocar y software a las instrucciones. El firmware también contiene instrucciones, pero viene integrado en un dispositivo. Para entender un apagón distingue memoria de trabajo, donde queda lo que estás usando, y almacenamiento, donde se conserva lo que ya se guardó.",
  "El sistema operativo es el conjunto de programas que coordina el equipo para las aplicaciones y las personas. Su núcleo administra recursos y el intérprete de órdenes lee lo que escribes en consola. Un directorio organiza nombres y rutas. Los permisos deciden qué operaciones puede realizar cada cuenta sobre esos objetos.",
  "Un cliente solicita un recurso y un servidor lo proporciona. Un dominio permite administrar conjuntamente cuentas y equipos. Autenticarse acredita una identidad. Después el sistema comprueba qué acciones están autorizadas. Poder entrar en la cuenta y poder modificar una carpeta son comprobaciones diferentes.",
  "Una red conecta equipos. Un protocolo es el acuerdo sobre cómo interpretar lo que se envía. Una trama sirve para el salto local y un paquete IP identifica un destino que puede estar en otra red. Una subred agrupa direcciones con un prefijo común. Escribir /24 indica cuántos bits se reservan a ese prefijo.",
  "Internet conecta redes y la web es uno de sus servicios. Un nombre, como noticias.ejemplo.org, permite localizar un destino mediante DNS. Un puerto ayuda a identificar a qué servicio del equipo debe entregarse la comunicación. Un certificado ayuda a comprobar la identidad de un extremo de la conexión.",
  "Piensa en soporte como un trabajo que deja registro. El servicio es la función que una persona necesita utilizar. El síntoma describe lo que observa. La causa explica por qué ocurre. Una medida temporal puede recuperar esa función antes de conocer la causa.",
  "Un activo puede ser un dato, un equipo o un servicio del que depende el trabajo. Una vulnerabilidad es una debilidad. Una amenaza puede aprovecharla y el riesgo expresa las posibles consecuencias y su probabilidad. Empieza identificando qué quieres proteger y qué podría ocurrirle.",
  "Una base de datos organiza hechos. En una tabla, una columna describe un atributo y una fila representa una ocurrencia. Una clave identifica una fila o establece una relación. Una consulta pide un resultado. Una transacción reúne operaciones que necesitan confirmarse juntas.",
  "Un programa ejecuta instrucciones. Una variable da nombre a un valor, una condición decide el camino y un bucle repite pasos. Cuando estudies una secuencia, anota el valor de cada variable después de ejecutar cada línea. En la web añade una pregunta más. ¿La instrucción se ejecuta en el servidor o en el navegador?",
  "Un formato acuerda cómo se representa información al intercambiarla. La codificación convierte caracteres en bytes y viceversa. La sintaxis indica qué textos están bien escritos. Un esquema añade reglas sobre campos, tipos y valores que acepta una aplicación.",
  "El tipo indica qué clase de valor maneja un programa. Una función realiza una operación. Un objeto asocia sus propios datos con operaciones y una clase describe cómo se construyen objetos de una familia. Las bibliotecas aportan código reutilizable que una aplicación puede necesitar tanto al construirse como al ejecutarse.",
  "El código fuente es el texto que escribe quien programa. Compilar lo transforma en una representación ejecutable o intermedia. Depurar permite observar qué ocurre al ejecutarlo. Una prueba compara el resultado obtenido con el esperado, y el control de versiones guarda el historial de cambios.",
  "Un equipo físico aporta recursos reales. La virtualización permite presentar parte de ellos a sistemas invitados. Para guardar datos, separa capacidad, tolerancia a fallos y recuperación de versiones. Un dispositivo puede resolver una de estas necesidades sin cubrir las demás.",
  "Un servicio en la nube ofrece recursos por red bajo demanda. Para entender qué contratas, identifica quién administra la infraestructura, el sistema, la aplicación y las cuentas. En colaboración importa también qué ocurre con cada copia, permiso y versión al compartir o retirar acceso.",
  "El sonido digital parte de muestras y el vídeo de imágenes presentadas con una cadencia. Un códec decide cómo se representan esas señales y un contenedor agrupa pistas. El caudal mide cuántos bits pasan en un segundo. Multiplicarlo por la duración permite estimar cuánto espacio ocupa la pieza.",
  "Un activo es algo que la organización necesita identificar y gestionar. El inventario describe qué existe. Un procedimiento indica cómo actuar y una evidencia permite verificar qué pasó. La trazabilidad conecta esas piezas para reconstruir una intervención.",
  "Un dato personal permite identificar a una persona, directamente o junto con otros datos. Tratar datos incluye acciones tan distintas como leer, almacenar, enviar y borrar. Estudia cada ejemplo siguiendo cuatro preguntas. Qué dato se usa, para qué, quién puede acceder y cuánto tiempo hace falta conservarlo.",
  "Un peligro es una posible fuente de daño. El riesgo tiene en cuenta la probabilidad de que ocurra y su gravedad. Prevenir implica actuar antes de la lesión, eliminar el peligro cuando sea posible y reducir la exposición cuando quede riesgo."
];

const GUIDE_TERMS = [
  [
    [
      "BIOS",
      "Basic Input/Output System. Firmware tradicional que prepara el equipo para arrancar."
    ],
    [
      "bit y byte",
      "Un bit representa un 0 o un 1. Ocho bits forman un byte. Divide Mbit/s entre 8 para obtener MB/s en unidades decimales."
    ],
    [
      "Caché y localidad",
      "La localidad temporal significa que es probable reutilizar pronto un dato recién leído. La espacial significa que es probable leer otros cercanos. Ambas ayudan a entender por qué una caché relativamente pequeña puede ahorrar numerosos accesos lentos."
    ],
    [
      "CPU",
      "Central Processing Unit. Procesador principal que ejecuta instrucciones."
    ],
    [
      "DRAM",
      "Dynamic RAM. Memoria que debe refrescar periódicamente sus celdas para conservar los bits."
    ],
    [
      "GPU",
      "Graphics Processing Unit. Procesador especializado en ejecutar muchas operaciones similares en paralelo."
    ],
    [
      "HDD",
      "Hard Disk Drive. Unidad que conserva datos en platos magnéticos y los lee con cabezales móviles."
    ],
    [
      "KVM",
      "Keyboard, Video and Mouse. Teclado, vídeo y ratón. Un extensor lleva esas señales hasta un puesto remoto."
    ],
    [
      "NIC",
      "Network Interface Card. Adaptador mediante el que el equipo se conecta a una red."
    ],
    [
      "NVMe",
      "Non-Volatile Memory Express. Protocolo de acceso a almacenamiento no volátil, normalmente sobre PCIe en un PC."
    ],
    [
      "OCR",
      "Optical Character Recognition. Reconocimiento óptico de caracteres que convierte letras de una imagen en texto utilizable."
    ],
    [
      "OCR y KVM",
      "Optical Character Recognition convierte la apariencia de signos en texto procesable. Keyboard, Video, Mouse nombra las señales que extiende o conmuta una consola. El escaneo, el reconocimiento y el control remoto solucionan pasos distintos del trabajo de digitalización."
    ],
    [
      "PCIe",
      "Peripheral Component Interconnect Express. Interconexión de alta velocidad entre componentes."
    ],
    [
      "RAM",
      "Random Access Memory. Memoria de trabajo donde residen los datos y programas en uso. La memoria principal habitual pierde su contenido al apagar."
    ],
    [
      "RAM, ROM y flash",
      "Random Access Memory describe el acceso directo a posiciones de memoria. En el puesto de trabajo la memoria principal habitual es DRAM volátil. El firmware necesita conservarse al apagar y suele almacenarse en flash reprogramable. Volatilidad y posibilidad de reescribir son propiedades distintas."
    ],
    [
      "SATA",
      "Serial ATA. Interfaz para conectar unidades de almacenamiento. Una unidad M.2 puede usar SATA o PCIe según el modelo."
    ],
    [
      "SSD",
      "Solid-State Drive. Unidad de almacenamiento persistente que suele utilizar memoria flash sin piezas móviles."
    ],
    [
      "UEFI",
      "Unified Extensible Firmware Interface. Interfaz moderna del firmware que prepara el arranque y ofrece funciones como Secure Boot."
    ]
  ],
  [
    [
      "ACL",
      "Access Control List. Lista que indica qué identidades pueden realizar operaciones concretas sobre un recurso."
    ],
    [
      "CPU",
      "Central Processing Unit. Procesador principal que ejecuta instrucciones."
    ],
    [
      "DHCP",
      "Dynamic Host Configuration Protocol. Entrega automáticamente parámetros de red y puede asignar direcciones durante un plazo."
    ],
    [
      "DNS",
      "Domain Name System. Sistema distribuido que consulta información sobre nombres de red, como direcciones y servidores de correo."
    ],
    [
      "FAT32 y exFAT",
      "File Allocation Table es una familia de sistemas de archivos. FAT32 limita cada archivo a 4 GiB menos un byte. exFAT admite archivos grandes y facilita el intercambio entre sistemas compatibles."
    ],
    [
      "HDD",
      "Hard Disk Drive. Unidad que conserva datos en platos magnéticos y los lee con cabezales móviles."
    ],
    [
      "IP",
      "Internet Protocol. Hace posible direccionar y encaminar paquetes entre redes."
    ],
    [
      "Journaling",
      "El diario registra información necesaria para recuperar la coherencia del sistema de archivos. Tras un apagado puede ayudar a terminar o descartar operaciones pendientes. Esa función no conserva necesariamente la versión anterior de un documento que el propio usuario sobrescribió."
    ],
    [
      "Kernel, shell y aplicación",
      "El kernel ejecuta operaciones privilegiadas. El shell admite órdenes y solicita servicios al núcleo. Un editor de texto también pide al sistema que abra archivos, pero su interfaz está diseñada para editar. La distinción se basa en qué responsabilidad asume cada pieza."
    ],
    [
      "MSI",
      "Microsoft Installer. Extensión habitual de paquetes que procesa Windows Installer."
    ],
    [
      "NTFS",
      "New Technology File System. Sistema de archivos de Windows que admite, entre otras funciones, permisos por usuario y grupo."
    ],
    [
      "PATH",
      "Variable de entorno que enumera directorios en los que el intérprete busca ejecutables."
    ],
    [
      "PID y UID",
      "Process Identifier identifica una ejecución. User Identifier identifica una cuenta en Unix o Linux."
    ],
    [
      "RAM",
      "Random Access Memory. Memoria de trabajo donde residen los datos y programas en uso. La memoria principal habitual pierde su contenido al apagar."
    ],
    [
      "SSD",
      "Solid-State Drive. Unidad de almacenamiento persistente que suele utilizar memoria flash sin piezas móviles."
    ],
    [
      "SSH",
      "Secure Shell. Protocolo que permite abrir sesiones remotas protegidas y autenticar el servidor."
    ],
    [
      "TCP",
      "Transmission Control Protocol. Transporta un flujo de bytes ordenado y fiable mientras la conexión funciona."
    ],
    [
      "TPM",
      "Trusted Platform Module. Módulo que proporciona funciones criptográficas protegidas, como custodiar claves."
    ],
    [
      "UAC",
      "User Account Control. Control de cuentas de usuario de Windows que interviene cuando una acción solicita elevar privilegios."
    ],
    [
      "UAC, TPM y arranque seguro",
      "UAC interviene durante la sesión cuando una aplicación solicita privilegios elevados. El TPM ofrece funciones criptográficas protegidas y Secure Boot interviene al arrancar. Reconocer en qué momento aparece el mensaje ayuda a identificar qué mecanismo se está observando."
    ],
    [
      "UEFI",
      "Unified Extensible Firmware Interface. Interfaz moderna del firmware que prepara el arranque y ofrece funciones como Secure Boot."
    ]
  ],
  [
    [
      "ACL",
      "Access Control List. Lista que indica qué identidades pueden realizar operaciones concretas sobre un recurso."
    ],
    [
      "AD DS",
      "Active Directory Domain Services. Servicio de Microsoft que administra identidades y objetos de un dominio y permite localizar sus recursos."
    ],
    [
      "Directorio de trabajo",
      "Las rutas relativas se resuelven desde una ubicación inicial del proceso. Una tarea programada puede ejecutar exactamente el mismo fichero que el usuario y abrir otro archivo relativo distinto. Registrar la ruta absoluta observada evita atribuirlo a un cambio inexistente del script."
    ],
    [
      "DNS",
      "Domain Name System. Sistema distribuido que consulta información sobre nombres de red, como direcciones y servidores de correo."
    ],
    [
      "Dominio, directorio y controlador",
      "El dominio fija un ámbito de identidades y administración. El directorio es la información organizada sobre sus objetos. El controlador es el servidor que presta servicios de dominio. Confundir el dominio con una única máquina ocultaría la función de la replicación."
    ],
    [
      "GPO",
      "Group Policy Object. Conjunto de ajustes que puede aplicarse a usuarios o equipos según su ámbito y filtros."
    ],
    [
      "IP",
      "Internet Protocol. Hace posible direccionar y encaminar paquetes entre redes."
    ],
    [
      "LDAP",
      "Lightweight Directory Access Protocol. Permite consultar y gestionar entradas de un directorio."
    ],
    [
      "LDAP y resolución DNS",
      "Lightweight Directory Access Protocol permite consultar entradas y atributos. Antes de consultar el servicio correcto, el equipo debe localizarlo. Los registros DNS de servicio, como los SRV, ayudan a descubrir dónde se prestan funciones de dominio."
    ],
    [
      "MAC",
      "Media Access Control. En este temario identifica la dirección que se utiliza para entregar tramas en un enlace."
    ],
    [
      "NTFS",
      "New Technology File System. Sistema de archivos de Windows que admite, entre otras funciones, permisos por usuario y grupo."
    ],
    [
      "OU",
      "Organizational Unit. Unidad organizativa del directorio que agrupa objetos para gestionar políticas y delegar administración."
    ],
    [
      "RDP",
      "Remote Desktop Protocol. Protocolo que permite usar un escritorio gráfico remoto."
    ],
    [
      "SMB y CIFS",
      "Server Message Block comparte archivos por red. Common Internet File System es una denominación ligada a variantes históricas de SMB."
    ],
    [
      "SMB y UNC",
      "Server Message Block establece las operaciones sobre el recurso de red. Universal Naming Convention aporta la forma de escribir dónde está. Un nombre sintácticamente correcto puede fallar porque el recurso no está publicado o porque los permisos impiden el acceso."
    ],
    [
      "SRV",
      "Registro DNS de servicio. Indica dónde localizar un servicio y publica datos como servidor, puerto y prioridad."
    ],
    [
      "SSH",
      "Secure Shell. Protocolo que permite abrir sesiones remotas protegidas y autenticar el servidor."
    ],
    [
      "TLS",
      "Transport Layer Security. Protege la comunicación y permite comprobar la identidad del extremo según el contexto."
    ],
    [
      "UNC",
      "Universal Naming Convention. Forma de identificar una ruta de red empezando por servidor y recurso compartido."
    ]
  ],
  [
    [
      "A, AAAA y MX",
      "El registro A publica direcciones IPv4. AAAA publica IPv6. Mail Exchange, o MX, identifica servidores de correo."
    ],
    [
      "BGP, OSPF y RIP",
      "Border Gateway Protocol intercambia rutas entre sistemas autónomos. Open Shortest Path First y Routing Information Protocol son ejemplos de encaminamiento interior."
    ],
    [
      "bit y byte",
      "Un bit representa un 0 o un 1. Ocho bits forman un byte. Divide Mbit/s entre 8 para obtener MB/s en unidades decimales."
    ],
    [
      "CIDR",
      "Classless Inter-Domain Routing. Usa prefijos de longitud variable. En /24, los 24 primeros bits identifican la red."
    ],
    [
      "DHCP",
      "Dynamic Host Configuration Protocol. Entrega automáticamente parámetros de red y puede asignar direcciones durante un plazo."
    ],
    [
      "Dirección pública y clases históricas",
      "Los ejercicios antiguos llaman clase A, B o C a grupos derivados de los primeros bits. Una dirección 201.55.23.147 encaja en la antigua clase C y queda fuera de los rangos privados. Para resolver redes actuales usa el prefijo CIDR declarado. Salir de RFC 1918 tampoco basta para descartar todos los demás rangos especiales."
    ],
    [
      "DNS",
      "Domain Name System. Sistema distribuido que consulta información sobre nombres de red, como direcciones y servidores de correo."
    ],
    [
      "HTTP y HTTPS",
      "Hypertext Transfer Protocol intercambia peticiones y respuestas web. HTTPS protege ese intercambio mediante TLS."
    ],
    [
      "ICMP",
      "Internet Control Message Protocol. Comunica mensajes de control y diagnóstico relacionados con IP."
    ],
    [
      "IEEE y RFC",
      "Institute of Electrical and Electronics Engineers publica estándares como Ethernet. Request for Comments es una serie documental que incluye especificaciones de Internet, como los rangos privados IPv4."
    ],
    [
      "IP",
      "Internet Protocol. Hace posible direccionar y encaminar paquetes entre redes."
    ],
    [
      "LAN y WAN",
      "Local Area Network conecta dispositivos en un ámbito local. Wide Area Network interconecta redes a mayor distancia."
    ],
    [
      "MAC",
      "Media Access Control. En este temario identifica la dirección que se utiliza para entregar tramas en un enlace."
    ],
    [
      "MPO",
      "Multi-fiber Push On. Conector que agrupa varias fibras ópticas."
    ],
    [
      "NAT",
      "Network Address Translation. Traducción de direcciones entre redes. Puede combinarse con traducción de puertos para compartir una IP pública."
    ],
    [
      "NIC",
      "Network Interface Card. Adaptador mediante el que el equipo se conecta a una red."
    ],
    [
      "OS2",
      "Categoría de fibra óptica monomodo empleada, entre otros usos, en enlaces de largo alcance."
    ],
    [
      "OSI",
      "Open Systems Interconnection. Modelo de referencia de siete capas para estudiar funciones de comunicación."
    ],
    [
      "Presupuesto óptico",
      "Una óptica emite cierta potencia y el receptor necesita un mínimo. Fibra, conectores y empalmes introducen pérdidas. La diferencia disponible debe cubrir esas pérdidas y un margen. Por eso un alcance anunciado presupone ópticas, fibra y condiciones compatibles."
    ],
    [
      "QoS",
      "Quality of Service. Gestiona prioridades y recursos cuando varios flujos compiten, con especial interés para tráfico sensible al retardo."
    ],
    [
      "SNMP",
      "Simple Network Management Protocol. Permite consultar parámetros de equipos de red y recibir notificaciones."
    ],
    [
      "SSID y BSSID",
      "Service Set Identifier es el nombre lógico de la red Wi-Fi. Basic Service Set Identifier identifica un conjunto básico concreto, normalmente asociado a una interfaz de radio."
    ],
    [
      "TCP",
      "Transmission Control Protocol. Transporta un flujo de bytes ordenado y fiable mientras la conexión funciona."
    ],
    [
      "TCP, UDP e ICMP",
      "TCP identifica conexiones y entrega datos a aplicaciones mediante puertos. UDP también usa puertos y envía datagramas independientes. ICMP comunica información de control de IP. Un destino que no responde a eco ICMP puede seguir aceptando conexiones a un servicio."
    ],
    [
      "Troncal y puerto de acceso",
      "Un puerto de acceso suele asociar un terminal a una VLAN. Un enlace troncal transporta varias VLAN entre dispositivos y suele distinguirlas mediante etiquetas IEEE 802.1Q. Poder transportar varias VLAN por el mismo cable no crea comunicación entre ellas por sí solo."
    ],
    [
      "UDP",
      "User Datagram Protocol. Transporta datagramas sin garantizar por sí mismo orden, entrega ni retransmisión."
    ],
    [
      "VLAN",
      "Virtual LAN. Segmento lógico que delimita qué dispositivos comparten la difusión de capa de enlace."
    ]
  ],
  [
    [
      "A, AAAA y MX",
      "El registro A publica direcciones IPv4. AAAA publica IPv6. Mail Exchange, o MX, identifica servidores de correo."
    ],
    [
      "Certificado y clave privada",
      "El certificado puede distribuirse públicamente. Quien conserva la clave privada correspondiente puede demostrar su posesión durante la autenticación. Renovar un certificado caducado y revocar una clave comprometida responden a incidentes distintos."
    ],
    [
      "DNS",
      "Domain Name System. Sistema distribuido que consulta información sobre nombres de red, como direcciones y servidores de correo."
    ],
    [
      "FTP, FTPS y SFTP",
      "File Transfer Protocol transfiere archivos. FTPS añade TLS a FTP. SSH File Transfer Protocol funciona sobre SSH."
    ],
    [
      "HTTP y HTTPS",
      "Hypertext Transfer Protocol intercambia peticiones y respuestas web. HTTPS protege ese intercambio mediante TLS."
    ],
    [
      "IP",
      "Internet Protocol. Hace posible direccionar y encaminar paquetes entre redes."
    ],
    [
      "IRC",
      "Internet Relay Chat. Protocolo de conversación en tiempo real mediante canales y mensajes."
    ],
    [
      "OSI",
      "Open Systems Interconnection. Modelo de referencia de siete capas para estudiar funciones de comunicación."
    ],
    [
      "Puerto y protocolo de aplicación",
      "El puerto es un número que permite entregar tráfico del transporte a un servicio. El protocolo define cómo interpretar los mensajes. Que una aplicación acepte una conexión en el puerto 443 no acredita por sí solo el nombre ni la validez de su certificado."
    ],
    [
      "SAN de un certificado",
      "Subject Alternative Name. Extensión que enumera identidades como los nombres DNS que cubre un certificado."
    ],
    [
      "SMTP, IMAP y POP3",
      "Simple Mail Transfer Protocol envía y transfiere mensajes. Internet Message Access Protocol sincroniza el buzón. Post Office Protocol versión 3 recupera mensajes hacia el cliente."
    ],
    [
      "SSH",
      "Secure Shell. Protocolo que permite abrir sesiones remotas protegidas y autenticar el servidor."
    ],
    [
      "TCP",
      "Transmission Control Protocol. Transporta un flujo de bytes ordenado y fiable mientras la conexión funciona."
    ],
    [
      "TLS",
      "Transport Layer Security. Protege la comunicación y permite comprobar la identidad del extremo según el contexto."
    ],
    [
      "TTL",
      "Time To Live. En DNS indica cuánto tiempo puede mantenerse en caché una respuesta obtenida."
    ],
    [
      "UDDI",
      "Universal Description, Discovery, and Integration. Especificación histórica para publicar y descubrir servicios web."
    ],
    [
      "UDP",
      "User Datagram Protocol. Transporta datagramas sin garantizar por sí mismo orden, entrega ni retransmisión."
    ],
    [
      "URL",
      "Uniform Resource Locator. Dirección de un recurso. Puede contener esquema, host, ruta, consulta y fragmento."
    ]
  ],
  [
    [
      "Causa, síntoma y solución temporal",
      "El síntoma es lo observable, como audio entrecortado. La causa es el mecanismo que lo produce. Una solución temporal permite continuar aun sin conocerlo. Separarlos en el registro evita presentar como causa confirmada una hipótesis todavía abierta."
    ],
    [
      "Impacto y urgencia",
      "Para estimar impacto pregunta qué función de negocio queda interrumpida y cuántos servicios dependen de ella. Para estimar urgencia pregunta cuánto tiempo queda antes de sufrir el efecto y si existe una alternativa. El número de personas que llaman es solo una parte de la evidencia."
    ],
    [
      "ITIL",
      "Information Technology Infrastructure Library. Marco de buenas prácticas de gestión de servicios. En preguntas históricas identifica qué versión se menciona."
    ]
  ],
  [
    [
      "Amenaza, vulnerabilidad y riesgo",
      "Una amenaza puede materializarse aprovechando una vulnerabilidad. El riesgo toma en cuenta la posibilidad y las consecuencias para el servicio. La misma debilidad puede tener distinto impacto en un equipo aislado de pruebas y en el que realiza la emisión."
    ],
    [
      "API",
      "Application Programming Interface. Contrato que indica qué operaciones puede pedir un programa a otro y cómo se intercambian los datos."
    ],
    [
      "Autenticación y autorización",
      "Autenticar responde a quién afirma ser el sujeto y con qué prueba. Autorizar decide si ese sujeto puede realizar una operación concreta sobre un recurso. Una respuesta «acceso denegado» después de iniciar sesión correctamente conduce a revisar permisos y ámbito."
    ],
    [
      "CIA",
      "Confidentiality, Integrity, Availability. Confidencialidad, integridad y disponibilidad de la información."
    ],
    [
      "DMZ",
      "Demilitarized Zone. Zona de red separada que aloja servicios expuestos con comunicaciones restringidas hacia el interior."
    ],
    [
      "EDR",
      "Endpoint Detection and Response. Detección, investigación y respuesta en equipos como portátiles y servidores."
    ],
    [
      "ENS",
      "Esquema Nacional de Seguridad. Para el examen recuerda las dimensiones de confidencialidad, integridad, disponibilidad, autenticidad y trazabilidad."
    ],
    [
      "Hash, firma y cifrado",
      "Un resumen criptográfico condensa datos para detectar cambios al compararlo con un valor fiable. Una firma permite verificar integridad y procedencia con la clave y el contexto adecuados. El cifrado busca impedir la lectura sin la clave. Un dato firmado puede permanecer visible."
    ],
    [
      "HTTP y HTTPS",
      "Hypertext Transfer Protocol intercambia peticiones y respuestas web. HTTPS protege ese intercambio mediante TLS."
    ],
    [
      "IDS e IPS",
      "Intrusion Detection System genera alertas sobre actividad sospechosa. Intrusion Prevention System puede intervenir según las reglas configuradas."
    ],
    [
      "IDS, WAF y EDR",
      "Relaciona la alerta con el punto de observación. Un IDS puede detectar un patrón de comunicaciones. El WAF ve solicitudes dirigidas a la aplicación web. Un EDR puede mostrar en el equipo qué proceso abrió un archivo. Cada observación permite investigar una parte distinta."
    ],
    [
      "JWT, JWS y JWE",
      "JSON Web Token representa afirmaciones. JSON Web Signature describe su firma en el caso estudiado. JSON Web Encryption describe un mecanismo de cifrado."
    ],
    [
      "MFA",
      "Multi-Factor Authentication. Autenticación con factores de categorías distintas, como conocimiento y posesión."
    ],
    [
      "RSA e IDEA",
      "RSA toma su nombre de Rivest, Shamir y Adleman y utiliza claves asimétricas. International Data Encryption Algorithm utiliza una clave secreta compartida."
    ],
    [
      "TLS",
      "Transport Layer Security. Protege la comunicación y permite comprobar la identidad del extremo según el contexto."
    ],
    [
      "VPN y WLAN",
      "Virtual Private Network protege comunicaciones a través de otra red. Wireless Local Area Network es una red de ámbito local sin cables."
    ],
    [
      "WAF",
      "Web Application Firewall. Cortafuegos que inspecciona comunicaciones de aplicaciones web."
    ],
    [
      "WPA3",
      "Wi-Fi Protected Access 3. Familia de mecanismos de seguridad para el acceso inalámbrico."
    ],
    [
      "XSS",
      "Cross-Site Scripting. Riesgo de que una aplicación web permita interpretar datos no fiables como código en el navegador."
    ]
  ],
  [
    [
      "ACID",
      "Atomicidad, consistencia, aislamiento y durabilidad. Resume propiedades de las transacciones."
    ],
    [
      "DDL, DML y DQL",
      "Data Definition Language define estructuras. Data Manipulation Language opera sobre datos. Algunas clasificaciones usan Data Query Language para separar las consultas."
    ],
    [
      "Dominio, grado y cardinalidad",
      "El dominio delimita valores admisibles para un atributo. El grado cuenta columnas de una relación y su cardinalidad cuenta filas en un momento dado. La palabra cardinalidad también se usa en diseño para expresar cuántas entidades se pueden asociar, como 1:N. Identifica cuál de los dos contextos utiliza el ejercicio."
    ],
    [
      "Integridad referencial",
      "Si una emisión referencia el programa 7, el sistema comprueba que existe la clave destino. Al borrar el programa, el resultado depende de la regla declarada: rechazar el borrado, propagarlo o modificar la referencia cuando esté permitido. La clave foránea hace explícita esa dependencia."
    ],
    [
      "OLTP y OLAP",
      "Online Transaction Processing se orienta a operaciones breves y frecuentes. Online Analytical Processing se orienta al análisis y la agregación."
    ],
    [
      "Proyección, filtro y agregación",
      "Elegir nombre y apellido reduce columnas. Elegir solo las personas de Madrid reduce filas. Contar personas por ciudad cambia la unidad del resultado, que pasa de una persona a un grupo. Una consulta puede combinar las tres operaciones y conviene identificarlas por separado."
    ],
    [
      "SGBD, DBMS y DBA",
      "Sistema Gestor de Bases de Datos y Database Management System designan el software que administra los datos. Database Administrator designa a quien los administra."
    ],
    [
      "SQL",
      "Structured Query Language. Lenguaje para consultar, modificar y definir estructuras de datos relacionales."
    ]
  ],
  [
    [
      "API",
      "Application Programming Interface. Contrato que indica qué operaciones puede pedir un programa a otro y cómo se intercambian los datos."
    ],
    [
      "Argumento, retorno y excepción",
      "Un argumento proporciona un dato de entrada. El valor de retorno permite continuar el cálculo tras una ejecución normal. Una excepción desvía el flujo para comunicar un fallo. Si la conversión falla, utilizar cero como sustituto silencioso podría convertir un dato incorrecto en una medición aparentemente válida."
    ],
    [
      "CSS",
      "Cascading Style Sheets. Hojas de estilo que controlan cómo se presentan los elementos de una página."
    ],
    [
      "DOM",
      "Document Object Model. Representación del documento como un árbol que el código puede consultar o modificar."
    ],
    [
      "HTML",
      "HyperText Markup Language. Marcado que expresa la estructura y el significado de una página."
    ],
    [
      "HTTP y HTTPS",
      "Hypertext Transfer Protocol intercambia peticiones y respuestas web. HTTPS protege ese intercambio mediante TLS."
    ],
    [
      "JSON",
      "JavaScript Object Notation. Formato textual para intercambiar valores estructurados entre programas."
    ],
    [
      "PHP y ASP",
      "PHP se desarrolla como PHP: Hypertext Preprocessor. Active Server Pages es una tecnología histórica de Microsoft. En estos ejercicios ambas generan respuestas desde el servidor."
    ],
    [
      "SOAP",
      "Nombre histórico de Simple Object Access Protocol. Especificación de mensajería estructurada para servicios web."
    ],
    [
      "UDDI",
      "Universal Description, Discovery, and Integration. Especificación histórica para publicar y descubrir servicios web."
    ],
    [
      "URL",
      "Uniform Resource Locator. Dirección de un recurso. Puede contener esquema, host, ruta, consulta y fragmento."
    ],
    [
      "WSDL",
      "Web Services Description Language. Describe las operaciones y mensajes que acepta un servicio web."
    ]
  ],
  [
    [
      "API",
      "Application Programming Interface. Contrato que indica qué operaciones puede pedir un programa a otro y cómo se intercambian los datos."
    ],
    [
      "CSV",
      "Comma-Separated Values. Familia de formatos tabulares de texto. Importar requiere conocer delimitador, comillas y codificación."
    ],
    [
      "Delimitador, comillas y codificación",
      "El delimitador separa columnas. Las comillas permiten que un campo incluya ese delimitador. La codificación asigna caracteres a secuencias de bytes. Corregir uno de estos parámetros no resuelve automáticamente fallos en los otros dos. Prueba con una fila que contenga ambos tipos de dificultad."
    ],
    [
      "DTD y XSD",
      "Document Type Definition declara estructuras y atributos permitidos. XML Schema Definition permite además definir tipos y restricciones de valores."
    ],
    [
      "HTML",
      "HyperText Markup Language. Marcado que expresa la estructura y el significado de una página."
    ],
    [
      "JSON",
      "JavaScript Object Notation. Formato textual para intercambiar valores estructurados entre programas."
    ],
    [
      "Nodo, atributo y texto",
      "En <ciudad codigo=\"PAR\">París</ciudad>, ciudad es el elemento, codigo es un atributo y París es el texto. Una consulta que selecciona @codigo recupera PAR. Elegir el nodo ciudad permite seguir navegando por sus hijos y atributos."
    ],
    [
      "UTF-8 y ASCII",
      "Unicode Transformation Format de 8 bits representa puntos de código Unicode con secuencias de bytes. American Standard Code for Information Interchange cubre el conjunto básico que UTF-8 conserva con un byte por carácter ASCII."
    ],
    [
      "WSDL",
      "Web Services Description Language. Describe las operaciones y mensajes que acepta un servicio web."
    ],
    [
      "XML",
      "Extensible Markup Language. Formato de texto que representa información jerárquica mediante etiquetas y atributos."
    ]
  ],
  [
    [
      "API",
      "Application Programming Interface. Contrato que indica qué operaciones puede pedir un programa a otro y cómo se intercambian los datos."
    ],
    [
      "Clase abstracta e instancia",
      "Una clase abstracta permite expresar comportamiento común y operaciones pendientes de especialización. Una variable del tipo abstracto puede referirse a un objeto concreto compatible. Declarar esa variable no equivale a construir una instancia directa de la clase abstracta."
    ],
    [
      "HTML",
      "HyperText Markup Language. Marcado que expresa la estructura y el significado de una página."
    ],
    [
      "J2EE",
      "Java 2 Platform, Enterprise Edition. Nombre histórico de una plataforma Java para aplicaciones empresariales."
    ],
    [
      "JSP, EJB y JPA",
      "JavaServer Pages produce respuestas web. Enterprise JavaBeans organiza componentes de negocio. Java Persistence API se ocupa del acceso persistente a entidades en el contexto histórico."
    ],
    [
      "JVM y JDK",
      "Java Virtual Machine ejecuta el bytecode. Java Development Kit incluye las herramientas de desarrollo, como el compilador."
    ],
    [
      "LIFO y FIFO",
      "Last In, First Out extrae primero lo último que entró, como una pila. First In, First Out extrae primero lo más antiguo, como una cola ordinaria."
    ],
    [
      "MVC",
      "Modelo, vista y controlador. Separa datos y reglas, presentación y gestión de acciones."
    ],
    [
      "POO",
      "Programación orientada a objetos. Organiza estado y operaciones alrededor de objetos."
    ],
    [
      "SDK y SPA",
      "Software Development Kit reúne herramientas para construir aplicaciones. Single-Page Application actualiza vistas sin recargar todo el documento para cada acción."
    ],
    [
      "SDK, API y framework",
      "Un SDK es el conjunto de herramientas para desarrollar en una plataforma. Una API define operaciones que el programa puede usar. Un framework aporta además estructura y convenciones para organizar el proyecto. Un SDK puede incluir documentación, compiladores y bibliotecas con varias API."
    ],
    [
      "Sobrecarga y redefinición",
      "Dos métodos con igual nombre y distintos parámetros ofrecen varias formas de pedir una operación. Una subclase que redefine el comportamiento heredado conserva el contrato de la operación. La primera diferencia afecta a la llamada que se puede escribir y la segunda al comportamiento del objeto que la recibe."
    ],
    [
      "XML",
      "Extensible Markup Language. Formato de texto que representa información jerárquica mediante etiquetas y atributos."
    ],
    [
      "XSL y XSLT",
      "Extensible Stylesheet Language es una familia de tecnologías para XML. XSL Transformations convierte árboles XML en otros resultados."
    ]
  ],
  [
    [
      "Dependencia y doble de prueba",
      "Una dependencia es un colaborador que el módulo necesita para funcionar. En una prueba unitaria se puede sustituir por un objeto controlado para fijar respuestas y observar comportamiento. En una prueba de integración interesa precisamente usar la frontera real que podría fallar."
    ],
    [
      "Error de sintaxis y error lógico",
      "Un delimitador ausente puede impedir generar el programa. Un porcentaje expresado como 10 donde la fórmula espera 0,10 puede producir un resultado incorrecto sin que el compilador proteste. Las pruebas necesitan valores esperados para distinguir este segundo tipo de error."
    ],
    [
      "IDE",
      "Integrated Development Environment. Entorno que reúne herramientas como editor, compilación y depuración."
    ]
  ],
  [
    [
      "CPU",
      "Central Processing Unit. Procesador principal que ejecuta instrucciones."
    ],
    [
      "FAT32 y exFAT",
      "File Allocation Table es una familia de sistemas de archivos. FAT32 limita cada archivo a 4 GiB menos un byte. exFAT admite archivos grandes y facilita el intercambio entre sistemas compatibles."
    ],
    [
      "GB, GiB, TB y TiB",
      "GB y TB son unidades decimales. GiB y TiB son binarias. Un GiB equivale a 2³⁰ bytes y un TiB a 2⁴⁰."
    ],
    [
      "IP",
      "Internet Protocol. Hace posible direccionar y encaminar paquetes entre redes."
    ],
    [
      "NAS, SAN y LUN",
      "Network-Attached Storage comparte archivos. Storage Area Network conecta equipos y almacenamiento. Logical Unit Number identifica una unidad lógica de bloques presentada al servidor."
    ],
    [
      "NFS",
      "Network File System. Permite acceder por red a un sistema de archivos remoto."
    ],
    [
      "Paridad y espejo",
      "El espejo conserva varias copias de los mismos datos. La paridad mantiene información calculada con la que se reconstruye una pérdida dentro de la tolerancia del esquema. La capacidad sacrificada y los fallos tolerables dependen del nivel, número de discos y distribución de los fallos."
    ],
    [
      "RAID",
      "Redundant Array of Independent Disks. Organiza varias unidades para obtener rendimiento o tolerancia a fallos, según el nivel."
    ],
    [
      "RPO y RTO",
      "Recovery Point Objective fija cuánta pérdida de datos se admite, medida en tiempo. Recovery Time Objective fija el plazo objetivo para recuperar el servicio."
    ],
    [
      "SCSI e iSCSI",
      "Small Computer System Interface define operaciones entre un equipo y dispositivos. iSCSI transporta esas órdenes por redes IP mediante TCP."
    ],
    [
      "SMB y CIFS",
      "Server Message Block comparte archivos por red. Common Internet File System es una denominación ligada a variantes históricas de SMB."
    ],
    [
      "TCP",
      "Transmission Control Protocol. Transporta un flujo de bytes ordenado y fiable mientras la conexión funciona."
    ],
    [
      "VM",
      "Virtual Machine. Máquina virtual que presenta a un sistema invitado recursos como CPU, memoria y disco."
    ],
    [
      "WWN y LUN",
      "World Wide Name identifica un nodo o puerto en redes de almacenamiento. Logical Unit Number identifica la unidad lógica presentada al iniciador en el contexto correspondiente. Un mismo volumen puede alcanzarse por varios caminos. No debe montarse como si cada ruta fuera un disco independiente."
    ],
    [
      "WWN, WWNN y WWPN",
      "World Wide Name identifica componentes en redes de almacenamiento. World Wide Node Name se refiere al nodo y World Wide Port Name al puerto."
    ]
  ],
  [
    [
      "IaaS, PaaS y SaaS",
      "Infrastructure, Platform y Software as a Service. Recibes infraestructura para administrar, una plataforma donde desplegar código o una aplicación lista para usar, respectivamente."
    ],
    [
      "Retención y sincronización",
      "La retención determina durante cuánto tiempo se conserva un estado recuperable. La sincronización intenta que vistas activas de los datos coincidan. Una carpeta perfectamente sincronizada puede quedar vacía en todos los dispositivos cuando alguien borra su contenido."
    ],
    [
      "Sesión e identidad",
      "La identidad representa a la persona o servicio. La sesión refleja una autenticación ya realizada y puede seguir activa por un tiempo. Al revisar una baja interesa comprobar qué sesiones y credenciales continúan siendo válidas además de retirar permisos directos."
    ],
    [
      "SSO",
      "Single Sign-On. Inicio de sesión único que permite acceder a varias aplicaciones compatibles con una autenticación común."
    ],
    [
      "URL",
      "Uniform Resource Locator. Dirección de un recurso. Puede contener esquema, host, ruta, consulta y fragmento."
    ],
    [
      "VM",
      "Virtual Machine. Máquina virtual que presenta a un sistema invitado recursos como CPU, memoria y disco."
    ]
  ],
  [
    [
      "AVC y HEVC",
      "Advanced Video Coding corresponde a H.264. High Efficiency Video Coding corresponde a H.265."
    ],
    [
      "bit y byte",
      "Un bit representa un 0 o un 1. Ocho bits forman un byte. Divide Mbit/s entre 8 para obtener MB/s en unidades decimales."
    ],
    [
      "Captura, ingesta y archivo",
      "La captura obtiene la señal original. La ingesta incorpora material y datos descriptivos al sistema de producción. El archivo conserva piezas localizables con sus derechos y versiones. Un fichero olvidado en una carpeta compartida puede existir físicamente y ser inútil para la redacción si nadie puede encontrarlo o acreditar su uso."
    ],
    [
      "Contenedor, pista y metadato",
      "El contenedor organiza pistas de imagen, sonido o subtítulos. El metadato puede indicar idioma, título o fecha sin modificar las muestras. Un reproductor puede abrir el contenedor y aun así no poder decodificar una de sus pistas."
    ],
    [
      "FLAC y ALAC",
      "Free Lossless Audio Codec y Apple Lossless Audio Codec permiten reconstruir las muestras digitales de partida."
    ],
    [
      "GB, GiB, TB y TiB",
      "GB y TB son unidades decimales. GiB y TiB son binarias. Un GiB equivale a 2³⁰ bytes y un TiB a 2⁴⁰."
    ],
    [
      "HD y HDMI",
      "High Definition alude a alta definición. High-Definition Multimedia Interface transporta señales digitales audiovisuales."
    ],
    [
      "HLS",
      "HTTP Live Streaming. Distribuye contenidos con listas de reproducción y segmentos solicitados por HTTP."
    ],
    [
      "HTTP y HTTPS",
      "Hypertext Transfer Protocol intercambia peticiones y respuestas web. HTTPS protege ese intercambio mediante TLS."
    ],
    [
      "IP",
      "Internet Protocol. Hace posible direccionar y encaminar paquetes entre redes."
    ],
    [
      "JPEG y PNG",
      "Joint Photographic Experts Group da nombre a un formato de imagen que suele aplicar pérdidas. Portable Network Graphics comprime imágenes sin pérdida."
    ],
    [
      "MAM y DAM",
      "Media Asset Management administra activos multimedia. Digital Asset Management abarca activos digitales en general."
    ],
    [
      "MP4 y MKV",
      "MP4 pertenece a la familia MPEG-4. MKV es la extensión habitual de vídeo Matroska. Ambos organizan pistas audiovisuales y metadatos."
    ],
    [
      "Muestra, canal y profundidad",
      "Una muestra es una medida de amplitud en un instante de un canal. El estéreo conserva dos medidas por instante. La profundidad indica cuántos bits se asignan a cada medida. Si un fichero PCM tiene dos canales con la misma señal, la fórmula de tamaño sigue contando ambos."
    ],
    [
      "PCM, Hz y fps",
      "Pulse Code Modulation representa sonido mediante muestras numéricas. Hz indica frecuencia. Frames per second indica el número de fotogramas por segundo."
    ],
    [
      "SIP, RTP y RTSP",
      "Session Initiation Protocol señaliza sesiones. Real-time Transport Protocol transporta medios. Real Time Streaming Protocol controla sesiones de reproducción."
    ],
    [
      "SMPTE ST 2110 y AES67",
      "Society of Motion Picture and Television Engineers publica la familia ST 2110 para producción sobre IP. AES67 es un estándar de interoperabilidad de audio de la Audio Engineering Society."
    ],
    [
      "SWF",
      "Formato histórico de contenido asociado a Flash. En el ejercicio se distingue de los protocolos para enviar vídeo en directo."
    ]
  ],
  [
    [
      "Identificador y atributo mutable",
      "El nombre de sala y el usuario son atributos que cambian. El identificador de activo debe permanecer asociado a la misma unidad durante su ciclo de vida. Conservar ambos permite responder a dos preguntas diferentes: dónde está hoy y por qué lugares pasó."
    ],
    [
      "UTC",
      "Tiempo Universal Coordinado. Una referencia horaria común permite comparar registros de sistemas situados en zonas horarias distintas."
    ],
    [
      "Versión de un procedimiento",
      "Una fecha de modificación no basta para reconocer la versión aprobada. Registra qué cambió, en qué entorno se validó y desde cuándo se aplica. Si se necesita reconstruir una actuación pasada, debe poder saberse qué instrucciones estaban vigentes aquel día."
    ]
  ],
  [
    [
      "AEPD y DPD",
      "La Agencia Española de Protección de Datos es la autoridad estatal de control. El delegado de protección de datos asesora y supervisa desde su función en la organización."
    ],
    [
      "Autenticidad y confidencialidad de un envío",
      "Puedes usar un canal cifrado y aun así entregar el documento a la persona equivocada por autocompletado de direcciones. Verifica identidad y necesidad del destinatario además de seleccionar un canal apropiado. La seguridad del transporte solo cubre una parte de la decisión."
    ],
    [
      "Finalidad, base jurídica y destinatario",
      "La finalidad explica para qué se usan los datos. La base jurídica justifica el tratamiento y el destinatario identifica a quién se comunican. Que dos departamentos pertenezcan a la misma organización no vuelve pertinente cualquier envío entre ellos."
    ],
    [
      "RGPD, UE y LOPDGDD",
      "Reglamento General de Protección de Datos de la Unión Europea y Ley Orgánica de Protección de Datos Personales y garantía de los derechos digitales."
    ],
    [
      "SSD",
      "Solid-State Drive. Unidad de almacenamiento persistente que suele utilizar memoria flash sin piezas móviles."
    ],
    [
      "USB",
      "Universal Serial Bus. Interfaz habitual de periféricos que también utiliza un tipo común de soporte portátil."
    ]
  ],
  [
    [
      "Medida técnica y organizativa",
      "Regular silla y pantalla cambia el puesto físico. Distribuir tareas para alternar periodos de exposición cambia la organización del trabajo. En una evaluación real pueden ser necesarias ambas medidas, por ejemplo si los reflejos y la duración de la tarea contribuyen a la fatiga."
    ],
    [
      "Peligro y riesgo laboral",
      "El peligro es una fuente posible de daño, como un conductor eléctrico deteriorado. El riesgo depende de la posibilidad de que el daño ocurra y de sus consecuencias. La comunicación temprana permite retirar la fuente o reducir la exposición antes de una lesión."
    ],
    [
      "RD y LPRL",
      "Real Decreto y Ley de Prevención de Riesgos Laborales. Lee el número, el año y la materia antes de atribuir una regla a una norma."
    ]
  ]
];

const GUIDE_SOURCES = [
  [["Microsoft Learn · Controladores de dispositivos", "https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/what-is-a-driver-"], ["Microsoft Learn · Arranque seguro", "https://learn.microsoft.com/en-us/windows/security/trusted-boot"]],
  [["GNU · Coreutils", "https://www.gnu.org/software/coreutils/manual/coreutils.html"], ["Microsoft Learn · Permisos y ACL", "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls"], ["Microsoft Learn · Requisitos de Windows 11", "https://learn.microsoft.com/en/windows/whats-new/windows-11-requirements"]],
  [["Microsoft Learn · Servicios de dominio de Active Directory", "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview"]],
  [["IETF · Prefijos y encaminamiento CIDR", "https://www.rfc-editor.org/rfc/rfc4632"], ["IETF · Direcciones privadas IPv4", "https://www.rfc-editor.org/rfc/rfc1918"], ["IETF · IPv6", "https://www.rfc-editor.org/rfc/rfc8200"]],
  [["IETF · Registros y caché DNS", "https://www.rfc-editor.org/rfc/rfc1035"], ["IETF · TLS 1.3", "https://www.rfc-editor.org/rfc/rfc8446"]],
  [["Atlassian · Gestión de incidencias", "https://www.atlassian.com/incident-management"]],
  [["BOE · Esquema Nacional de Seguridad", "https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191"], ["IETF · JSON Web Token", "https://www.rfc-editor.org/rfc/rfc7519"], ["NIST · Respuesta a incidentes", "https://csrc.nist.gov/pubs/sp/800/61/r3/final"]],
  [["PostgreSQL · Tutorial de SQL y transacciones", "https://www.postgresql.org/docs/current/tutorial.html"], ["PostgreSQL · Ordenar resultados", "https://www.postgresql.org/docs/current/queries-order.html"]],
  [["PHP · Acumuladores con array_reduce", "https://www.php.net/manual/en/function.array-reduce.php"], ["Python · Control de flujo", "https://docs.python.org/3/tutorial/controlflow.html"], ["MDN · Guía de JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"], ["MDN · Envío de formularios", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Sending_and_retrieving_form_data"]],
  [["W3C · XML", "https://www.w3.org/TR/xml/"], ["W3C · XPath", "https://www.w3.org/TR/xpath-10/"], ["IETF · JSON", "https://www.rfc-editor.org/rfc/rfc8259"]],
  [["Oracle · Conceptos de programación orientada a objetos", "https://docs.oracle.com/javase/tutorial/java/concepts/"]],
  [["Pro Git · El modelo de Git", "https://git-scm.com/book/en/v2/Getting-Started-Git-Basics"]],
  [["NIST · Planificación de contingencias y recuperación", "https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final"]],
  [["NIST · Modelos de servicio en la nube", "https://csrc.nist.gov/pubs/sp/800/145/final"]],
  [["SMPTE · Familia ST 2110", "https://www.smpte.org/standards/st2110"], ["SMPTE · Audio PCM sobre IP", "https://pub.smpte.org/pub/st2110-30/st2110-30-2017.pdf"], ["IETF · HTTP Live Streaming", "https://www.rfc-editor.org/rfc/rfc8216"]],
  [["NIST · Gestión de configuraciones y cambios", "https://csrc.nist.gov/pubs/sp/800/128/upd1/final"]],
  [["EUR-Lex · Reglamento General de Protección de Datos", "https://eur-lex.europa.eu/eli/reg/2016/679/oj"], ["BOE · Ley Orgánica 3/2018", "https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673"]],
  [["BOE · Ley de Prevención de Riesgos Laborales", "https://www.boe.es/buscar/act.php?id=BOE-A-1995-24292"], ["BOE · Pantallas de visualización", "https://www.boe.es/buscar/act.php?id=BOE-A-1997-8671"], ["BOE · Manipulación manual de cargas", "https://www.boe.es/buscar/act.php?id=BOE-A-1997-8670"], ["BOE · Riesgo eléctrico", "https://www.boe.es/buscar/act.php?id=BOE-A-2001-11881"], ["BOE · Accidente de trabajo, artículo 156", "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11724#a156"]]
];

const GUIDE_EXERCISES = {
  4: [
    {
      title: "Red, difusión y rango de hosts en /27",
      prompt: "Un puesto tiene la dirección 192.168.10.78/27. Calcula la máscara decimal, la dirección de red, la de difusión y los hosts asignables.",
      steps: [
        "IPv4 tiene 32 bits. Con /27 quedan 32 − 27 = 5 bits para la parte de host. Cinco duplicaciones desde 1 dan 32, así que cada bloque abarca 32 direcciones.",
        "Los tres primeros octetos de la máscara son 255. En el último, resta el tamaño del bloque a 256. Sale 256 − 32 = 224.",
        "Escribe los inicios .0, .32, .64 y .96. El 78 cae entre .64 y .95. La red empieza en .64 y la difusión es .95, justo antes del bloque siguiente.",
        "Quita ambos extremos. Quedan 192.168.10.65–192.168.10.94, con 32 − 2 = 30 hosts asignables. La máscara es 255.255.255.224."
      ]
    },
    {
      title: "Elegir máscara para 50 equipos",
      prompt: "Puedes utilizar 10.20.30.0/24. Encuentra el bloque convencional más pequeño para 50 interfaces. Usa el primer bloque disponible.",
      steps: [
        "El bloque también debe reservar red y difusión. Necesitas al menos 50 + 2 = 52 direcciones en total.",
        "Prueba las potencias cercanas. Con 5 bits hay 32 direcciones y con 6 hay 64. Seis es el mínimo que alcanza 52.",
        "Resta esos seis bits a 32. Sale /26, con máscara 255.255.255.192 porque 256 − 64 = 192.",
        "El primer bloque es 10.20.30.0/26. Va de .0 a .63 y permite asignar .1–.62. Si esos 50 equipos requieren además una interfaz para la puerta de enlace, todavía queda capacidad."
      ]
    },
    {
      title: "Dividir una red en al menos seis subredes",
      prompt: "Divide 172.16.40.0/24 en al menos seis bloques iguales. Maximiza el número de hosts por bloque. Indica la tercera subred, contando la que comienza en .0 como primera.",
      steps: [
        "Tomar dos bits da 4 bloques. Tomar tres da 8. Tres es el mínimo para llegar a seis.",
        "Suma tres al prefijo original. /24 pasa a /27 y quedan cinco bits de host. El salto es 32.",
        "Escribe los primeros inicios. El primero es .0, el segundo .32 y el tercero .64.",
        "La tercera subred es 172.16.40.64/27. Su difusión es .95 y admite .65–.94, es decir, 30 hosts."
      ]
    },
    {
      title: "Subred cuando el salto cambia el tercer octeto",
      prompt: "Para 172.20.19.250/21, calcula red, difusión y cantidad de hosts asignables.",
      steps: [
        "Un /21 tiene dos octetos de máscara completos y cinco unos en el tercero. Suma 128 + 64 + 32 + 16 + 8 = 248. La máscara es 255.255.248.0.",
        "El salto se aplica al tercer octeto. 256 − 248 = 8. Los bloques comienzan en 0, 8, 16 y 24. El 19 cae en el bloque que empieza en 16.",
        "La red es 172.20.16.0. El siguiente bloque empieza en 172.20.24.0, de modo que la difusión es 172.20.23.255.",
        "Quedan 11 bits de host. Duplica 1024 para obtener 2048 direcciones y resta dos. Hay 2046 hosts convencionales."
      ]
    },
    {
      title: "Dos puestos y una puerta de enlace",
      prompt: "A tiene 192.168.8.190/26 y B tiene 192.168.8.193/26. Ambos están configurados con puerta 192.168.8.129. ¿Comparten subred? ¿Para quién es directamente alcanzable la puerta según la máscara?",
      steps: [
        "Con /26 el último octeto avanza en bloques de 64. Los dos bloques relevantes son .128–.191 y .192–.255.",
        "A cae en la primera subred y B en la segunda. La comunicación entre ellas requiere una ruta.",
        "La puerta .129 pertenece al mismo bloque que A y es una dirección asignable. El bloque de B empieza en .192, por lo que .129 queda fuera de su enlace lógico ordinario.",
        "B necesita una puerta alcanzable dentro de su propio bloque o una configuración de encaminamiento especial. Una dirección asignable del bloque solo sirve como puerta si corresponde a un router configurado para ello."
      ]
    }
  ],
  8: [
    {
      title: "Predecir filas tras WHERE y ORDER BY",
      prompt: "Escribe una consulta que devuelva los títulos de Radio con al menos 20 minutos, de mayor a menor duración. Predice el resultado a mano.",
      input: "programas(titulo, medio, minutos)\nAlba   Radio  20\nFoco   TV     40\nPulso  Radio  30\nBreve  Radio  15\n",
      steps: [
        "Aplica las dos condiciones de WHERE a cada fila. Foco queda fuera por medio y Breve por duración.",
        "Alba entra porque >= incluye 20. Ordena las dos filas restantes por minutos de mayor a menor. Pulso tiene 30 y Alba 20.",
        "Como SELECT pide solo titulo, el resultado es una columna con Pulso y Alba, en ese orden."
      ],
      query: "SELECT titulo\nFROM programas\nWHERE medio = 'Radio' AND minutos >= 20\nORDER BY minutos DESC, titulo;"
    },
    {
      title: "Agrupar y filtrar con HAVING",
      prompt: "Devuelve los departamentos cuyo gasto total sea al menos 100 euros y su total. Calcula el resultado antes de escribir la consulta.",
      input: "gastos(departamento, euros)\nAudio  60\nAudio  40\nVideo  90\nRedes  70\nRedes  50",
      steps: [
        "Agrupa por departamento. Suma Audio 60 + 40 = 100, Video 90 y Redes 70 + 50 = 120.",
        "Aplica el mínimo al total de cada grupo con HAVING. Salen Redes con 120 y Audio con 100. Video queda fuera.",
        "Si aplicaras WHERE euros >= 100, todas las filas se descartarían antes de agrupar porque ningún gasto individual llega a 100."
      ],
      query: "SELECT departamento, SUM(euros) AS total\nFROM gastos\nGROUP BY departamento\nHAVING SUM(euros) >= 100\nORDER BY total DESC;"
    },
    {
      title: "Contar emisiones con LEFT JOIN",
      prompt: "Muestra todos los canales y cuántas emisiones tiene cada uno. ¿Qué resultado daría COUNT(*) en el canal sin emisiones?",
      input: "canales(id, nombre)     emisiones(id, canal_id)\n1  Radio                11  1\n2  TV                   12  1\n3  Web                  13  2",
      steps: [
        "Recorre canales primero. Radio coincide con dos filas de emisiones, TV con una y Web con ninguna.",
        "LEFT JOIN conserva a Web en una fila con las columnas de emisiones en NULL. En esa fila COUNT(e.id) cuenta cero valores presentes.",
        "El recuento es Radio 2, TV 1 y Web 0. COUNT(*) daría Web 1 porque cuenta la fila conservada por la unión."
      ],
      query: "SELECT c.nombre, COUNT(e.id) AS total\nFROM canales AS c\nLEFT JOIN emisiones AS e ON e.canal_id = c.id\nGROUP BY c.id, c.nombre\nORDER BY c.id;"
    },
    {
      title: "Detectar qué hace NULL en un filtro",
      prompt: "Con correos «ana@ejemplo.org», NULL, «ana@ejemplo.org» y NULL, calcula COUNT(*), COUNT(correo) y COUNT(DISTINCT correo). Escribe el filtro para recuperar solo los contactos sin correo.",
      steps: [
        "Cada registro cuenta para COUNT(*), así que salen 4 aunque a dos les falte un valor.",
        "COUNT(correo) cuenta los dos valores presentes. DISTINCT reúne las dos apariciones del mismo correo, de modo que COUNT(DISTINCT correo) da 1.",
        "Para encontrar la ausencia usa IS NULL. Una igualdad con NULL no se vuelve verdadera en las filas ausentes. Si una fila guardara una cadena vacía, todavía tendría un valor de texto y el filtro no la elegiría."
      ],
      query: "SELECT COUNT(*), COUNT(correo), COUNT(DISTINCT correo)\nFROM contactos;\n\nSELECT id FROM contactos WHERE correo IS NULL;"
    },
    {
      title: "Desempatar un listado de los dos primeros",
      prompt: "Devuelve dos programas del 12 de diciembre de 2026, priorizando la audiencia más alta y el identificador menor en caso de empate. Usa sintaxis con LIMIT.",
      input: "audiencias(id, fecha, espectadores)\n7  2026-12-12  300\n2  2026-12-12  300\n4  2026-12-12  500\n1  2026-12-11  900",
      steps: [
        "WHERE excluye el id 1 aunque tenga la mayor cifra, porque pertenece a otro día.",
        "Al ordenar por espectadores DESC sale primero el id 4. Los ids 2 y 7 empatan a 300. El criterio id ASC coloca 2 antes de 7.",
        "Tras ordenar, LIMIT 2 conserva los ids 4 y 2. Un segundo criterio explícito hace que el resultado sea reproducible."
      ],
      query: "SELECT id, espectadores\nFROM audiencias\nWHERE fecha = '2026-12-12'\nORDER BY espectadores DESC, id ASC\nLIMIT 2;"
    }
  ],
  15: [
    {
      title: "Caudal y tamaño de audio PCM estéreo",
      prompt: "Una grabación PCM sin comprimir usa 48 kHz, 16 bits por muestra y dos canales. Calcula su tasa en Mbit/s y el tamaño de un minuto en MB decimales. Ignora cabeceras.",
      steps: [
        "Convierte primero la profundidad. 16 bits son 2 bytes por muestra. Dos canales ocupan 2 × 2 = 4 bytes por cada instante muestreado.",
        "Multiplica 48 000 instantes por cuatro. Obtienes 192 000 bytes/s. Multiplica por ocho para recuperar bits. Descompón 192 × 8 en 200 × 8 − 8 × 8 = 1536. Son 1,536 Mbit/s.",
        "Para un minuto, multiplica 192 kB/s por 60 s. Seis por 192 da 1152 y al multiplicar por diez resulta 11 520 kB, equivalentes a 11,52 MB."
      ]
    },
    {
      title: "Cambiar profundidad sin rehacer toda la cuenta",
      prompt: "A 48 kHz y dos canales, el audio PCM de 16 bits necesita 1,536 Mbit/s. ¿Qué tasa tendrá al pasar a 24 bits? ¿Qué tamaño ocuparán 10 segundos en MB?",
      steps: [
        "Solo cambia la profundidad. Pasar de 16 a 24 multiplica por 24 ÷ 16 = 1,5. Suma al valor original su mitad, 0,768.",
        "La nueva tasa es 1,536 + 0,768 = 2,304 Mbit/s. Divide por ocho para obtener 0,288 MB/s. Una comprobación rápida es 288 × 8 = 2304.",
        "Mueve la coma un lugar al multiplicar por diez segundos. Se obtienen 2,88 MB sin cabeceras."
      ]
    },
    {
      title: "Nyquist con 44,1 kHz",
      prompt: "¿Cuál es la frecuencia de Nyquist de un audio muestreado a 44,1 kHz? ¿Dónde queda respecto a una componente de 23 kHz?",
      steps: [
        "Divide la frecuencia de muestreo entre dos. La mitad de 44 es 22 y la mitad de 0,1 es 0,05.",
        "El resultado es 22,05 kHz. La componente de 23 kHz queda por encima del límite.",
        "Para evitar que componentes demasiado altas aparezcan como frecuencias falsas, un filtro antialias reduce esas componentes antes de muestrear. La frecuencia de Nyquist es una frontera teórica y el filtro real necesita margen."
      ]
    },
    {
      title: "Tamaño de vídeo con una pista de audio",
      prompt: "Un vídeo usa 8 Mbit/s y su audio 0,256 Mbit/s. Ambas tasas son constantes. ¿Cuánto ocupan dos minutos en MB decimales sin sobrecarga?",
      steps: [
        "Divide cada tasa entre ocho. El vídeo ocupa 1 MB/s y el audio 0,032 MB/s, es decir, 32 kB/s.",
        "Dos minutos son 120 s. El vídeo ocupa 120 MB. Para el audio calcula 32 × 120 kB como 32 × 12 × 10 = 3840 kB.",
        "Convierte el audio a 3,84 MB y suma. El total es 123,84 MB. Se suman tamaños en la misma unidad."
      ]
    },
    {
      title: "Resolución, fotogramas y tamaño sin comprimir",
      prompt: "Un clip de 10 segundos tiene 1280 × 720 píxeles, 25 fotogramas/s y 24 bits por píxel. Calcula la relación de aspecto con píxeles cuadrados, los fotogramas y el tamaño en MB decimales. Ignora audio, relleno y cabeceras.",
      steps: [
        "Divide 1280 y 720 entre 80. Obtienes 16:9. Multiplica la cadencia por el tiempo. 25 × 10 = 250 fotogramas.",
        "Cada píxel ocupa 24 ÷ 8 = 3 bytes. Un fotograma tiene 1280 × 720 = 921 600 píxeles, así que ocupa 2 764 800 bytes.",
        "Para multiplicar por 250, multiplica por 1000 y divide entre 4. Sale 691 200 000 bytes, es decir, 691,2 MB. Esta cuenta aplica al vídeo sin comprimir bajo las condiciones del enunciado."
      ]
    }
  ]
};

const GUIDE_PRACTICE = {
  4: {
    label: "Subredes",
    questions: [
      {
        id: "red-01",
        "prompt": "Una interfaz tiene 192.168.44.203/29. ¿Qué direcciones de host puede tener su subred?",
        "options": [
          ".200–.207",
          ".200–.206",
          ".201–.206",
          ".201–.207"
        ],
        "answer": 2,
        "steps": [
          "Quedan 32 − 29 = 3 bits de host. El salto es 2³ = 8.",
          "El múltiplo de ocho por debajo de 203 es 200. El bloque abarca .200–.207.",
          "Reserva .200 para la red y .207 para difusión. Los hosts van de .201 a .206."
        ]
      },
      {
        id: "red-02",
        "prompt": "¿Qué prefijo representa la máscara 255.255.252.0?",
        "options": [
          "/22",
          "/21",
          "/23",
          "/26"
        ],
        "answer": 0,
        "steps": [
          "Los dos primeros octetos completos aportan 16 bits de red.",
          "En el tercero, 252 equivale a 256 − 4. Los dos bits de menor peso quedan a cero y los seis restantes valen uno.",
          "Suma 16 + 6 = 22. El cuarto octeto queda enteramente para hosts."
        ]
      },
      {
        id: "red-03",
        "prompt": "En 10.18.9.17/23, ¿cuál es la dirección de difusión?",
        "options": [
          "10.18.9.0",
          "10.18.10.255",
          "10.18.8.255",
          "10.18.9.255"
        ],
        "answer": 3,
        "steps": [
          "Un /23 deja un bit de host en el tercer octeto. El salto en ese octeto es 2.",
          "El 9 entra en el bloque que empieza en 8 y termina en 9.",
          "La última dirección del bloque es 10.18.9.255. El siguiente bloque empieza en 10.18.10.0."
        ]
      },
      {
        id: "red-04",
        "prompt": "Divides 192.168.70.0/24 en ocho subredes iguales. ¿Cuál es la quinta si cuentas desde .0?",
        "options": [
          "192.168.70.96/27",
          "192.168.70.128/27",
          "192.168.70.160/27",
          "192.168.70.128/26"
        ],
        "answer": 1,
        "steps": [
          "Ocho subredes exigen tres bits adicionales porque 2³ = 8. El prefijo pasa a /27.",
          "Quedan cinco bits de host. El salto es 32.",
          "Enumera .0, .32, .64, .96 y .128. El quinto inicio es .128 y su prefijo es /27."
        ]
      },
      {
        id: "red-05",
        "prompt": "Quieres asignar 30 interfaces en una subred IPv4 convencional. ¿Qué ocurre si añades una interfaz más a la red mínima?",
        "options": [
          "La red mínima era /27 y necesitarías /26",
          "La red mínima era /28 y necesitarías /27",
          "La red mínima era /27 y todavía cabe la interfaz 31",
          "La red mínima era /26 y todavía cabe la interfaz 31"
        ],
        "answer": 0,
        "steps": [
          "Para 30 interfaces más red y difusión hacen falta 32 direcciones, equivalentes a un /27.",
          "La interfaz 31 eleva el mínimo a 33 direcciones.",
          "El siguiente bloque posible tiene 64 direcciones y corresponde a /26."
        ]
      },
      {
        id: "red-06",
        "prompt": "¿Cuál de estos pares comparte directamente la misma subred con máscara /25?",
        "options": [
          "192.168.2.120 y 192.168.2.140",
          "192.168.2.126 y 192.168.3.126",
          "192.168.2.129 y 192.168.2.254",
          "192.168.2.125 y 192.168.2.130"
        ],
        "answer": 2,
        "steps": [
          "Con /25 los primeros tres octetos deben coincidir y el último pertenece al bloque .0–.127 o .128–.255.",
          ".129 y .254 están dentro del bloque superior y son asignables.",
          "Los pares que cruzan .127/.128 o cambian el tercer octeto pertenecen a redes distintas."
        ]
      },
      {
        id: "red-07",
        "prompt": "¿Cuántas direcciones de host asignables tiene una subred IPv4 convencional /20?",
        "options": [
          "4096",
          "4094",
          "2046",
          "8190"
        ],
        "answer": 1,
        "steps": [
          "Quedan 32 − 20 = 12 bits de host.",
          "Recuerda 2¹⁰ = 1024. Dos duplicaciones dan 4096 direcciones totales.",
          "Quita la dirección de red y la de difusión. Quedan 4094."
        ]
      },
      {
        id: "red-08",
        "prompt": "Un router conoce 10.0.0.0/8, 10.2.0.0/16 y 10.2.16.0/20. ¿Qué entrada elige para 10.2.26.9 por coincidencia de prefijo más largo?",
        "options": [
          "10.0.0.0/8",
          "10.2.0.0/16",
          "La ruta por defecto",
          "10.2.16.0/20"
        ],
        "answer": 3,
        "steps": [
          "El /20 avanza de 16 en 16 en el tercer octeto. Su bloque cubre del 16 al 31.",
          "El destino 10.2.26.9 encaja en las tres entradas.",
          "La coincidencia con más bits de prefijo es /20 y por eso se selecciona."
        ]
      },
      {
        id: "red-09",
        prompt: "Un equipo tiene 192.168.5.117/28. ¿Cuáles son su dirección de red y la de difusión?",
        options: ["192.168.5.96 y 192.168.5.111", "192.168.5.112 y 192.168.5.127", "192.168.5.116 y 192.168.5.131", "192.168.5.112 y 192.168.5.128"],
        answer: 1,
        steps: [
          "De los 32 bits de IPv4 quedan 32 − 28 = 4 para hosts. Hay 2⁴ = 16 direcciones por bloque.",
          "Cerca de 117, los múltiplos de 16 son 112 y 128. El 117 cae en el bloque que arranca en 112.",
          "La difusión es la última dirección de ese bloque, 128 − 1 = 127. El 128 ya es la dirección de red siguiente."
        ]
      },
      {
        id: "red-10",
        prompt: "Tienes 10.4.0.0/24 y necesitas al menos diez subredes del mismo tamaño, con la mayor capacidad posible por subred. ¿Qué prefijo y capacidad asignable convencional corresponden a cada una?",
        options: ["/27 y 30 hosts", "/28 y 16 hosts", "/29 y 6 hosts", "/28 y 14 hosts"],
        answer: 3,
        steps: [
          "Tres bits prestados dan ocho subredes. Cuatro dan dieciséis. Cuatro es lo mínimo para llegar a diez.",
          "Suma esos cuatro bits al /24 original. Obtienes /28 y quedan cuatro bits para hosts.",
          "Cada bloque tiene 16 direcciones. Reserva la de red y la de difusión. Quedan 14 asignables."
        ]
      },
      {
        id: "red-11",
        prompt: "¿Qué puerta de enlace está en la subred de 172.16.11.40/22 y se puede asignar a una interfaz de router?",
        options: ["172.16.8.1", "172.16.12.1", "172.16.11.255", "172.16.8.0"],
        answer: 0,
        steps: [
          "En /22 hay 16 bits completos y seis bits de máscara en el tercer octeto. Seis unos dejan dos bits libres en ese octeto, así que el salto es 4.",
          "El 11 cae en el bloque que va del tercer octeto 8 al 11. Red 172.16.8.0 y difusión 172.16.11.255.",
          "La .8.1 queda dentro del rango asignable. .8.0 y .11.255 están reservadas y .12.1 pertenece al bloque siguiente."
        ]
      },
      {
        id: "red-12",
        prompt: "Necesitas una subred IPv4 convencional para 120 interfaces. ¿Cuál es el bloque más pequeño que las admite?",
        options: ["/26 con 62 hosts", "/24 con 254 hosts", "/25 con 126 hosts", "/25 con 128 hosts"],
        answer: 2,
        steps: [
          "Incluye las dos reservas. Para 120 interfaces hacen falta 122 direcciones totales.",
          "La potencia de dos inmediatamente superior es 128 = 2⁷. El prefijo es 32 − 7 = /25.",
          "Los hosts asignables son 128 − 2 = 126. Un /24 también sirve, pero el enunciado pide el bloque más pequeño."
        ]
      }
    ]
  },
  8: {
    label: "SQL",
    questions: [
      {
        id: "sql-01",
        "prompt": "¿Qué identificadores devuelve este filtro?",
        "options": [
          "1 y 2",
          "1 y 3",
          "2 y 3",
          "Solo 1"
        ],
        "answer": 0,
        "steps": [
          "La primera fila cumple minutos >= 15 y activa = 1.",
          "La segunda también cumple porque >= incluye 15.",
          "La tercera falla por activa = 0. La cuarta es menor de 15 minutos."
        ],
        "input": "piezas(id, minutos, activa)\n1  25  1\n2  15  1\n3  30  0\n4   8  1\n\nSELECT id FROM piezas\nWHERE minutos >= 15 AND activa = 1\nORDER BY id;"
      },
      {
        id: "sql-02",
        "prompt": "¿Cuántas filas devuelve el producto cartesiano tras aplicar la condición WHERE?",
        "options": [
          "6",
          "3",
          "2",
          "1"
        ],
        "answer": 2,
        "steps": [
          "Sin filtro se forman las seis parejas posibles, tres técnicos por dos turnos.",
          "La igualdad conserva las parejas con la misma sala. Ana y Luis coinciden con Estudio.",
          "Eva está en Control y ningún turno pertenece a esa sala. Quedan dos filas."
        ],
        "input": "tecnicos(nombre, sala)    turnos(id, sala)\nAna   Estudio            1  Estudio\nLuis  Estudio            2  Archivo\nEva   Control\n\nSELECT t.nombre, u.id\nFROM tecnicos AS t CROSS JOIN turnos AS u\nWHERE t.sala = u.sala;"
      },
      {
        id: "sql-03",
        "prompt": "¿Qué resultado muestra SELECT DISTINCT sala en esta tabla?",
        "options": [
          "Estudio, Estudio, Control",
          "Estudio, Control",
          "Solo Estudio",
          "Tres filas, una por id"
        ],
        "answer": 1,
        "steps": [
          "SELECT sala elige una columna y obtiene Estudio, Estudio y Control.",
          "DISTINCT compara los valores proyectados. Las dos filas con Estudio se reducen a una.",
          "El listado final tiene dos valores. Sin ORDER BY, la consulta no garantiza su orden."
        ],
        "input": "partes(id, sala)\n5  Estudio\n6  Estudio\n7  Control\n\nSELECT DISTINCT sala FROM partes;"
      },
      {
        id: "sql-04",
        "prompt": "¿Qué efecto tiene la secuencia sobre la tabla si la transacción se inicia correctamente?",
        "options": [
          "El id 1 queda en 90",
          "El id 1 queda en 70",
          "Se eliminan ambas filas",
          "Ambos precios quedan como estaban"
        ],
        "answer": 3,
        "steps": [
          "Dentro de la transacción, WHERE id = 1 selecciona solo el precio 80.",
          "UPDATE le suma 10, así que la transacción ve 90 mientras está abierta.",
          "ROLLBACK cancela la modificación pendiente. Los precios finales siguen siendo 80 y 120."
        ],
        "input": "material(id, precio)\n1  80\n2  120\n\nBEGIN;\nUPDATE material SET precio = precio + 10 WHERE id = 1;\nROLLBACK;"
      },
      {
        id: "sql-05",
        "prompt": "¿Qué fila aparece con la suma menor?",
        "options": [
          "B con 25",
          "A con 20",
          "B con 35",
          "A con 40"
        ],
        "answer": 0,
        "steps": [
          "Agrupa los tres importes de A y B por separado.",
          "A suma 20 + 20 = 40. B suma 15 + 10 = 25.",
          "ORDER BY total ASC coloca primero B con 25. LIMIT 1 conserva únicamente esa fila."
        ],
        "input": "gastos(sala, importe)\nA  20\nB  15\nA  20\nB  10\n\nSELECT sala, SUM(importe) AS total\nFROM gastos GROUP BY sala\nORDER BY total ASC LIMIT 1;"
      },
      {
        id: "sql-06",
        "prompt": "Una tabla tiene PRIMARY KEY (canal, fecha). Ya existe (Radio, 2026-12-10). ¿Qué pareja puedes añadir de las propuestas?",
        "options": [
          "La misma pareja con otro título",
          "Radio con fecha NULL",
          "Radio con fecha 2026-12-11",
          "Canal NULL con fecha 2026-12-10"
        ],
        "answer": 2,
        "steps": [
          "La clave representa la combinación de canal y fecha.",
          "Cambiar el título no modifica esa combinación. Ambas columnas tampoco admiten NULL por formar la clave primaria.",
          "Radio puede repetirse con una fecha diferente, porque la pareja completa es nueva."
        ]
      },
      {
        id: "sql-07",
        "prompt": "¿Qué devuelve la consulta para una sala cuyo segundo valor es NULL?",
        "options": [
          "NULL",
          "20",
          "10",
          "0"
        ],
        "answer": 1,
        "steps": [
          "La sala A aporta dos filas, una con 20 y otra con NULL.",
          "AVG ignora valores nulos, de modo que suma 20 y divide entre un valor presente.",
          "B permanece en otro grupo. La media de A es 20."
        ],
        "input": "tomas(sala, minutos)\nA  20\nA  NULL\nB  40\n\nSELECT sala, AVG(minutos)\nFROM tomas GROUP BY sala;"
      },
      {
        id: "sql-08",
        "prompt": "¿Qué devuelve la consulta si buscas todas las salas que empiezan por L y terminan en un solo carácter adicional?",
        "options": [
          "L1, L2 y L12",
          "L, L1 y L2",
          "Solo L12",
          "L1 y L2"
        ],
        "answer": 3,
        "steps": [
          "LIKE exige que el valor completo encaje con el patrón.",
          "La L es literal y el guion bajo representa exactamente un carácter.",
          "L no tiene carácter extra y L12 tiene dos. L1 y L2 son las coincidencias."
        ],
        "input": "salas(nombre)\nL\nL1\nL2\nL12\n\nSELECT nombre FROM salas\nWHERE nombre LIKE 'L_' ORDER BY nombre;"
      },
      {
        id: "sql-09",
        prompt: "¿Qué identificadores devuelve la consulta y en qué orden?",
        input: "piezas(id, tipo, segundos)\n1  radio  30\n2  video  80\n3  radio  50\n4  radio  20\n\nSELECT id FROM piezas\nWHERE tipo = 'radio' AND segundos >= 30\nORDER BY segundos DESC, id ASC;",
        options: ["2, 3, 1", "1, 3", "3", "3, 1"],
        answer: 3,
        steps: [
          "Aplica las dos condiciones juntas. La pieza 2 falla por ser vídeo y la 4 por durar 20 s.",
          "La pieza 1 entra porque la comparación >= incluye 30 s. La 3 entra con 50 s.",
          "Ordena de mayor a menor duración. Primero 3 y después 1. SELECT devuelve únicamente los identificadores."
        ]
      },
      {
        id: "sql-10",
        prompt: "¿Qué filas devuelve la consulta?",
        input: "ingestas(sala, minutos)\nA  20\nA  30\nB  40\nC  55\nC   5\n\nSELECT sala, SUM(minutos) AS total\nFROM ingestas GROUP BY sala\nHAVING SUM(minutos) > 50;",
        options: ["Solo C con 60", "A con 50 y C con 60", "Solo C con 55", "A, B y C"],
        answer: 0,
        steps: [
          "Agrupa las filas por sala. A suma 20 + 30 = 50. B tiene 40. C suma 55 + 5 = 60.",
          "HAVING aplica la comparación al total de cada grupo. El signo > excluye el valor exacto 50.",
          "Solo C supera el umbral. El resultado es C con 60. Filtrar antes de agrupar descartaría sus 5 minutos."
        ]
      },
      {
        id: "sql-11",
        prompt: "Para el equipo B, ¿qué valores devuelve COUNT(*) y COUNT(p.id), respectivamente?",
        input: "equipos(id)     partes(id, equipo_id)\nA               7  A\nB               8  A\n\nSELECT e.id, COUNT(*), COUNT(p.id)\nFROM equipos AS e\nLEFT JOIN partes AS p ON p.equipo_id = e.id\nGROUP BY e.id;",
        options: ["0 y 0", "1 y 1", "1 y 0", "0 y 1"],
        answer: 2,
        steps: [
          "La unión conserva cada equipo del lado izquierdo. B no tiene parte y genera una fila con p.id igual a NULL.",
          "COUNT(*) cuenta esa fila, así que da 1. COUNT(p.id) cuenta identificadores presentes, así que da 0.",
          "Si el objetivo es contar partes, COUNT(p.id) expresa ese objetivo siempre que el identificador de cada parte real sea obligatorio."
        ]
      },
      {
        id: "sql-12",
        prompt: "Hay cuatro contactos con correo igual a NULL, «a@ejemplo.org», «a@ejemplo.org» y «b@ejemplo.org». ¿Qué resultado produce esta consulta?",
        input: "SELECT COUNT(correo), COUNT(DISTINCT correo)\nFROM contactos\nWHERE correo IS NOT NULL;",
        options: ["4 y 3", "3 y 2", "3 y 3", "2 y 2"],
        answer: 1,
        steps: [
          "El filtro elimina la fila con NULL y deja tres correos presentes.",
          "COUNT(correo) cuenta los tres, incluidas las dos apariciones de a@ejemplo.org.",
          "DISTINCT reduce esas dos apariciones a un único valor. Quedan dos correos diferentes."
        ]
      }
    ]
  },
  15: {
    label: "Audio y vídeo",
    questions: [
      {
        id: "av-01",
        "prompt": "Un audio PCM estéreo de 24 kHz y 16 bits dura 25 segundos. ¿Cuánto ocupa sin cabeceras en MB decimales?",
        "options": [
          "2,4 MB",
          "1,2 MB",
          "4,8 MB",
          "19,2 MB"
        ],
        "answer": 0,
        "steps": [
          "16 bits son 2 bytes por muestra. Cada instante de dos canales ocupa 4 bytes.",
          "Multiplica 24 000 por cuatro y obtienes 96 kB/s.",
          "Multiplica 96 por 25 como 96 × 100 ÷ 4 = 2400 kB. Son 2,4 MB."
        ]
      },
      {
        id: "av-02",
        "prompt": "Una pista se muestrea a 32 kHz. ¿Cuál es su frecuencia de Nyquist y qué pasa con una componente a 18 kHz?",
        "options": [
          "32 kHz. Queda por debajo",
          "16 kHz. Queda por encima",
          "16 kHz. Queda por debajo",
          "64 kHz. Queda por debajo"
        ],
        "answer": 1,
        "steps": [
          "La frecuencia de Nyquist es la mitad de la frecuencia de muestreo.",
          "32 ÷ 2 = 16 kHz.",
          "18 es mayor que 16. Debe atenuarse antes de muestrear para reducir aliasing."
        ]
      },
      {
        id: "av-03",
        "prompt": "Un clip de 12 segundos contiene 360 fotogramas. ¿A qué cadencia se reprodujo si fue constante?",
        "options": [
          "24 fps",
          "25 fps",
          "30 fps",
          "36 fps"
        ],
        "answer": 2,
        "steps": [
          "La cadencia se mide en fotogramas por segundo.",
          "Divide 360 fotogramas entre 12 segundos.",
          "36 ÷ 12 = 3. Con el cero restante se obtienen 30 fps."
        ]
      },
      {
        id: "av-04",
        "prompt": "¿Cuánto ocupa en MB decimales un vídeo de 90 segundos a 4 Mbit/s sin otras pistas ni sobrecarga?",
        "options": [
          "360 MB",
          "90 MB",
          "22,5 MB",
          "45 MB"
        ],
        "answer": 3,
        "steps": [
          "Divide primero 4 Mbit/s entre ocho. Son 0,5 MB/s.",
          "El archivo tiene 90 segundos de esa tasa constante.",
          "La mitad de 90 son 45 MB."
        ]
      },
      {
        id: "av-05",
        "prompt": "El audio tiene tasa constante de 192 kbit/s y dura dos minutos. ¿Cuánto ocupa, en MB decimales?",
        "options": [
          "23,04 MB",
          "2,88 MB",
          "1,44 MB",
          "24 MB"
        ],
        "answer": 1,
        "steps": [
          "192 ÷ 8 da 24 kB de datos por segundo.",
          "Dos minutos son 120 segundos. 24 × 12 = 288 y por diez da 2880 kB.",
          "Divide entre mil. El resultado es 2,88 MB."
        ]
      },
      {
        id: "av-06",
        "prompt": "Una imagen mide 1440 × 1080 píxeles cuadrados. ¿Qué proporción tiene? ¿Y si cada píxel tiene proporción 4:3 de ancho a alto?",
        "options": [
          "16:9 y 16:9",
          "4:3 y 4:3",
          "4:3 y 16:9",
          "3:4 y 1:1"
        ],
        "answer": 2,
        "steps": [
          "Reduce 1440:1080 dividiendo ambos números entre 360. Da 4:3 con píxeles cuadrados.",
          "Si cada píxel se ensancha en proporción 4:3, multiplica la proporción de la cuadrícula por la del píxel.",
          "4/3 × 4/3 = 16/9. La proporción final de presentación es 16:9."
        ]
      },
      {
        id: "av-07",
        "prompt": "Mantienes duración, cadencia y bits por píxel, pero pasas de 640 × 360 a 1280 × 720 sin compresión. ¿Qué ocurre con el tamaño?",
        "options": [
          "Se cuadruplica",
          "Se duplica",
          "Se triplica",
          "Permanece igual"
        ],
        "answer": 0,
        "steps": [
          "La anchura y la altura se duplican.",
          "El número de píxeles por fotograma se multiplica por 2 × 2 = 4.",
          "Con el mismo número de fotogramas y bits por píxel, el tamaño también se multiplica por cuatro."
        ]
      },
      {
        id: "av-08",
        "prompt": "Un clip incluye vídeo a 7,2 Mbit/s y audio a 0,8 Mbit/s. Si ocupa 75 MB decimales sin sobrecarga, ¿cuánto dura?",
        "options": [
          "60 s",
          "600 s",
          "9,375 s",
          "75 s"
        ],
        "answer": 3,
        "steps": [
          "Las dos pistas suman 8 Mbit/s.",
          "Dividir por ocho da 1 MB/s para el conjunto.",
          "Si cada segundo ocupa 1 MB, 75 MB corresponden a 75 s."
        ]
      },
      {
        id: "av-09",
        prompt: "Una toma PCM mono se graba a 32 kHz y 16 bits durante 30 segundos. Ignora cabeceras. ¿Cuánto ocupa en MB decimales?",
        options: ["0,96 MB", "3,84 MB", "1,92 MB", "15,36 MB"],
        answer: 2,
        steps: [
          "Mono significa un canal. Cada muestra de 16 bits ocupa 2 bytes.",
          "32 000 muestras por segundo por 2 bytes dan 64 000 bytes/s, es decir, 64 kB/s decimales.",
          "Durante 30 s se almacenan 64 × 3 × 10 = 1920 kB. Divide entre mil para obtener 1,92 MB."
        ]
      },
      {
        id: "av-10",
        prompt: "Un audio PCM pasa de 24 kHz y 16 bits a 48 kHz y 24 bits. Conserva el número de canales. ¿Por cuánto se multiplica la tasa de bits?",
        options: ["Por 2", "Por 3", "Por 4", "Por 1,5"],
        answer: 1,
        steps: [
          "La tasa es frecuencia por bits por muestra por canales. Como los canales se mantienen, no afectan a la proporción.",
          "De 24 a 48 kHz se duplica el número de muestras por segundo.",
          "De 16 a 24 bits cada muestra ocupa una vez y media lo anterior. Multiplica 2 × 1,5 = 3."
        ]
      },
      {
        id: "av-11",
        prompt: "Una pieza dura 40 s. El vídeo se codifica a 12 Mbit/s y el audio a 0,8 Mbit/s, ambos con tasa constante. ¿Cuánto ocupa en MB decimales sin sobrecarga?",
        options: ["64 MB", "60 MB", "512 MB", "12,8 MB"],
        answer: 0,
        steps: [
          "Suma las tasas de las dos pistas. 12 + 0,8 = 12,8 Mbit/s.",
          "Divide por ocho para expresarlo en megabytes por segundo. 12,8 ÷ 8 = 1,6 MB/s.",
          "Multiplica por 40 segundos. 1,6 × 4 × 10 = 64 MB. Los 60 MB contarían únicamente el vídeo."
        ]
      },
      {
        id: "av-12",
        prompt: "Un clip progresivo de 720 × 480 píxeles dura 8 s a 25 fotogramas/s. Supón 16 bits por píxel, sin compresión, audio ni relleno. ¿Cuántos fotogramas contiene y qué tamaño ocupa?",
        options: ["200 y 69,12 MB", "25 y 17,28 MB", "400 y 276,48 MB", "200 y 138,24 MB"],
        answer: 3,
        steps: [
          "Calcula la cantidad de imágenes. 25 × 8 = 200 fotogramas.",
          "Cada píxel cuesta 2 bytes. Un fotograma tiene 720 × 480 = 345 600 píxeles y ocupa 691 200 bytes.",
          "Para multiplicar por 200, duplica 691 200 y añade dos ceros. Obtienes 138 240 000 bytes, equivalentes a 138,24 MB decimales."
        ]
      }
    ]
  }
};

function initializeCheatsheet() {
  const picker = document.getElementById("guide-topic");
  const article = document.getElementById("guide-lesson");
  const view = document.getElementById("guide-view");

  function element(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  const questionsPerBlock = 4;
  const practiceKey = "rtve-cheatsheet-practice-v1";
  const practiceQuestions = new Map(Object.values(GUIDE_PRACTICE).flatMap(block =>
    block.questions.map(question => [question.id, { ...question, topic: block.label }])
  ));
  let storageWarning = false;
  const practiceState = readPractice();

  function knownIds(ids) {
    return Array.isArray(ids) ? [...new Set(ids.filter(id => practiceQuestions.has(id)))] : [];
  }

  function readPractice() {
    const empty = { pending: [], draws: {}, session: null, history: [] };
    try {
      const saved = JSON.parse(localStorage.getItem(practiceKey));
      if (!saved || typeof saved !== "object") return empty;
      const current = saved.session;
      const ids = knownIds(current?.ids);
      const session = ids.length ? {
        ids,
        answers: ids.map(id => {
          const answer = current.answers?.[current.ids.indexOf(id)];
          return Number.isInteger(answer) && answer >= 0 && answer < practiceQuestions.get(id).options.length
            ? answer : null;
        }),
        kind: current.kind === "review" ? "review" : "practice",
        corrected: current.corrected === true
      } : null;
      const draws = saved.draws && typeof saved.draws === "object" && !Array.isArray(saved.draws) ? saved.draws : {};
      return { pending: knownIds(saved.pending), draws, session, history: readPracticeHistory(saved.history, session) };
    } catch (error) {
      storageWarning = !(error instanceof SyntaxError);
      return empty;
    }
  }

  function savePractice() {
    try {
      localStorage.setItem(practiceKey, JSON.stringify(practiceState));
      storageWarning = false;
    } catch {
      storageWarning = true;
    }
    const warning = practicePanel.querySelector(".guide-practice-warning");
    if (warning) warning.hidden = !storageWarning;
  }

  function currentQuestions() {
    return practiceState.session.ids.map(id => practiceQuestions.get(id));
  }
  const practicePanel = document.createElement("section");
  practicePanel.className = "guide-practice";
  practicePanel.hidden = true;
  article.after(practicePanel);

  function openPractice() {
    article.hidden = true;
    picker.hidden = true;
    for (const label of picker.labels) label.hidden = true;
    practicePanel.hidden = false;
    resumePractice();
  }

  function resumePractice() {
    const session = practiceState.session;
    if (!session) showPracticeSetup();
    else if (session.corrected) showPracticeResults(currentQuestions(), session.answers);
    else showPracticeQuestions(currentQuestions(), session.answers);
  }

  function closePractice() {
    practicePanel.hidden = true;
    article.hidden = false;
    picker.hidden = false;
    for (const label of picker.labels) label.hidden = false;
    article.querySelector(".guide-practice-start").focus();
  }

  function practiceButton(label, action, primary = false) {
    const button = element("button", label);
    button.type = "button";
    button.className = primary ? "primary-button" : "secondary-button";
    button.addEventListener("click", action);
    return button;
  }

  function showPracticeScreen(title, showProgress = true) {
    const heading = element("h2", title);
    heading.tabIndex = -1;
    practicePanel.replaceChildren(heading);
    const warning = element("p", "El navegador no ha podido guardar la práctica. Mantén esta página abierta para conservar la sesión.");
    warning.className = "guide-practice-warning";
    warning.setAttribute("role", "status");
    warning.hidden = !storageWarning;
    practicePanel.append(practiceButton("Volver al temario", closePractice));
    if (showProgress) practicePanel.append(practiceButton("Ver progreso", showPracticeProgress));
    practicePanel.append(warning);
    heading.focus();
  }

  function beginPractice(questions, kind = "practice") {
    practiceState.session = {
      ids: questions.map(question => question.id),
      answers: questions.map(() => null),
      kind,
      corrected: false
    };
    savePractice();
    showPracticeQuestions(questions, practiceState.session.answers);
    updatePracticeEntry();
  }

  function drawPracticeBlock([topic, block]) {
    const previous = practiceState.draws[topic];
    const seen = new Set(knownIds(previous?.seen));
    const last = new Set(knownIds(previous?.last));
    let available = shuffle(block.questions.filter(question => !seen.has(question.id)));
    if (available.length < questionsPerBlock) {
      const remaining = shuffle(block.questions.filter(
        question => !last.has(question.id) && !available.includes(question)
      ));
      available = available.concat(remaining);
      seen.clear();
    }
    const selected = available.slice(0, questionsPerBlock);
    const ids = selected.map(question => question.id);
    for (const id of ids) seen.add(id);
    practiceState.draws[topic] = { seen: [...seen], last: ids };
    return ids.map(id => practiceQuestions.get(id));
  }

  function showPendingButton(label) {
    if (!practiceState.pending.length) return;
    practicePanel.append(practiceButton(label + " (" + practiceState.pending.length + ")", () => {
      beginPractice(shuffle(practiceState.pending.map(id => practiceQuestions.get(id))), "review");
    }, true));
  }

  function showPracticeSetup() {
    showPracticeScreen("Práctica sin calculadora");
    const form = document.createElement("form");
    const label = element("label", "Bloque de ejercicios");
    label.htmlFor = "guide-practice-block";
    const select = document.createElement("select");
    select.id = label.htmlFor;
    select.add(new Option("Mixto · " + questionsPerBlock * Object.keys(GUIDE_PRACTICE).length + " ejercicios", "all"));
    for (const [topic, block] of Object.entries(GUIDE_PRACTICE)) {
      select.add(new Option(block.label + " · " + questionsPerBlock + " ejercicios", topic));
    }
    const start = element("button", "Empezar");
    start.type = "submit";
    start.className = "primary-button";
    form.append(label, select, start);
    form.addEventListener("submit", event => {
      event.preventDefault();
      const blocks = Object.entries(GUIDE_PRACTICE).filter(([topic]) => select.value === "all" || topic === select.value);
      beginPractice(shuffle(blocks.flatMap(drawPracticeBlock)));
    });
    practicePanel.append(form);
    showPendingButton("Repasar falladas y en blanco");
  }

  function showPracticeQuestions(questions, savedAnswers) {
    showPracticeScreen("Resuelve los ejercicios");
    const form = document.createElement("form");
    questions.forEach((question, index) => {
      const field = document.createElement("fieldset");
      const legend = element("legend", (index + 1) + ". " + question.topic);
      field.append(legend, element("p", question.prompt));
      if (question.input) {
        const block = document.createElement("pre");
        block.append(element("code", question.input));
        field.append(block);
      }
      question.options.forEach((option, choice) => {
        const label = document.createElement("label");
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "question-" + index;
        radio.value = String(choice);
        radio.checked = savedAnswers[index] === choice;
        label.className = "guide-practice-choice";
        label.append(radio, element("span", option));
        field.append(label);
      });
      form.append(field);
    });

    const progress = element("p", "");
    progress.setAttribute("role", "status");
    const finish = element("button", "Terminar y corregir");
    finish.className = "primary-button";
    finish.type = "submit";
    function readAnswers() {
      const responses = new FormData(form);
      return questions.map((_, index) => {
        const answer = responses.get("question-" + index);
        return answer === null ? null : Number(answer);
      });
    }
    function updateAnswered() {
      const count = practiceState.session.answers.filter(answer => answer !== null).length;
      progress.textContent = count + " de " + questions.length + " respondidos";
    }
    form.addEventListener("change", () => {
      practiceState.session.answers = readAnswers();
      savePractice();
      updateAnswered();
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      const answers = readAnswers();
      const pending = new Set(practiceState.pending);
      questions.forEach((question, index) => {
        if (answers[index] === question.answer) pending.delete(question.id);
        else pending.add(question.id);
      });
      practiceState.pending = [...pending];
      practiceState.session.answers = answers;
      practiceState.session.corrected = true;
      practiceState.history.push({
        date: Date.now(),
        kind: practiceState.session.kind,
        topics: countPracticeResults(questions, answers)
      });
      savePractice();
      showPracticeResults(questions, answers);
      updatePracticeEntry();
    });
    form.append(progress, finish);
    practicePanel.append(form);
    updateAnswered();
  }

  function showPracticeResults(questions, answers) {
    showPracticeScreen("Corrección paso a paso");
    const pending = questions.filter((question, index) => answers[index] !== question.answer);
    const correct = questions.length - pending.length;
    const blank = answers.filter(answer => answer === null).length;
    practicePanel.append(
      element("p", correct + " de " + questions.length + " aciertos · " + blank + " sin responder"),
      practiceButton("Empezar otra sesión", showPracticeSetup)
    );
    showPendingButton("Repetir falladas y en blanco");
    questions.forEach((question, index) => {
      const answer = answers[index];
      const details = document.createElement("details");
      const status = answer === null ? "Sin responder" : answer === question.answer ? "Correcta" : "Incorrecta";
      details.append(element("summary", (index + 1) + ". " + question.topic + " · " + status));
      details.append(element("p", question.prompt));
      if (question.input) {
        const block = document.createElement("pre");
        block.append(element("code", question.input));
        details.append(block);
      }
      if (answer !== null) details.append(element("p", "Elegiste «" + question.options[Number(answer)] + "»."));
      details.append(element("p", "Respuesta correcta. " + question.options[question.answer]));
      const steps = document.createElement("ol");
      for (const step of question.steps) steps.append(element("li", step));
      details.append(steps);
      practicePanel.append(details);
    });
  }

  function countPracticeResults(questions, answers) {
    const topics = {};
    questions.forEach((question, index) => {
      const counts = topics[question.topic] ??= { total: 0, correct: 0, blank: 0 };
      counts.total++;
      if (answers[index] === question.answer) counts.correct++;
      if (answers[index] === null) counts.blank++;
    });
    return topics;
  }

  function readPracticeHistory(saved, session) {
    if (!Array.isArray(saved)) {
      if (!session?.corrected) return [];
      const questions = session.ids.map(id => practiceQuestions.get(id));
      return [{ date: null, kind: "previous", topics: countPracticeResults(questions, session.answers) }];
    }
    return saved.filter(entry => entry?.topics && Object.values(entry.topics).every(counts =>
      Number.isInteger(counts?.total) && counts.total > 0 &&
      Number.isInteger(counts.correct) && counts.correct >= 0 &&
      Number.isInteger(counts.blank) && counts.blank >= 0 &&
      counts.correct + counts.blank <= counts.total
    ));
  }

  function practicePercent(correct, total) {
    return total ? Math.round(100 * correct / total) + " %" : "—";
  }

  function showPracticeProgress() {
    showPracticeScreen("Progreso de práctica", false);
    practicePanel.append(practiceButton("Volver a la práctica", resumePractice, true));
    const table = document.createElement("table");
    table.className = "guide-practice-progress";
    const headers = table.createTHead().insertRow();
    for (const label of ["Tema", "Aciertos", "Porcentaje", "Por repasar"]) {
      const header = element("th", label);
      header.scope = "col";
      headers.append(header);
    }
    const body = table.createTBody();
    for (const { label } of Object.values(GUIDE_PRACTICE)) {
      let correct = 0;
      let total = 0;
      for (const entry of practiceState.history) {
        const counts = entry.topics[label];
        if (!counts) continue;
        correct += counts.correct;
        total += counts.total;
      }
      const pending = practiceState.pending.filter(id => practiceQuestions.get(id).topic === label).length;
      const row = body.insertRow();
      const heading = element("th", label);
      heading.scope = "row";
      row.append(heading, element("td", correct + " de " + total),
        element("td", practicePercent(correct, total)), element("td", String(pending)));
    }
    practicePanel.append(table, element("p", "El porcentaje divide los aciertos entre todos los ejercicios corregidos, incluidos los que quedaron en blanco. Repetir un ejercicio cuenta como otro intento."));
    practicePanel.append(element("h3", "Historial de sesiones"));
    if (!practiceState.history.length) {
      practicePanel.append(element("p", "Tu primera sesión aparecerá aquí cuando la corrijas."));
      return;
    }

    for (const entry of practiceState.history.slice().reverse()) {
      const byTopic = Object.entries(entry.topics);
      const total = byTopic.reduce((sum, [, counts]) => sum + counts.total, 0);
      const correct = byTopic.reduce((sum, [, counts]) => sum + counts.correct, 0);
      const date = entry.date ? new Date(entry.date) : null;
      const when = date ? date.toLocaleString("es-ES", { dateStyle: "short", timeStyle: "short" }) : "Fecha sin registrar";
      const label = entry.kind === "review" ? "Repaso" :
        entry.kind === "previous" ? "Última corrección anterior" :
        byTopic.length === 1 ? byTopic[0][0] : "Mixto";
      const record = document.createElement("details");
      record.append(element("summary", when + " · " + label + " · " + correct + " de " + total + " aciertos"));
      const list = document.createElement("ul");
      for (const [topic, counts] of byTopic) {
        const wrong = counts.total - counts.correct - counts.blank;
        list.append(element("li", topic + " · " + counts.correct + " de " + counts.total + " aciertos (" +
          practicePercent(counts.correct, counts.total) + ") · " + wrong + (wrong === 1 ? " fallo" : " fallos") + " · " + counts.blank + " en blanco"));
      }
      record.append(list);
      practicePanel.append(record);
    }
  }

  function renderExercises(exercises, contents) {
    const heading = element("h3", "Ejercicios sin calculadora");
    heading.tabIndex = -1;
    const jump = element("button", heading.textContent);
    jump.type = "button";
    jump.className = "text-button";
    jump.addEventListener("click", () => heading.focus());
    const item = document.createElement("li");
    item.append(jump);
    contents.append(item);

    const practice = document.createElement("section");
    practice.className = "guide-exercises";
    practice.append(heading);
    for (const exercise of exercises) {
      const problem = document.createElement("section");
      problem.append(element("h4", exercise.title), element("p", exercise.prompt));
      if (exercise.input) {
        const input = document.createElement("pre");
        input.append(element("code", exercise.input));
        problem.append(input);
      }

      const solution = document.createElement("details");
      solution.append(element("summary", "Ver solución paso a paso"));
      const steps = document.createElement("ol");
      for (const step of exercise.steps) steps.append(element("li", step));
      solution.append(steps);
      if (exercise.query) {
        const query = document.createElement("pre");
        query.append(element("code", exercise.query));
        solution.append(query);
      }
      problem.append(solution);
      practice.append(problem);
    }
    article.append(practice);
  }

  function updatePracticeEntry() {
    const start = article.querySelector(".guide-practice-start");
    if (!start) return;
    const session = practiceState.session;
    start.textContent = session?.corrected ? "Ver última corrección" :
      session ? "Continuar práctica" : "Practicar sin calculadora";
  }

  function readChapter() {
    const topic = Number(picker.value);
    article.replaceChildren(element("h2", TOPIC_NAMES[topic]));
    article.append(element("p", GUIDE_FOUNDATIONS[topic - 1]));
    const startPractice = practiceButton("Practicar sin calculadora", openPractice, true);
    startPractice.classList.add("guide-practice-start");
    article.append(startPractice);
    updatePracticeEntry();
    const glossary = document.createElement("details");
    glossary.append(element("summary", "Siglas y conceptos del tema"));
    const definitions = document.createElement("dl");
    for (const [term, meaning] of GUIDE_TERMS[topic - 1]) {
      definitions.append(element("dt", term), element("dd", meaning));
    }
    glossary.append(definitions);
    article.append(glossary);
    const contents = document.createElement("ul");
    contents.className = "guide-contents";
    article.append(contents);
    if (GUIDE_EXERCISES[topic]) renderExercises(GUIDE_EXERCISES[topic], contents);
    for (const section of GUIDE_CHAPTERS[topic - 1]) {
      const heading = element("h3", section.title);
      heading.tabIndex = -1;
      const item = document.createElement("li");
      const jump = element("button", section.title);
      jump.className = "text-button";
      jump.type = "button";
      jump.addEventListener("click", () => heading.focus());
      item.append(jump);
      contents.append(item);
      article.append(heading, element("p", section.intro));
      for (const note of section.notes) {
        const point = document.createElement("section");
        point.className = "guide-point";
        point.id = "guide-" + note.id;
        const title = element("h4", note.title);
        const reference = element("small", note.id);
        title.prepend(reference);
        point.append(title);
        if (note.code) {
          const block = document.createElement("pre");
          block.append(element("code", note.code));
          point.append(block);
        }
        point.append(element("p", note.body));
        if (note.application) point.append(element("p", note.application));
        article.append(point);
      }
      for (const sample of section.walkthroughs || []) {
        const block = document.createElement("pre");
        block.append(element("code", sample.code));
        article.append(block, element("p", sample.note));
      }
    }
    article.append(element("h3", "Fuentes de consulta"));
    const sources = document.createElement("ul");
    for (const [name, url] of GUIDE_SOURCES[topic - 1]) {
      const link = element("a", name);
      link.href = url;
      const item = document.createElement("li");
      item.append(link);
      sources.append(item);
    }
    article.append(sources);
    view.scrollTop = 0;
  }

  for (const [topic, title] of Object.entries(TOPIC_NAMES)) {
    picker.add(new Option(topic + ". " + title, topic));
  }
  picker.addEventListener("change", readChapter);
  readChapter();
}

document.addEventListener("DOMContentLoaded", initializeCheatsheet);
