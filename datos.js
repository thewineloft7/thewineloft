/* =====================================================================
   THE WINE LOFT · TUS DATOS
   =====================================================================

   Este es el único archivo que tenés que tocar para cambiar la página.
   Se abre con el Bloc de notas (clic derecho > Abrir con > Bloc de notas).
   No le hagas doble clic: Windows intenta ejecutarlo y muestra un error.
   La guía completa está en LEEME.txt (vino junto con la página).

   REGLAS PARA NO ROMPER NADA
   1. Cambiá solo lo que está ENTRE COMILLAS "así".
   2. No borres las comillas, las comas del final ni las llaves { } [ ].
   3. Si un dato no lo tenés, dejalo vacío así: ""  (la página lo oculta).
   4. Para que una parte del texto salga en CURSIVA, ponela entre
      asteriscos: "Un club de vinos con *acento del Litoral.*"
   5. Si querés usar comillas dentro de un texto, usá estas: « »
   6. Guardá (Ctrl + G o Ctrl + S) y volvé a abrir index.html.

   Si algo se rompe, la página igual muestra los textos originales:
   mirá las comillas y las comas de lo último que cambiaste.
   ===================================================================== */

window.__BRAND__ = {

  /* ------------------------------------------------------------------
     1. CONTACTO
     ------------------------------------------------------------------ */

  nombre: "The Wine Loft",
  ciudad: "Paraná, Entre Ríos",

  // WhatsApp: SOLO NÚMEROS, con 549 + característica sin el 0 + número sin el 15.
  // Ejemplo para Paraná (343): "5493434123456"
  whatsapp: "5493435058743",

  // Cobro por transferencia (sin comisión): al terminar el pedido, la
  // página muestra el alias y el titular, con un botón para copiar el alias.
  // Vacío ("") = no se muestra.
  aliasMP: "Wineloft26.pesos",
  titularMP: "Tomás Canepa",

  instagram: "thewineloft_", // Solo el usuario, sin @. Ejemplo: "thewineloft"
  email: "",                       // Ejemplo: "hola@thewineloft.com.ar"

  // Avisos a tu mail: cada perfil nuevo, cada cambio de «no quiero
  // recibir» y una copia de cada pedido. Pegá acá la clave («Access Key»)
  // que te da web3forms.com (gratis). Vacío ("") = no se manda nada.
  claveAvisos: "260ba19a-3efc-46b5-a004-e71ac44dac0e",

  // Planilla del club (Google, gratis): cada perfil y cada pedido quedan
  // anotados en tu planilla. Vos tildás «Pagado» y la caja le suma al
  // socio en su perfil, en cualquier celular. Pegá acá el link que termina
  // en /exec (pasos en planilla/LEEME-planilla.txt). Vacío ("") = el perfil
  // queda guardado solo en el celular de cada cliente, como hasta ahora.
  planilla: "https://script.google.com/macros/s/AKfycbyYiqZfv8KTgY9lO6SekFLVnjvkFMBsiaP5th9v5Z8QTZunShEPu2L2_8BvkF33X3uUDQ/exec",

  // Franja rosa de arriba de todo. Vacío ("") = no se muestra.
  aviso: "",

  /* ------------------------------------------------------------------
     2. EL MES
     Las reservas de las cajas están abiertas todo el mes, hasta el día
     de cierre. Lo que se reserva hoy es la caja del mes en que cierra:
     hasta el 6 de noviembre se reserva la caja de noviembre; desde el 7,
     ya la de diciembre. El mes de la caja («Noviembre 2026») se
     calcula solo: no hace falta cambiarlo.
     ------------------------------------------------------------------ */

  cierreReservas: "6",      // día del mes en que cierran las reservas

  // Cómo se lee la regla del club en toda la página.
  reservas: "hasta el 6",   // hasta qué día se reserva la caja
  pago: "hasta el 6",       // hasta qué día se puede pagar
  entregas: "7 al 10",      // días de entrega

  // Después de entregar las cajas del mes: aparece el aviso «Ya entregamos
  // las cajas de…» y se reserva la caja del mes siguiente con descuento
  // (sello en la foto). Si la caja todavía no tiene vinos cargados, se ve
  // el «?»; cuando cargás los vinos y la foto nueva, se muestran.
  // "si" = activado. "" = las cajas se ven normales, sin descuento.
  proximaCaja: "si",
  descuentoProxima: "",   // % de descuento para la caja del mes siguiente ("" = sin descuento)

  // Cada cuántas cajas del mes llega el regalo sorpresa.
  regaloCada: "5",

  /* ------------------------------------------------------------------
     3. COMBOS Y VINOS
     tipo: "caja" = se reserva hasta el 6 de cada mes y suma para el regalo.
           "duo"  = se pide cualquier día del mes.
     precio: sin puntos ni signo $.
     agotado: "si" = se sigue mostrando, marcado «Sold out», sin opción
           de compra. "" = a la venta.
     foto: una foto de la carpeta assets/img (vacío = espacio marcado
           «IMAGEN AQUÍ»). Las fotos se ven siempre completas.
     linkPago: el link de pago de Mercado Pago de ese combo (opcional).
     Cada vino: nombre, varietal (con año), región, nota a mano y foto
     de la botella (la que aparece al pasar el mouse en los dúos).
     ------------------------------------------------------------------ */

  combos: [
    {
      id: "reserva",
      nombre: "Caja Reserva",
      tipo: "caja",
      precio: "70000",
      botellas: "4",
      descripcion: "Cuatro vinos con más guarda y más historia.",
      destacado: "La más pedida",
      agotado: "",
      agotadoTexto: "Esta caja ya no se vende. La dejamos acá para que conozcas lo que trajo.",
      foto: "caja-reserva-diciembre.webp",
      fotoTexto: "Caja Reserva de diciembre: 13 Clés Reserva Cabernet Franc y CaliVista Blend, más dos botellas sorpresa",
      linkPago: "",
      vinos: [
        { nombre: "13 Clés Reserva", varietal: "Cabernet Franc", region: "", nota: "", foto: "" },
        { nombre: "CaliVista", varietal: "Blend", region: "Mendoza", nota: "", foto: "" }
      ]
    },
    {
      id: "clasica",
      nombre: "Caja Clásica",
      tipo: "caja",
      precio: "55000",
      botellas: "4",
      descripcion: "Cuatro vinos para todos los días, bien elegidos.",
      destacado: "",
      agotado: "",
      foto: "caja-clasica-diciembre.webp",
      fotoTexto: "Caja Clásica de diciembre: Goyenechea Centenario Reserva Malbec y 13 Clés Reserva Bonarda, más dos botellas sorpresa",
      linkPago: "",
      vinos: [
        { nombre: "Goyenechea Centenario Reserva", varietal: "Malbec", region: "", nota: "", foto: "" },
        { nombre: "13 Clés Reserva", varietal: "Bonarda", region: "", nota: "", foto: "" }
      ]
    },
    {
      id: "duo-reserva",
      nombre: "Combo Autor",
      tipo: "duo",
      precio: "25000",
      botellas: "2",
      descripcion: "Dos vinos para una ocasión que lo merece.",
      destacado: "",
      agotado: "",
      foto: "duo-reserva-cielo.webp",
      fotoTexto: "Marioneta Malbec y 13 Clés Malbec",
      linkPago: "",
      vinos: [
        { nombre: "Marioneta", varietal: "Malbec", region: "Mendoza", nota: "Pide pizza casera.", foto: "v-marioneta-recorte.webp" },
        { nombre: "13 Clés", varietal: "Malbec", region: "Argentina", nota: "Guardalo para el domingo.", foto: "v-13cles-recorte.webp" }
      ]
    },
    {
      id: "duo-clasico",
      nombre: "Combo Origen",
      tipo: "duo",
      precio: "18500",
      botellas: "2",
      descripcion: "Dos vinos para la cena de esta noche.",
      destacado: "",
      agotado: "",
      foto: "duo-clasico-cielo.webp",
      fotoTexto: "Tepeyac Reserva Malbec y Criolla Argentina Tinta",
      linkPago: "",
      vinos: [
        { nombre: "Tepeyac Reserva", varietal: "Malbec", region: "Mendoza", nota: "Para el asado del sábado.", foto: "v-tepeyac-recorte.webp" },
        { nombre: "Criolla Argentina", varietal: "Tinta · Bodega Niven 2025", region: "Mendoza", nota: "Con algo para picar.", foto: "v-criolla-recorte.webp" }
      ]
    }
  ],

  // Lo que la gente puede pedir que NO le toque en las sorpresas.
  preferencias: ["Sin blancos", "Sin rosados", "Sin espumantes"],

  // Zonas de entrega (aparecen en el formulario del pedido).
  zonas: ["Paraná", "Alrededores de Paraná", "Interior de Entre Ríos"],

  // Adicionales que se ofrecen en el último paso del pedido.
  // precio: sin puntos ni $. Vacío ("") = dice «precio a confirmar».
  adicionales: {
    charcuteria: { nombre: "Charcutería", detalle: "Salame y queso", precio: "" },
    cristaleria: { nombre: "Cristalería", detalle: "Una copa de cristal", precio: "" },
    regalo: {
      nombre: "Para regalo",
      detalle: "Lo enviamos a donde nos indiques, con una carta de feliz cumpleaños. Incluye charcutería o cristalería, el que elijas (o los dos: el segundo se suma aparte).",
      precio: ""
    }
  },

  /* ------------------------------------------------------------------
     3 B. POR ENCARGUE · «¿Te gustó un vino de una caja anterior?»
     Los vinos que traemos a pedido, por unidad o por caja de 6. Cada uno
     va entre llaves { }, separado del siguiente por una coma.
     tipo: "tinto", "blanco" o "rosado" (arma los filtros).
     estuvo: en qué caja estuvo (sale a mano: «estuvo en la Reserva de octubre»).
     precio: una botella, sin puntos ni $. Vacío ("") = dice «Consultar
             disponibilidad» y el botón «Consultar» abre WhatsApp.
     precio6: cada botella llevando la caja de 6 (el total de la caja se
              calcula solo). Vacío = el mismo precio que una botella.
     foto: la botella en assets/img (vacío = una botella dibujada).
     Para sacar un vino, borrá su renglón. Lista vacía = se ve el cartel
     «Próximamente» (sus textos están en la parte 6, «Por encargue»).
     ------------------------------------------------------------------ */

  encargue: [
    { nombre: "Chañarmuyo", varietal: "Malbec 2022", region: "La Rioja", tipo: "tinto", estuvo: "la Reserva de octubre", precio: "13700", precio6: "12700", foto: "enc-chanarmuyo-foto.webp" },
    { nombre: "Tükma Reserva", varietal: "Cabernet Sauvignon 2022", region: "Salta", tipo: "tinto", estuvo: "la Reserva de octubre", precio: "18000", precio6: "17000", foto: "enc-tukma-cs.webp" },
    { nombre: "CaliVista", varietal: "Pinot Noir", region: "Mendoza", tipo: "tinto", estuvo: "la Reserva de octubre", precio: "18000", precio6: "17000", foto: "enc-calivista-pn.webp" },
    { nombre: "Corazón Valiente", varietal: "Chardonnay", region: "", tipo: "blanco", estuvo: "la Reserva de octubre", precio: "", precio6: "", foto: "enc-cv-chardonnay.webp" },
    { nombre: "Mi Terruño Limited Reserve", varietal: "Petit Verdot 2018", region: "Mendoza", tipo: "tinto", estuvo: "la Reserva de noviembre", precio: "", precio6: "", foto: "enc-mi-terruno.webp" },
    { nombre: "Coordenada", varietal: "Cabernet Sauvignon", region: "", tipo: "tinto", estuvo: "la Reserva de noviembre", precio: "17000", precio6: "16000", foto: "enc-coordenada.webp" },
    { nombre: "Corazón Valiente", varietal: "Traminer", region: "", tipo: "blanco", estuvo: "la Reserva de noviembre", precio: "17000", precio6: "16000", foto: "enc-cv-traminer.webp" },
    { nombre: "Tükma Reserva", varietal: "Tannat", region: "Salta", tipo: "tinto", estuvo: "la Reserva de noviembre", precio: "18000", precio6: "17000", foto: "enc-tukma-tannat.webp" },
    { nombre: "Pala Corazón", varietal: "Malbec", region: "Mendoza", tipo: "tinto", estuvo: "la Clásica de noviembre", precio: "16000", precio6: "15000", foto: "enc-pala-corazon.webp" },
    { nombre: "Abismal Destino", varietal: "Malbec", region: "Valle de Uco", tipo: "tinto", estuvo: "la Clásica de noviembre", precio: "15500", precio6: "14500", foto: "enc-abismal.webp" },
    { nombre: "Gata Flora Reserva", varietal: "Torrontés", region: "Cafayate, Salta", tipo: "blanco", estuvo: "la Clásica de noviembre", precio: "16000", precio6: "15000", foto: "enc-gata-flora.webp" },
    { nombre: "Aquí Estamos Todos Locos", varietal: "Garnacha Negra", region: "Mendoza", tipo: "tinto", estuvo: "la Clásica de noviembre", precio: "", precio6: "", foto: "enc-garnacha.webp" }
  ],

  /* ------------------------------------------------------------------
     3 B bis. INDIVIDUALES EN STOCK («En stock, para hoy»)
     Las botellas que tienen en el loft, con entrega en el día. Mismo
     formato que «encargue» (sin «estuvo»). Lista vacía = la sección
     no se ve (ni su foto en «Elegí cómo pedir» ni su botón en el menú).
     ------------------------------------------------------------------ */

  stock: [
    // { nombre: "Nombre del vino", varietal: "Malbec", region: "Mendoza", tipo: "tinto", precio: "15000", precio6: "14000", foto: "" },
  ],

  /* ------------------------------------------------------------------
     3 C. ESPUMANTES DESTACADOS (por encargue)
     Se venden por botella o por caja de 6 del mismo espumante.
     precio: una botella. precio6: cada botella llevando la caja de 6
     (el total de la caja se calcula solo). Sin puntos ni $.
     caja: cuántas botellas trae la caja, si no son 6 (ej.: caja: "3").
     foto: la botella recortada, sin fondo, en assets/img.
     Para sacar uno, borrá su línea. Lista vacía = la sección no se ve.
     ------------------------------------------------------------------ */

  espumantes: [
    { nombre: "Las Perdices Champenoise Joven Extra Brut", precio: "10500", precio6: "9500", foto: "esp-las-perdices.webp" },
    { nombre: "Keo Extra Brut 100% Pinot Noir", precio: "20600", precio6: "19600", foto: "esp-keo.webp" },
    { nombre: "Chañarmuyo Champenoise Brut Nature", precio: "26300", precio6: "25300", foto: "esp-chanarmuyo.webp" },
    { nombre: "Las Perdices Nuit Brut Nature", precio: "36000", precio6: "35000", caja: "3", foto: "esp-las-perdices-nuit.webp" },
    { nombre: "Chañarmuyo Champenoise Extra Brut Rosé", precio: "25000", precio6: "24000", foto: "esp-chamas-honnorat-rose.webp" },
    { nombre: "Criolla Argentina Pet Nat", precio: "15100", precio6: "14100", foto: "esp-criolla-petnat.webp" },
  ],

  /* ------------------------------------------------------------------
     3 D. BODEGAS CON LAS QUE TRABAJAMOS (la franja de logos que se desliza)
     logo: el logo en assets/img/bodegas, en color crema y sin fondo.
     mes: "si" = abajo del logo dice «este mes». Lista vacía = no se ve.
     ------------------------------------------------------------------ */

  bodegas: [
    { nombre: "Chañarmuyo", logo: "chanarmuyo.webp", mes: "" },
    { nombre: "Casa Tükma", logo: "tukma.webp", mes: "" },
    { nombre: "Gata Flora", logo: "gata-flora.webp", mes: "" },
    { nombre: "Familia Goyenechea", logo: "goyenechea.webp", mes: "" },
    { nombre: "Bodega Niven", logo: "niven.webp", mes: "" },
    { nombre: "Viña Las Perdices", logo: "las-perdices.webp", mes: "" },
    { nombre: "Mi Terruño", logo: "mi-terruno.webp", mes: "" },
    { nombre: "Marioneta", logo: "marioneta.webp", mes: "" },
    { nombre: "La Íride", logo: "la-iride.webp", mes: "" },
    { nombre: "13 Clés", logo: "13-cles.webp", mes: "" },
    { nombre: "CaliVista", logo: "calivista.webp", mes: "" }
  ],

  /* ------------------------------------------------------------------
     4. FOTOS DE LA PÁGINA
     Vacío ("") = se ve el espacio marcado «IMAGEN AQUÍ» con lo que
     conviene fotografiar. Cuando tengas la foto, copiala en assets/img
     y escribí su nombre. Las fotos se ven siempre completas.
     ------------------------------------------------------------------ */

  fotos: {
    // Portada: foto de fondo detrás del título, con una capa azul noche
    // encima para que se lea bien (ideal: foto horizontal, de paisaje)
    portada: "portada-vinedo.webp",
    portadaTexto: "Viñedo al atardecer, con las hileras de vides hacia el horizonte",

    // «Vinos por estación»: una foto por estación (ideal: verticales)
    est1: "est-verano-uvas.webp",
    est1Texto: "Verano: racimo de uvas blancas en una vid vieja, al sol de la tarde",
    est2: "est-otono-uvas.webp",
    est2Texto: "Otoño: hojas rojas y doradas en el viñedo",
    est3: "est-invierno-uvas.webp",
    est3Texto: "Invierno: una mano junto a un racimo de uvas tintas",
    est4: "est-primavera-uvas.webp",
    est4Texto: "Primavera: racimo de uvas que empiezan a tomar color",

    // Bloque «Este mes, que el vino lo elija otro.»: foto de fondo detrás
    // del título, con capa azul noche (puede recortar los bordes)
    momento: "momento-duos-fondo.webp",
    momentoTexto: "Los vinos de los dúos de octubre sobre la mesa del loft: Tepeyac, 13 Clés, Criolla Argentina y Marioneta",

    // Bloque «Regalá un mes de vino» (ideal: vertical)
    regalo: "regalo-loft.webp",
    regaloTexto: "Una botella con la faja de cuero azul de The Wine Loft"
  },

  /* ------------------------------------------------------------------
     5. MENSAJES DE WHATSAPP
     {combo}, {mes}, {total}, {sorpresas}, {adicionales}, {regalo},
     {direccion}, {nombre}, {telefono} y {proximoMes} se completan solos. \n = salto de línea.
     pedido = un solo combo. pedidoVarios = cuando suman más de un combo
     distinto ({detalle} es la lista de combos, uno por renglón).
     botellas = el pedido del carrito (vinos por encargue, en stock y
     espumantes), sin cajas ni dúos ({detalle} = una botella o caja por renglón).
     disponibilidad = el botón «Consultar» de un vino sin precio ({formato} =
     «por botella» o «caja de 6», según lo que eligió).
     ------------------------------------------------------------------ */

  mensajes: {
    pedido: "Hola! Quiero pedir la {combo} de {mes} ({total}).\nSorpresas: {sorpresas}.\nAdicionales: {adicionales}.{regalo}\nMis datos: {direccion}.\nNombre: {nombre} · WhatsApp: {telefono}",
    pedidoVarios: "Hola! Quiero hacer este pedido de {mes} ({total}):\n{detalle}\nNombre: {nombre} · WhatsApp: {telefono}",
    avisame: "Hola! Quiero que me avisen cuando abran las reservas de la caja de {proximoMes}. Me interesa la {combo}.",
    consulta: "Hola! Quiero saber más sobre The Wine Loft.",
    encargue: "Hola! Quiero encargar {vino}. ¿Me confirman el precio y cuándo lo tienen?",
    encargueConsulta: "Hola! Quiero consultar por un vino por encargue.",
    espumante: "Hola! Quiero comprar {cantidad} de {vino} ({total}). ¿Me confirman la entrega?",
    botellas: "Hola! Quiero hacer este pedido ({total}):\n{detalle}\nEntrega: {direccion}.\nNombre: {nombre} · WhatsApp: {telefono}",
    disponibilidad: "Hola! Quiero consultar la disponibilidad de {vino} ({formato})."
  },

  /* ------------------------------------------------------------------
     6. TEXTOS DE LA PÁGINA (de arriba hacia abajo)
     ------------------------------------------------------------------ */

  textos: {
    // Portada
    portadaTitulo: "Un club de vinos con *acento del Litoral.*",

    // El club: la caja del mes
    cajaEtiqueta: "El club · La caja del mes",
    cajaTitulo: "Cuatro vinos, *dos sorpresas.*",
    cajaTexto: "Cada mes elegimos cuatro vinos por vos y te los llevamos a casa. Dos tintos te los contamos de antemano; los otros dos llegan como sorpresa.",
    cajaNota: "Si no querés blancos, rosados o espumantes, lo marcás al reservar y no te tocan.",

    // La regla del club (franja clara con los números grandes)
    reglaEtiqueta: "La regla del club",
    reglaReserva: "Reservás hasta el",
    reglaPago: "pagás hasta el",
    reglaJunto: "Reservás y pagás hasta el",   // cuando reserva y pago cierran el mismo día
    reglaTitulo: "Reservás y pagás hasta el 6.",
    reglaTexto: "Reservás tu caja cuando quieras, hasta el 6 de cada mes, y la pagás con Mercado Pago hasta ese mismo día. Del 7 al 10 te la llevamos a casa.",

    // Dúos
    duosEtiqueta: "Diarios · sin reserva",
    duosTitulo: "Dúos para *hoy.*",
    duosTexto: "Dos vinos elegidos por nosotros, para pedir cualquier día del mes. Los tenemos en el loft: te los llevamos en el día.",
    duosAclaracion: "Los dúos van por fuera del club: no tienen fechas de reserva ni sorpresas, y no suman para el regalo sorpresa. Los pedís cualquier día del mes.",

    // Espumantes destacados (parte 3 C)
    espumantesEtiqueta: "Por encargue · selección de la casa",
    espumantesTitulo: "Espumantes *destacados.*",
    espumantesNota: "Por botella o por caja del mismo espumante: llevando la caja, cada botella sale menos. Te confirmamos la demora por WhatsApp.",

    // Por encargue (el catálogo de vinos a pedido, parte 3 B).
    // En compu va al final de la página; en el celular, después de los Dúos.
    // Mientras no cargues vinos se ve el cartel «Próximamente» con
    // encargueVacio (el texto grande) y encargueVacioNota (la frase a mano).
    encargueEtiqueta: "Por encargue · sin stock",
    encargueTitulo: "¿Te gustó un vino de *una caja anterior?*",
    encargueTexto: "Lo pedimos para vos, por unidad o por caja de 6. Te confirmamos la demora por WhatsApp antes de cobrarte.",
    encargueNota: "Vinos de las cajas de octubre y noviembre que todavía se consiguen.",
    encarguePronto: "Próximamente",
    encargueVacio: "Botellas *Magnum* y vinos especiales que traemos a pedido. Muy pronto vas a poder elegirlos acá.",
    encargueVacioNota: "¿buscás una botella en particular? preguntanos",

    // En stock (parte 3 B bis): botellas sueltas con entrega en el día
    stockEtiqueta: "Individuales · con stock",
    stockTitulo: "En stock, *para hoy.*",
    stockTexto: "Las botellas que tenemos en el loft, por botella o por caja. Llevando la caja, cada botella sale menos.",

    // Bodegas (parte 3 D)
    bodegasEtiqueta: "En nuestras cajas y dúos",
    bodegasTitulo: "Bodegas con las que *trabajamos.*",

        // Vinos por estación. texto = cómo son los vinos de esa época;
    // uvas = las variedades de ejemplo, separadas por coma o por «y».
    estacionesTitulo: "Vinos por *estación.*",
    estacionesTexto: "Qué uvas acompañan mejor cada época del año.",
    estaciones: [
      { nombre: "Verano", meses: "Diciembre a febrero",
        texto: "Acidez alta, poco cuerpo y bien fríos. Con el calor, lo que pide el cuerpo es refrescarse.",
        uvas: "Chardonnay sin barrica y Criolla Chica" },
      { nombre: "Otoño", meses: "Marzo a mayo",
        texto: "Cuerpo medio, frutados y con taninos amables, para pastas, carnes al horno y hongos.",
        uvas: "Malbec y Pinot Noir" },
      { nombre: "Invierno", meses: "Junio a agosto",
        texto: "Cuerpo pleno, taninos firmes y crianza en madera, a la altura del locro, los guisos y el cordero.",
        uvas: "Cabernet Sauvignon y Tannat" },
      { nombre: "Primavera", meses: "Septiembre a noviembre",
        texto: "Frescos, aromáticos y livianos, para una cocina más verde y ligera que no canse el paladar.",
        uvas: "Torrontés y Sauvignon Blanc" }
    ],

    // «Este mes, que el vino lo elija otro.»
    momentoTitulo: "Este mes, que el vino *lo elija otro.*",

    // Regalá (bloque de regalo)
    regaloTitulo: "Regalá un mes de *vino.*",
    regaloTexto: "Elegí tu caja o tu dúo y marcá «Para regalo» al pedirlo. Lo enviamos a donde nos indiques, con una carta de feliz cumpleaños y charcutería o cristalería incluida (o las dos).",
    regaloNota: "mejor que otra corbata",

    // Tu perfil en el club (en «Cómo funciona»: el regalo sorpresa).
    // En el celular se ve en «Mi perfil». clubTextoPerfil es el texto
    // que ve quien ya tiene perfil.
    // Si cambiás regaloCada, cambiá también «cinco» y «la quinta».
    clubEtiqueta: "Tu perfil en el club",
    clubTitulo: "Cada caja *suma.*",
    clubTexto: "Creá tu perfil y seguí tus cajas del mes. Al completar cinco, te llevamos un regalo sorpresa junto con la quinta.",
    clubTextoPerfil: "Seguí acá tus cajas del mes. Al completar cinco, te llevamos un regalo sorpresa junto con la quinta.",
    clubNota: "no te vamos a decir qué es",

    // Preguntas frecuentes (pregunta y respuesta)
    preguntasTitulo: "Preguntas *frecuentes.*",
    preguntasNota: "y si no está acá, escribinos",
    preguntas: [
      { p: "¿Cuándo reservo la caja del mes?", r: "Cuando quieras, hasta el 6 de cada mes, y la pagás con Mercado Pago hasta ese mismo día. Te la llevamos del 7 al 10. Si reservás después del 6, es para la caja del mes siguiente." },
      { p: "¿Y los dúos?", r: "Los dúos van por fuera del club: no tienen fechas de reserva, los pedís cualquier día del mes. Son dos vinos elegidos por nosotros y cambian todos los meses." },
      { p: "¿A dónde envían?", r: "A Paraná y alrededores, y al interior de Entre Ríos. Al cargar tu dirección te confirmamos el costo de envío." },
      { p: "¿Puedo elegir qué no me toque?", r: "Sí. Al reservar marcás si no querés blancos, rosados o espumantes, y armamos tus dos sorpresas con eso en cuenta." },
      { p: "¿Cómo funciona el regalo sorpresa del club?", r: "Cada caja del mes que recibís suma una marca en tu perfil. Con la quinta, llega el regalo sorpresa." },
      { p: "¿Puedo regalar una caja?", r: "Sí. Al pedir, marcá «Para regalo»: lo enviamos a donde nos indiques, con una carta de feliz cumpleaños, e incluye charcutería (salame y queso) o cristalería (una copa de cristal), el que elijas. Si querés los dos, el segundo se suma como adicional." },
      { p: "¿Qué adicionales puedo sumar?", r: "Charcutería (salame y queso) y cristalería (una copa de cristal). Los elegís en el último paso del pedido, antes de confirmar." }
    ],

    // Pie
    pieTitulo: "Un club de vinos con acento del Litoral.",
    pieTexto: "Cada mes elegimos cuatro vinos por vos y te los llevamos a casa. Sin catálogo infinito y sin palabras que intimidan.",

    // Pedido (paso «¿Dónde te la llevamos?»)
    envioTexto: "Enviamos a Paraná, alrededores y el interior de Entre Ríos."
  }
};
