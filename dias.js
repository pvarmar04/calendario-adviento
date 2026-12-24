// Escribe aquí el contenido de cada día. Rellena solo el de mañana la noche antes:
// así ella no puede ver días futuros aunque mire el código de la página.
// imagen y audio son opcionales: un archivo dentro de esta carpeta o una URL.
//   imagen: "fotos/1.jpg"   (jpg, png, webp)
//   audio:  "audios/1.m4a"  (mp3 o m4a, como las notas de voz del móvil)
//   musica: "https://open.spotify.com/track/..." o "https://youtu.be/..." (enlace de compartir)
//   enlace: "https://..." + enlaceTexto: "Texto del botón" (se muestra como botón con enlace)
const DIAS = {
  1: {
    texto: "Se me ocurrió esta idea como detallito para hacerte y pues aquí estamos. Todos los días podrás entrar y mirar lo que te tengo preparado cada día (y no puedes hacer trampa, tengo los días preparados en el ordenador para que se suban a las 23:59 del día antes y no puestos ya :) )\n\nDicho esto, ojalá lo disfrutes y qué mejor forma de empezar que con la primera foto que tenemos juntos. Es la primera que me enviaste.",
    imagen: "fotos/dia1.jpg",
    audio: "",
  },
  2: {
    texto: "A ver si identificas esto:\n\n\"Estoy algo muerto pero antes de dormir pues quería decirlo. Me has hecho muy feliz, de verdad. Digamos que Enrique y Noe hicieron que esta opción, la de conocernos mejor, se viese muy lejos. Te lo dije, soy muy cabezón y por mucho que me dijesen ellos necesitaba oírlo de ti, por eso (entre más cosas como estar 1 semana entera comiéndome demasiado la cabeza) iba tan nervioso. En serio, me lo imaginé varias veces pero pensaba q era muy improbable y lo dejaba de lado. Bueno, pues acabó siendo lo contrario a lo que pensaba. En serio no sabes lo feliz q me he puesto y estoy como un niño chico ahora mismo. De verdad me hace mucha ilusión y ya solo creo q me falta decirte que gracias por arriesgarte conmigo y q ya estoy esperando al finde q viene para volverte a ver\"\n\nEl mensaje que te mandé el día del cumple de borracho, antes de irme a dormir, después del \"quiero arriesgarme\". Ya que estaba poniéndote primeras cosas, esto lo vi bonito para ponerlo ahora.",
    imagen: "",
    audio: "",
  },
  3: {
    texto: "Siguiendo la línea de tiempo, otra cosa así que me gusta recordar es mi cumple. Cuando quedamos también para comer en el King Sushi y llegaste tarde... Te lo dije y es verdad, estaba molesto y comiéndome un poco la cabeza, pero fue verte llegar con esa carita de tristeza y tu madre decirme que lo pasaste mal ya que llegaste tarde por su culpa, y todo lo molesto se transformó en ternura. La verdad que ese finde me encantó, y creo que por obvias razones (nuestro primer beso).",
    imagen: "fotos/Dia3.jpeg",
    audio: "",
  },
  4: {
    texto: "Y bueno, para recordar, ¿por qué no recordar Sevilla? Hablaré más extenso en otro día, pero por ahora, ¿por qué no recordar ese bus en el que nos pusimos a cantar varias canciones mientras terminábamos de llegar?",
    imagen: "",
    audio: "",
    musica: "https://youtu.be/aBSkvI0CkgU", // Milo J - Rara Vez (Prod. Taiu), canal TaiuVEVO
  },
  5: {
    texto: "Me he saltado varios días importantes, me da a mí, y sí que me gustaría hablarlos. Como el cumpleaños del borracho. Dios mío, qué semana, pero para los dos, ¿eh? Recuerdo que me dijiste que tú también estuviste comiéndote un poquito la cabeza, como yo. Y a los dos nos sorprendió que el otro nos respondiese tan tranquilo en WhatsApp JAJAJAJAJA, si hasta en eso ya nos parecíamos. Hicimos bien en hablarlo en persona.\n\nRecuerdo cómo Jose me invitó a su cumpleaños el día de antes y yo acepté con tal de distraerme y relajarme antes de hablar contigo. Claudia estuvo vigilándome y me prohibió coger más cervezas 2 horas antes de verte. Y bueno, el verte y evitar el tema nos lo sabemos. También cómo te reíste de mí por decirte que eres la chica de mis sueños y demás. Pero la verdad, me gustó. No sé por qué pensé que iba a ser incómodo, y resultó ser todo lo contrario. Riendo los dos y hablando el tema, nada más. Cuando fuimos los dos al cumple del borracho y estaba muy pegado a ti. Recuerdo que hasta pensé en pedirte perdón, pero te metiste al baño a hablar con Noe. Ese \"Pablo, we have to talk\"... Incluso cuando lo dijiste en inglés para que no sonase tan serio me cagué. Fuimos a las escaleras, y ahí me diste, creo yo, una de las mayores alegrías (después de decirme que sí a salir conmigo): el querer arriesgarte conmigo. Siempre que recuerdo ese día, automáticamente se me dibuja una sonrisa sin darme cuenta. Incluso escribiendo esto me ha pasado, así que imagínate.\n\nSe me ha quedado largo. Te pondría una foto o algo, pero no tengo nada así de ese día. El audio que le mandé a Javier se borró cuando le bloqueé. El día de mañana espero que lo compense.\n\nPero recuerda: eres mi sol, la persona que deslumbra con su propio brillo, y también el amor de mi vida y la chica de mis sueños.",
    imagen: "",
    audio: "",
  },
  6: {
    texto: "Este día no va a ser un gran texto. El día anterior no puse nada de fotos y dije que a ver si este lo compensaba. Se me ha ocurrido buscar alguna forma de tener los dos nuestras fotos en algún lado juntos. Mientras busco alguna forma en la que se vea guay, he creado una carpeta en Drive para tener nuestras fotos.",
    enlace: "https://drive.google.com/drive/folders/1uO2wVdX2qZJ86DoDqwTYrAl4ZO8q-onx?usp=sharing",
    enlaceTexto: "📁 Nuestras fotos",
  },
  7: {
    texto: "Estoy preparándote algo bastante guay, pero aún no está listo, vas a tener que esperar. Hoy estuve algo más creativo.\n\n" +
      "Nuestra primera navidad juntos está por llegar.\n" +
      "Una de las fechas con más felicidad\n" +
      "Ilusiones vuelan con libertad\n" +
      "En todas las casas se ven brotar\n\n" +
      "Para nosotros solo acaba de empezar\n" +
      "Esta la primera de muchas será\n" +
      "Para muchos años te tendrás que mentalizar\n" +
      "Pues de tu lado no me voy a separar\n\n" +
      "Al ser la primera quiero que sea especial\n" +
      "Eso no significa que las demás no lo serán\n" +
      "Esta solo moldeará\n" +
      "Cómo tendrán que ser las demás\n\n" +
      "Por eso mi amor aquí va mi propuesta\n" +
      "Buscar cada navidad alguna forma nueva\n" +
      "De mostrar cómo mi corazón por ti se acelera\n" +
      "Ya sea en forma de calendarios, fotos o poemas\n\n" +
      "Así que prepárate, que esto no ha hecho más que empezar,\n" +
      "Muchas navidades juntos nos quedan por celebrar.\n" +
      "Y en cada una de ellas te lo voy a recordar:\n" +
      "Que eres mi sol, y a tu lado es donde quiero estar.",
  },
  24: {
    texto: "Te dije en un día que estaba preparando algo grandecillo, verdad? Entra a esa página, escribe tu correo que te dije por whatsapp y pon el código que te llegue. Solo falta que lo rellenemos tu y yo. Te amo",
    enlace: "https://nuestra-galeria.pages.dev",
    enlaceTexto: "📸 Nuestra galería",
  },
};
