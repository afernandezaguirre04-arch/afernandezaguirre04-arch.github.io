// --- Bancos de Preguntas (Organizados por Tema) ---
        
//--- TEMA 1 ---
var questions_easy = {
    'tema1': [
        {
            question: 'Según el Principio de Legalidad, ¿qué pueden hacer los ciudadanos?',
            answers: [
                { text: 'Solo lo que la Administración les ordene.', correct: false },
                { text: 'Todo lo que la ley no prohíba.', correct: true },
                { text: 'Solo lo que la ley permite expresamente.', correct: false },
                { text: 'Todo lo que sus vecinos les permitan.', correct: false }
            ],
            explanation: 'Esto se conoce como el "principio de vinculación negativa" o "principio general de libertad". Según los apuntes, este principio se aplica a los ciudadanos y es opuesto al de la Administración. Significa que los ciudadanos son libres de hacer todo aquello que la ley no prohíba expresamente. Un ejemplo claro que se da en los apuntes es "nadar en un lago" o "montar en bicicleta".'
        },
        {
            question: '¿Cómo se llama el principio que dice que los poderes públicos "solo pueden hacer aquello que la ley les permite expresamente"?',
            answers: [
                { text: 'Principio de vinculación negativa.', correct: false },
                { text: 'Principio de oportunidad.', correct: false },
                { text: 'Principio de vinculación positiva.', correct: true },
                { text: 'Principio general de libertad.', correct: false }
            ],
            explanation: 'Este es el "Principio de vinculación positiva", que opera para los poderes públicos. Los apuntes señalan que la Administración no tiene una libertad originaria como el ciudadano, sino que necesita una habilitación legal previa para actuar. La ley le confiere funciones y competencias, y solo dentro de ese marco puede ejercer su poder. Si actúa fuera de él, su actuación es nula.'
        },
        {
            question: '¿Qué es una potestad administrativa?',
            answers: [
                { text: 'El poder jurídico unilateral de la Administración.', correct: true },
                { text: 'Un acuerdo entre dos ciudadanos.', correct: false },
                { text: 'Un derecho fundamental de los ciudadanos.', correct: false },
                { text: 'Una ley aprobada por el Congreso.', correct: false }
            ],
            explanation: 'Las potestades administrativas, según los apuntes, se definen como el "poder jurídico unilateral" del que disponen las Administraciones para ejercer sus competencias. Ejemplos de esto son la potestad de expropiar, de sancionar o de dictar reglamentos. Este poder siempre debe ejercerse sometido al derecho y está sujeto a control judicial, no es un poder absoluto.'
        },
        {
            question: 'Si la ley determina "exhaustivamente" las condiciones de su ejercicio, ¿cómo se llama la potestad?',
            answers: [
                { text: 'Potestad Discrecional', correct: false },
                { text: 'Potestad Sancionadora', correct: false },
                { text: 'Potestad Arbitraria', correct: false },
                { text: 'Potestad Reglada', correct: true }
            ],
            explanation: 'Es una "potestad reglada". En este caso, como indican los apuntes, la ley es tan detallada que "determina exhaustivamente las condiciones de su ejercicio". La Administración no tiene margen de elección; simplemente se limita a "cumplir lo que la ley dispone". En estos casos, solo hay "una solución justa" para el caso concreto. Es un automatismo legal.'
        },
        {
            question: 'Cuando la Administración puede optar "entre diversas soluciones posibles, todas igualmente válidas", ejerce una...',
            answers: [
                { text: 'Actuación ilegal', correct: false },
                { text: 'Potestad Discrecional', correct: true },
                { text: 'Potestad Reglada', correct: false },
                { text: 'Vinculación negativa', correct: false }
            ],
            explanation: 'Ejerce una "potestad discrecional". Los apuntes la definen como aquella donde la ley da un margen a la Administración para que "opte entre diversas soluciones posibles, todas igualmente válidas y justas". El legislador le da esta potestad para que pueda adaptarse mejor a las circunstancias del caso y satisfacer el interés general, eligiendo la solución más oportuna.'
        },
        {
            question: 'Para imponer una multa (actuación desfavorable), ¿qué necesita la Administración?',
            answers: [
                { text: 'Una ley previa habilitante.', correct: true },
                { text: 'Simplemente decidirlo ese día.', correct: false },
                { text: 'El permiso del ciudadano.', correct: false },
                { text: 'No necesita nada, es libre.', correct: false }
            ],
            explanation: 'Poner una multa es una "actuación desfavorable o restrictiva de derechos". En estos casos, como señalan los apuntes, la aplicación del principio de legalidad es de "rigurosa exigencia". Esto significa que la Administración "sólo puede actuar cuando existe una ley previa habilitante". No puede sancionar si una ley no le da expresamente ese poder.'
        },
        {
            question: 'Una potestad discrecional permite a la Administración actuar de forma...',
            answers: [
                { text: 'Arbitraria y sin justificación.', correct: false },
                { text: 'Contraria a la ley.', correct: false },
                { text: 'Adaptada al interés general, pero siempre motivada.', correct: true },
                { text: 'Solo como dicen los ciudadanos.', correct: false }
            ],
            explanation: 'La potestad discrecional se da para satisfacer "del mejor modo el interés general". Es crucial entender, como dicen los apuntes, que "no permite una actuación arbitraria". Precisamente para evitar la arbitrariedad y permitir el control judicial, "se exige que los actos administrativos dictados en ejercicio de potestades discrecionales sean motivados".'
        },
        {
            question: 'La figura del "procedimiento administrativo" es una...',
            answers: [
                { text: 'Opción voluntaria para la Administración.', correct: false },
                { text: 'Una molestia innecesaria para el ciudadano.', correct: false },
                { text: 'Algo que solo se usa en los juicios.', correct: false },
                { text: 'Una garantía para el ciudadano y la objetividad.', correct: true }
            ],
            explanation: 'La Constitución exige que la ley regule el "procedimiento a través del cual deban producirse los actos administrativos". Los apuntes indican que se considera la "máxima garantía de la eficaz y objetiva satisfacción de los intereses públicos" y también de la "protección de los derechos e intereses de los ciudadanos". Por tanto, es un requisito de validez.'
        },
        {
            question: '¿Cuál es el principio opuesto al de "vinculación positiva"?',
            answers: [
                { text: 'El de potestad reglada.', correct: false },
                { text: 'El de vinculación negativa (el de los ciudadanos).', correct: true },
                { text: 'El de potestad discrecional.', correct: false },
                { text: 'El de procedimiento administrativo.', correct: false }
            ],
            explanation: 'La vinculación positiva (la Administración solo hace lo que la ley permite) se opone a la vinculación negativa (el ciudadano hace todo lo que la ley no prohíbe). Uno es un principio de habilitación y límite para el poder público, el otro es un principio de libertad para el ciudadano, como se explica en los apuntes.'
        },
        {
            question: 'Para una "actuación favorable" (ej. una obra pública), ¿la Administración requiere "siempre" una ley habilitante previa?',
            answers: [
                { text: 'Solo si la obra es muy cara.', correct: false },
                { text: 'Nunca, la Administración construye lo que quiere.', correct: false },
                { text: 'Sí, siempre, igual que para una multa.', correct: false },
                { text: 'No, en este ámbito es más flexible y no siempre la requiere.', correct: true }
            ],
            explanation: 'Los apuntes explican que la vinculación positiva es un postulado teórico que se matiza en la práctica. Para "actuaciones favorables o ampliatorias de derechos" (como obras públicas o subvenciones), la Administración "no requiere de una ley habilitante previa" con el mismo rigor que para una sanción, aunque sí debe respetar otras leyes (como la de Presupuestos).'
        },
        {
            question: '¿Cómo se denomina el principio que rige para los ciudadanos?',
            answers: [
                { text: 'Principio de vinculación positiva.', correct: false },
                { text: 'Principio de vinculación negativa o general de libertad.', correct: true },
                { text: 'Principio de potestad reglada.', correct: false },
                { text: 'Principio de potestad discrecional.', correct: false }
            ],
            explanation: 'Es el principio de vinculación negativa. Los apuntes también lo llaman "Principio general de libertad". Significa que los ciudadanos son libres de hacer "todo aquello que la ley no prohíba", como "nadar en un lago" o "montar en bicicleta".'
        },
        {
            question: '¿Puede la Administración renunciar a la regulación imperativa de las leyes administrativas?',
            answers: [
                { text: 'No, no le está permitido renunciar a ella.', correct: true },
                { text: 'Sí, si es más favorable para el ciudadano.', correct: false },
                { text: 'Solo si lo autoriza un juez.', correct: false },
                { text: 'Sí, siempre tiene autodeterminación.', correct: false }
            ],
            explanation: 'Los apuntes son claros: "Las leyes administrativas contienen una regulación imperativa de la conducta de la Administración Pública, a la que no le está permitido renunciar, ni sustituir por otra más favorable". La Administración está estrictamente sujeta a la ley y carece de autodeterminación.'
        },
        {
            question: 'La ley habilita a la Administración y le confiere...',
            answers: [
                { text: 'Fines y competencias.', correct: true },
                { text: 'Libertad absoluta.', correct: false },
                { text: 'Solo fines, no competencias.', correct: false },
                { text: 'Solo competencias, no fines.', correct: false }
            ],
            explanation: 'Los apuntes indican que "la ley habilita a la Administración y le confiere funciones y competencias". Es fundamental entender que "al margen de las cuales carece de todo poder jurídico". Esto es la esencia de la vinculación positiva que rige para la Administración.'
        },
        {
            question: 'La Constitución establece que la ley debe regular el procedimiento para...',
            answers: [
                { text: 'Aumentar las potestades discrecionales.', correct: false },
                { text: 'Eliminar las potestades regladas.', correct: false },
                { text: 'Limitar los derechos de los ciudadanos.', correct: false },
                { text: 'Producir actos administrativos como garantía.', correct: true }
            ],
            explanation: 'Los apuntes señalan que la Constitución prevé "la necesidad de que la ley regule el procedimiento a través del cual deban producirse los actos administrativos". Esto no es un mero trámite, sino una "máxima garantía" para la objetividad y para la protección de los derechos de los ciudadanos.'
        },
        {
            question: 'En actuaciones desfavorables (ej. una multa), el respeto al principio de legalidad es...',
            answers: [
                { text: 'Opcional.', correct: false },
                { text: 'De rigurosa exigencia.', correct: true },
                { text: 'Flexible.', correct: false },
                { text: 'Menos importante que en las favorables.', correct: false }
            ],
            explanation: 'Es "de rigurosa exigencia". Este es un matiz práctico muy importante que señalan los apuntes. En actuaciones "restrictivas de derechos" (como una multa), la Administración "sólo puede actuar cuando existe una ley previa habilitante".'
        },
        {
            question: '¿Qué ejemplo de actuación favorable se menciona en los apuntes?',
            answers: [
                { text: 'Una multa.', correct: false },
                { text: 'Una expropiación forzosa.', correct: false },
                { text: 'La concesión de subvenciones.', correct: true },
                { text: 'Una sanción administrativa.', correct: false }
            ],
            explanation: 'Los apuntes citan como ejemplos de "actuaciones favorables o ampliatorias de derechos" las "obras públicas, actividades prestacionales, concesión de subvenciones.....". Para estas, la vinculación positiva es más flexible que para las desfavorables.'
        },
        {
            question: '¿Qué es la potestad reglamentaria?',
            answers: [
                { text: 'Un principio de los ciudadanos.', correct: false },
                { text: 'Una actuación favorable.', correct: false },
                { text: 'Un ejemplo de potestad administrativa.', correct: true },
                { text: 'Una actuación desfavorable.', correct: false }
            ],
            explanation: 'Los apuntes la citan como un ejemplo claro de potestad administrativa. Se define como el "poder jurídico unilateral" de la Administración para dictar normas (reglamentos), y se suma a otros ejemplos como la expropiación o las sanciones.'
        },
        {
            question: 'En una potestad reglada, ¿cuántas soluciones justas existen para cada caso?',
            answers: [
                { text: 'Varias, según el criterio de la Administración.', correct: false },
                { text: 'Ninguna, siempre es injusta.', correct: false },
                { text: 'Depende del interés general.', correct: false },
                { text: 'Solo una.', correct: true }
            ],
            explanation: 'En las potestades regladas, la ley lo fija todo "exhaustivamente". La consecuencia, como indican los apuntes, es que la Administración no tiene apreciación alguna y "solo existe una solución justa a cada caso planteado". Su labor es simplemente aplicar la ley.'
        },
        {
            question: '¿Qué NO se encuentra reglado en una potestad discrecional?',
            answers: [
                { text: 'La existencia de la potestad.', correct: false },
                { text: 'La elección de la única solución válida (hay varias).', correct: true },
                { text: 'El fin que persigue.', correct: false },
                { text: 'La competencia del órgano.', correct: false }
            ],
            explanation: 'En la potestad discrecional, la Administración "opta entre diversas soluciones posibles". Lo que no está reglado es la *elección* de la solución, ya que la ley le presenta varias opciones "igualmente válidas y justas". La existencia de la potestad, su fin y la competencia del órgano sí están reglados.'
        },
        {
            question: 'La potestad discrecional permite una actuación...',
            answers: [
                { text: 'Arbitraria.', correct: false },
                { text: 'Ilegal.', correct: false },
                { text: 'Motivada para satisfacer el interés general.', correct: true },
                { text: 'Sin control judicial.', correct: false }
            ],
            explanation: 'La potestad discrecional se da para "satisfaga del mejor modo el interés general". Es crucial entender que, como dicen los apuntes, "no permite una actuación arbitraria" y es ajustada a ley si elige la solución más satisfactoria. Por eso "se exige que los actos (...) sean motivados".'
        },
        {
            question: '¿Qué se exige a los actos administrativos dictados en ejercicio de potestades discrecionales?',
            answers: [
                { text: 'Que no sean publicados.', correct: false },
                { text: 'Que sean motivados.', correct: true },
                { text: 'Que sean siempre favorables.', correct: false },
                { text: 'Que sigan una única solución justa.', correct: false }
            ],
            explanation: 'Los apuntes lo indican claramente: "se exige que los actos administrativos dictados en ejercicio de potestades discrecionales sean motivados". Esta motivación es la garantía para poder controlar que la Administración ha elegido la mejor solución para el interés general y no ha actuado arbitrariamente.'
        },
        {
            question: '¿Cuál de estos NO es un ejemplo de potestad administrativa?',
            answers: [
                { text: 'Expropiación forzosa.', correct: false },
                { text: 'Sanciones administrativas.', correct: false },
                { text: 'Pasear por la calle.', correct: true },
                { text: 'Potestad reglamentaria.', correct: false }
            ],
            explanation: 'Pasear por la calle es un ejemplo del "principio general de libertad" de los ciudadanos (vinculación negativa), según los apuntes. Las otras tres (expropiación, sanciones, potestad reglamentaria) son ejemplos de potestades de la Administración.'
        },
        {
            question: 'El "principio general de libertad" se aplica a...',
            answers: [
                { text: 'Los poderes públicos.', correct: false },
                { text: 'Los ciudadanos.', correct: true },
                { text: 'Las potestades regladas.', correct: false },
                { text: 'Las potestades discrecionales.', correct: false }
            ],
            explanation: 'El "principio general de libertad" (o vinculación negativa) es el que opera para los ciudadanos, como indican los apuntes. Les permite "hacer todo aquello que la ley no prohíba". Es el opuesto a la vinculación positiva que rige para la Administración.'
        },
        {
            question: 'La Administración carece de autodeterminación en...',
            answers: [
                { text: 'Solo en el orden de los fines.', correct: false },
                { text: 'Solo en sus actuaciones concretas.', correct: false },
                { text: 'El orden de los fines y sus actuaciones.', correct: true },
                { text: 'Solo en las potestades regladas.', correct: false }
            ],
            explanation: 'Los apuntes indican que "La Administración carece de autodeterminación no solo en el orden de los fines, sino también en el de sus actuaciones concretas". Esto significa que no puede ni inventarse sus objetivos ni actuar si una ley no se lo permite.'
        },
        {
            question: '¿Qué fija la ley de forma taxativa respecto a los poderes que confiere a la Administración?',
            answers: [
                { text: 'Solo el fin que persiguen.', correct: false },
                { text: 'Un plazo de caducidad.', correct: false },
                { text: 'Que siempre sean discrecionales.', correct: false },
                { text: 'La forma de ejercicio de dichos poderes.', correct: true }
            ],
            explanation: '"Asimismo, la ley fija de forma taxativa la forma de ejercicio de los poderes que le confiere". Esta "forma de ejercicio", explican los apuntes, se materializa en el procedimiento administrativo, que es un requisito de validez para el acto final.'
        },
        {
            question: 'Para la Administración, el principio de legalidad es una vinculación...',
            answers: [
                { text: 'Negativa, como para los ciudadanos.', correct: false },
                { text: 'Positiva, solo puede hacer lo que la ley permite.', correct: true },
                { text: 'Opcional, dependiendo del interés general.', correct: false },
                { text: 'Teórica, que nunca se aplica.', correct: false }
            ],
            explanation: 'Para los poderes públicos, rige el "Principio de vinculación positiva". Como explican los apuntes, esto significa que "solo pueden hacer aquello que la ley les permite expresamente". Su poder no es propio, sino que se lo atribuye la ley.'
        },
        {
            question: '¿Qué ocurre en una potestad reglada?',
            answers: [
                { text: 'La Administración elige la mejor opción.', correct: false },
                { text: 'El acto debe ser motivado (eso es discrecional).', correct: false },
                { text: 'La ley lo regula todo exhaustivamente.', correct: true },
                { text: 'No hay control judicial.', correct: false }
            ],
            explanation: 'En las potestades regladas "la ley determina exhaustivamente las condiciones de su ejercicio y regula las consecuencias que produce". La Administración, según los apuntes, no tiene margen de apreciación y se limita a aplicar la ley, existiendo una única solución justa.'
        },
        {
            question: '¿Una potestad discrecional es sinónimo de actuación arbitraria?',
            answers: [
                { text: 'Sí, la Administración puede hacer lo que quiera.', correct: false },
                { text: 'No, la ley no permite una actuación arbitraria.', correct: true },
                { text: 'Solo si es para satisfacer el interés general.', correct: false },
                { text: 'Solo en las potestades regladas.', correct: false }
            ],
            explanation: 'Los apuntes son claros: la potestad discrecional "no permite una actuación arbitraria de la Administración". La discrecionalidad es una elección legal entre varias opciones justas, mientras que la arbitrariedad es una actuación ilegal, caprichosa y no fundada en el interés general.'
        },
        {
            question: 'En una potestad discrecional, la solución elegida debe ser la que...',
            answers: [
                { text: 'Permita atender el interés general de modo más satisfactorio.', correct: true },
                { text: 'Sea más barata para la Administración.', correct: false },
                { text: 'Esté prevista como única solución en la ley.', correct: false },
                { text: 'Beneficie a más ciudadanos, aunque sea ilegal.', correct: false }
            ],
            explanation: 'La potestad es ajustada a la ley "cuando la solución elegida por la Administración es la que permite atender el interés general de modo más satisfactorio", como citan los apuntes. Esta es la guía que debe seguir la Administración al tomar su decisión entre las varias opciones válidas.'
        },
        {
            question: 'Según los apuntes, ¿el postulado de la vinculación positiva es siempre cierto en la práctica?',
            answers: [
                { text: 'Sí, se aplica rigurosamente en todos los casos.', correct: false },
                { text: 'No, es un postulado teórico, y en la práctica hay matices.', correct: true },
                { text: 'Solo se aplica a los ciudadanos.', correct: false },
                { text: 'Los apuntes no mencionan esto.', correct: false }
            ],
            explanation: 'Los apuntes indican que "se trata de un postulado teórico, pues en términos prácticos es preciso realizar una distinción". Esta distinción se basa en si la actuación es desfavorable (donde es de "rigurosa exigencia") o favorable (donde es más flexible).'
        },
        {
            question: '¿Qué tipo de potestad es aquella donde la Administración "opta entre diversas soluciones posibles"?',
            answers: [
                { text: 'Potestad reglada.', correct: false },
                { text: 'Potestad sancionadora.', correct: false },
                { text: 'Potestad discrecional.', correct: true },
                { text: 'Vinculación positiva.', correct: false }
            ],
            explanation: 'Es la definición de "potestad discrecional". En ella, "La Administración opta entre diversas soluciones posibles, todas igualmente válidas y justas", como dicen los apuntes. El resultado no se sabe de antemano, sino que "dependerá del criterio seguido por la Administración".'
        },
        {
            question: '¿Qué ejemplo de actuación ciudadana libre se da en los apuntes?',
            answers: [
                { text: 'Dar una subvención.', correct: false },
                { text: 'Hacer una expropiación.', correct: false },
                { text: 'Poner una multa.', correct: false },
                { text: 'Montar en bicicleta.', correct: true }
            ],
            explanation: 'Los apuntes citan como ejemplos de la libertad del ciudadano (vinculación negativa) "nadar en un lago, montar en bicicleta, pasear por la calle". Son cosas que se pueden hacer porque ninguna ley lo prohíbe.'
        },
        {
            question: '¿Qué poder NO tiene la Administración al margen de las funciones que le da la ley?',
            answers: [
                { text: 'Ningún poder jurídico.', correct: true },
                { text: 'Poder para dar subvenciones.', correct: false },
                { text: 'Poder para hacer obras.', correct: false },
                { text: 'Poder para sancionar.', correct: false }
            ],
            explanation: 'Esto es la consecuencia directa de la vinculación positiva. Los apuntes dicen: "la ley habilita a la Administración y le confiere funciones y competencias al margen de las cuales carece de todo poder jurídico". Si la ley no le da un poder, la Administración no lo tiene.'
        },
        {
            question: 'Las potestades administrativas están sometidas al derecho y a su...',
            answers: [
                { text: 'Control político.', correct: false },
                { text: 'Control ciudadano.', correct: false },
                { text: 'Control judicial.', correct: true },
                { text: 'Control presupuestario.', correct: false }
            ],
            explanation: 'La definición de potestad administrativa en los apuntes es clara: es un "poder jurídico unilateral (...) sometido al derecho y a su control judicial". Ni siquiera las potestades discrecionales escapan a este control, que velará por que no sean arbitrarias.'
        },
        {
            question: 'En las potestades regladas, la Administración se limita a...',
            answers: [
                { text: 'Elegir la mejor opción.', correct: false },
                { text: 'Motivar su decisión.', correct: false },
                { text: 'Cumplir lo que la ley dispone.', correct: true },
                { text: 'Actuar arbitrariamente.', correct: false }
            ],
            explanation: 'En las potestades regladas, la ley "determina exhaustivamente" todo. Por tanto, la Administración, como dicen los apuntes, no tiene nada que elegir o apreciar, simplemente "se limita a cumplir lo que la ley dispone".'
        }
    ]
};

var questions_medium = {
    'tema1': [
        {
            question: '¿Cuál es la diferencia clave entre la potestad reglada y la discrecional respecto a la "solución justa"?',
            answers: [
                { text: 'En la reglada hay una, en la discrecional hay varias.', correct: true },
                { text: 'En la reglada hay varias, en la discrecional una.', correct: false },
                { text: 'En la reglada no hay solución justa, en la discrecional sí.', correct: false },
                { text: 'En ninguna hay una solución justa.', correct: false }
            ],
            explanation: 'Esta es la distinción clave según los apuntes. En la potestad reglada, la ley lo define todo tan exhaustivamente que "solo existe una solución justa a cada caso planteado". La Administración es un mero aplicador de la ley. En la discrecional, la ley da un margen y permite a la Administración que "opte entre diversas soluciones posibles, todas igualmente válidas y justas", debiendo elegir la mejor para el interés general.'
        },
        {
            question: '¿Por qué se dice que el principio de vinculación positiva es un "postulado teórico" en la práctica?',
            answers: [
                { text: 'Porque en la práctica, es menos riguroso para actuaciones favorables.', correct: true },
                { text: 'Porque la Administración nunca lo cumple.', correct: false },
                { text: 'Porque no distingue entre actuaciones favorables y desfavorables.', correct: false },
                { text: 'Porque solo se aplica a los ciudadanos.', correct: false }
            ],
            explanation: 'Los apuntes lo califican de "postulado teórico" porque "en términos prácticos es preciso realizar una distinción". Esta distinción es que para "actuaciones desfavorables" (multas) la vinculación es de "rigurosa exigencia", mientras que para "actuaciones favorables" (subvenciones) "no requiere de una ley habilitante previa" con el mismo rigor.'
        },
        {
            question: 'Si la Administración decide construir un parque (actuación favorable), ¿qué principio aplica?',
            answers: [
                { text: 'La vinculación positiva de forma rigurosa, necesita ley habilitante sí o sí.', correct: false },
                { text: 'La vinculación negativa, puede hacerlo si no está prohibido.', correct: false },
                { text: 'La potestad reglada exclusivamente.', correct: false },
                { text: 'La vinculación positiva de forma matizada, no siempre requiere ley habilitante previa.', correct: true }
            ],
            explanation: 'Al ser una "actuación favorable o ampliatoria de derechos" (como una obra pública), se aplica la matización al principio de vinculación positiva que indican los apuntes. La Administración "no requiere de una ley habilitante previa" de forma tan estricta como la necesitaría para una actuación restrictiva, como una multa.'
        },
        {
            question: '¿Qué tienen en común una "expropiación forzosa" y la "potestad reglamentaria"?',
            answers: [
                { text: 'Ambas son siempre potestades regladas.', correct: false },
                { text: 'Ambas son actuaciones favorables para el ciudadano.', correct: false },
                { text: 'Ambas son ejemplos de potestades administrativas.', correct: true },
                { text: 'Ambas rigen para los ciudadanos y no para la Administración.', correct: false }
            ],
            explanation: 'Los apuntes citan ambas como ejemplos de potestades administrativas. Es decir, son "poderes jurídicos unilaterales" que la ley da a la Administración para cumplir sus fines. Otros ejemplos que se mencionan son las sanciones administrativas.'
        },
        {
            question: '¿Cuál es la consecuencia de que la Administración carezca de autodeterminación?',
            answers: [
                { text: 'Que no puede dictar actos administrativos.', correct: false },
                { text: 'Que solo puede ejercer potestades discrecionales.', correct: false },
                { text: 'Que sus actos no necesitan procedimiento.', correct: false },
                { text: 'Que solo puede actuar si una ley le da funciones y competencias.', correct: true }
            ],
            explanation: 'La "falta de autodeterminación" significa que la Administración no se da sus propios fines ni sus propios poderes. La consecuencia, como dicen los apuntes, es que "la ley habilita a la Administración y le confiere funciones y competencias al margen de las cuales carece de todo poder jurídico".'
        },
        {
            question: 'Un acto discrecional que no está motivado, ¿es válido?',
            answers: [
                { text: 'Sí, porque la discrecionalidad da libertad.', correct: false },
                { text: 'No, porque la falta de motivación lo convierte en arbitrario.', correct: true },
                { text: 'Solo si es una potestad reglada.', correct: false },
                { text: 'Sí, la motivación solo se exige en potestades regladas.', correct: false }
            ],
            explanation: 'Un acto discrecional sin motivación no es válido. La potestad discrecional "no permite una actuación arbitraria", y la motivación es la garantía clave para evitarla. Los apuntes dicen: "Por tal razón se exige que los actos administrativos dictados en ejercicio de potestades discrecionales sean motivados".'
        },
        {
            question: '¿Cuál es la "máxima garantía" de la objetividad de la Administración y la protección del ciudadano?',
            answers: [
                { text: 'La regulación del procedimiento administrativo por ley.', correct: true },
                { text: 'La potestad discrecional.', correct: false },
                { text: 'El principio de vinculación negativa.', correct: false },
                { text: 'La potestad reglada.', correct: false }
            ],
            explanation: 'Los apuntes, citando la Constitución, señalan que la regulación del "procedimiento a través del cual deban producirse los actos administrativos" es la "máxima garantía de la eficaz y objetiva satisfacción de los intereses públicos y de la protección de los derechos e intereses de los ciudadanos".'
        },
        {
            question: 'Si una ley regula "todos los elementos" de una potestad, ¿qué le ocurre a la Administración?',
            answers: [
                { text: 'Puede elegir la solución que más le guste.', correct: false },
                { text: 'Debe motivar por qué elige una solución entre varias.', correct: false },
                { text: 'Se limita a cumplir lo que la ley dispone.', correct: true },
                { text: 'Puede actuar de forma arbitraria.', correct: false }
            ],
            explanation: 'Se trata de una potestad reglada. En este caso, "Todo lo relativo a ella está fijado por el ordenamiento jurídico" y la norma "no deja nada a la apreciación de la Administración". Por tanto, como dicen los apuntes, la Administración "se limita a cumplir lo que la ley dispone".'
        },
        {
            question: '"Nadar en un lago" y "poner una multa" son ejemplos de...',
            answers: [
                { text: '...dos potestades administrativas.', correct: false },
                { text: '...la libertad del ciudadano (negativa) y la potestad de la Administración (positiva).', correct: true },
                { text: '...dos actuaciones que requieren una ley habilitante.', correct: false },
                { text: '...dos potestades discrecionales.', correct: false }
            ],
            explanation: '"Nadar en un lago" es un ejemplo del "principio general de libertad" del ciudadano (vinculación negativa), según los apuntes. "Poner una multa" es una "actuación desfavorable" de la Administración que se rige por la vinculación positiva (requiere ley habilitante).'
        },
        {
            question: '¿Qué tipo de potestad se usa para "adaptarse a las circunstancias que se presenten en cada caso concreto"?',
            answers: [
                { text: 'La potestad reglada.', correct: false },
                { text: 'El principio de vinculación negativa.', correct: false },
                { text: 'El principio de vinculación positiva.', correct: false },
                { text: 'La potestad discrecional.', correct: true }
            ],
            explanation: 'Es la potestad discrecional. Los apuntes señalan que el legislador la atribuye "para que satisfaga del mejor modo el interés general, adaptándose a las circunstancias que se presenten en cada caso concreto". La potestad reglada es rígida y no permite esta adaptación.'
        },
        {
            question: '¿El poder de la Administración es inherente a ella o depende de la ley?',
            answers: [
                { text: 'Depende de la ley (vinculación positiva).', correct: true },
                { text: 'Es inherente, la Administración tiene poder por sí misma.', correct: false },
                { text: 'Depende del ciudadano (vinculación negativa).', correct: false },
                { text: 'Solo depende de la ley en las potestades regladas.', correct: false }
            ],
            explanation: 'El poder de la Administración depende de la ley, en virtud del principio de vinculación positiva. Los apuntes son claros: "la ley habilita a la Administración y le confiere funciones y competencias al margen de las cuales carece de todo poder jurídico".'
        },
        {
            question: '¿Cuál es la relación entre el "procedimiento administrativo" y la "validez jurídica" de un acto?',
            answers: [
                { text: 'No tienen relación, el procedimiento es opcional.', correct: false },
                { text: 'El procedimiento solo se usa si el acto es inválido.', correct: false },
                { text: 'El procedimiento es un requisito de validez jurídica del acto.', correct: true },
                { text: 'El procedimiento solo se exige en potestades discrecionales.', correct: false }
            ],
            explanation: 'La relación es total. Los apuntes dicen: "La figura del procedimiento administrativo es consustancial con la actividad administrativa, llegando a constituir un requisito de orden público, de validez jurídica de la misma". Un acto dictado sin el procedimiento legal es inválido.'
        },
        {
            question: '¿Puede la Administración sustituir una ley imperativa por otra regulación "más favorable"?',
            answers: [
                { text: 'Sí, si es más favorable.', correct: false },
                { text: 'No, no le está permitido renunciar ni sustituirla.', correct: true },
                { text: 'Sí, si ejerce una potestad discrecional.', correct: false },
                { text: 'Solo si la ley es de rango inferior.', correct: false }
            ],
            explanation: 'Las leyes administrativas tienen "regulación imperativa", como se lee en los apuntes. Por ello, la Administración "no le está permitido renunciar, ni sustituir por otra más favorable". Debe aplicar la ley tal cual está escrita.'
        },
        {
            question: 'En una potestad discrecional, ¿la Administración sabe "de antemano cuál será el resultado"?',
            answers: [
                { text: 'Sí, porque solo hay una solución justa.', correct: false },
                { text: 'No, "no se sabe de antemano cuál será el resultado"', correct: true },
                { text: 'Sí, porque la ley lo fija todo.', correct: false },
                { text: 'No, porque la Administración actúa arbitrariamente.', correct: false }
            ],
            explanation: 'Los apuntes indican que, en la potestad discrecional, "no se sabe de antemano cuál será el resultado, pues la solución dependerá del criterio seguido por la Administración". En la reglada, por el contrario, sí se sabe de antemano, porque solo hay una solución.'
        },
        {
            question: '¿Qué dos conceptos clasifica los apuntes según "el grado de vinculación de las Administraciones"?',
            answers: [
                { text: 'Vinculación positiva y vinculación negativa.', correct: false },
                { text: 'Actos favorables y actos desfavorables.', correct: false },
                { text: 'Ciudadanos y poderes públicos.', correct: false },
                { text: 'Potestades regladas y potestades discrecionales.', correct: true }
            ],
            explanation: 'Los apuntes introducen la clasificación "Según el grado de vinculación de las Administraciones Públicas, podemos hablar de potestades regladas y potestades discrecionales". Las regladas tienen máxima vinculación, las discrecionales tienen menos.'
        },
        {
            question: 'La potestad de "Expropiación forzosa" es un ejemplo de...',
            answers: [
                { text: 'Principio general de libertad del ciudadano.', correct: false },
                { text: 'Potestad administrativa.', correct: true },
                { text: 'Actuación que no requiere ley habilitante.', correct: false },
                { text: 'Potestad discrecional exclusivamente.', correct: false }
            ],
            explanation: 'La expropiación forzosa es un ejemplo de potestad administrativa que citan los apuntes. Es un "poder jurídico unilateral" de la Administración. Además, es un ejemplo claro de actuación desfavorable que requiere de "rigurosa exigencia" de ley habilitante.'
        },
        {
            question: '¿Por qué la potestad discrecional NO es arbitraria?',
            answers: [
                { text: 'Porque debe elegir la solución que más satisfaga el interés general.', correct: true },
                { text: 'Porque no está sometida a control judicial.', correct: false },
                { text: 'Porque la ley no regula nada sobre ella.', correct: false },
                { text: 'Porque se usa para actuaciones favorables.', correct: false }
            ],
            explanation: 'No es arbitraria porque la ley la regula. Los apuntes dicen que "es ajustada a la ley cuando la solución elegida por la Administración es la que permite atender el interés general de modo más satisfactorio". La arbitrariedad, en cambio, es una actuación ilegal, caprichosa y que no persigue el interés general.'
        },
        {
            question: '¿A quién se aplica el principio "lo que no está prohibido, está permitido"?',
            answers: [
                { text: 'A la Administración (vinculación positiva).', correct: false },
                { text: 'Al ciudadano (vinculación negativa).', correct: true },
                { text: 'A las potestades regladas.', correct: false },
                { text: 'A las potestades discrecionales.', correct: false }
            ],
            explanation: 'Es otra forma de expresar el "principio de vinculación negativa" o "principio general de libertad", que los apuntes indican que se aplica a los ciudadanos: "son libres de hacer todo aquello que la ley no prohíba".'
        },
        {
            question: '¿Qué es un requisito de "orden público" y "validez jurídica" de la actividad administrativa?',
            answers: [
                { text: 'La potestad discrecional.', correct: false },
                { text: 'La vinculación negativa.', correct: false },
                { text: 'El procedimiento administrativo.', correct: true },
                { text: 'La concesión de subvenciones.', correct: false }
            ],
            explanation: 'Los apuntes dicen: "La figura del procedimiento administrativo es consustancial con la actividad administrativa, llegando a constituir un requisito de orden público, de validez jurídica de la misma". Esto subraya su importancia capital, no es un mero formalismo.'
        },
        {
            question: 'La "Concesión de subvenciones" es un ejemplo de...',
            answers: [
                { text: '...actuación favorable donde la vinculación positiva es más flexible.', correct: true },
                { text: '...actuación desfavorable que exige rigurosa ley habilitante.', correct: false },
                { text: '...potestad reglada exclusivamente.', correct: false },
                { text: '...actuación que no está sometida al principio de legalidad.', correct: false }
            ],
            explanation: 'Se cita en los apuntes como ejemplo de "actuaciones favorables o ampliatorias de derechos". Para estas, la vinculación positiva se matiza y la Administración "no requiere de una ley habilitante previa" con el mismo rigor que para una multa, aunque sí debe respetar otras leyes (como la de Presupuestos).'
        },
        {
            question: '¿Cuál es la principal diferencia práctica en la aplicación del principio de legalidad?',
            answers: [
                { text: 'Si el ciudadano es mayor o menor de edad.', correct: false },
                { text: 'Si la actuación es favorable (flexible) o desfavorable (rigurosa).', correct: true },
                { text: 'Si la potestad es reglada o discrecional.', correct: false },
                { text: 'Si la Administración es estatal o autonómica.', correct: false }
            ],
            explanation: 'Los apuntes indican que, aunque la vinculación positiva es un postulado teórico, "en términos prácticos es preciso realizar una distinción". La diferencia es cómo se aplica: con "rigurosa exigencia" en actuaciones desfavorables y con más flexibilidad en las favorables.'
        },
        {
            question: 'Si en una potestad "todos los elementos se encuentran reglados", ¿qué le queda por hacer a la Administración?',
            answers: [
                { text: 'Elegir la solución más barata.', correct: false },
                { text: 'Motivar su elección entre varias opciones.', correct: false },
                { text: 'Adaptarse a las circunstancias del caso.', correct: false },
                { text: 'Nada, solo "cumplir lo que la ley dispone".', correct: true }
            ],
            explanation: 'Esto describe una potestad reglada. En ella, "todos los elementos se encuentran reglados, sin que la norma deje nada a la apreciación de la Administración". Por tanto, como dicen los apuntes, su única labor es "cumplir lo que la ley dispone".'
        },
        {
            question: '¿Una potestad administrativa está sometida a control judicial?',
            answers: [
                { text: 'Sí, siempre.', correct: true },
                { text: 'No, nunca.', correct: false },
                { text: 'Solo las potestades regladas.', correct: false },
                { text: 'Solo las potestades discrecionales.', correct: false }
            ],
            explanation: 'La definición de potestad administrativa en los apuntes lo incluye: es un "poder jurídico (...) sometido al derecho y a su control judicial". Tanto las potestades regladas (para controlar si se aplicó bien la ley) como las discrecionales (para controlar que no sean arbitrarias) están sometidas a este control.'
        },
        {
            question: '¿Qué significa que la Administración carece de autodeterminación "en el orden de los fines"?',
            answers: [
                { text: 'Que la Administración no puede inventarse sus propios objetivos.', correct: true },
                { text: 'Que la Administración puede elegir los fines que quiera.', correct: false },
                { text: 'Que los fines los deciden los ciudadanos.', correct: false },
                { text: 'Que solo carece de autodeterminación en las actuaciones.', correct: false }
            ],
            explanation: 'Significa que sus fines (objetivos) le vienen dados por la ley; no puede fijarlos ella misma. Los apuntes dicen: "La Administración carece de autodeterminación no solo en el orden de los fines...". El interés general que debe perseguir se lo define la ley.'
        },
        {
            question: '¿Qué texto legal exige que la ley regule el procedimiento administrativo?',
            answers: [
                { text: 'La Ley de Presupuestos.', correct: false },
                { text: 'La Constitución.', correct: true },
                { text: 'Un reglamento municipal.', correct: false },
                { text: 'El Código Penal.', correct: false }
            ],
            explanation: 'Los apuntes indican que "Así lo ha previsto la Constitución, al establecer la necesidad de que la ley regule el procedimiento a través del cual deban producirse los actos administrativos". Es un mandato constitucional que busca garantizar la objetividad y la protección ciudadana.'
        },
        {
            question: 'En las potestades discrecionales, ¿la Administración puede elegir una solución "injusta" si es por interés general?',
            answers: [
                { text: 'Sí, el interés general lo justifica todo.', correct: false },
                { text: 'Sí, pero debe motivarlo.', correct: false },
                { text: 'Solo si es una actuación favorable.', correct: false },
                { text: 'No, las "diversas soluciones posibles" son "todas igualmente válidas y justas".', correct: true }
            ],
            explanation: 'La discrecionalidad no es elegir entre lo justo y lo injusto. Los apuntes dicen que es elegir entre "diversas soluciones posibles, todas igualmente válidas y justas". Si una solución es injusta, es ilegal y la Administración no puede elegirla, aunque crea que beneficia el interés general.'
        },
        {
            question: '¿Por qué debe motivarse un acto discrecional?',
            answers: [
                { text: 'Porque hay que explicar por qué se eligió esa solución y no otra.', correct: true },
                { text: 'Porque es una potestad reglada.', correct: false },
                { text: 'Porque lo exige el principio de vinculación negativa.', correct: false },
                { text: 'Porque no está sometido a control judicial.', correct: false }
            ],
            explanation: 'Se exige la motivación "por tal razón", es decir, para justificar que la solución elegida (entre varias posibles) es la que "permite atender el interés general de modo más satisfactorio". Es la única forma, como explican los apuntes, de controlar que no sea una decisión arbitraria.'
        },
        {
            question: '"La ley fija de forma taxativa la forma de ejercicio de los poderes". ¿Qué significa "taxativa"?',
            answers: [
                { text: 'Opcional.', correct: false },
                { text: 'Limitada, específica e imperativa.', correct: true },
                { text: 'Amplia y flexible.', correct: false },
                { text: 'Sujeta a la discrecionalidad.', correct: false }
            ],
            explanation: '"Taxativa" significa que lo establece de forma imperativa, concreta y sin dejar margen (en ese aspecto) a la Administración. Esta "forma de ejercicio", como se deduce de los apuntes, se materializa en el procedimiento administrativo, que es obligatorio.'
        },
        {
            question: '¿Qué implica el "principio de vinculación positiva" para el poder de la Administración?',
            answers: [
                { text: 'Que la Administración no tiene poder propio, solo el que la ley le da.', correct: true },
                { text: 'Que la Administración tiene un poder ilimitado.', correct: false },
                { text: 'Que la Administración puede hacer lo que no esté prohibido.', correct: false },
                { text: 'Que el poder de la Administración es siempre discrecional.', correct: false }
            ],
            explanation: 'Implica que "solo pueden hacer aquello que la ley les permite expresamente". Por tanto, su poder no es inherente o ilimitado, sino que, como dicen los apuntes, "la ley habilita a la Administración y le confiere funciones y competencias al margen de las cuales carece de todo poder jurídico".'
        },
        {
            question: 'Si la ley no dice nada sobre "pasear por la calle", ¿por qué pueden hacerlo los ciudadanos?',
            answers: [
                { text: 'Por la potestad reglada.', correct: false },
                { text: 'Por el principio de vinculación negativa.', correct: true },
                { text: 'Por la potestad discrecional.', correct: false },
                { text: 'Por el principio de vinculación positiva.', correct: false }
            ],
            explanation: 'Los ciudadanos se rigen por el "principio de vinculación negativa" o "principio general de libertad". Los apuntes lo explican: "son libres de hacer todo aquello que la ley no prohíba". Como ninguna ley prohíbe pasear, está permitido.'
        }
    ]
};

var questions_hard = {
    'tema1': [
        {
            question: '¿Cuál de estas afirmaciones sobre la vinculación positiva es FALSA según los matices de los apuntes?',
            answers: [
                { text: 'Es un postulado teórico.', correct: false },
                { text: 'Implica que la Administración carece de autodeterminación.', correct: false },
                { text: 'Significa que la Administración necesita habilitación legal.', correct: false },
                { text: 'Se aplica con idéntico rigor en actuaciones favorables y desfavorables.', correct: true }
            ],
            explanation: 'Es FALSO que se aplique con idéntico rigor. Los apuntes introducen un matiz práctico crucial al "postulado teórico" de la vinculación positiva. Si bien la Administración siempre necesita habilitación legal, el rigor no es el mismo. Para actuaciones desfavorables (como una multa), es de "rigurosa exigencia". Sin embargo, para actuaciones favorables (como una obra pública o una subvención), los apuntes indican que la Administración "no requiere... una ley habilitante previa" con tanta rigurosidad, dándole un margen mayor.'
        },
        {
            question: '¿Cuál es la diferencia fundamental entre una potestad discrecional y una actuación arbitraria?',
            answers: [
                { text: 'La discrecional es legal y la arbitraria no.', correct: true },
                { text: 'La discrecional no necesita motivación y la arbitraria sí.', correct: false },
                { text: 'La discrecional solo aplica a ciudadanos y la arbitraria a la Administración.', correct: false },
                { text: 'No hay diferencia, son lo mismo.', correct: false }
            ],
            explanation: 'La potestad discrecional es un margen de elección que la ley da a la Administración entre varias opciones justas para "satisfaga del mejor modo el interés general". Los apuntes prohíben expresamente que esta potestad permita "una actuación arbitraria". La arbitrariedad es, por definición, una actuación ilegal, caprichosa y que no persigue el interés público.'
        },
        {
            question: '¿Qué elemento NO forma parte de la definición de potestad reglada?',
            answers: [
                { text: 'La Administración opta entre varias soluciones válidas.', correct: true },
                { text: 'La ley determina exhaustivamente las condiciones.', correct: false },
                { text: 'Solo existe una solución justa.', correct: false },
                { text: 'Todos los elementos se encuentran reglados.', correct: false }
            ],
            explanation: 'Optar entre varias soluciones válidas es la definición de potestad DISCRECIONAL. En la potestad reglada, ocurre lo contrario: la ley lo "determina exhaustivamente" y "solo existe una solución justa", por lo que la Administración no opta, solo "se limita a cumplir lo que la ley dispone", como dicen los apuntes.'
        },
        {
            question: 'La exigencia de motivación en los actos discrecionales sirve para...',
            answers: [
                { text: '...controlar que no se incurra en arbitrariedad.', correct: true },
                { text: '...convertir la potestad en reglada.', correct: false },
                { text: '...eliminar el control judicial.', correct: false },
                { text: '...demostrar que se ha elegido la única solución justa.', correct: false }
            ],
            explanation: 'La motivación es la garantía contra la arbitrariedad, que está prohibida. Los apuntes dicen: "Por tal razón se exige que los actos (...) sean motivados". Esta motivación permite al juez (y a los ciudadanos) comprobar que la solución elegida (entre varias) es la que "permite atender el interés general de modo más satisfactorio".'
        },
        {
            question: '¿La Administración tiene autodeterminación en sus "actuaciones concretas"?',
            answers: [
                { text: 'Sí, pero solo en sus fines.', correct: false },
                { text: 'Sí, es la base de la potestad discrecional.', correct: false },
                { text: 'No, carece de ella tanto en los fines como en las actuaciones.', correct: true },
                { text: 'Solo en las potestades regladas.', correct: false }
            ],
            explanation: 'Los apuntes son tajantes: "La Administración carece de autodeterminación no solo en el orden de los fines, sino también en el de sus actuaciones concretas". Esto es la base de la vinculación positiva: todo su poder (fines, competencias y actuaciones) le debe ser conferido por la ley.'
        },
        {
            question: '¿Cuál es el fundamento de que la Administración no requiera siempre ley habilitante para "obras públicas"?',
            answers: [
                { text: 'Que son actuaciones desfavorables o restrictivas.', correct: false },
                { text: 'Que son potestades regladas.', correct: false },
                { text: 'Que la Administración puede actuar arbitrariamente.', correct: false },
                { text: 'Que son actuaciones favorables o ampliatorias de derechos.', correct: true }
            ],
            explanation: 'La distinción práctica que hacen los apuntes se basa en que, al ser "actuaciones favorables o ampliatorias de derechos" (como obras o subvenciones), la Administración "no requiere de una ley habilitante previa" con el mismo rigor. Esto se opone a las actuaciones desfavorables, que sí la exigen rigurosamente.'
        },
        {
            question: '¿Cuál de estas afirmaciones sobre el Principio de Legalidad es FALSA?',
            answers: [
                { text: 'Opera como vinculación negativa para los ciudadanos.', correct: false },
                { text: 'Opera como vinculación positiva para los poderes públicos.', correct: false },
                { text: 'Permite a la Administración sustituir una ley por otra más favorable.', correct: true },
                { text: 'Implica que la Administración carece de autodeterminación.', correct: false }
            ],
            explanation: 'Esta afirmación es FALSA. Los apuntes dicen que las leyes administrativas contienen una "regulación imperativa". Por lo tanto, a la Administración "no le está permitido renunciar, ni sustituir por otra más favorable". Debe cumplir la ley.'
        },
        {
            question: 'La existencia del "procedimiento administrativo" como requisito de validez es una consecuencia directa de...',
            answers: [
                { text: '...la vinculación negativa de los ciudadanos.', correct: false },
                { text: '...la vinculación positiva y la necesidad de control.', correct: true },
                { text: '...la existencia de potestades discrecionales únicamente.', correct: false },
                { text: '...la flexibilidad en las actuaciones favorables.', correct: false }
            ],
            explanation: 'Dado que la Administración solo puede hacer lo que la ley permite (vinculación positiva), la ley debe fijar la "forma de ejercicio de los poderes". Ese cauce formal es el "procedimiento administrativo", que los apuntes señalan como un "requisito de validez" y una "máxima garantía" para controlar al poder.'
        },
        {
            question: 'Si la ley fija el fin y la competencia, pero no la solución exacta, estamos ante una...',
            answers: [
                { text: 'Potestad reglada.', correct: false },
                { text: 'Actuación ilegal.', correct: false },
                { text: 'Vinculación negativa.', correct: false },
                { text: 'Potestad discrecional.', correct: true }
            ],
            explanation: 'Esto describe una potestad discrecional. En ella, la ley fija los límites (competencia, fin), pero no "determina exhaustivamente" la solución. En su lugar, como dicen los apuntes, permite a la Administración que "opte entre diversas soluciones posibles" (la solución exacta no está fijada), debiendo motivar cuál sirve mejor al interés general.'
        },
        {
            question: 'Que una potestad sea "unilateral" significa que...',
            answers: [
                { text: 'La Administración no necesita el consentimiento del ciudadano para ejercerla.', correct: true },
                { text: 'Solo puede ejercerla un único órgano.', correct: false },
                { text: 'Solo existe una solución justa.', correct: false },
                { text: 'No está sometida a control judicial.', correct: false }
            ],
            explanation: '"Unilateral" significa que es un poder que la Administración impone por sí misma (ej. una multa o una expropiación) sin necesitar un acuerdo o contrato con el particular. Es una manifestación de su poder público, siempre sometido a la ley, como se define en los apuntes.'
        },
        {
            question: 'Según los apuntes, la "rigurosa exigencia" de una ley previa habilitante se da en...',
            answers: [
                { text: '...actuaciones favorables o ampliatorias de derechos.', correct: false },
                { text: '...actuaciones desfavorables o restrictivas de derechos.', correct: true },
                { text: '...todas las actuaciones de la Administración, sin distinción.', correct: false },
                { text: '...el ejercicio de la potestad discrecional.', correct: false }
            ],
            explanation: 'Los apuntes indican que "En las actuaciones desfavorables o restrictivas de derechos [ej: una multa], el respeto al principio de legalidad es de rigurosa exigencia de tal manera que la Administración sólo puede actuar cuando existe una ley previa habilitante". Esto contrasta con la flexibilidad en las actuaciones favorables.'
        },
        {
            question: '¿Qué afirmación es CIERTA sobre las potestades discrecionales?',
            answers: [
                { text: 'La Administración no sabe de antemano el resultado.', correct: true },
                { text: 'La Administración se limita a cumplir lo que la ley dispone.', correct: false },
                { text: 'La ley determina exhaustivamente las condiciones.', correct: false },
                { text: 'Solo existe una solución justa.', correct: false }
            ],
            explanation: 'Los apuntes dicen que en la potestad discrecional "no se sabe de antemano cuál será el resultado, pues la solución dependerá del criterio seguido por la Administración". Las otras tres opciones (limitarse a cumplir, ley exhaustiva, una sola solución) son características de las potestades regladas.'
        },
        {
            question: '¿Cuál es la finalidad de la potestad discrecional según los apuntes?',
            answers: [
                { text: 'Permitir a la Administración actuar arbitrariamente.', correct: false },
                { text: 'Asegurar que solo exista una única solución justa.', correct: false },
                { text: 'Satisfacer del mejor modo el interés general adaptándose al caso concreto.', correct: true },
                { text: 'Limitarse a cumplir lo que la ley dispone.', correct: false }
            ],
            explanation: 'El legislador la atribuye, según los apuntes, "para que satisfaga del mejor modo el interés general, adaptándose a las circunstancias que se presenten en cada caso concreto". No se da para actuar arbitrariamente (lo cual está prohibido), sino para tener flexibilidad legal.'
        },
        {
            question: 'La necesidad de que la ley regule el procedimiento es una garantía para...',
            answers: [
                { text: '...la satisfacción de intereses públicos y la protección de los ciudadanos.', correct: true },
                { text: '...que la Administración pueda elegir la solución más favorable para ella.', correct: false },
                { text: '...que los ciudadanos puedan actuar por vinculación positiva.', correct: false },
                { text: '...que la Administración pueda renunciar a la ley imperativa.', correct: false }
            ],
            explanation: 'La Constitución lo establece así, según los apuntes, "como máxima garantía de la eficaz y objetiva satisfacción de los intereses públicos y de la protección de los derechos e intereses de los ciudadanos". Es un pilar del Estado de Derecho.'
        },
        {
            question: 'Si la Administración opta por una solución que NO es la que "permite atender el interés general de modo más satisfactorio", su acto es...',
            answers: [
                { text: 'Válido, porque es discrecional.', correct: false },
                { text: 'Válido, pero solo si es una potestad reglada.', correct: false },
                { text: 'Inválido, porque es una vinculación negativa.', correct: false },
                { text: 'Inválido, por ser arbitrario o no ajustado a la ley.', correct: true }
            ],
            explanation: 'La potestad discrecional es ajustada a ley "cuando la solución elegida (...) es la que permite atender el interés general de modo más satisfactorio". Si la Administración elige otra opción (por ejemplo, una más cara e igual de eficaz, o una menos eficaz), esa decisión no se ajusta a la ley y puede ser anulada por los tribunales por arbitraria, como se deduce de los apuntes.'
        }
    ]
};
// --- FIN BANCO TEMA 1 ---

//---------------------------------------------------
//--- BANCO DE PREGUNTAS: TEMA 2 (Completo y Corregido)
//---------------------------------------------------

questions_easy['tema2'] = [
    {
        question: '¿Qué es un Reglamento, según la definición de los apuntes?',
        answers: [
            { text: 'Una norma que emana de la Administración con rango inferior a la Ley.', correct: true },
            { text: 'Una norma con rango de Ley dictada por el Gobierno.', correct: false },
            { text: 'Un acto administrativo con múltiples destinatarios.', correct: false },
            { text: 'Una sentencia dictada por un tribunal.', correct: false }
        ],
        explanation: 'Los apuntes definen el Reglamento como "la norma que emana de la Administración Pública y que se sitúa en el ordenamiento jurídico con un rango formal inferior al de las Leyes y demás normas con fuerza de Ley". Es la potestad normativa de la Administración.'
    },
    {
        question: 'Según el Art. 97 de la Constitución (CE), ¿a quién se atribuye la potestad reglamentaria?',
        answers: [
            { text: 'A los Jueces y Tribunales.', correct: false },
            { text: 'Al Gobierno.', correct: true },
            { text: 'A las Cortes Generales (Congreso y Senado).', correct: false },
            { text: 'Al Defensor del Pueblo.', correct: false }
        ],
        explanation: 'El Art. 97 CE es la base de esta potestad. Los apuntes señalan que "La potestad reglamentaria está conferida al Gobierno". Esta es una potestad "originaria" porque la propia Constitución se la atribuye directamente, no necesita una ley que se la conceda.'
    },
    {
        question: '¿Cuál es la principal diferencia entre un Reglamento y un Acto Administrativo?',
        answers: [
            { text: 'El Reglamento es dictado por el Gobierno y el Acto por los Ministros.', correct: false },
            { text: 'El Reglamento no se puede recurrir y el Acto sí.', correct: false },
            { text: 'El Reglamento es siempre "contra legem" y el Acto "secundum legem".', correct: false },
            { text: 'El Reglamento es normativo (general) y el Acto es ejecutivo (concreto).', correct: true }
        ],
        explanation: 'El criterio clave es la "normatividad". Los apuntes explican que los Reglamentos son normas jurídicas (generales, abstractas) que innovan el ordenamiento. Los Actos Administrativos, en cambio, "se limitan a ejecutar lo previsto por dichas normas" y se agotan en su cumplimiento.'
    },
    {
        question: '¿Qué forma adoptan los Reglamentos dictados por el Consejo de Ministros?',
        answers: [
            { text: 'Orden Ministerial.', correct: false },
            { text: 'Real Decreto-Ley.', correct: false },
            { text: 'Real Decreto.', correct: true },
            { text: 'Bando Municipal.', correct: false }
        ],
        explanation: 'Los Reglamentos dictados por el Consejo de Ministros (o el Presidente del Gobierno) revisten la forma de "Real Decreto". Los apuntes aclaran que son expedidos por el Rey (Art. 62.f CE) como un trámite formal y debido, pero el autor real de la norma es el Gobierno.'
    },
    {
        question: '¿Qué forma adoptan los Reglamentos dictados por los Ministros?',
        answers: [
            { text: 'Real Decreto.', correct: false },
            { text: 'Decreto.', correct: false },
            { text: 'Reglamento Ejecutivo.', correct: false },
            { text: 'Orden Ministerial.', correct: true }
        ],
        explanation: 'Los Reglamentos dictados por los Ministros (en las materias propias de su Departamento) se titulan "Orden Ministerial". Esta denominación también se usa para las disposiciones de las Comisiones Delegadas del Gobierno, según los apuntes.'
    },
    {
        question: '¿Qué es un "Reglamento ejecutivo"?',
        answers: [
            { text: 'El que se dicta para desarrollar o pormenorizar una Ley preexistente.', correct: true },
            { text: 'El que regula materias sin ley previa.', correct: false },
            { text: 'Un sinónimo de Acto Administrativo.', correct: false },
            { text: 'Un reglamento dictado en estado de alarma.', correct: false }
        ],
        explanation: 'Es el tipo más común. Los apuntes los definen como "Reglamentos ejecutivos (secundum legem)". Son "los reglamentos que se dictan sobre la base de una Ley preexistente" con el fin de "desarrollar o pormenorizar los contenidos" de esa ley.'
    },
    {
        question: '¿Qué es un "Reglamento independiente"?',
        answers: [
            { text: 'El que contradice una Ley.', correct: false },
            { text: 'El que se dicta para regular materias sin ley previa que lo habilite.', correct: true },
            { text: 'El que desarrolla una Ley en detalle.', correct: false },
            { text: 'Un reglamento dictado por un órgano independiente.', correct: false }
        ],
        explanation: 'Se les llama "praeter legem" (al margen de la ley). Los apuntes indican que "son aquellos que se dictan para regular materias sin que exista ni remisión por parte de la ley ni previa regulación legal". Solo pueden dictarse en materias que no estén reservadas a la Ley.'
    },
    {
        question: '¿Qué es un "Reglamento de necesidad"?',
        answers: [
            { text: 'Un reglamento que desarrolla una ley necesaria.', correct: false },
            { text: 'Un reglamento que regula materias no reservadas a la ley.', correct: false },
            { text: 'Un reglamento dictado en situaciones de emergencia que puede suspender leyes.', correct: true },
            { text: 'Un reglamento interno de organización.', correct: false }
        ],
        explanation: 'Se les llama "contra legem" (contra la ley). Los apuntes señalan que "se aprueban en situaciones de emergencia pública" y su característica excepcional es que "pueden suspender temporalmente la legislación vigente" (Ej: estados de alarma, excepción y sitio).'
    },
    {
        question: '¿Se puede interponer un "recurso en vía administrativa" (ej. alzada o reposición) contra un Reglamento?',
        answers: [
            { text: 'Sí, siempre, es el primer paso.', correct: false },
            { text: 'Solo si es un Reglamento ejecutivo.', correct: false },
            { text: 'Solo si es un Reglamento independiente.', correct: false },
            { text: 'No, contra un Reglamento no cabe recurso en vía administrativa.', correct: true }
        ],
        explanation: 'No. Los apuntes son claros citando el Art. 112.3 LPAC: "Contra las disposiciones administrativas de carácter general (Reglamentos) no cabrá recurso en vía administrativa". Solo se pueden atacar directamente ante los tribunales (recurso contencioso-administrativo).'
    },
    {
        question: '¿Qué significa el principio de "inderogabilidad singular de los reglamentos"?',
        answers: [
            { text: 'Que la Administración no puede dictar un acto singular contrario a su propio reglamento.', correct: true },
            { text: 'Que un Reglamento no puede derogar una Ley.', correct: false },
            { text: 'Que un Reglamento solo puede derogarse por otro de igual rango.', correct: false },
            { text: 'Que los Jueces no pueden derogar reglamentos.', correct: false }
        ],
        explanation: 'Este principio (Art. 37 LPAC) es clave. Significa que la Administración está sometida a sus propios reglamentos. "La Administración autora de un reglamento no puede dictar actos singulares en contradicción con el mismo", aunque el órgano que dicte el acto sea de igual o superior jerarquía.'
    },
    {
        question: '¿Puede un Reglamento establecer delitos, faltas o sanciones?',
        answers: [
            { text: 'Sí, si es un Real Decreto.', correct: false },
            { text: 'No, un Reglamento no puede tipificar delitos ni establecer sanciones.', correct: true },
            { text: 'Sí, pero solo sanciones leves.', correct: false },
            { text: 'Solo si es un Reglamento de necesidad.', correct: false }
        ],
        explanation: 'No. Esto es un límite material fundamental por el principio de reserva de ley. Los apuntes citan el Art. 128 LPAC: "Los reglamentos no pueden tipificar delitos, faltas o infracciones administrativas ni establecer penas o sanciones".'
    },
    {
        question: 'En el ámbito estatal, ¿qué norma tiene mayor jerarquía: una Orden Ministerial o un Real Decreto?',
        answers: [
            { text: 'La Orden Ministerial.', correct: false },
            { text: 'Tienen el mismo rango.', correct: false },
            { text: 'El Real Decreto.', correct: true },
            { text: 'Depende de la materia que regulen.', correct: false }
        ],
        explanation: 'El Real Decreto. Los apuntes establecen la jerarquía (Art 23.2 Ley 50/1997): 1º Real Decreto (del Presidente o Consejo de Ministros) y 2º Disposiciones aprobadas por Orden Ministerial. Por tanto, una Orden Ministerial nunca puede contradecir a un Real Decreto.'
    },
    {
        question: '¿Qué es el "recurso directo" contra un Reglamento?',
        answers: [
            { text: 'Impugnar el propio Reglamento ante los tribunales contencioso-administrativos.', correct: true },
            { text: 'Un recurso administrativo ante el órgano superior.', correct: false },
            { text: 'Impugnar un acto que aplica el Reglamento, pidiendo que el Reglamento es ilegal.', correct: false },
            { text: 'La revisión de oficio que hace la propia Administración.', correct: false }
        ],
        explanation: 'El recurso directo es una de las vías de control judicial. Los apuntes explican que su "Objeto: el propio reglamento". Se solicita al tribunal que "examine y declare la invalidez de la norma". Debe interponerse en el plazo de dos meses desde la publicación del reglamento.'
    },
    {
        question: '¿Qué es el "recurso indirecto" contra un Reglamento?',
        answers: [
            { text: 'Impugnar el propio Reglamento en el plazo de 2 meses.', correct: false },
            { text: 'Impugnar un acto administrativo de aplicación, basándose en que el Reglamento es ilegal.', correct: true },
            { text: 'Pedir al Tribunal Constitucional que lo anule.', correct: false },
            { text: 'Un recurso administrativo de alzada.', correct: false }
        ],
        explanation: 'En el recurso indirecto, el "Objeto: un acto administrativo". Lo que se recurre es el acto, pero "con fundamento en la invalidez del reglamento que aplica". Si el juez anula el acto por esta razón, debe plantear la "cuestión de ilegalidad" para que el tribunal competente anule el reglamento.'
    },
    {
        question: '¿Qué es la "vía de excepción" (o inaplicación judicial)?',
        answers: [
            { text: 'Anular el reglamento con efectos para todos (erga omnes).', correct: false },
            { text: 'Un recurso administrativo especial.', correct: false },
            { text: 'Un mecanismo de control del Tribunal Constitucional.', correct: false },
            { text: 'Que un Juez (de cualquier jurisdicción) decida no aplicar un reglamento ilegal a un caso concreto.', correct: true }
        ],
        explanation: 'Es un control judicial importante. Según el Art. 6 LOPJ, "los Jueces y Tribunales no aplicarán los Reglamentos... contrarios a la Constitución, a la ley...". Los apuntes aclaran que es una "simple inaplicación de la norma al caso concreto", no implica la anulación del reglamento, que seguirá en vigor.'
    },
    {
        question: '¿Puede la Administración delegar su potestad reglamentaria?',
        answers: [
            { text: 'Sí, libremente.', correct: false },
            { text: 'Solo a órganos de la misma Administración.', correct: false },
            { text: 'No, la Ley 40/2015 lo prohíbe con carácter general.', correct: true },
            { text: 'Solo a los ciudadanos.', correct: false }
        ],
        explanation: 'La regla general es que no. Los apuntes indican que "La Ley 40/2015... prohíbe con carácter general la delegación de la potestad reglamentaria". Solo pueden ejercerla los órganos que la tengan atribuida como competencia propia.'
    },
    {
        question: '¿Qué son los Reglamentos "internos o de organización"?',
        answers: [
            { text: 'Los que regulan las relaciones con los ciudadanos.', correct: false },
            { text: 'Los que agotan su eficacia en la propia Administración, sin afectar a ciudadanos.', correct: true },
            { text: 'Los que se dictan sin ley previa.', correct: false },
            { text: 'Los que desarrollan una ley.', correct: false }
        ],
        explanation: 'Es una clasificación según su contenido. Los apuntes los definen como aquellos que "carecen de trascendencia directa sobre la esfera de los administrados y agotan su eficacia en la propia Administración". Se oponen a los reglamentos "externos o de relación".'
    },
    {
        question: '¿Quién tiene la potestad reglamentaria en el ámbito local (Ayuntamientos)?',
        answers: [
            { text: 'El Alcalde, mediante Bandos.', correct: false },
            { text: 'La Junta de Gobierno Local.', correct: false },
            { text: 'El Pleno del Ayuntamiento.', correct: true },
            { text: 'El Secretario Municipal.', correct: false }
        ],
        explanation: 'La Ley de Bases de Régimen Local "atribuye competencia para dictar Reglamentos al Plenos de los Ayuntamientos y Diputaciones Provinciales". Los apuntes aclaran que los Bandos del Alcalde tienen un "carácter normativo es muy limitado".'
    },
    {
        question: '¿Qué es el mecanismo de "deslegalización"?',
        answers: [
            { text: 'Cuando un reglamento contradice una ley y la anula.', correct: false },
            { text: 'Cuando un juez inaplica una ley.', correct: false },
            { text: 'Cuando el Tribunal Constitucional anula una ley.', correct: false },
            { text: 'Cuando una ley declara que una materia antes regulada por ley, ahora será regulada por reglamento.', correct: true }
        ],
        explanation: 'Es un mecanismo para flexibilizar la regulación. Los apuntes explican que ocurre "cuando el propio legislador desea (...) que el cambio no se produzca mediante... una nueva ley (...) sino por la vía más rápida de la emisión de un Reglamento". La nueva ley "deslegaliza" la materia.'
    },
    {
        question: '¿Qué característica significa que el Reglamento "no se agota con su aplicación"?',
        answers: [
            { text: 'Carácter secundario.', correct: false },
            { text: 'Carácter normativo (general y abstracto).', correct: true },
            { text: 'Carácter gubernativo.', correct: false },
            { text: 'Carácter fiscalizable.', correct: false }
        ],
        explanation: 'Es su "Carácter normativo". Los apuntes señalan que, al ser una norma general y abstracta, "no se agota con su aplicación, por tanto, es imprescriptible". Un acto administrativo, en cambio, sí se agota al aplicarse una vez.'
    },
    {
        question: '¿Cuál es uno de los "fundamentos prácticos" de la potestad reglamentaria?',
        answers: [
            { text: 'La reserva de ley.', correct: false },
            { text: 'El mandato del Tribunal Constitucional.', correct: false },
            { text: 'La agilidad y eficacia para adaptarse a circunstancias cambiantes.', correct: true },
            { text: 'El principio de inderogabilidad singular.', correct: false }
        ],
        explanation: 'Los apuntes destacan como fundamentos prácticos la "Agilidad", "Eficacia" y "Complejidad técnica". El reglamento "resulta más idóneo para adaptarse a las cambiantes circunstancias" que una ley, cuyo procedimiento de aprobación es mucho más lento.'
    },
    {
        question: '¿Qué significa el "carácter secundario" de un Reglamento?',
        answers: [
            { text: 'Que no es muy importante.', correct: false },
            { text: 'Que está subordinado a la Ley y a la Constitución.', correct: true },
            { text: 'Que solo lo dictan órganos secundarios.', correct: false },
            { text: 'Que solo regula materias secundarias.', correct: false }
        ],
        explanation: 'El carácter secundario es clave: "El Reglamento está subordinado a la Ley". Esto significa que "no podrá vulnerar la Constitución o las leyes". Es una norma "secundum legem" (según la ley), nunca "contra legem" (salvo los de necesidad).'
    },
    {
        question: '¿Qué es la "revisión de oficio" de un Reglamento?',
        answers: [
            { text: 'Un recurso que pueden poner los ciudadanos.', correct: false },
            { text: 'El control que hace el Tribunal Constitucional.', correct: false },
            { text: 'La inaplicación que hace un juez.', correct: false },
            { text: 'La posibilidad de que la propia Administración declare la nulidad de su reglamento.', correct: true }
        ],
        explanation: 'Es un mecanismo de control. Los apuntes lo definen (Art. 106.2 LPAC) como la "posibilidad reconocida (...) [de que] las Administraciones Públicas de oficio (...) podrán declarar la nulidad de las disposiciones administrativas". Requiere dictamen favorable del Consejo de Estado.'
    },
    {
        question: '¿Qué principio de buena regulación exige que la norma sea el "instrumento más adecuado" para el interés general?',
        answers: [
            { text: 'Principio de proporcionalidad.', correct: false },
            { text: 'Principio de necesidad y eficacia.', correct: true },
            { text: 'Principio de transparencia.', correct: false },
            { text: 'Principio de seguridad jurídica.', correct: false }
        ],
        explanation: 'Es el "Principio de Necesidad y eficacia" (Art. 129 LPAC). Los apuntes indican que este principio exige que "la iniciativa normativa debe estar justificada por una razón de interés general (...) y ser el instrumento más adecuado para garantizar su consecución".'
    },
    {
        question: '¿Qué principio de buena regulación exige que la norma contenga la "regulación imprescindible"?',
        answers: [
            { text: 'Principio de transparencia.', correct: false },
            { text: 'Principio de necesidad y eficacia.', correct: false },
            { text: 'Principio de seguridad jurídica.', correct: false },
            { text: 'Principio de proporcionalidad.', correct: true }
        ],
        explanation: 'Es el "Principio de Proporcionalidad". Los apuntes señalan que este principio exige que "la iniciativa que se proponga deberá contener la regulación imprescindibles para atender la necesidad a cubrir", sin imponer cargas u obligaciones innecesarias.'
    },
    {
        question: '¿Qué debe hacer la Administración "con carácter previo a la elaboración" de un reglamento?',
        answers: [
            { text: 'Pedir dictamen al Consejo de Estado.', correct: false },
            { text: 'Realizar una "consulta pública".', correct: true },
            { text: 'Publicarlo en el BOE.', correct: false },
            { text: 'Realizar el trámite de audiencia.', correct: false }
        ],
        explanation: 'El Art. 133 LPAC, citado en los apuntes, establece dos vías de participación. La primera es la "Consulta pública", que se realiza "con carácter previo a la elaboración del proyecto" para recabar la opinión de los sujetos sobre los problemas, objetivos y posibles soluciones.'
    },
    {
        question: '¿Qué ocurre si un Juez anula un acto en un recurso indirecto por ser ilegal el reglamento que aplica?',
        answers: [
            { text: 'El reglamento queda anulado automáticamente.', correct: false },
            { text: 'El juez debe inaplicar el reglamento solo a ese caso.', correct: false },
            { text: 'El juez debe plantear una "cuestión de ilegalidad".', correct: true },
            { text: 'El juez debe acudir al Tribunal Constitucional.', correct: false }
        ],
        explanation: 'Este es el mecanismo clave del recurso indirecto. Los apuntes (citando el Art. 27 LJCA) explican que si el juez anula el acto, "tendrá que plantear una cuestión de ilegalidad ante el Tribunal competente para conocer del recurso directo" para que ese tribunal se pronuncie sobre la validez del reglamento.'
    },
    {
        question: '¿En qué plazo se debe interponer un "recurso directo" contra un reglamento?',
        answers: [
            { text: 'En 15 días desde la consulta pública.', correct: false },
            { text: 'En 6 meses desde que se dicta el reglamento.', correct: false },
            { text: 'No tiene plazo, se puede interponer siempre.', correct: false },
            { text: 'En 2 meses a contar desde la publicación oficial del reglamento.', correct: true }
        ],
        explanation: 'El plazo es de "dos meses a contar desde la publicación oficial del reglamento", según indican los apuntes. Si se pasa ese plazo, ya no se puede usar el recurso directo (aunque sí el indirecto, que no tiene plazo límite más allá del recurso contra el acto).'
    },
    {
        question: '¿Qué efectos tiene la sentencia que anula un Reglamento en un "recurso directo"?',
        answers: [
            { text: 'Efectos solo para las partes (inter partes).', correct: false },
            { text: 'Efectos generales (erga omnes), expulsándolo del ordenamiento.', correct: true },
            { text: 'El reglamento se suspende temporalmente.', correct: false },
            { text: 'La Administración debe indemnizar al recurrente.', correct: false }
        ],
        explanation: 'La sentencia "declarará la nulidad radical del reglamento, con efectos erga omnes, esto es, generales, expulsándolo del Ordenamiento jurídico". Los apuntes añaden que debe publicarse en el mismo boletín oficial donde se publicó el reglamento.'
    },
    {
        question: '¿Un Real Decreto-Ley es un Reglamento?',
        answers: [
            { text: 'Sí, es el reglamento de mayor jerarquía.', correct: false },
            { text: 'Sí, es un tipo de reglamento de necesidad.', correct: false },
            { text: 'No, es una norma con rango de Ley (aunque la dicte el Gobierno).', correct: true },
            { text: 'No, es un acto administrativo.', correct: false }
        ],
        explanation: 'No. Los apuntes distinguen claramente la Potestad Reglamentaria (que crea normas con rango inferior a la ley, como los Reales Decretos) de las normas con rango de Ley que dicta el Gobierno, como el "Real Decreto Ley" y el "Real Decreto Legislativo".'
    },
    {
        question: '¿Qué significa el "carácter gubernativo" de un Reglamento?',
        answers: [
            { text: 'Que es potestad de los órganos del Gobierno de las Administraciones.', correct: true },
            { text: 'Que está por encima de la Ley.', correct: false },
            { text: 'Que solo regula la organización interna del Gobierno.', correct: false },
            { text: 'Que no puede ser controlado por los jueces.', correct: false }
        ],
        explanation: 'Es una de las características listadas en los apuntes. Significa que "Es potestad de los órganos del Gobierno de las Administraciones públicas generales y territoriales". Es decir, la potestad reside en el Gobierno (estatal, autonómico) o Pleno (local).'
    },
    {
        question: '¿Quién tiene potestad reglamentaria originaria en el ámbito autonómico (ej. Andalucía)?',
        answers: [
            { text: 'El Presidente de la Comunidad.', correct: false },
            { text: 'Los Consejeros.', correct: false },
            { text: 'El Parlamento autonómico (ese tiene potestad legislativa).', correct: false },
            { text: 'El Consejo de Gobierno.', correct: true }
        ],
        explanation: 'Los apuntes indican que, en Andalucía, "El ejercicio de la potestad reglamentaria corresponde al Consejo de Gobierno". Los Consejeros y el Presidente tienen una potestad más limitada, generalmente a la organización interna o por habilitación expresa.'
    },
    {
        question: '¿Cuándo puede el Tribunal Constitucional (TC) controlar un Reglamento?',
        answers: [
            { text: 'Nunca, solo controla Leyes.', correct: false },
            { text: 'Siempre, mediante el recurso directo.', correct: false },
            { text: 'Solo si el reglamento vulnera derechos fundamentales (Recurso de Amparo).', correct: true },
            { text: 'Solo si el reglamento es estatal.', correct: false }
        ],
        explanation: 'El control del TC es excepcional. Los apuntes citan tres vías: 1) Recurso de amparo (si vulnera derechos fundamentales), 2) Conflicto de competencia (si invade competencias de otra Admón.), 3) Impugnación del Gobierno central contra reglamentos autonómicos (Art. 161.2 CE).'
    },
    {
        question: 'Si un particular pide a la Administración que declare nulo un Reglamento y esta no contesta, ¿qué pasa?',
        answers: [
            { text: 'Se produce silencio positivo.', correct: false },
            { text: 'No se puede pedir, la revisión de oficio de reglamentos es solo "de oficio".', correct: true },
            { text: 'Se produce silencio negativo.', correct: false },
            { text: 'Se produce la caducidad del procedimiento.', correct: false }
        ],
        explanation: '¡Es una pregunta trampa! Los apuntes distinguen: la revisión de oficio de *actos* puede ser de oficio o a instancia de parte. Pero la de *reglamentos* (Art 106.2 LPAC) "solo puede instarse de oficio" por la propia Administración. El ciudadano debe usar el recurso directo o indirecto.'
    }
];

questions_medium['tema2'] = [
    {
        question: '¿Cuál es la diferencia de efectos entre la "vía de excepción" (Art. 6 LOPJ) y el "recurso directo"?',
        answers: [
            { text: 'Ninguna, ambas anulan el reglamento.', correct: false },
            { text: 'La vía de excepción anula el reglamento y el recurso directo solo lo inaplica.', correct: false },
            { text: 'La vía de excepción es administrativa y el recurso directo es judicial.', correct: false },
            { text: 'La vía de excepción solo inaplica (efecto inter partes) y el recurso directo anula (efecto erga omnes).', correct: true }
        ],
        explanation: 'La "vía de excepción" (o inaplicación) es una "simple inaplicación de la norma al caso concreto", el reglamento sigue en vigor. En cambio, la sentencia de un "recurso directo" declara la "nulidad radical del reglamento, con efectos erga omnes, esto es, generales, expulsándolo del Ordenamiento jurídico".'
    },
    {
        question: 'Un Ministro dicta una Orden Ministerial que contradice un Real Decreto. ¿Qué principio se vulnera?',
        answers: [
            { text: 'Principio de Inderogabilidad Singular.', correct: false },
            { text: 'Principio de Jerarquía Normativa.', correct: true },
            { text: 'Principio de Reserva de Ley.', correct: false },
            { text: 'Principio de Proporcionalidad.', correct: false }
        ],
        explanation: 'Se vulnera el Principio de Jerarquía Normativa. Los apuntes son claros al establecer la jerarquía (Art 23.2 Ley 50/1997): 1º Real Decreto y 2º Orden Ministerial. Una norma de rango inferior (Orden) no puede contradecir a una de rango superior (Real Decreto).'
    },
    {
        question: 'Un Alcalde dicta un acto (una licencia) que contradice una Ordenanza Municipal (un Reglamento). ¿Qué principio vulnera?',
        answers: [
            { text: 'Principio de Jerarquía Normativa.', correct: false },
            { text: 'Principio de Competencia.', correct: false },
            { text: 'Principio de Reserva de Ley.', correct: false },
            { text: 'Principio de Inderogabilidad Singular de los Reglamentos.', correct: true }
        ],
        explanation: 'Vulnera el Principio de Inderogabilidad Singular (Art. 37 LPAC). Los apuntes explican que "La Administración autora de un reglamento no puede dictar actos singulares en contradicción con el mismo". La Ordenanza es un reglamento, y el Alcalde (parte de la Admón. autora) no puede incumplirla con un acto particular.'
    },
    {
        question: '¿Por qué la potestad reglamentaria del Gobierno (Art. 97 CE) es "originaria" y la de los Ministros es "derivada"?',
        answers: [
            { text: 'Porque el Gobierno es más importante que los Ministros.', correct: false },
            { text: 'Porque la CE se la da directamente al Gobierno, mientras que los Ministros la reciben de la Ley.', correct: true },
            { text: 'Porque el Gobierno firma Reales Decretos y los Ministros Órdenes.', correct: false },
            { text: 'Porque los Ministros no tienen potestad reglamentaria.', correct: false }
        ],
        explanation: 'Los apuntes explican que el Gobierno (Art. 97 CE) "dispone de la potestad reglamentaria originaria porque la propia Constitución se la atribuye". En cambio, la CE no la atribuye a los Ministros; estos la tienen porque una Ley (la Ley del Gobierno) se la concede. Por eso su potestad es "derivada" (de la ley).'
    },
    {
        question: '¿Cuál es la diferencia clave entre un "Reglamento ejecutivo" y un "Real Decreto Legislativo"?',
        answers: [
            { text: 'El ejecutivo lo dicta el Ministro y el legislativo el Gobierno.', correct: false },
            { text: 'El ejecutivo tiene rango de ley y el legislativo rango de reglamento.', correct: false },
            { text: 'Ambos desarrollan una ley, pero el ejecutivo tiene rango de reglamento y el legislativo rango de ley.', correct: true },
            { text: 'No hay diferencia, son lo mismo.', correct: false }
        ],
        explanation: 'Ambos desarrollan una ley previa (delegación legislativa en un caso, potestad reglamentaria en el otro). La diferencia fundamental, como se deduce de los apuntes, es el RANGO: el Real Decreto Legislativo tiene "rango de Ley", mientras que el Reglamento ejecutivo tiene "rango formal inferior al de las Leyes".'
    },
    {
        question: '¿En qué se diferencian los "Reglamentos independientes" (praeter legem) de los "Reglamentos de necesidad" (contra legem)?',
        answers: [
            { text: 'Los independientes regulan sin ley previa; los de necesidad pueden suspender la ley vigente.', correct: true },
            { text: 'Los independientes son ilegales; los de necesidad son legales.', correct: false },
            { text: 'Los independientes los dicta el Gobierno; los de necesidad los Ministros.', correct: false },
            { text: 'Los independientes son internos; los de necesidad son externos.', correct: false }
        ],
        explanation: 'La clave es su relación con la ley. Los "independientes" (praeter legem) actúan "al margen de la ley", regulando materias donde no hay ley. Los de "necesidad" (contra legem) actúan "contra la ley", ya que los apuntes indican que "pueden suspender temporalmente la legislación vigente" por una emergencia.'
    },
    {
        question: 'Un reglamento ejecutivo que regula una materia con "reserva de ley"...',
        answers: [
            { text: '...es nulo de pleno derecho.', correct: false },
            { text: '...solo puede tener carácter innovativo.', correct: false },
            { text: '...se convierte automáticamente en un reglamento independiente.', correct: false },
            { text: '...solo puede tener la función complementaria indispensable, sin innovar.', correct: true }
        ],
        explanation: 'Los apuntes establecen un límite claro: "Si opera sobre materias reservadas a la ley, su función complementaria debe ser la indispensable y no puede tener carácter innovativo alguno". Solo puede pormenorizar lo que la ley ya regula. Si innova o regula más allá, vulnera la reserva de ley.'
    },
    {
        question: '¿Por qué un Reglamento "no se agota con su aplicación" y un Acto Administrativo sí?',
        answers: [
            { text: 'Porque el Reglamento es más largo que el Acto.', correct: false },
            { text: 'Porque el Reglamento es una norma (abstracta) y el Acto una ejecución (concreta).', correct: true },
            { text: 'Porque el Reglamento lo dicta el Gobierno y el Acto un órgano inferior.', correct: false },
            { text: 'Porque el Reglamento no se puede recurrir y el Acto sí.', correct: false }
        ],
        explanation: 'Esta es la diferencia clave de "normatividad". Los apuntes dicen que el Reglamento "tiene vocación de permanencia" y es "susceptible de una multitud de actos de aplicación". El Acto, en cambio, "se agota en sí mismo" (ej: una multa se paga y el acto se extingue).'
    },
    {
        question: '¿Qué dos fundamentos (razones) principales existen para reconocer la potestad reglamentaria a la Administración?',
        answers: [
            { text: 'El fundamento histórico y el territorial.', correct: false },
            { text: 'El fundamento de jerarquía y el de competencia.', correct: false },
            { text: 'El fundamento práctico (agilidad, eficacia) y el jurídico-positivo (Art. 97 CE).', correct: true },
            { text: 'El fundamento de necesidad y el de proporcionalidad.', correct: false }
        ],
        explanation: 'Los apuntes destacan dos tipos de fundamentos: 1º Fundamentos prácticos (agilidad, eficacia, versatilidad para adaptarse a cambios) y 2º Fundamentos jurídico-positivos (la propia Constitución en el Art. 97 CE se la concede al Gobierno).'
    },
    {
        question: '¿Qué significa que un Reglamento es "fiscalizable judicialmente"?',
        answers: [
            { text: 'Que la Administración puede revisarlo de oficio.', correct: false },
            { text: 'Que los ciudadanos pueden votar para anularlo.', correct: false },
            { text: 'Que los Tribunales controlan la potestad reglamentaria y pueden anular reglamentos ilegales.', correct: true },
            { text: 'Que el Gobierno puede fiscalizar a los Ministros.', correct: false }
        ],
        explanation: 'Es una de las características esenciales del reglamento en un Estado de Derecho. Los apuntes citan el Art. 106.1 CE: "Los Tribunales controlan la potestad reglamentaria". Esto permite a los jueces (vía recurso directo, indirecto o excepción) controlar que los reglamentos respeten la Constitución y la Ley.'
    },
    {
        question: '¿Un "Bando Municipal" dictado por un Alcalde es un Reglamento con pleno poder normativo?',
        answers: [
            { text: 'No, su carácter normativo es muy limitado, ciñéndose a recordar normas o exhortar conductas.', correct: true },
            { text: 'Sí, es la norma suprema en el municipio.', correct: false },
            { text: 'Sí, tiene el mismo rango que una Ordenanza aprobada por el Pleno.', correct: false },
            { text: 'No, es un acto administrativo, no una norma.', correct: false }
        ],
        explanation: 'No. La potestad reglamentaria local reside en el Pleno (que dicta Ordenanzas). Los apuntes aclaran que los Bandos del Alcalde tienen un "carácter normativo es muy limitado" y se reservan a "cuestiones de índole menor", como "recordar una norma vigente o a exhortar una determinada conducta".'
    },
    {
        question: 'Un Consejero de una C. Autónoma (ej. Andalucía) quiere dictar un reglamento que afecta a los ciudadanos. ¿Puede?',
        answers: [
            { text: 'Sí, tiene potestad originaria como el Consejo de Gobierno.', correct: false },
            { text: 'No, los Consejeros solo dictan reglamentos internos de organización.', correct: false },
            { text: 'Solo si una ley o un reglamento del Consejo de Gobierno le habilita específicamente para ello.', correct: true },
            { text: 'No, en las CCAA solo el Presidente dicta reglamentos.', correct: false }
        ],
        explanation: 'La potestad originaria la tiene el Consejo de Gobierno. Los apuntes de Andalucía señalan que los Consejeros tienen potestad para lo interno, pero "Fuera de estos supuestos, sólo podrán dictar reglamentos cuando sean específicamente habilitadas para ello por una ley o por un reglamento del Consejo de Gobierno".'
    },
    {
        question: '¿Cuál es la diferencia entre un "Reglamento interno" y un "Reglamento independiente"?',
        answers: [
            { text: 'No hay diferencia, son lo mismo.', correct: false },
            { text: 'Interno se clasifica por contenido (eficacia ad-intra); Independiente por su relación con la ley (sin ley previa).', correct: true },
            { text: 'Interno es "contra legem"; Independiente es "secundum legem".', correct: false },
            { text: 'Interno lo dicta un Ministro; Independiente lo dicta el Gobierno.', correct: false }
        ],
        explanation: 'Pertenecen a clasificaciones distintas, como explican los apuntes. "Interno" (por contenido) se opone a "Externo" (si afecta a ciudadanos). "Independiente" (por relación con la ley) se opone a "Ejecutivo" (si desarrolla una ley). Un reglamento independiente puede ser, a su vez, interno o externo.'
    },
    {
        question: 'Si la Administración dicta un acto singular (una licencia) que contradice su propio reglamento, ¿qué debe hacer un Juez?',
        answers: [
            { text: 'Anular el reglamento por ser contradictorio.', correct: false },
            { text: 'Validar el acto, porque tiene rango superior al reglamento.', correct: false },
            { text: 'Anular el acto singular por vulnerar el principio de inderogabilidad singular.', correct: true },
            { text: 'Validar el acto, porque la Administración puede dispensarse de sus propias normas.', correct: false }
        ],
        explanation: 'El acto es nulo. El Art. 37 LPAC (citado en los apuntes) prohíbe esto (Inderogabilidad Singular). La Administración está sometida a sus propios reglamentos. La única excepción sería que el propio reglamento autorizase "dispensas", pero si no lo hace, el acto es nulo.'
    },
    {
        question: '¿Qué es el "Plan Anual Normativo" (Art. 129 LPAC)?',
        answers: [
            { text: 'Un reglamento que regula cómo hacer planes.', correct: false },
            { text: 'Un documento donde la Administración publica anualmente las leyes y reglamentos que planea aprobar.', correct: true },
            { text: 'El plan de estudios de Derecho Administrativo.', correct: false },
            { text: 'Un recurso contra los reglamentos ilegales.', correct: false }
        ],
        explanation: 'Forma parte de los principios de buena regulación (planificación). Los apuntes indican que "Anualmente, las Administraciones Públicas harán público un Plan Normativo que contendrá las iniciativas legales o reglamentarias que vayan a ser elevadas para su aprobación en el año siguiente".'
    },
    {
        question: '¿Qué ocurre si un reglamento se dicta sin el trámite de "consulta pública" (Art. 133 LPAC)?',
        answers: [
            { text: 'No pasa nada, es un trámite voluntario.', correct: false },
            { text: 'El reglamento solo es válido para la Administración, no para los ciudadanos.', correct: false },
            { text: 'El reglamento se convierte en un acto administrativo.', correct: false },
            { text: 'El reglamento incurre en un vicio formal que puede llevar a su nulidad.', correct: true }
        ],
        explanation: 'Los trámites de elaboración (límites formales) son obligatorios. Los apuntes señalan que los reglamentos "deben aprobarse respetando escrupulosamente el procedimiento previsto". Omitir un trámite preceptivo como la consulta pública es un "vicio formal" que "da lugar a la nulidad del Reglamento".'
    },
    {
        question: 'Si un Reglamento vulnera la Constitución, ¿cuál es la sanción?',
        answers: [
            { text: 'La nulidad de pleno derecho (Art. 47.2 LPAC).', correct: true },
            { text: 'La anulabilidad (es subsanable).', correct: false },
            { text: 'Una sanción económica al Ministro.', correct: false },
            { text: 'La suspensión temporal del reglamento.', correct: false }
        ],
        explanation: 'El Art. 47.2 LPAC (citado en los apuntes) es taxativo. Serán "nulas de pleno derecho las disposiciones administrativas [Reglamentos] que vulneren la Constitución, las leyes u otras disposiciones administrativas de rango superior".'
    },
    {
        question: '¿Qué diferencia hay entre la "revisión de oficio" de un reglamento (Art. 106 LPAC) y la "vía de excepción" (Art. 6 LOPJ)?',
        answers: [
            { text: 'La revisión es para actos y la excepción para reglamentos.', correct: false },
            { text: 'La revisión la hace la Administración y la excepción un Juez.', correct: true },
            { text: 'La revisión anula el acto y la excepción anula el reglamento.', correct: false },
            { text: 'No hay diferencia, son lo mismo.', correct: false }
        ],
        explanation: 'La "revisión de oficio" (Art. 106) es un mecanismo donde "la propia Administración autora del reglamento acuerda su invalidez". La "vía de excepción" (Art. 6 LOPJ) es un control judicial donde "los Jueces y Tribunales no aplicarán" el reglamento ilegal a un caso concreto.'
    },
    {
        question: 'Si un reglamento es contrario a la ley, pero un ciudadano no lo recurre en 2 meses (plazo del recurso directo), ¿puede hacer algo?',
        answers: [
            { text: 'No, el reglamento se vuelve legal por el paso del tiempo.', correct: false },
            { text: 'Sí, puede esperar a que le apliquen el reglamento con un acto y recurrir ese acto (recurso indirecto).', correct: true },
            { text: 'Sí, puede interponer un recurso de alzada contra el reglamento.', correct: false },
            { text: 'Sí, puede pedir la revisión de oficio (que solo la Admón. puede iniciar).', correct: false }
        ],
        explanation: 'Ha perdido la oportunidad del "recurso directo". Sin embargo, como explican los apuntes, el "recurso indirecto" no tiene plazo (más allá del plazo para recurrir el acto de aplicación). Puede esperar a recibir un acto basado en ese reglamento y recurrir dicho acto alegando la ilegalidad del reglamento.'
    },
    {
        question: '¿Cuál es la diferencia entre el "trámite de audiencia" y la "consulta pública" (Art. 133 LPAC)?',
        answers: [
            { text: 'La consulta es para ciudadanos y la audiencia para organizaciones.', correct: false },
            { text: 'La consulta es para reglamentos y la audiencia para actos.', correct: false },
            { text: 'La consulta es vinculante y la audiencia no.', correct: false },
            { text: 'La consulta es "previa" (antes de redactar) y la audiencia es "durante" (sobre el borrador).', correct: true }
        ],
        explanation: 'El momento es la clave. Los apuntes explican que la "Consulta pública" es "con carácter previo a la elaboración del proyecto" (para recabar opiniones sobre la idea). La "Audiencia" (o información pública) se da una vez ya existe un borrador, para que los afectados opinen sobre el texto redactado.'
    },
    {
        question: '¿Cuál de estos NO es un "límite material" (de fondo) de la potestad reglamentaria?',
        answers: [
            { text: 'Respetar la Constitución y las Leyes.', correct: false },
            { text: 'No regular materias reservadas a la Ley.', correct: false },
            { text: 'Realizar el trámite de audiencia pública.', correct: true },
            { text: 'No tipificar sanciones.', correct: false }
        ],
        explanation: 'Realizar el trámite de audiencia es un "límite formal" (de procedimiento), no material. Los límites materiales (o sustanciales), como listan los apuntes, se refieren al contenido: respetar la jerarquía (Constitución, Ley) y no invadir materias reservadas a la Ley (como crear sanciones).'
    },
    {
        question: '¿Por qué la potestad reglamentaria de los Consejeros de Andalucía es más limitada que la del Consejo de Gobierno?',
        answers: [
            { text: 'Porque la CE solo da potestad al Consejo de Gobierno.', correct: false },
            { text: 'Porque los Consejeros no pueden dictar "Decretos", solo "Leyes".', correct: false },
            { text: 'Porque los Consejeros tienen prohibido dictar reglamentos.', correct: false },
            { text: 'Porque su potestad se limita a organización interna, salvo habilitación expresa.', correct: true }
        ],
        explanation: 'La ley andaluza (citada en los apuntes) da la potestad principal al Consejo de Gobierno. A los Consejeros les da potestad "en lo relativo a la organización y materias internas". Para dictar reglamentos "externos" (que afecten a ciudadanos) "sólo podrán... cuando sean específicamente habilitadas".'
    },
    {
        question: 'Si un acto administrativo se basa en un reglamento que luego es anulado, ¿qué pasa con el acto si ya es firme?',
        answers: [
            { text: 'Se anula automáticamente.', correct: false },
            { text: 'No le afecta, la revisión de oficio del reglamento no afecta a actos firmes.', correct: true },
            { text: 'Se convierte en nulo de pleno derecho.', correct: false },
            { text: 'El ciudadano debe ser indemnizado siempre.', correct: false }
        ],
        explanation: 'Esta es una protección de la seguridad jurídica. Los apuntes, al hablar de la revisión de oficio (Art 106.4), señalan que "Esta declaración [de nulidad del reglamento] no afecta a los actos firmes dictados en su aplicación". El acto firme, aunque se base en un reglamento nulo, se mantiene.'
    },
    {
        question: '¿Un Real Decreto-Ley y un Real Decreto Legislativo tienen el mismo valor?',
        answers: [
            { text: 'No, el Real Decreto-Ley tiene rango de reglamento y el Legislativo rango de Ley.', correct: false },
            { text: 'No, el Real Decreto-Ley es del Gobierno y el Legislativo de los Ministros.', correct: false },
            { text: 'Sí, ambos son reglamentos.', correct: false },
            { text: 'Sí, ambos tienen rango de Ley.', correct: true }
        ],
        explanation: 'Ambos son normas dictadas por el Gobierno, pero, como se deduce de los apuntes, ambos tienen "rango de Ley". Se diferencian del "Real Decreto" (a secas), que es un reglamento. El Decreto-Ley es para urgencia y el Legislativo es por delegación de las Cortes.'
    },
    {
        question: '¿Cuál es la principal diferencia de efectos entre un "recurso directo" y un "recurso indirecto" contra un reglamento?',
        answers: [
            { text: 'El directo anula el acto, el indirecto anula el reglamento.', correct: false },
            { text: 'El directo tiene efectos "erga omnes" (para todos) y el indirecto "inter partes" (para el caso).', correct: true },
            { text: 'El directo se presenta ante la Administración y el indirecto ante los tribunales.', correct: false },
            { text: 'El directo tiene un plazo de 2 meses y el indirecto de 6 meses.', correct: false }
        ],
        explanation: 'La sentencia de un "recurso directo" anula el reglamento "con efectos erga omnes, esto es, generales". En el "recurso indirecto", la sentencia anula el acto (efecto "inter partes"), y el reglamento solo será anulado "erga omnes" si se plantea y estima la "cuestión de ilegalidad".'
    },
    {
        question: '¿Por qué la Administración tiene potestad reglamentaria si el Poder Legislativo (Cortes) ya hace las leyes?',
        answers: [
            { text: 'Porque el Gobierno tiene más poder que las Cortes.', correct: false },
            { text: 'Porque los reglamentos tienen rango de ley.', correct: false },
            { text: 'Porque la Administración no está sometida a las leyes.', correct: false },
            { text: 'Porque es más ágil y eficaz para regular detalles técnicos y cambiantes.', correct: true }
        ],
        explanation: 'Es por los "fundamentos prácticos" que citan los apuntes. El Parlamento no puede regularlo todo al detalle. El reglamento es "más idóneo para adaptarse a las cambiantes circunstancias" (agilidad, eficacia) y para regular la "complejidad técnica" de ciertas materias.'
    },
    {
        question: 'Si un reglamento impone un nuevo tributo (impuesto), ¿es legal?',
        answers: [
            { text: 'Sí, si es un Real Decreto.', correct: false },
            { text: 'No, porque la creación de tributos es una materia reservada a la Ley.', correct: true },
            { text: 'Sí, si lo aprueba el Ministro de Hacienda.', correct: false },
            { text: 'No, salvo que sea un reglamento de necesidad.', correct: false }
        ],
        explanation: 'No es legal. Es un límite material (sustancial) de la potestad reglamentaria. Los apuntes citan el Art. 128 LPAC, que prohíbe a los reglamentos "establecer (...) tributos, exacciones parafiscales u otras cargas". Esto es "materia reservada a la Ley".'
    },
    {
        question: '¿Un Juez de lo Civil puede negarse a aplicar un reglamento administrativo que considera ilegal?',
        answers: [
            { text: 'No, solo pueden hacerlo los jueces de lo contencioso-administrativo.', correct: false },
            { text: 'No, debe plantear una "cuestión de ilegalidad" ante el Tribunal Supremo.', correct: false },
            { text: 'Sí, por la "vía de excepción" del Art. 6 de la LOPJ.', correct: true },
            { text: 'Sí, pero solo si el reglamento es de un Ayuntamiento.', correct: false }
        ],
        explanation: 'Sí puede. Los apuntes, al explicar la "vía de excepción" (Art. 6 LOPJ), señalan que es un medio "en poder de los jueces y tribunales de cualquier jurisdicción". Por lo tanto, un juez civil, penal o laboral, si considera ilegal un reglamento que debe aplicar a su caso, simplemente "no lo aplicará".'
    },
    {
        question: '¿Qué es una "reserva de dispensación" y por qué está prohibida?',
        answers: [
            { text: 'Es un tipo de reglamento de necesidad.', correct: false },
            { text: 'Es un trámite de audiencia especial en la creación de reglamentos.', correct: false },
            { text: 'Es cuando un reglamento se reserva a la ley.', correct: false },
            { text: 'Es un acto que incumple un reglamento sin que este lo permita, y es nulo.', correct: true }
        ],
        explanation: 'Está ligada a la "inderogabilidad singular". Los apuntes indican que un acto no puede contradecir un reglamento. La única excepción es que el propio reglamento "contenga la autorización de dispensas". Si no lo contiene y la Administración se salta el reglamento, "se incurre en una reserva de dispensación, lo que determina la nulidad del acto".'
    }
];

questions_hard['tema2'] = [
    {
        question: '¿Cuál de estas afirmaciones sobre la "inderogabilidad singular de los reglamentos" es FALSA?',
        answers: [
            { text: 'Impide a un órgano dictar un acto particular contra su propio reglamento.', correct: false },
            { text: 'Permite a la Administración dictar un acto contrario si lo motiva suficientemente.', correct: true },
            { text: 'Afecta incluso si el órgano que dicta el acto es superior al que dictó el reglamento.', correct: false },
            { text: 'La sanción a un acto que la vulnera es la nulidad (Art. 37 LPAC).', correct: false }
        ],
        explanation: 'Es FALSO que se pueda incumplir con motivación. Los apuntes son claros: "La Administración... está sometida a... sus propios reglamentos". La única excepción (dispensa) debe estar prevista "en el propio Reglamento". Si no lo está, el acto es nulo (Art. 37 LPAC), por mucho que se motive.'
    },
    {
        question: '¿Cuál es la excepción a la regla general de que la potestad reglamentaria es indelegable (Art. 9.2.b LRJSP)?',
        answers: [
            { text: 'Los Ministros pueden delegarla en los Secretarios de Estado.', correct: false },
            { text: 'El Presidente del Gobierno puede delegarla en la Vicepresidenta.', correct: false },
            { text: 'No existen excepciones, es una prohibición absoluta.', correct: false },
            { text: 'El Pleno de municipios de gran población puede delegarla en Comisión.', correct: true }
        ],
        explanation: 'Los apuntes establecen la prohibición general de delegar la potestad reglamentaria. Sin embargo, mencionan "algunas excepciones", citando expresamente la del "artículo 123.3 de la Ley Reguladora de las Bases de Régimen Local", que permite al Pleno de municipios de gran población delegar la aprobación de Ordenanzas en Comisión.'
    },
    {
        question: 'Un reglamento ejecutivo regula una materia NO reservada a la ley. Según los apuntes, ¿puede este reglamento "innovar" el ordenamiento?',
        answers: [
            { text: 'No, los reglamentos ejecutivos nunca pueden innovar, solo pormenorizar.', correct: false },
            { text: 'Sí, al no ser materia reservada, puede incorporar reglas que en la ley solo están enunciadas o implícitas.', correct: true },
            { text: 'Sí, puede incluso contradecir la ley si es para mejorarla.', correct: false },
            { text: 'No, en ese caso se convierte en un reglamento independiente.', correct: false }
        ],
        explanation: 'Sí puede. Los apuntes distinguen: "Si opera sobre materias reservadas a la ley, su función... no puede tener carácter innovativo". "En cambio, si se trata de materias no reservadas, las posibilidades reguladoras del Reglamento cambian, se agrandan, pudiendo innovar el ordenamiento...".'
    },
    {
        question: '¿Qué es la "cuestión de ilegalidad" (Art. 27 LJCA) y cuándo se utiliza?',
        answers: [
            { text: 'Es el recurso directo que un ciudadano plantea contra un reglamento.', correct: false },
            { text: 'La vía que usa el Tribunal Constitucional para controlar un reglamento.', correct: false },
            { text: 'Es el mecanismo que usa un Juez cuando, tras anular un acto en un recurso indirecto, eleva la consulta al tribunal competente para anular el reglamento.', correct: true },
            { text: 'Es el nombre del dictamen del Consejo de Estado en la revisión de oficio.', correct: false }
        ],
        explanation: 'Es la consecuencia de un "recurso indirecto" exitoso. Los apuntes indican que si un Juez anula un acto de aplicación por ser ilegal el reglamento, "tendrá que plantear una cuestión de ilegalidad ante el Tribunal competente para conocer del recurso directo... a fin de que aquel pueda efectuar un pronunciamiento sobre la validez del reglamento".'
    },
    {
        question: '¿Cuál de estas afirmaciones sobre el control de los Reglamentos es FALSA?',
        answers: [
            { text: 'No cabe recurso administrativo (alzada/reposición) contra ellos.', correct: false },
            { text: 'El ciudadano puede instar la "revisión de oficio" de un reglamento en cualquier momento.', correct: true },
            { text: 'Cabe recurso contencioso-administrativo directo en 2 meses desde su publicación.', correct: false },
            { text: 'La Administración puede anularlos de oficio (revisión de oficio) con dictamen favorable del C. de Estado.', correct: false }
        ],
        explanation: 'Esta afirmación es FALSA. Los apuntes distinguen la revisión de oficio de actos (que sí puede ser a instancia de parte) de la de reglamentos. Indican que la revisión de reglamentos (Art. 106.2) "solo puede instarse de oficio" por la propia Administración. El ciudadano debe usar las vías judiciales (recurso directo o indirecto).'
    },
    {
        question: '¿Cuál es la diferencia de RANGO entre un Real Decreto-Ley y un Real Decreto?',
        answers: [
            { text: 'Ambos tienen rango de Ley.', correct: false },
            { text: 'Ambos tienen rango de Reglamento.', correct: false },
            { text: 'El Real Decreto-Ley tiene rango de Ley y el Real Decreto tiene rango de Reglamento.', correct: true },
            { text: 'El Real Decreto-Ley es estatal y el Real Decreto es autonómico.', correct: false }
        ],
        explanation: 'Esta es una distinción fundamental. Los apuntes sitúan al Real Decreto-Ley junto a las normas con "Fuerza de Ley". En cambio, el "Real Decreto" (del Consejo de Ministros) es la forma que adoptan los Reglamentos estatales, que tienen un "rango formal inferior al de las Leyes".'
    },
    {
        question: 'Según la doctrina mayoritaria (aunque matizada por la jurisprudencia), la potestad reglamentaria de un Ministro (Art. 4.1 Ley del Gobierno) se limita a...',
        answers: [
            { text: 'Regular cualquier materia, igual que el Gobierno.', correct: false },
            { text: 'Dictar reglamentos de necesidad.', correct: false },
            { text: 'Regular solo materias reservadas a la ley.', correct: false },
            { text: 'El ámbito autoorganizativo o "doméstico" de su Ministerio.', correct: true }
        ],
        explanation: 'Los apuntes explican esta tensión. "La mayoría de la doctrina considera que tal atribución genérica [del Art 4.1] se circunscribe al ámbito autoorganizativo o doméstico del Ministerio", y que para dictar reglamentos "externos" (ad extra) necesitaría "expresa habilitación legal". (Aunque los apuntes mencionan jurisprudencia reciente más laxa).'
    },
    {
        question: 'Un reglamento se dicta sin el dictamen preceptivo del Consejo de Estado. ¿Qué tipo de vicio tiene?',
        answers: [
            { text: 'Un vicio material, por vulnerar la Constitución.', correct: false },
            { text: 'Un vicio formal, por incumplir el procedimiento, que lleva a la nulidad.', correct: true },
            { text: 'No tiene vicio, el dictamen es facultativo.', correct: false },
            { text: 'Un vicio de "deslegalización".', correct: false }
        ],
        explanation: 'Los apuntes indican que los reglamentos "deben aprobarse respetando escrupulosamente el procedimiento previsto" (límites formales). Omitir un dictamen preceptivo (como el del Consejo de Estado para reglamentos ejecutivos) es un vicio formal grave. Los apuntes dicen que "los vicios formales dan lugar a la nulidad del Reglamento".'
    },
    {
        question: '¿Qué tienen en común el "Principio de Proporcionalidad" y el "Principio de Eficiencia" (Art. 129 LPAC)?',
        answers: [
            { text: 'Ambos exigen que el reglamento sea coherente con el ordenamiento de la UE.', correct: false },
            { text: 'Ambos exigen que la norma se publique en el BOE.', correct: false },
            { text: 'Ambos buscan evitar cargas innecesarias (Proporcionalidad en obligaciones, Eficiencia en cargas administrativas).', correct: true },
            { text: 'Ambos exigen un trámite de consulta pública previa.', correct: false }
        ],
        explanation: 'Ambos son principios de buena regulación que buscan la "economía de medios". Los apuntes dicen que "Proporcionalidad" exige la "regulación imprescindible" y no imponer "más obligaciones". "Eficiencia" exige "evitar cargas administrativas innecesarias o accesorias".'
    },
    {
        question: 'Si la Administración aprueba un acto singular que autoriza una "dispensa" (excepción) a un reglamento, ¿cuándo es válido ese acto?',
        answers: [
            { text: 'Nunca, es nulo por inderogabilidad singular.', correct: false },
            { text: 'Solo si el propio Reglamento contenía la autorización de esas dispensas.', correct: true },
            { text: 'Solo si el acto es dictado por un órgano superior al que dictó el reglamento.', correct: false },
            { text: 'Siempre que el acto esté motivado en el interés general.', correct: false }
        ],
        explanation: 'La regla general es la Inderogabilidad Singular. Los apuntes señalan la única excepción: "Cuestión distinta es que el propio Reglamento contenga la autorización de dispensas". Si el reglamento no lo permite, el acto es nulo por "reserva de dispensación".'
    },
    {
        question: '¿Cuál de estos controles sobre un reglamento NO tiene efectos "erga omnes" (generales)?',
        answers: [
            { text: 'La sentencia de un Recurso Directo.', correct: false },
            { text: 'La "Vía de Excepción" (Art. 6 LOPJ).', correct: true },
            { text: 'La Revisión de Oficio (Art. 106 LPAC).', correct: false },
            { text: 'La sentencia de una "Cuestión de Ilegalidad".', correct: false }
        ],
        explanation: 'La "Vía de Excepción" es el único control que no anula el reglamento. Los apuntes dicen que es una "simple inaplicación de la norma al caso concreto", por tanto, sus efectos son "inter partes" (solo para ese caso). El resto de opciones (Recurso Directo, Revisión de Oficio, Cuestión de Ilegalidad) sí buscan expulsar la norma del ordenamiento.'
    },
    {
        question: '¿Un "Reglamento independiente" puede regular la concesión de subvenciones?',
        answers: [
            { text: 'Sí, porque es una actuación favorable.', correct: false },
            { text: 'No, porque las subvenciones son materia reservada a Ley.', correct: true },
            { text: 'Sí, porque los reglamentos independientes pueden regular cualquier materia.', correct: false },
            { text: 'No, las subvenciones se regulan por Actos Administrativos, no por Reglamentos.', correct: false }
        ],
        explanation: 'Los reglamentos independientes "sólo [se dictan] en materias que no se encuentran reservadas a esta [la ley]". Los apuntes, aunque no en el Tema 2, mencionan la Ley General de Subvenciones, que es una materia con una fuerte reserva legal (regulación de derechos y deberes, gasto público). Por tanto, no puede ser regulada por un reglamento al margen de la ley.'
    },
    {
        question: 'Si un Reglamento es ilegal, ¿la Administración está obligada a declararlo nulo mediante "Revisión de Oficio"?',
        answers: [
            { text: 'Sí, el Art. 106.2 dice "declararán".', correct: false },
            { text: 'Sí, pero solo si lo pide un ciudadano.', correct: false },
            { text: 'No, la Administración no puede anular sus propios reglamentos.', correct: false },
            { text: 'No, el Art. 106.2 dice "podrán declarar", es una potestad, no una obligación.', correct: true }
        ],
        explanation: 'El Art. 106.2 LPAC (citado en los apuntes) dice: "las Administraciones Públicas... podrán declarar la nulidad". El uso del verbo "podrán" indica que es una potestad discrecional, no una obligación, aunque generalmente lo hará por principio de legalidad. (Y como vimos, solo "de oficio").'
    },
    {
        question: '¿Qué jerarquía existe, según los apuntes, entre los reglamentos autonómicos de Andalucía?',
        answers: [
            { text: '1º Orden (Consejero), 2º Decreto (Presidente).', correct: false },
            { text: '1º Decreto (Consejo de Gobierno), 2º Orden (Consejeros).', correct: true },
            { text: '1º Real Decreto (Estatal), 2º Decreto (Autonómico).', correct: false },
            { text: 'Todos tienen el mismo rango.', correct: false }
        ],
        explanation: 'Los apuntes indican la forma de los reglamentos en Andalucía: "los reglamentos dictados por el Consejo de Gobierno (Decretos), las disposiciones generales aprobadas por los Consejeros (Órdenes)". Al igual que en el Estado, los Decretos del Consejo (el "Gobierno" autonómico) son jerárquicamente superiores a las Órdenes de los Consejeros (los "Ministros" autonómicos).'
    },
    {
        question: '¿Cuál de estas afirmaciones sobre el "Reglamento ejecutivo" es FALSA?',
        answers: [
            { text: 'Se dicta "secundum legem" (sobre una ley previa).', correct: false },
            { text: 'Si la materia es reservada a ley, no puede ser innovativo.', correct: false },
            { text: 'Es la norma de mayor rango que puede dictar la Administración, superior al Real Decreto-Ley.', correct: true },
            { text: 'Si la materia NO es reservada a ley, puede incorporar reglas no explícitas en la ley.', correct: false }
        ],
        explanation: 'Esta afirmación es FALSA. El Reglamento ejecutivo (que adopta forma de Real Decreto si es del Gobierno) tiene rango "inferior al de las Leyes". El Real Decreto-Ley, en cambio, tiene "rango de Ley". Por tanto, el Real Decreto-Ley es jerárquicamente superior al Reglamento ejecutivo.'
    }
];
// --- FIN BANCO TEMA 2 ---

//---------------------------------------------------
//--- BANCO DE PREGUNTAS: TEMA 3
//---------------------------------------------------

questions_easy['tema3'] = [
    {
        question: '¿Qué criterio principal usan los apuntes para determinar si una organización es una "Administración Pública"?',
        answers: [
            { text: 'Que tenga muchos funcionarios.', correct: false },
            { text: 'Que gestione dinero público.', correct: false },
            { text: 'El criterio de la personalidad jurídica.', correct: true },
            { text: 'Que aparezca en la Constitución.', correct: false }
        ],
        explanation: 'El criterio clave es el de la "personalidad jurídica". Los apuntes indican que este es "el criterio que permite determinar cuando una organización pública constituye una Administración pública". Cada Administración (estatal, local, etc.) tiene su propia personalidad jurídica distinta.'
    },
    {
        question: '¿Qué es un "órgano administrativo"?',
        answers: [
            { text: 'Un sinónimo de Administración Pública.', correct: false },
            { text: 'Una unidad dentro de una Administración con competencias para expresar la voluntad de esta.', correct: true },
            { text: 'Un edificio público donde trabajan funcionarios.', correct: false },
            { text: 'Cualquier funcionario público.', correct: false }
        ],
        explanation: 'Un órgano es una parte de la Administración. Los apuntes lo definen como "las unidades a las cuales el ordenamiento jurídico les atribuye la competencia para expresar externamente la voluntad de la Administración a la que pertenecen". Por ejemplo, un Alcalde es un órgano del Ayuntamiento.'
    },
    {
        question: 'Según la clasificación de las Leyes 39 y 40/2015, ¿cuál de estas NO es una Administración Pública Territorial?',
        answers: [
            { text: 'La Administración General del Estado.', correct: false },
            { text: 'Las Administraciones de las Comunidades Autónomas.', correct: false },
            { text: 'Las Entidades que integran la Administración Local.', correct: false },
            { text: 'El sector público institucional.', correct: true }
        ],
        explanation: 'El "sector público institucional" es la categoría que agrupa a las Administraciones "no territoriales" (como organismos públicos). Las Administraciones Territoriales, como listan los apuntes, son las tres primeras: Estado, Comunidades Autónomas y Entidades Locales.'
    },
    {
        question: '¿Para qué tipo de Administración es el "territorio" un elemento constitutivo?',
        answers: [
            { text: 'Administraciones no territoriales.', correct: false },
            { text: 'Administraciones territoriales.', correct: true },
            { text: 'Administraciones institucionales.', correct: false },
            { text: 'Universidades públicas.', correct: false }
        ],
        explanation: 'Para las Administraciones Territoriales (Estado, CCAA, Local). Los apuntes señalan que "para las entidades territoriales es un elemento constitutivo". En cambio, "el territorio no tiene ese significado para los entes no territoriales" (institucionales).'
    },
    {
        question: '¿Qué tipo de fines tienen las Administraciones Territoriales?',
        answers: [
            { text: 'Fines universales (todos los intereses generales de su territorio).', correct: true },
            { text: 'Un fin sectorial concreto (ej. sanidad o educación).', correct: false },
            { text: 'Solo fines de organización interna.', correct: false },
            { text: 'Solo fines económicos.', correct: false }
        ],
        explanation: 'Tienen "universalidad de fines". Los apuntes indican que a las entidades territoriales se les atribuye "la satisfacción de los intereses generales propios de su territorio". Por el contrario, los entes institucionales (no territoriales) se crean "para atender un interés sectorial concreto".'
    },
    {
        question: '¿Cuál es la diferencia entre el principio de "eficacia" y el de "eficiencia"?',
        answers: [
            { text: 'No hay diferencia, son sinónimos.', correct: false },
            { text: 'Eficacia es lograr los fines, Eficiencia es hacerlo con el menor coste.', correct: true },
            { text: 'Eficacia es lograr los fines, Eficiencia es hacerlo rápido.', correct: false },
            { text: 'Eficacia es para entes territoriales, Eficiencia para institucionales.', correct: false }
        ],
        explanation: 'Eficacia es "la consecución de fines de interés general". Eficiencia, en cambio, "atiende a la optimización en el uso de los recursos materiales y humanos", es decir, "lograr mayores logros a menores costes". Ambos son principios clave de la organización administrativa.'
    },
    {
        question: '¿Qué principio constitucional (Art. 103.1 CE) NO se menciona en la lista principal de organización?',
        answers: [
            { text: 'Jerarquía.', correct: false },
            { text: 'Eficacia.', correct: false },
            { text: 'Descentralización.', correct: false },
            { text: 'Transparencia.', correct: true }
        ],
        explanation: 'La lista del Art. 103.1 CE, citada en los apuntes, es: "eficacia, jerarquía, descentralización, desconcentración y coordinación". El principio de transparencia, aunque fundamental (mencionado en el Art. 3 LRJSP), no está en esa lista principal del 103.1 CE.'
    },
    {
        question: '¿Qué es la "descentralización"?',
        answers: [
            { text: 'Una transferencia de competencias entre órganos de la misma Administración.', correct: false },
            { text: 'Una transferencia de competencias entre dos Administraciones Públicas distintas.', correct: true },
            { text: 'Un sinónimo de jerarquía.', correct: false },
            { text: 'Un sinónimo de delegación de firma.', correct: false }
        ],
        explanation: 'La descentralización implica crear una nueva persona jurídica. Los apuntes la definen como "una transferencia de competencias entre dos Administraciones Públicas". Puede ser "territorial" (ej. del Estado a una C. Autónoma) o "funcional" (de una Admón. territorial a una institucional).'
    },
    {
        question: '¿Qué es la "desconcentración"?',
        answers: [
            { text: 'Transferir competencias de órganos superiores a inferiores DENTRO de la misma Administración.', correct: true },
            { text: 'Transferir competencias a OTRA Administración Pública.', correct: false },
            { text: 'Eliminar competencias a la Administración.', correct: false },
            { text: 'Un sinónimo de avocación.', correct: false }
        ],
        explanation: 'A diferencia de la descentralización, la desconcentración "se agota en el seno de una misma Administración Pública". Los apuntes la definen como "trasladar competencias de órganos superiores a órganos jerárquicamente dependientes de aquellos", para descongestionar el trabajo.'
    },
    {
        question: '¿Qué principio rige la relación entre un Ministro y un Subsecretario?',
        answers: [
            { text: 'Principio de coordinación.', correct: false },
            { text: 'Principio de jerarquía.', correct: true },
            { text: 'Principio de descentralización.', correct: false },
            { text: 'Principio de competencia.', correct: false }
        ],
        explanation: 'El principio de jerarquía. Los apuntes explican que "cada Administración constituye una estructura de órganos vinculados por relaciones de supra y subordinación". Esta relación jerárquica se da "en el seno de una misma Administración Pública" entre órganos con idéntica competencia material y territorial.'
    },
    {
        question: '¿Qué principio rige la relación entre dos Ministerios distintos (ej. Sanidad y Educación)?',
        answers: [
            { text: 'Principio de jerarquía.', correct: false },
            { text: 'Principio de competencia.', correct: true },
            { text: 'Principio de desconcentración.', correct: false },
            { text: 'Principio de avocación.', correct: false }
        ],
        explanation: 'No hay jerarquía entre Ministerios. Los apuntes señalan que "cuando se establece una distribución funcional de la competencia -p. ej., entre dos Ministerios-... el principio que va a presidir la relación será el de competencia".'
    },
    {
        question: '¿Qué es la "delegación de competencias" (interorgánica)?',
        answers: [
            { text: 'Trasladar la titularidad de la competencia a otro órgano.', correct: false },
            { text: 'Trasladar solo el EJERCICIO de la competencia (no la titularidad) a otro órgano.', correct: true },
            { text: 'Un sinónimo de descentralización.', correct: false },
            { text: 'Una orden de un superior a un inferior.', correct: false }
        ],
        explanation: 'Es una alteración de la competencia. Los apuntes la definen como el acto por el cual un órgano "traslada a otro órgano... el ejercicio de competencias propias". La clave es que "Supone trasladar el ejercicio... sin alcanzar a su titularidad". El órgano delegante sigue siendo el dueño de la competencia.'
    },
    {
        question: '¿Qué es la "avocación"?',
        answers: [
            { text: 'Cuando un órgano delega su competencia en un inferior.', correct: false },
            { text: 'Cuando un órgano superior "atrae" para sí la resolución de un asunto de un inferior.', correct: true },
            { text: 'Encargar tareas materiales a otro órgano.', correct: false },
            { text: 'Un sinónimo de delegación de firma.', correct: false }
        ],
        explanation: 'Es lo opuesto a la delegación. Según el Art. 10 de la Ley 40/2015 (citado en los apuntes), "Los órganos superiores podrán avocar para sí el conocimiento de uno o varios asuntos cuya resolución corresponda... a sus órganos administrativos dependientes".'
    },
    {
        question: '¿Qué es la "encomienda de gestión"?',
        answers: [
            { text: 'Encargar la realización de actividades materiales o técnicas a otro órgano.', correct: true },
            { text: 'Delegar la competencia para resolver un expediente.', correct: false },
            { text: 'Atraer la competencia de un inferior.', correct: false },
            { text: 'Delegar la firma de un documento.', correct: false }
        ],
        explanation: 'La encomienda (Art. 11 Ley 40/2015) es para "actividades de carácter material o técnico". Los apuntes son claros: "no supone cesión de la titularidad de la competencia ni de los elementos sustantivos de su ejercicio". El órgano que encomienda sigue siendo el responsable de dictar la resolución jurídica.'
    },
    {
        question: '¿Qué es la "delegación de firma"?',
        answers: [
            { text: 'Delegar la competencia para resolver el asunto.', correct: false },
            { text: 'Un sinónimo de encomienda de gestión.', correct: false },
            { text: 'Un sinónimo de desconcentración.', correct: false },
            { text: 'Delegar la acción material de firmar, sin alterar la competencia del órgano delegante.', correct: true }
        ],
        explanation: 'Es la alteración más simple. Los apuntes indican que "La delegación de firma no alterará la competencia del órgano delegante". Simplemente se delega el acto físico de firmar en un titular de un órgano dependiente, pero el acto se sigue considerando dictado por el órgano delegante.'
    },
    {
        question: '¿Se puede delegar una competencia que ya se tiene por delegación (subdelegar)?',
        answers: [
            { text: 'Sí, sin ningún límite.', correct: false },
            { text: 'No, el Art. 9.2 de la Ley 40/2015 lo prohíbe expresamente (salvo que una ley lo permita).', correct: true },
            { text: 'Solo si se delega en un superior jerárquico.', correct: false },
            { text: 'Solo si es una delegación de firma.', correct: false }
        ],
        explanation: 'La regla general es la prohibición. Los apuntes citan el "artículo 9.2 de la Ley 40/2015 [que] prohíbe expresamente la subdelegación de competencias, salvo que una Ley expresamente lo permita".'
    },
    {
        question: '¿Es la competencia administrativa "renunciable"?',
        answers: [
            { text: 'Sí, un órgano puede renunciar a ella si está sobrecargado.', correct: false },
            { text: 'Sí, siempre que lo comunique al superior.', correct: false },
            { text: 'No, el Art. 8.1 de la Ley 40/2015 dice que es irrenunciable.', correct: true },
            { text: 'Solo si la delega en otro órgano.', correct: false }
        ],
        explanation: 'No. Los apuntes son tajantes citando el "artículo 8.1 de la Ley 40/2015, la competencia es irrenunciable y se ejercerá precisamente por los órganos... que la tengan atribuida como propia". Las únicas "salvedades" a este ejercicio son la delegación y la avocación.'
    },
    {
        question: '¿Cuál de estos NO es un principio del Art. 3 de la LRJSP?',
        answers: [
            { text: 'Servicio efectivo a los ciudadanos.', correct: false },
            { text: 'Buena fe, confianza legítima y lealtad institucional.', correct: false },
            { text: 'Economía, suficiencia y adecuación de medios.', correct: false },
            { text: 'Principio de jerarquía.', correct: true }
        ],
        explanation: 'El principio de jerarquía es un principio constitucional (Art. 103.1 CE), pero no está listado en el Art. 3 de la LRJSP, que se centra en principios de actuación y relación (servicio, buena fe, economía, etc.), como se ve en la lista de los apuntes.'
    },
    {
        question: '¿Cuándo se debilita la relación de jerarquía?',
        answers: [
            { text: 'Cuando el órgano inferior es político.', correct: false },
            { text: 'Cuando el órgano inferior tiene competencias de carácter exclusivo y técnico (ej. Tribunal de oposición).', correct: true },
            { text: 'Cuando el órgano superior delega la firma.', correct: false },
            { text: 'Nunca, la jerarquía es siempre absoluta.', correct: false }
        ],
        explanation: 'La jerarquía no es siempre absoluta. Los apuntes señalan que "la relación jerárquica se presenta debilitada" cuando el órgano inferior tiene "competencias de carácter exclusivo, debido a su condición técnica", como un "Tribunales de oposiciones" o "instructores de expedientes sancionadores".'
    },
    {
        question: '¿Qué es una "instrucción" o "circular" en el ámbito de la jerarquía?',
        answers: [
            { text: 'Pautas o criterios de actuación de un superior a sus órganos subordinados.', correct: true },
            { text: 'Un reglamento de obligado cumplimiento para los ciudadanos.', correct: false },
            { text: 'Un acto administrativo que pone fin a un procedimiento.', correct: false },
            { text: 'Un sinónimo de avocación.', correct: false }
        ],
        explanation: 'Son "técnicas de mando". Los apuntes las definen como pautas de "carácter general" que "tienen por finalidad establecer pautas, criterios de actuación y de interpretación" para que los órganos subordinados apliquen las normas de forma homogénea.'
    },
    {
        question: '¿Qué diferencia hay entre una "orden de servicio" y una "instrucción"?',
        answers: [
            { text: 'La orden es de un Ministro y la instrucción del Presidente.', correct: false },
            { text: 'La orden es verbal y la instrucción es escrita.', correct: false },
            { text: 'La orden es para un asunto concreto y la instrucción es de carácter general.', correct: true },
            { text: 'No hay diferencia, son lo mismo.', correct: false }
        ],
        explanation: 'La diferencia es su alcance. Los apuntes indican que la "orden de servicio... [es] en relación con un asunto o conjunto de asuntos" (concreta). "A diferencia de la orden, las instrucciones y circulares presentan un carácter general", dirigidas a una serie de órganos.'
    },
    {
        question: 'Si un órgano incumple una "instrucción" de su superior, ¿es válido el acto que dicta?',
        answers: [
            { text: 'No, el acto es nulo de pleno derecho.', correct: false },
            { text: 'Solo si el ciudadano lo consiente.', correct: false },
            { text: 'No, el acto es anulable.', correct: false },
            { text: 'Sí, el acto es válido, aunque el funcionario pueda tener responsabilidad disciplinaria.', correct: true }
        ],
        explanation: 'Sí, el acto es válido. Las instrucciones son normas internas. Los apuntes (Art. 6 Ley 40/2015) señalan que "El incumplimiento de las instrucciones u órdenes de servicio no afecta por sí solo a la validez de los actos dictados por los órganos administrativos", sin perjuicio de la responsabilidad disciplinaria.'
    },
    {
        question: '¿Qué principio se usa para garantizar la "unidad de acción" de la Administración entre órganos que NO son jerárquicos?',
        answers: [
            { text: 'El principio de coordinación.', correct: true },
            { text: 'El principio de jerarquía.', correct: false },
            { text: 'El principio de desconcentración.', correct: false },
            { text: 'El principio de avocación.', correct: false }
        ],
        explanation: 'El principio de coordinación. Los apuntes explican que "dado que el principio de jerarquía actúa exclusivamente" entre órganos del mismo ámbito, "es necesario acudir a otros principios para garantizar la unidad de acción", siendo este el de coordinación.'
    },
    {
        question: 'Las "Comisiones Delegadas del Gobierno" son un ejemplo de técnica de...',
        answers: [
            { text: 'Desconcentración.', correct: false },
            { text: 'Jerarquía.', correct: false },
            { text: 'Descentralización funcional.', correct: false },
            { text: 'Coordinación orgánica.', correct: true }
        ],
        explanation: 'Son una "técnica de coordinación orgánica". Los apuntes las citan como ejemplo de "creación de órganos para coordinar la acción de otros órganos", en este caso, para coordinar la acción de varios Ministerios.'
    },
    {
        question: '¿En qué consiste la "descentralización funcional"?',
        answers: [
            { text: 'Transferir competencias del Estado a una C. Autónoma.', correct: false },
            { text: 'Transferir competencias de una Administración territorial a una institucional (ej. crear un organismo).', correct: true },
            { text: 'Transferir competencias de un Ministro a un Director General.', correct: false },
            { text: 'Encargar tareas materiales a otro órgano.', correct: false }
        ],
        explanation: 'Es un tipo de descentralización. Los apuntes la definen como la que "opera entre una Administración territorial y una Administración institucional o especializada". Su fin es técnico: "crear un instrumento al servicio de una gestión más ágil y eficaz".'
    },
    {
        question: 'Un Ayuntamiento pequeño y una Administración General del Estado... ¿son ambos "Administraciones Públicas"?',
        answers: [
            { text: 'No, solo la Administración General del Estado.', correct: false },
            { text: 'No, solo el Ayuntamiento por ser Administración Local.', correct: false },
            { text: 'Sí, ambos tienen personalidad jurídica propia y son Administraciones Públicas.', correct: true },
            { text: 'Solo si el Ayuntamiento tiene más de 5.000 habitantes.', correct: false }
        ],
        explanation: 'Sí. Los apuntes indican que "Cada Administración tiene su propia personalidad jurídica distinta de las demás". Y añade: "Tan Administración es la enorme Administración General del Estado como un pequeño Ayuntamiento".'
    },
    {
        question: '¿Qué tipo de Administración se rige por su "normativa específica" y supletoriamente por las Leyes 39 y 40/2015?',
        answers: [
            { text: 'Las Universidades públicas.', correct: true },
            { text: 'Los Ayuntamientos.', correct: false },
            { text: 'Las Comunidades Autónomas.', correct: false },
            { text: 'La Administración General del Estado.', correct: false }
        ],
        explanation: 'Las Universidades públicas. Los apuntes, al citar los integrantes del "sector público institucional", mencionan en el apartado c) a "Las Universidades públicas que se regirán por su normativa específica y supletoriamente por las previsiones de la presente Ley".'
    },
    {
        question: '¿Cuál de estas NO es una diferencia entre Administraciones territoriales y no territoriales (institucionales)?',
        answers: [
            { text: 'Los Fines (universales vs. sectoriales).', correct: false },
            { text: 'El Territorio (elemento constitutivo vs. no).', correct: false },
            { text: 'El Sometimiento a la Ley (unas sí y otras no).', correct: true },
            { text: 'La Autonomía (superioridad vs. dependencia).', correct: false }
        ],
        explanation: 'Todas las Administraciones están sometidas plenamente a la Ley (Art. 103.1 CE). Las diferencias que citan los apuntes son: el Territorio, los Fines, las Potestades y la Autonomía.'
    },
    {
        question: '¿Qué significa que la competencia es "irrenunciable"? (Art. 8.1 Ley 40/2015)',
        answers: [
            { text: 'Que el órgano titular no puede renunciar a ella, debe ejercerla por sí mismo.', correct: true },
            { text: 'Que no se puede delegar nunca.', correct: false },
            { text: 'Que el ciudadano no puede renunciar a sus derechos.', correct: false },
            { text: 'Que la Administración no puede perder un juicio.', correct: false }
        ],
        explanation: 'El Art. 8.1 de la Ley 40/2015, citado en los apuntes, es la base: "la competencia es irrenunciable y se ejercerá precisamente por los órganos administrativos que la tengan atribuida como propia". Las únicas "salvedades" a este ejercicio son la delegación y la avocación.'
    },
    {
        question: '¿Qué es un "conflicto de atribuciones"?',
        answers: [
            { text: 'Un conflicto entre un ciudadano y la Administración.', correct: false },
            { text: 'Un conflicto entre la Administración y un Juez.', correct: false },
            { text: 'Un conflicto entre dos Administraciones distintas (ej. Estado y C. Autónoma).', correct: false },
            { text: 'Un conflicto entre órganos de una misma Administración no relacionados jerárquicamente.', correct: true }
        ],
        explanation: 'Los apuntes lo definen al final del tema: "Los conflictos de atribuciones sólo pueden suscitarse entre órganos de una misma Administración no relacionados jerárquicamente" (por ejemplo, entre dos Ministerios).'
    },
    {
        question: '¿Se necesita publicar una "delegación de firma" para que sea válida?',
        answers: [
            { text: 'Sí, siempre en el BOE.', correct: false },
            { text: 'No, para su validez no será necesaria su publicación.', correct: true },
            { text: 'Solo si es entre Ministros.', correct: false },
            { text: 'Sí, y debe ser autorizada por el superior.', correct: false }
        ],
        explanation: 'No. A diferencia de la delegación de competencias (que sí debe publicarse), los apuntes dicen sobre la delegación de firma: "para su validez no será necesaria su publicación". Simplemente se debe "hacer constar esta circunstancia" en el acto firmado.'
    },
    {
        question: '¿Qué se debe indicar en una resolución que se adopta por "delegación de competencias"?',
        answers: [
            { text: 'Nada, se entiende dictada por el órgano delegado.', correct: false },
            { text: 'Debe indicarse la delegación y se considera dictada por el órgano delegante.', correct: true },
            { text: 'Solo debe indicarse el nombre del órgano delegado.', correct: false },
            { text: 'Debe indicarse la delegación y se considera dictada por el órgano delegado.', correct: false }
        ],
        explanation: 'Los apuntes señalan que "Las resoluciones administrativas que se adopten por delegación lo indicarán [expresamente] y se considerarán dictadas por el delegante". Esto es clave: aunque la dicte el delegado, jurídicamente el "padre" del acto es el delegante (el titular).'
    },
    {
        question: 'La "encomienda de gestión" NO puede tener por objeto...',
        answers: [
            { text: '...prestaciones propias de los contratos del sector público.', correct: true },
            { text: '...actividades de carácter técnico.', correct: false },
            { text: '...actividades de carácter material.', correct: false },
            { text: '...encargos entre distintas Administraciones.', correct: false }
        ],
        explanation: 'Este es un límite importante. Los apuntes indican (Art. 11 Ley 40/2015) que "Las encomiendas de gestión no podrán tener por objeto prestaciones propias de los contratos regulados en la legislación de contratos del sector público". Si es una prestación de ese tipo (ej. construir un edificio), debe usarse un contrato.'
    },
    {
        question: '¿Qué es el "sector público institucional"?',
        answers: [
            { text: 'Un sinónimo de Administración Territorial.', correct: false },
            { text: 'Solo las Universidades públicas.', correct: false },
            { text: 'La Administración General del Estado.', correct: false },
            { text: 'El conjunto de organismos y entidades (públicas o privadas) vinculados a una Administración Territorial.', correct: true }
        ],
        explanation: 'Los apuntes lo definen como la categoría que engloba a las administraciones "no territoriales". Está integrado por "organismos públicos y entidades de derecho público vinculados" y también "entidades de derecho privado vinculadas" a las Administraciones Públicas (territoriales).'
    },
    {
        question: '¿Un órgano que solo realiza tareas internas (ej. gestión de personal) se considera "órgano administrativo"?',
        answers: [
            { text: 'Sí, siempre que tenga un jefe.', correct: false },
            { text: 'No, porque para ser "órgano" sus funciones deben tener "efectos jurídicos frente a terceros".', correct: true },
            { text: 'Sí, todas las unidades administrativas son órganos.', correct: false },
            { text: 'No, solo los órganos superiores (Ministros) lo son.', correct: false }
        ],
        explanation: 'No. El Art. 5.1 LRJSP, citado en los apuntes, define "órgano" como "las unidades administrativas a las que se atribuyen funciones que tengan efectos jurídicos frente a terceros". Una unidad puramente interna no cumple este requisito.'
    }
];

questions_medium['tema3'] = [
    {
        question: '¿Cuál es la diferencia fundamental entre "descentralización" y "desconcentración"?',
        answers: [
            { text: 'La descentralización es entre Administraciones distintas (distinta personalidad jurídica) y la desconcentración es interna (misma personalidad).', correct: true },
            { text: 'La descentralización transfiere titularidad y la desconcentración solo el ejercicio.', correct: false },
            { text: 'La descentralización es a órganos inferiores y la desconcentración a órganos superiores.', correct: false },
            { text: 'No hay diferencia, son lo mismo.', correct: false }
        ],
        explanation: 'La clave es la personalidad jurídica. Los apuntes dicen que la "descentralización" es "una transferencia... entre dos Administraciones Públicas" (ej. Estado -> C. Autónoma). La "desconcentración", en cambio, "se agota en el seno de una misma Administración Pública" (ej. Ministro -> Director General).'
    },
    {
        question: '¿Cuál es la diferencia fundamental entre "delegación de competencias" y "desconcentración"?',
        answers: [
            { text: 'La delegación es permanente y la desconcentración temporal.', correct: false },
            { text: 'La delegación transfiere la titularidad y la desconcentración el ejercicio.', correct: false },
            { text: 'La delegación transfiere solo el ejercicio (la titularidad se mantiene), mientras que la desconcentración transfiere la titularidad.', correct: true },
            { text: 'La delegación es a un inferior y la desconcentración a otra Administración.', correct: false }
        ],
        explanation: 'La clave es la titularidad. En la "delegación", los apuntes dicen que "no afecta a la «titularidad»... sino únicamente a su ejercicio". En la "desconcentración" (que es "trasladar competencias"), se entiende que la titularidad pasa a ser del órgano inferior (es un cambio organizativo más estable que la delegación).'
    },
    {
        question: '¿Cuál es la diferencia fundamental entre "delegación de competencias" y "encomienda de gestión"?',
        answers: [
            { text: 'La delegación es para resolver (jurídico) y la encomienda para tareas materiales/técnicas.', correct: true },
            { text: 'La delegación transfiere la titularidad y la encomienda el ejercicio.', correct: false },
            { text: 'La delegación es a órganos inferiores y la encomienda a superiores.', correct: false },
            { text: 'La delegación se publica y la encomienda no.', correct: false }
        ],
        explanation: 'La clave es el objeto. La "delegación" (Art. 9) transfiere el "ejercicio de competencias" (el poder de resolver, de dictar el acto jurídico). La "encomienda" (Art. 11), en cambio, es para "actividades de carácter material o técnico", y el órgano que encomienda "sigue siendo responsabilidad... dictar cuantos actos... de carácter jurídico".'
    },
    {
        question: '¿Por qué la relación entre un Ministro y un Tribunal de Oposición NO es de jerarquía pura?',
        answers: [
            { text: 'Porque el Tribunal es un órgano de otra Administración.', correct: false },
            { text: 'Porque el Tribunal tiene autonomía técnica y competencia exclusiva.', correct: true },
            { text: 'Porque el Ministro ha delegado la firma en el Tribunal.', correct: false },
            { text: 'Porque el Tribunal es un órgano superior al Ministro.', correct: false }
        ],
        explanation: 'La relación jerárquica está "debilitada". Los apuntes indican que esto sucede "cuando el órgano inferior es titular de competencias de carácter exclusivo, debido a su condición técnica". Cita expresamente a los "Tribunales de oposiciones". El Ministro no puede ordenarle qué nota poner a un opositor.'
    },
    {
        question: '¿Por qué un ente "institucional" (no territorial) tiene menos potestades que un ente "territorial"?',
        answers: [
            { text: 'Porque los entes territoriales tienen "universalidad de fines" y los institucionales un "interés sectorial concreto".', correct: true },
            { text: 'Porque los institucionales no tienen personalidad jurídica.', correct: false },
            { text: 'Porque los institucionales no están sometidos a control judicial.', correct: false },
            { text: 'Porque los institucionales no pueden tener funcionarios.', correct: false }
        ],
        explanation: 'La diferencia clave son los fines. Los apuntes indican que a las "entidades territoriales se predica la universalidad de fines" (se ocupan de todo). Los institucionales (ej. el SEPE) "son creados precisamente para atender un interés sectorial concreto". Por tanto, solo tienen "las potestades precisas para el cumplimiento del fin concreto".'
    },
    {
        question: 'Un órgano superior quiere resolver un caso de un órgano inferior jerárquicamente. ¿Qué mecanismo debe usar y por qué?',
        answers: [
            { text: 'Delegación, para transferir el ejercicio.', correct: false },
            { text: 'Avocación, para "atraer" el asunto hacia sí por razones de conveniencia.', correct: true },
            { text: 'Encomienda de gestión, para realizar la tarea material.', correct: false },
            { text: 'Descentralización, para crear un nuevo órgano.', correct: false }
        ],
        explanation: 'Debe usar la "Avocación" (Art. 10 Ley 40/2015). Los apuntes la definen como el mecanismo por el cual "Los órganos superiores podrán avocar para sí el conocimiento de uno o varios asuntos cuya resolución corresponda... a sus órganos administrativos dependientes", siempre que lo justifiquen circunstancias técnicas, económicas, etc..'
    },
    {
        question: '¿Cuál es la diferencia entre "descentralización territorial" y "descentralización funcional"?',
        answers: [
            { text: 'La territorial es entre entes territoriales (ej. Estado a CCAA) y la funcional es de un ente territorial a uno institucional.', correct: true },
            { text: 'La territorial es un cambio de titularidad y la funcional solo de ejercicio.', correct: false },
            { text: 'La territorial es por motivos técnicos y la funcional por motivos políticos.', correct: false },
            { text: 'La territorial crea órganos y la funcional crea Administraciones.', correct: false }
        ],
        explanation: 'Ambas son transferencias entre Administraciones. Los apuntes las distinguen: "descentralización territorial" es "entre Administraciones Públicas territoriales (P.ej. De la Administración del Estado a las Entidades Locales)". La "descentralización funcional" es "entre una Administración territorial y una Administración institucional".'
    },
    {
        question: 'Si un superior da una "orden de servicio" a un inferior, ¿puede el inferior negarse a cumplirla?',
        answers: [
            { text: 'Sí, si cree que la orden es inoportuna.', correct: false },
            { text: 'No, el incumplimiento puede suponer una infracción disciplinaria muy grave o incluso penal.', correct: true },
            { text: 'Sí, porque el incumplimiento no afecta a la validez del acto.', correct: false },
            { text: 'No, pero puede delegarla en otro órgano.', correct: false }
        ],
        explanation: 'No puede negarse (salvo que sea manifiestamente ilegal). Las "órdenes de servicio" son la expresión máxima de la jerarquía. Los apuntes indican que "Por su carácter concreto, el incumplimiento o desobediencia de una orden puede constituir una infracción disciplinaria de carácter muy grave e, incluso, una infracción de carácter penal".'
    },
    {
        question: '¿En qué se diferencia la "delegación de competencias" de la "delegación de firma"?',
        answers: [
            { text: 'La de competencias transfiere el ejercicio y la de firma la titularidad.', correct: false },
            { text: 'La de competencias altera quién es el autor del acto (el delegante), mientras que la de firma no altera la competencia.', correct: false },
            { text: 'La de competencias transfiere la capacidad de resolver, la de firma solo el acto material de firmar.', correct: true },
            { text: 'La de competencias debe publicarse, la de firma no (FALSO, ambas deben publicarse).', correct: false }
        ],
        explanation: 'La "delegación de firma" es mucho más limitada. La de competencias (Art. 9) traslada el "ejercicio de la competencia" (decidir). La de firma (Art. 12) "no alterará la competencia del órgano delegante"; es solo delegar "la firma de sus resoluciones", pero el acto sigue siendo del delegante en todos los sentidos.'
    },
    {
        question: '¿Puede un Ministro delegar su competencia en un Alcalde?',
        answers: [
            { text: 'No, la delegación interorgánica es solo dentro de la misma Administración.', correct: true },
            { text: 'Sí, pero se llama delegación intersubjetiva (entre distintas AAPP).', correct: false },
            { text: 'No, la delegación siempre es a un órgano inferior jerárquicamente.', correct: false },
            { text: 'Sí, si el Alcalde acepta la delegación.', correct: false }
        ],
        explanation: 'La "delegación de competencias interorgánica" (Art. 9 Ley 40/2015) que explican los apuntes es "el acto en virtud del cual un órgano... traslada a otro órgano... de la misma Administración Pública". Un Ministro (Estado) y un Alcalde (Local) son de Administraciones distintas, por lo que no cabe esta figura.'
    },
    {
        question: '¿Por qué el principio de jerarquía asegura la "subordinación del poder burocrático al poder político"?',
        answers: [
            { text: 'Porque los órganos superiores (políticos) pueden controlar y ordenar a los inferiores (burocráticos).', correct: true },
            { text: 'Porque los burócratas pueden avocar la competencia de los políticos.', correct: false },
            { text: 'Porque los políticos no pueden dar órdenes a los funcionarios.', correct: false },
            { text: 'Porque los tribunales de oposición son independientes.', correct: false }
        ],
        explanation: 'La jerarquía es la herramienta de control. Los apuntes indican que este principio "garantiza que las decisiones adoptadas en el vértice... por los órganos de Gobierno [políticos] son ejecutadas por los órganos y agentes de la Administración [burocráticos]". De este modo, "se asegura la subordinación del poder burocrático al poder político".'
    },
    {
        question: '¿Cuál es la diferencia entre el "principio de eficacia" (Art. 103.1 CE) y el "principio de eficiencia"?',
        answers: [
            { text: 'Eficacia es cumplir los fines, Eficiencia es hacerlo al menor coste.', correct: true },
            { text: 'Eficacia es rapidez, Eficiencia es calidad.', correct: false },
            { text: 'Eficacia es un principio del Art. 103 CE, Eficiencia no.', correct: false },
            { text: 'Eficacia es para el Estado, Eficiencia para las CCAA.', correct: false }
        ],
        explanation: 'Ambos son principios clave. Los apuntes definen "Eficacia" como "la consecución de fines de interés general" (lograr el objetivo). Definen "Eficiencia" como "la optimización en el uso de los recursos... para lograr mayores logros a menores costes" (hacerlo bien y barato).'
    },
    {
        question: '¿En qué se diferencian "Administraciones territoriales" e "institucionales" respecto a sus fines?',
        answers: [
            { text: 'Las territoriales tienen fines sectoriales y las institucionales fines universales.', correct: false },
            { text: 'Las territoriales tienen universalidad de fines y las institucionales un fin sectorial concreto.', correct: true },
            { text: 'Las territoriales buscan el interés público y las institucionales el beneficio privado.', correct: false },
            { text: 'No hay diferencia en los fines, solo en las potestades.', correct: false }
        ],
        explanation: 'La diferencia es fundamental. Los apuntes señalan que a las "entidades territoriales se predica la universalidad de fines" (se ocupan de todo). En cambio, "los entes institucionales son creados precisamente para atender un interés sectorial concreto" (ej. el CSIC para la ciencia).'
    },
    {
        question: '¿Puede un órgano delegar el ejercicio de una competencia en un órgano que no depende jerárquicamente de él?',
        answers: [
            { text: 'No, la delegación exige siempre jerarquía.', correct: false },
            { text: 'Sí, la Ley 40/2015 lo permite expresamente.', correct: true },
            { text: 'No, pero solo si es una delegación de firma.', correct: false },
            { text: 'Sí, pero solo si es una avocación.', correct: false }
        ],
        explanation: 'Sí puede. Los apuntes, al hablar de la delegación de competencias (Art. 9 Ley 40/2015), señalan como característica que "No precisa que exista una subordinación jerárquica". Se "permite expresamente la delegación entre órganos que no estén subordinados jerárquicamente entre sí".'
    },
    {
        question: 'Si un Alcalde (órgano) firma un contrato, ¿quién queda vinculado jurídicamente?',
        answers: [
            { text: 'El Alcalde, a título personal.', correct: false },
            { text: 'El Secretario municipal, que da fe.', correct: false },
            { text: 'El Ayuntamiento (la Administración), como persona jurídica a la que pertenece el órgano.', correct: true },
            { text: 'Nadie, si el Alcalde no tiene patrimonio.', correct: false }
        ],
        explanation: 'El Ayuntamiento. El órgano (Alcalde) es la "unidad funcional" que expresa la voluntad de la persona jurídica (Ayuntamiento). Los apuntes ponen este ejemplo: "cuando un alcalde firma un contrato se entiende que vincula a la entidad por la que actúa, no a él personalmente".'
    },
    {
        question: 'La creación de un organismo autónomo (ej. el SEPE) para gestionar el empleo es un ejemplo de...',
        answers: [
            { text: 'Desconcentración.', correct: false },
            { text: 'Avocación.', correct: false },
            { text: 'Descentralización territorial.', correct: false },
            { text: 'Descentralización funcional.', correct: true }
        ],
        explanation: 'Es una "descentralización funcional". Los apuntes la definen como la que opera "entre una Administración territorial [el Estado] y una Administración institucional o especializada [el SEPE]". Se crea una nueva persona jurídica para una gestión más ágil de un servicio concreto.'
    },
    {
        question: '¿Cuál es el propósito de las "instrucciones y órdenes de servicio"?',
        answers: [
            { text: 'Son las técnicas de mando que usan los superiores para dirigir a los inferiores.', correct: true },
            { text: 'Son los mecanismos de coordinación entre Ministerios.', correct: false },
            { text: 'Son los métodos para que un inferior controle a un superior.', correct: false },
            { text: 'Son sinónimos de reglamentos.', correct: false }
        ],
        explanation: 'Son "técnicas de mando" derivadas de la jerarquía. Los apuntes (citando el Art. 6 Ley 40/2015) dicen que "Los órganos administrativos podrán dirigir las actividades de sus órganos jerárquicamente dependientes mediante instrucciones y órdenes de servicio".'
    },
    {
        question: '¿Una "encomienda de gestión" y un "contrato de servicios" son lo mismo?',
        answers: [
            { text: 'Sí, son dos nombres para la misma figura.', correct: false },
            { text: 'No, la encomienda es entre entes públicos y el contrato es con privados.', correct: false },
            { text: 'No, la encomienda no puede tener por objeto prestaciones propias de los contratos.', correct: true },
            { text: 'Sí, pero la encomienda es para tareas materiales y el contrato para tareas jurídicas.', correct: false }
        ],
        explanation: 'No son lo mismo. La encomienda (Art. 11 Ley 40/2015) es para encargos de tareas materiales o técnicas. Los apuntes señalan la prohibición expresa: "Las encomiendas de gestión no podrán tener por objeto prestaciones propias de los contratos regulados en la legislación de contratos del sector público".'
    },
    {
        question: '¿Qué es una "declinatoria" de competencia?',
        answers: [
            { text: 'Cuando un órgano se considera incompetente y remite el asunto al competente.', correct: false },
            { text: 'Cuando un interesado pide al órgano que está conociendo del asunto que "decline" y lo remita al competente.', correct: true },
            { text: 'Cuando un interesado pide al órgano competente que "inhiba" al incompetente.', correct: false },
            { text: 'Cuando un órgano superior avoca la competencia.', correct: false }
        ],
        explanation: 'Es uno de los mecanismos que los interesados pueden usar ante un problema de competencia. Los apuntes la definen así: "Los interesados pueden dirigirse al órgano que se encuentre conociendo de un asunto para que decline su competencia y remita las actuaciones al competente".'
    },
    {
        question: '¿Cuál de estas NO es una Administración Territorial?',
        answers: [
            { text: 'La Administración General del Estado.', correct: false },
            { text: 'Una Diputación Provincial.', correct: false },
            { text: 'Un Ayuntamiento.', correct: false },
            { text: 'Una Universidad Pública.', correct: true }
        ],
        explanation: 'Las Administraciones Territoriales son Estado, CCAA y Entidades Locales (Ayuntamientos, Diputaciones). Los apuntes clasifican a las "Universidades públicas" dentro del "sector público institucional" (no territorial).'
    },
    {
        question: '¿Qué diferencia a un "órgano" de una "unidad administrativa"?',
        answers: [
            { text: 'El órgano tiene funciones con efectos jurídicos frente a terceros, la unidad no.', correct: true },
            { text: 'El órgano es de una Admón. Territorial y la unidad de una Institucional.', correct: false },
            { text: 'El órgano lo dirige un político y la unidad un funcionario.', correct: false },
            { text: 'No hay diferencia, son lo mismo.', correct: false }
        ],
        explanation: 'Un órgano es una unidad administrativa "cualificada". Los apuntes (Art. 5.1 LRJSP) dicen que "Tienen la consideración de órganos las unidades administrativas a las que se atribuyen funciones que tengan efectos jurídicos frente a terceros". El resto son solo unidades internas de gestión.'
    },
    {
        question: 'Un superior ordena al instructor de un expediente sancionador que proponga una multa de 1000€. ¿Debe obedecer?',
        answers: [
            { text: 'Sí, por el principio de jerarquía.', correct: false },
            { text: 'No, porque la jerarquía está "debilitada" por la autonomía técnica del instructor.', correct: true },
            { text: 'Sí, pero solo si es una orden de servicio escrita.', correct: false },
            { text: 'No, pero debe pedir la avocación del superior.', correct: false }
        ],
        explanation: 'No debe. La relación jerárquica está "debilitada" en estos casos. Los apuntes citan expresamente a los "instructores de expedientes sancionadores" como un supuesto de "plena autonomía técnica y funcional". El superior no puede "exigir formalmente que el... acta... tenga un contenido o resultado concreto".'
    },
    {
        question: '¿Qué implica que una Administración tenga "personalidad jurídica" propia?',
        answers: [
            { text: 'Que sus actos son siempre válidos.', correct: false },
            { text: 'Que está por encima de la ley.', correct: false },
            { text: 'Que solo puede tener órganos unipersonales.', correct: false },
            { text: 'Que es un sujeto de derecho, capaz de tener competencias, patrimonio y ser demandado.', correct: true }
        ],
        explanation: 'Tener personalidad jurídica (como explican los apuntes) es lo que constituye a una organización en una Administración. Implica que es un "sujeto de derecho" independiente. "Cada Administración tiene su propia personalidad jurídica distinta de las demás", lo que le permite ser titular de competencias, tener patrimonio y responder ante los tribunales.'
    },
    {
        question: '¿En qué se basa el "principio de eficiencia"?',
        answers: [
            { text: 'En la consecución de los fines, sin importar el coste.', correct: false },
            { text: 'En la optimización de recursos (mayores logros a menores costes).', correct: true },
            { text: 'En el sometimiento pleno a la ley y al Derecho.', correct: false },
            { text: 'En la publicación de todas las actuaciones.', correct: false }
        ],
        explanation: 'El principio de eficiencia (Art. 3 LRJSP) se centra en los medios. Los apuntes lo definen como el que "Atiende a la optimización en el uso de los recursos materiales y humanos... condicionando la toma de decisiones para lograr mayores logros a menores costes".'
    },
    {
        question: 'La relación entre el Ayuntamiento de Madrid y la Comunidad de Madrid se rige por el principio de...',
        answers: [
            { text: 'Jerarquía.', correct: false },
            { text: 'Desconcentración.', correct: false },
            { text: 'Coordinación, colaboración y competencia (no jerarquía).', correct: true },
            { text: 'Avocación.', correct: false }
        ],
        explanation: 'No hay jerarquía entre Administraciones distintas. Los apuntes son claros: "el principio de jerarquía... no funciona en las relaciones interadministrativas". Ambas son Administraciones Territoriales con personalidad jurídica propia. Sus relaciones se rigen por principios como competencia, coordinación y colaboración.'
    },
    {
        question: '¿Cuál es la principal finalidad de la "desconcentración"?',
        answers: [
            { text: 'Acercar la Administración al ciudadano (si es a órganos periféricos).', correct: false },
            { text: 'Descongestionar el trabajo de los órganos superiores.', correct: true },
            { text: 'Crear una nueva persona jurídica más especializada.', correct: false },
            { text: 'Permitir que el superior resuelva un caso puntual.', correct: false }
        ],
        explanation: 'El objetivo es puramente organizativo. Los apuntes indican que la desconcentración (trasladar competencias a inferiores) "obedece fundamentalmente a razones de marcado carácter técnico, con la finalidad de descongestionar el trabajo de los órganos superiores de la Administración".'
    },
    {
        question: '¿Qué dos técnicas de mando o dirección menciona el Art. 6 de la Ley 40/2015?',
        answers: [
            { text: 'Delegación y Avocación.', correct: false },
            { text: 'Instrucciones y Órdenes de servicio.', correct: true },
            { text: 'Planes y Programas.', correct: false },
            { text: 'Declinatoria e Inhibitoria.', correct: false }
        ],
        explanation: 'Los apuntes, al hablar del principio de jerarquía, citan el "artículo 6 de la Ley 40/2015": "Los órganos administrativos podrán dirigir las actividades de sus órganos jerárquicamente dependientes mediante instrucciones y órdenes de servicio". (Aunque luego los apuntes añaden los planes como una tercera técnica).'
    },
    {
        question: 'Un Ministro delega la competencia de firmar becas en el Director General. ¿Qué tipo de alteración es?',
        answers: [
            { text: 'Delegación de competencias.', correct: false },
            { text: 'Encomienda de gestión.', correct: false },
            { text: 'Desconcentración.', correct: false },
            { text: 'Delegación de firma.', correct: true }
        ],
        explanation: 'Es una delegación de firma. El Ministro sigue siendo el competente (el que "da" la beca), pero delega el acto material de firmar en el Director General. Los apuntes dicen que en la delegación de firma (Art. 12) "no se alterará la competencia del órgano delegante".'
    },
    {
        question: '¿Qué es una "inhibitoria" de competencia?',
        answers: [
            { text: 'Cuando un órgano se considera incompetente.', correct: false },
            { text: 'Cuando un interesado pide al órgano que está conociendo que decline.', correct: false },
            { text: 'Cuando un interesado pide al órgano que cree competente que requiera al incompetente que se aparte.', correct: true },
            { text: 'Cuando un órgano superior avoca la competencia.', correct: false }
        ],
        explanation: 'Es la otra vía que tienen los interesados ante un problema de competencia. Los apuntes la definen así: "Los interesados pueden dirigirse al órgano que estimen competente para que requiera de inhibición al que esté conociendo del asunto".'
    }
];

questions_hard['tema3'] = [
    {
        question: '¿Cuál de estas afirmaciones sobre la "encomienda de gestión" (Art. 11 Ley 40/2015) es FALSA?',
        answers: [
            { text: 'Puede ser entre órganos de la misma o de distinta Administración.', correct: false },
            { text: 'No supone cesión de la titularidad de la competencia.', correct: false },
            { text: 'Es el mecanismo legal para encargar a una empresa privada la gestión de un servicio.', correct: true },
            { text: 'El órgano que encomienda sigue siendo responsable de dictar el acto jurídico.', correct: false }
        ],
        explanation: 'Esta afirmación es FALSA. La encomienda de gestión es un mecanismo "inter-administrativo". Los apuntes (citando el Art. 11) dicen que "podrá ser encomendada a otros órganos o Entidades de Derecho Público". Para encargar algo a una empresa privada se usa la "legislación de contratos del sector público", que la encomienda prohíbe expresamente invadir.'
    },
    {
        question: 'Si un superior "avoca" una competencia (Art. 10), ¿qué diferencia hay con la "delegación" (Art. 9)?',
        answers: [
            { text: 'La avocación es de un superior a un inferior, y la delegación de un inferior a un superior.', correct: false },
            { text: 'La avocación transfiere la titularidad y la delegación el ejercicio.', correct: false },
            { text: 'La avocación no necesita motivación y la delegación sí.', correct: false },
            { text: 'La avocación es para un asunto concreto, mientras que la delegación suele ser para una serie de actuaciones.', correct: true }
        ],
        explanation: 'La diferencia clave es el objeto. La delegación (Art. 9) es una medida organizativa general para "descongestionar", por lo que se delega "el ejercicio de competencias". La avocación (Art. 10) es una medida puntual; los apuntes dicen que es para "el conocimiento de uno o varios asuntos", no para toda la competencia en general.'
    },
    {
        question: '¿Cuál es la diferencia de formalización entre una encomienda de gestión INTERNA (misma Admón.) y una EXTERNA (distinta Admón.)?',
        answers: [
            { text: 'La interna requiere un Convenio y la externa un acuerdo simple.', correct: false },
            { text: 'La interna requiere un acuerdo (o su normativa propia) y la externa requiere la firma de un Convenio.', correct: true },
            { text: 'Ambas requieren un Convenio.', correct: false },
            { text: 'La interna no requiere formalización y la externa sí.', correct: false }
        ],
        explanation: 'Los apuntes distinguen la formalización. "Cuando la encomienda... se realice entre órganos... pertenecientes a la misma Administración deberá formalizarse... por acuerdo expreso". "Cuando la encomienda... se realice entre... distintas Administraciones se formalizará mediante firma del correspondiente Convenio".'
    },
    {
        question: '¿Un superior jerárquico puede dar una orden a un "Tribunal de oposición" sobre CÓMO evaluar un examen?',
        answers: [
            { text: 'Sí, en virtud del principio de jerarquía.', correct: false },
            { text: 'No, porque la jerarquía está "debilitada" por la autonomía técnica del Tribunal.', correct: true },
            { text: 'Sí, pero solo mediante una "instrucción" general, no una "orden" concreta.', correct: false },
            { text: 'No, porque el Tribunal de oposición es una Administración institucional independiente.', correct: false }
        ],
        explanation: 'No puede. Los apuntes señalan que la jerarquía se "debilita" en supuestos de competencia exclusiva por "condición técnica", y cita expresamente a los "Tribunales de oposiciones". El superior "no se puede exigir formalmente que el informe [o la evaluación]... tenga un contenido o resultado concreto".'
    },
    {
        question: '¿Cuál es la diferencia clave entre "desconcentración" y "descentralización funcional"?',
        answers: [
            { text: 'La desconcentración no crea una nueva persona jurídica; la descentralización funcional sí (un organismo).', correct: true },
            { text: 'La desconcentración es a órganos periféricos; la descentralización a órganos centrales.', correct: false },
            { text: 'La desconcentración es por motivos políticos; la descentralización por motivos técnicos.', correct: false },
            { text: 'La desconcentración transfiere el ejercicio; la descentralización la firma.', correct: false }
        ],
        explanation: 'La clave es la personalidad jurídica. La desconcentración "se agota en el seno de una misma Administración Pública" (es interna). La descentralización funcional, como explican los apuntes, es "una transferencia... entre dos Administraciones", lo que implica "atribuirse personalidad jurídica propia a una parte de la organización".'
    },
    {
        question: 'Según el Art. 5.1 LRJSP, una "unidad administrativa" (ej. una subdirección) que solo realiza tareas internas, ¿es un "órgano administrativo"?',
        answers: [
            { text: 'Sí, todas las unidades son órganos.', correct: false },
            { text: 'No, porque para ser "órgano" sus funciones deben tener "efectos jurídicos frente a terceros".', correct: true },
            { text: 'Sí, porque está en la jerarquía.', correct: false },
            { text: 'No, porque solo los Ministros son órganos.', correct: false }
        ],
        explanation: 'No. El Art. 5.1 LRJSP, citado en los apuntes, define "órgano" como "las unidades administrativas a las que se atribuyen funciones que tengan efectos jurídicos frente a terceros". Una unidad puramente interna (ej. gestión de nóminas) no es un "órgano" en sentido estricto, aunque sea una unidad.'
    },
    {
        question: '¿La delegación de competencias requiere que el órgano delegado sea jerárquicamente inferior?',
        answers: [
            { text: 'Sí, es un requisito indispensable de la delegación.', correct: false },
            { text: 'No, los apuntes citan expresamente que "No precisa que exista una subordinación jerárquica".', correct: true },
            { text: 'No, pero solo si es una delegación de firma.', correct: false },
            { text: 'Sí, salvo en la avocación.', correct: false }
        ],
        explanation: 'No. Este es un matiz importante de la delegación (Art. 9 Ley 40/2015). Los apuntes señalan que "No precisa que exista una subordinación jerárquica". "se permite expresamente la delegación entre órganos que no estén subordinados jerárquicamente entre sí".'
    },
    {
        question: '¿Cuál de estas afirmaciones sobre la "avocación" (Art. 10 Ley 40/2015) es FALSA?',
        answers: [
            { text: 'El órgano superior atrae la competencia de un inferior dependiente.', correct: false },
            { text: 'Debe ser un acuerdo motivado y notificarse a los interesados.', correct: false },
            { text: 'El acuerdo de avocación puede ser recurrido directamente en alzada.', correct: true },
            { text: 'Puede usarse por circunstancias técnicas, económicas, sociales, etc.', correct: false }
        ],
        explanation: 'Esta afirmación es FALSA. El acuerdo de avocación es un acto de trámite que decide quién resuelve. Los apuntes (citando el Art. 10.2) son claros: "Contra el acuerdo de avocación no cabrá recurso, aunque podrá impugnarse en el que... se interponga contra la resolución del procedimiento".'
    },
    {
        question: '¿Puede un Ministro delegar la competencia para "la adopción de disposiciones de carácter general" (potestad reglamentaria)?',
        answers: [
            { text: 'Sí, puede delegarla en un Secretario de Estado.', correct: false },
            { text: 'No, el Art. 9.2.b) de la Ley 40/2015 lo prohíbe expresamente.', correct: true },
            { text: 'Sí, si es mediante delegación de firma.', correct: false },
            { text: 'Solo si es un reglamento interno.', correct: false }
        ],
        explanation: 'No. Los apuntes lo prohíben taxativamente. Citando la Ley 40/2015 (Art. 9.2.b), se "prohíbe con carácter general la delegación de la potestad reglamentaria -adopción de disposiciones de carácter general-". Esta competencia es indelegable.'
    },
    {
        question: '¿Cuál es la diferencia de efectos entre el incumplimiento de una "instrucción" y el incumplimiento de una "orden de servicio"?',
        answers: [
            { text: 'El incumplimiento de la orden puede ser infracción muy grave o penal; el de la instrucción no (o no se especifica).', correct: true },
            { text: 'El incumplimiento de la instrucción anula el acto; el de la orden no.', correct: false },
            { text: 'El incumplimiento de la orden es solo responsabilidad disciplinaria; el de la instrucción es penal.', correct: false },
            { text: 'No hay diferencia, ambos anulan el acto.', correct: false }
        ],
        explanation: 'Ambos incumplimientos pueden acarrear responsabilidad disciplinaria, pero los apuntes diferencian la gravedad. Para la "orden de servicio" (concreta), el incumplimiento "puede constituir una infracción disciplinaria de carácter muy grave e, incluso, una infracción de carácter penal". Esto no se menciona para la "instrucción" (general).'
    },
    {
        question: '¿Qué tienen en común las "entidades de derecho privado" y las "Universidades públicas" según la clasificación de los apuntes?',
        answers: [
            { text: 'Ambas son Administraciones Territoriales.', correct: false },
            { text: 'Ambas forman parte del "sector público institucional".', correct: true },
            { text: 'Ambas se rigen supletoriamente por la Ley 40/2015.', correct: false },
            { text: 'Ambas ejercen siempre potestades administrativas.', correct: false }
        ],
        explanation: 'Los apuntes listan la composición del "sector público institucional" (Art. 2 Ley 40/2015) e incluye, entre otros, a: "b) Las entidades de derecho privado vinculadas..." y "c) Las Universidades públicas...". Ambas son, por tanto, "no territoriales".'
    },
    {
        question: 'Si un Ministro delega una competencia en un Director General, ¿quién es el responsable del acto a efectos de recursos?',
        answers: [
            { text: 'El Director General, que es quien dicta el acto.', correct: false },
            { text: 'Ambos solidariamente.', correct: false },
            { text: 'El Ministro (delegante), ya que el acto se considera dictado por él.', correct: true },
            { text: 'El Presidente del Gobierno, como superior de ambos.', correct: false }
        ],
        explanation: 'El Ministro (delegante). Los apuntes dicen que en la delegación (Art. 9) "Las resoluciones administrativas que se adopten por delegación... se considerarán dictadas por el delegante". Por tanto, si el acto agota la vía (porque lo dicta virtualmente el Ministro), cabrá reposición o contencioso, no alzada contra el Director General.'
    },
    {
        question: '¿Por qué la "descentralización funcional" (crear un organismo) es una decisión "técnica" y la "territorial" (crear CCAA) es "política"?',
        answers: [
            { text: 'Porque la funcional busca "gestión más ágil" y la territorial "pluralismo político".', correct: true },
            { text: 'Porque la funcional la deciden los técnicos y la territorial los políticos.', correct: false },
            { text: 'Porque la funcional es reversible y la territorial no.', correct: false },
            { text: 'Esa afirmación es falsa, ambas son decisiones políticas.', correct: false }
        ],
        explanation: 'Los apuntes distinguen la finalidad. La "descentralización funcional" se debe a "una decisión exclusivamente técnica" para "una gestión más ágil". La "descentralización territorial", en cambio, "siempre ha tenido un marcado carácter político" porque se basa en el "pluralismo político territorial".'
    },
    {
        question: '¿Cuál de estos NO es un control del superior sobre el inferior en una relación de jerarquía?',
        answers: [
            { text: 'Resolver los recursos de alzada.', correct: false },
            { text: 'Suspender la eficacia de los actos del inferior.', correct: false },
            { text: 'Plantear un conflicto de atribuciones contra él.', correct: true },
            { text: 'Instar la incoación de un expediente disciplinario.', correct: false }
        ],
        explanation: 'Esta afirmación es FALSA. Los apuntes listan los controles jerárquicos (resolver alzada, suspender actos, instar expediente, etc.). Los "conflictos de atribuciones" se definen expresamente como aquellos que "sólo pueden suscitarse entre órganos... no relacionados jerárquicamente".'
    },
    {
        question: '¿Cuál es la diferencia clave entre "avocación" (Art. 10) y "delegación" (Art. 9)?',
        answers: [
            { text: 'La avocación es de superior a inferior; la delegación puede no ser jerárquica.', correct: true },
            { text: 'La avocación requiere un Convenio; la delegación una Orden.', correct: false },
            { text: 'La avocación es para tareas materiales; la delegación para tareas jurídicas.', correct: false },
            { text: 'La avocación transfiere la titularidad; la delegación el ejercicio.', correct: false }
        ],
        explanation: 'Aunque ambas alteran el ejercicio, una diferencia clave es la jerarquía. La "avocación" (Art. 10) es explícita: "Los órganos superiores podrán avocar... [de] sus órganos... dependientes". La "delegación" (Art. 9), en cambio, "No precisa que exista una subordinación jerárquica".'
    }
];
// --- FIN BANCO TEMA 3 ---

//---------------------------------------------------
//--- BANCO DE PREGUNTAS: TEMA 4
//---------------------------------------------------

questions_easy['tema4'] = [
    {
        question: '¿Qué dos mecanismos principales garantizan la imparcialidad de los funcionarios?',
        answers: [
            { text: 'La abstención y la recusación.', correct: true },
            { text: 'La delegación y la avocación.', correct: false },
            { text: 'La jerarquía y la coordinación.', correct: false },
            { text: 'La eficacia y la eficiencia.', correct: false }
        ],
        explanation: 'Los apuntes indican que para garantizar la imparcialidad (exigida por el Art. 103.1 CE), la ley establece las figuras de la "abstención" (un deber del funcionario) y la "recusación" (un derecho del interesado).'
    },
    {
        question: '¿Qué es la "abstención"?',
        answers: [
            { text: 'El derecho del interesado a apartar a un funcionario.', correct: false },
            { text: 'El deber legal del funcionario de apartarse de un asunto si tiene un interés personal.', correct: true },
            { text: 'La suspensión de un procedimiento por orden judicial.', correct: false },
            { text: 'La anulación de un acto administrativo.', correct: false }
        ],
        explanation: 'La abstención es un "deber legal". Los apuntes señalan que la autoridad o funcionario en quien concurra una de las causas tasadas "debe abstenerse de intervenir en el procedimiento sin esperar a que se le recuse".'
    },
    {
        question: '¿Qué es la "recusación"?',
        answers: [
            { text: 'El deber del funcionario de apartarse de un asunto.', correct: false },
            { text: 'La orden del superior para que un funcionario se aparte.', correct: false },
            { text: 'El mecanismo del interesado para promover que un funcionario sea apartado del procedimiento.', correct: true },
            { text: 'Un recurso administrativo contra el acto final.', correct: false }
        ],
        explanation: 'La recusación es el derecho del ciudadano. Los apuntes indican que "los interesados podrán promover en cualquier momento... la recusación de las autoridades o agentes afectados" cuando se dé una de las causas de abstención.'
    },
    {
        question: 'Según el Art. 23.2 LRJSP, ¿cuál de estos SÍ es un motivo de abstención?',
        answers: [
            { text: 'Ser del mismo partido político que el interesado.', correct: false },
            { text: 'Haber estudiado en la misma universidad que el interesado.', correct: false },
            { text: 'Tener "amistad íntima" con el interesado.', correct: true },
            { text: 'Ser accionista minoritario de la empresa interesada.', correct: false }
        ],
        explanation: 'Los apuntes listan los motivos tasados del Art. 23.2, y entre ellos se encuentra "Tener amistad íntima o enemistad manifiesta" con el interesado. Ser "administrador" es causa, pero ser "accionista" no se menciona.'
    },
    {
        question: '¿Cuál de estos NO es un motivo de abstención?',
        answers: [
            { text: 'Tener interés personal en el asunto.', correct: false },
            { text: 'Tener parentesco de 4º grado de consanguinidad.', correct: false },
            { text: 'Haber sido perito o testigo en ese procedimiento.', correct: false },
            { text: 'Tener una opinión desfavorable sobre la ley aplicable.', correct: true }
        ],
        explanation: 'Las causas de abstención son tasadas y se refieren a la relación del funcionario con el asunto o los interesados (interés, parentesco, amistad, enemistad, etc.). Tener una opinión sobre la ley no es una de las causas listadas en los apuntes.'
    },
    {
        question: '¿Qué debe hacer el funcionario que se abstiene?',
        answers: [
            { text: 'Archivar el procedimiento inmediatamente.', correct: false },
            { text: 'Comunicarlo a su superior inmediato, quien resolverá lo procedente.', correct: true },
            { text: 'Esperar a que el interesado lo recuse formalmente.', correct: false },
            { text: 'Dictar una resolución inhibiéndose.', correct: false }
        ],
        explanation: 'El deber de abstenerse (Art. 23.1 LRJSP) implica "comunicar el hecho al superior inmediato, quien resolverá lo procedente", es decir, quién lo sustituirá.'
    },
    {
        question: '¿En qué momento del procedimiento puede el interesado presentar la recusación?',
        answers: [
            { text: 'Solo en los primeros 10 días.', correct: false },
            { text: 'Solo en el trámite de audiencia.', correct: false },
            { text: 'En cualquier momento de la tramitación.', correct: true },
            { text: 'Solo después de que se dicte la resolución final.', correct: false }
        ],
        explanation: 'Los apuntes son claros al respecto: "los interesados podrán promover en cualquier momento de la tramitación del procedimiento, la recusación". No se puede, sin embargo, una vez ha terminado el procedimiento.'
    },
    {
        question: '¿Cómo debe presentarse la recusación?',
        answers: [
            { text: 'Por escrito, expresando la causa o causas.', correct: true },
            { text: 'Verbalmente, ante el propio funcionario.', correct: false },
            { text: 'Mediante un recurso de alzada.', correct: false },
            { text: 'Por teléfono, en el plazo de 24 horas.', correct: false }
        ],
        explanation: 'La recusación debe ser formal. Los apuntes exigen que sea "planteada por escrito en el que se expresara la causa o causas en las que se funda".'
    },
    {
        question: '¿Qué efecto inmediato tiene la presentación de un escrito de recusación?',
        answers: [
            { text: 'Ninguno, el procedimiento continúa.', correct: false },
            { text: 'Suspende la tramitación del procedimiento principal.', correct: true },
            { text: 'Anula automáticamente el procedimiento.', correct: false },
            { text: 'El funcionario recusado es sancionado.', correct: false }
        ],
        explanation: 'El efecto es la paralización temporal. Los apuntes (y el esquema) indican que "El planteamiento de la recusación va a determinar la suspensión de la tramitación del procedimiento hasta tanto se resuelva".'
    },
    {
        question: 'Una vez presentada la recusación, ¿qué debe hacer el funcionario recusado al día siguiente?',
        answers: [
            { text: 'Resolverla él mismo.', correct: false },
            { text: 'Manifestar a su superior si la causa alegada se da o no.', correct: true },
            { text: 'Pedir un informe al Consejo de Estado.', correct: false },
            { text: 'Continuar con el procedimiento.', correct: false }
        ],
        explanation: 'El primer paso tras la recusación (según el Art. 24 y el esquema) es que "El día siguiente... el recusado manifestara a su inmediato superior si se da o no en él la causa alegada".'
    },
    {
        question: 'Si el funcionario recusado ADMITE la causa de recusación, ¿qué ocurre?',
        answers: [
            { text: 'El superior acuerda su sustitución "acto seguido".', correct: true },
            { text: 'El superior debe hacer informes y comprobaciones igualmente.', correct: false },
            { text: 'El interesado debe probar la causa igualmente.', correct: false },
            { text: 'Se archiva el procedimiento principal.', correct: false }
        ],
        explanation: 'Es la vía rápida. Si el funcionario "se considera incurso en una causa de abstención... el superior aprecia la concurrencia... [y] acordará la sustitución acto seguido".'
    },
    {
        question: 'Si el funcionario recusado NIEGA la causa de recusación, ¿quién resuelve?',
        answers: [
            { text: 'El propio funcionario recusado.', correct: false },
            { text: 'El interesado, aportando pruebas.', correct: false },
            { text: 'El superior inmediato.', correct: true },
            { text: 'Un Juez de lo contencioso-administrativo.', correct: false }
        ],
        explanation: 'Si el recusado niega la causa, la decisión pasa a su jefe. Los apuntes indican que "el superior resolverá... previos informes y comprobaciones que considere oportuno".'
    },
    {
        question: 'Si el funcionario niega la causa, ¿en qué plazo debe resolver el superior?',
        answers: [
            { text: 'En 10 días.', correct: false },
            { text: 'En 3 días.', correct: true },
            { text: 'En 1 mes.', correct: false },
            { text: 'En 24 horas.', correct: false }
        ],
        explanation: 'El procedimiento es muy breve. Los apuntes establecen que si el recusado niega la causa, "el superior resolverá en el plazo de 3 días", previos los informes que estime necesarios.'
    },
    {
        question: '¿Se puede interponer un recurso (ej. alzada) contra la resolución que decide sobre la recusación?',
        answers: [
            { text: 'Sí, un recurso de alzada en 1 mes.', correct: false },
            { text: 'Sí, un recurso de reposición en 10 días.', correct: false },
            { text: 'No, la resolución no es recurrible, sin perjuicio de alegarlo en el recurso contra el acto final.', correct: true },
            { text: 'Sí, un recurso contencioso-administrativo directo.', correct: false }
        ],
        explanation: 'No. Los apuntes (citando el Art. 24.5 LRJSP) indican que "contra las resoluciones adoptadas en esta materia no cabe recurso, sin perjuicio de la posibilidad de alegar la recusación al interponer el recurso que proceda contra el acto que termine el procedimiento".'
    },
    {
        question: '¿Qué parentesco de AFINIDAD (con el cónyuge) es causa de abstención?',
        answers: [
            { text: 'Primer grado.', correct: false },
            { text: 'Cuarto grado.', correct: false },
            { text: 'Segundo grado.', correct: true },
            { text: 'Tercer grado.', correct: false }
        ],
        explanation: 'Los apuntes, al listar las causas, especifican el "parentesco de consanguinidad dentro del cuarto grado o de afinidad dentro del segundo" con cualquiera de los interesados.'
    },
    {
        question: '¿Qué parentesco de CONSANGUINIDAD (de sangre) es causa de abstención?',
        answers: [
            { text: 'Cuarto grado.', correct: true },
            { text: 'Segundo grado.', correct: false },
            { text: 'Primer grado.', correct: false },
            { text: 'Sexto grado.', correct: false }
        ],
        explanation: 'Los apuntes, al listar las causas, especifican el "parentesco de consanguinidad dentro del cuarto grado o de afinidad dentro del segundo" con cualquiera de los interesados.'
    },
    {
        question: '¿Tener "enemistad manifiesta" con el abogado del interesado es causa de abstención?',
        answers: [
            { text: 'Sí, si es manifiesta.', correct: true },
            { text: 'No, solo si es con el propio interesado.', correct: false },
            { text: 'Solo si la enemistad es secreta, no manifiesta.', correct: false },
            { text: 'No, la enemistad no es una causa, solo la amistad.', correct: false }
        ],
        explanation: 'Sí. Los apuntes indican "Tener amistad íntima o enemistad manifiesta con *alguna de las personas antes mencionadas*". Aunque no está explícito en el extracto, la ley incluye en "personas mencionadas" a los interesados y a sus representantes.'
    },
    {
        question: 'Haber sido "testigo" en el procedimiento, ¿es causa de abstención?',
        answers: [
            { text: 'No, solo si ha sido perito.', correct: false },
            { text: 'Sí, si ha sido perito o testigo.', correct: true },
            { text: 'No, ser testigo no afecta a la imparcialidad.', correct: false },
            { text: 'Solo si el testimonio fue falso.', correct: false }
        ],
        explanation: 'Sí. Es una de las causas que presumen "prejuicio". Los apuntes indican como motivo: "Haber tenido intervención como perito o como testigo en el procedimiento que se trate".'
    },
    {
        question: '¿Qué derecho de los ciudadanos se busca proteger con la abstención y la recusación?',
        answers: [
            { text: 'El derecho a un procedimiento rápido.', correct: false },
            { text: 'El derecho a que sus asuntos se traten de manera objetiva e imparcial.', correct: true },
            { text: 'El derecho a no pagar tasas.', correct: false },
            { text: 'El derecho a recurrir.', correct: false }
        ],
        explanation: 'El fundamento es la imparcialidad. Los apuntes señalan que "Los ciudadanos tienen derecho a que sus asuntos se traten de manera objetiva e imparcial", y estos mecanismos son la garantía.'
    },
    {
        question: '¿En qué artículo de la Constitución se basa el deber de imparcialidad de los funcionarios?',
        answers: [
            { text: 'Art. 97 CE (Potestad Reglamentaria).', correct: false },
            { text: 'Art. 14 CE (Igualdad).', correct: false },
            { text: 'Art. 103.1 CE (Principios de la Administración).', correct: true },
            { text: 'Art. 24 CE (Tutela judicial).', correct: false }
        ],
        explanation: 'Los apuntes fundamentan este deber en el "art 103.1 [CE que] exige a la Administración que actúe con objetividad y prevé que la ley deberá establecer garantías para la imparcialidad de los funcionarios".'
    },
    {
        question: '¿Basta con ser "accionista" de una empresa interesada para tener que abstenerse?',
        answers: [
            { text: 'Sí, cualquier participación obliga a abstenerse.', correct: false },
            { text: 'Solo si se es accionista mayoritario.', correct: false },
            { text: 'No, la causa es ser "administrador" de la sociedad, no accionista.', correct: true },
            { text: 'Sí, pero solo si se es accionista y también amigo del interesado.', correct: false }
        ],
        explanation: 'La ley distingue entre propiedad y gestión. Los apuntes indican que la causa es "Ser administrador de la sociedad o entidad interesada", y aclaran entre paréntesis: "(no basta ser accionista, ni siquiera mayoritario)".'
    },
    {
        question: '¿A qué actos afecta el deber de abstenerse?',
        answers: [
            { text: 'Solo a la resolución final.', correct: false },
            { text: 'Solo a los informes y pruebas.', correct: false },
            { text: 'Tanto a los actos resolutorios como a los de trámite.', correct: true },
            { text: 'Solo a las notificaciones.', correct: false }
        ],
        explanation: 'El deber es amplio. Los apuntes señalan que "El deber de abstenerse para intervenir en el procedimiento alcanza no solo a los actos resolutorios, sino también a los actos de trámite".'
    },
    {
        question: 'Si un superior sabe que un funcionario tiene "interés personal", ¿puede ordenarle que se abstenga?',
        answers: [
            { text: 'Sí, el superior está facultado para ordenarlo de oficio.', correct: true },
            { text: 'No, debe esperar a que el funcionario se abstenga voluntariamente.', correct: false },
            { text: 'No, debe esperar a que un interesado lo recuse.', correct: false },
            { text: 'No, el superior no puede intervenir en la imparcialidad.', correct: false }
        ],
        explanation: 'El superior tiene un papel activo. Los apuntes indican: "Los órganos superiores están facultados para ordenar de oficio a las personas en quienes se dé alguna de las circunstancias señaladas a que se abstengan de toda intervención".'
    },
    {
        question: '¿Se puede recusar a un funcionario una vez el procedimiento ha terminado?',
        answers: [
            { text: 'Sí, en el plazo de 1 mes.', correct: false },
            { text: 'No, la recusación solo cabe "en cualquier momento de la tramitación".', correct: true },
            { text: 'Sí, mediante un recurso extraordinario de revisión.', correct: false },
            { text: 'Solo si se demuestra que el funcionario mintió.', correct: false }
        ],
        explanation: 'El momento límite es el fin del procedimiento. Los apuntes aclaran: "No cabe hacer valer la recusación una vez ha terminado el procedimiento".'
    },
    {
        question: 'Tener "vínculo matrimonial o situación de hecho asimilable" con el interesado, ¿es causa de abstención?',
        answers: [
            { text: 'No, solo el parentesco de sangre.', correct: false },
            { text: 'Solo si hay hijos en común.', correct: false },
            { text: 'Sí, es una de las causas listadas.', correct: true },
            { text: 'No, salvo que también haya "interés personal".', correct: false }
        ],
        explanation: 'Sí, es una de las causas de abstención por conflicto de intereses listadas en los apuntes (Art. 23.2 LRJSP).'
    },
    {
        question: 'Tener una "cuestión litigiosa pendiente" (un juicio) con el interesado, ¿es causa de abstención?',
        answers: [
            { text: 'Sí, es uno de los motivos tasados.', correct: true },
            { text: 'No, los juicios no afectan a la imparcialidad administrativa.', correct: false },
            { text: 'Solo si el juicio es de tipo penal.', correct: false },
            { text: 'Solo si el funcionario va a perder el juicio.', correct: false }
        ],
        explanation: 'Sí. Los apuntes listan como una de las causas de abstención por conflicto de intereses: "Tener cuestión litigiosa pendiente con el interesado".'
    },
    {
        question: 'Haber intervenido como "perito" en el procedimiento, ¿es causa de abstención?',
        answers: [
            { text: 'Sí, junto con haber sido testigo.', correct: true },
            { text: 'No, solo si se ha sido testigo.', correct: false },
            { text: 'No, la intervención como perito refuerza la objetividad.', correct: false },
            { text: 'Solo si el informe pericial fue favorable al interesado.', correct: false }
        ],
        explanation: 'Sí. Esta es una causa que presume "prejuicio" o vinculación previa. Los apuntes mencionan: "Haber tenido intervención como perito o como testigo en el procedimiento que se trate".'
    },
    {
        question: 'En el esquema de recusación, si el agente rechaza la causa, ¿qué hace el superior?',
        answers: [
            { text: 'Acuerda la sustitución automáticamente.', correct: false },
            { text: 'Inicia un expediente disciplinario.', correct: false },
            { text: 'Pide "Informes y Comprobaciones" antes de decidir.', correct: true },
            { text: 'Suspende el procedimiento permanentemente.', correct: false }
        ],
        explanation: 'El esquema de la página 26 es claro: si la autoridad "Rechaza la causa", el siguiente paso es "Informes / Comprobaciones", y después el "Superior acuerda" (sustituir o no).'
    },
    {
        question: 'Según el esquema, si el superior acuerda la sustitución (ya sea por admisión o por rechazo), ¿qué pasa con el procedimiento?',
        answers: [
            { text: 'Se anula y empieza de nuevo.', correct: false },
            { text: 'Se reanuda.', correct: true },
            { text: 'Queda suspendido 6 meses.', correct: false },
            { text: 'Se eleva al Consejo de Estado.', correct: false }
        ],
        explanation: 'El esquema de la página 26 indica que, tanto si el superior acuerda la sustitución (vía admisión) como si decide "Sustituir" (vía rechazo), la flecha lleva a "Se reanuda el procedimiento".'
    },
    {
        question: 'El deber de abstenerse busca garantizar la...',
        answers: [
            { text: 'Rapidez del procedimiento.', correct: false },
            { text: 'Economía de la Administración.', correct: false },
            { text: 'Objetividad e imparcialidad.', correct: true },
            { text: 'Jerarquía administrativa.', correct: false }
        ],
        explanation: 'El Art. 103.1 CE, citado en los apuntes, "exige a la Administración que actúe con objetividad" y la ley establece "garantías para la imparcialidad". La abstención es una de esas garantías.'
    },
    {
        question: '¿Qué significa que las causas de abstención presumen un "prejuicio"?',
        answers: [
            { text: 'Que el funcionario tiene un interés económico.', correct: false },
            { text: 'Que el funcionario odia al interesado.', correct: false },
            { text: 'Que el funcionario ya tiene una opinión formada por su vinculación previa (ej. fue testigo).', correct: true },
            { text: 'Que el funcionario es familiar del interesado.', correct: false }
        ],
        explanation: 'Los apuntes dividen las causas en dos tipos. Las de "prejuicio" son por "vinculación previa con el asunto", como "Haber tenido intervención como perito o como testigo", lo que implica que ya conoce el tema y no es "nuevo" en él.'
    },
    {
        question: '¿Qué dos categorías de causas de abstención distinguen los apuntes?',
        answers: [
            { text: 'Causas graves y causas leves.', correct: false },
            { text: 'Conflictos de intereses (públicos/privados) y Vinculación previa (prejuicio).', correct: true },
            { text: 'Causas económicas y causas familiares.', correct: false },
            { text: 'Causas obligatorias y causas voluntarias.', correct: false }
        ],
        explanation: 'Los apuntes dividen los motivos del Art. 23.2 en dos grupos: "1. Circunstancias que presumen un conflicto de intereses públicos y privados" (interés personal, familia, amistad, etc.) y "2. Circunstancias que presumen un prejuicio" (ser perito o testigo).'
    },
    {
        question: '¿Bastan "meras presunciones" para que el superior estime una recusación que el funcionario niega?',
        answers: [
            { text: 'Sí, siempre se protege al interesado.', correct: false },
            { text: 'No, los apuntes indican que se exige prueba y no bastan meras presunciones.', correct: true },
            { text: 'Solo si la presunción es muy fuerte.', correct: false },
            { text: 'Sí, la ley no exige pruebas.', correct: false }
        ],
        explanation: 'Los apuntes aclaran que "La recusación en el caso de que no sea aceptada exige la prueba de estar incurso en causa de abstención no bastando meras presunciones".'
    },
    {
        question: 'Si se rechaza la recusación, ¿cómo puede el interesado defender su derecho?',
        answers: [
            { text: 'Poniendo un recurso de alzada contra esa decisión.', correct: false },
            { text: 'Alegando la recusación al recurrir el acto que termine el procedimiento.', correct: true },
            { text: 'Poniendo una queja al Defensor del Pueblo.', correct: false },
            { text: 'Ya no puede hacer nada, es una decisión firme.', correct: false }
        ],
        explanation: 'La decisión sobre la recusación en sí misma no es recurrible. Los apuntes indican que el interesado podrá "alegar la recusación al interponer el recurso que proceda contra el acto que termine el procedimiento".'
    }
];

questions_medium['tema4'] = [
    {
        question: '¿Cuál es la diferencia fundamental entre la "abstención" y la "recusación"?',
        answers: [
            { text: 'La abstención es obligatoria y la recusación es voluntaria.', correct: false },
            { text: 'La abstención la inicia el funcionario (es un deber) y la recusación la inicia el interesado (es un derecho).', correct: true },
            { text: 'La abstención suspende el procedimiento y la recusación no.', correct: false },
            { text: 'La abstención es para causas familiares y la recusación para causas económicas.', correct: false }
        ],
        explanation: 'La diferencia clave es quién tiene la iniciativa. Los apuntes definen la abstención como un "deber legal" del funcionario de apartarse él mismo. La recusación es el mecanismo que tienen "los interesados" para "promover" que el funcionario sea apartado.'
    },
    {
        question: '¿Por qué la ley obliga a abstenerse a quien fue "perito" en el mismo procedimiento?',
        answers: [
            { text: 'Porque se presume que tiene un "prejuicio" o una vinculación previa con el asunto.', correct: true },
            { text: 'Porque se presume que cobró dinero por ese informe pericial.', correct: false },
            { text: 'Porque los peritos no pueden ser funcionarios.', correct: false },
            { text: 'Porque se presume que tiene amistad íntima con el interesado.', correct: false }
        ],
        explanation: 'Los apuntes clasifican esta causa (ser perito o testigo) en el grupo de "Circunstancias que presumen un prejuicio al existir una vinculación previa con el asunto". Se considera que ya no puede ser objetivo al haber formado una opinión técnica.'
    },
    {
        question: 'Un funcionario es "accionista minoritario" de una gran empresa. ¿Debe abstenerse si tramita una licencia para esa empresa?',
        answers: [
            { text: 'Sí, porque tiene "interés personal" en el asunto.', correct: false },
            { text: 'No, porque los apuntes aclaran que ser "administrador" es la causa, pero "no basta ser accionista".', correct: true },
            { text: 'Sí, porque es un "conflicto de intereses públicos y privados".', correct: false },
            { text: 'No, pero debe declararlo en el trámite de audiencia.', correct: false }
        ],
        explanation: 'La ley es específica. Los apuntes, al citar la causa de "Ser administrador de la sociedad o entidad interesada", aclaran explícitamente entre paréntesis: "(no basta ser accionista, ni siquiera mayoritario)".'
    },
    {
        question: 'Si un funcionario tiene "enemistad manifiesta" con el interesado, ¿qué debe hacer?',
        answers: [
            { text: 'Ignorarlo y actuar con objetividad.', correct: false },
            { text: 'Esperar a que el interesado lo recuse.', correct: false },
            { text: 'Tiene el deber legal de abstenerse y comunicarlo a su superior.', correct: true },
            { text: 'Pedir al interesado que renuncie al procedimiento.', correct: false }
        ],
        explanation: 'La "enemistad manifiesta" es una de las causas tasadas de abstención (Art. 23.2). Por tanto, el funcionario "tiene el deber legal de abstenerse... debiendo comunicar el hecho al superior inmediato, quien resolverá lo procedente".'
    },
    {
        question: '¿Qué ocurre si un funcionario no se abstiene y el interesado tampoco lo recusa?',
        answers: [
            { text: 'No pasa nada, el acto es válido si el funcionario actuó objetivamente.', correct: false },
            { text: 'El acto final puede ser inválido (nulo o anulable) por haberse dictado en un procedimiento viciado.', correct: true },
            { text: 'El acto es válido, pero el funcionario recibe una sanción económica.', correct: false },
            { text: 'El procedimiento caduca automáticamente.', correct: false }
        ],
        explanation: 'La imparcialidad es una garantía del procedimiento. Si un funcionario que debía abstenerse interviene, vicia el procedimiento. El interesado podrá "alegar la recusación al interponer el recurso que proceda contra el acto que termine el procedimiento", buscando su anulación.'
    },
    {
        question: '¿En qué se diferencia el procedimiento si el recusado "admite" la causa o si la "rechaza"?',
        answers: [
            { text: 'Si la admite, se le sustituye "acto seguido"; si la rechaza, el superior abre un plazo de 3 días para investigar.', correct: true },
            { text: 'Si la admite, se le sanciona; si la rechaza, no.', correct: false },
            { text: 'Si la admite, el procedimiento se reanuda; si la rechaza, se suspende.', correct: false },
            { text: 'No hay diferencia, el superior siempre debe investigar 3 días.', correct: false }
        ],
        explanation: 'El esquema y los apuntes muestran dos caminos. Si admite la causa, el superior "acordará la sustitución acto seguido". Si "niega la causa", el superior "resolverá en el plazo de 3 días, previos informes y comprobaciones".'
    },
    {
        question: '¿Cuál es el parentesco MÁS LEJANO (en grados) que obliga a un funcionario a abstenerse?',
        answers: [
            { text: 'Segundo grado de afinidad (ej. cuñado).', correct: false },
            { text: 'Cuarto grado de consanguinidad (ej. primo hermano).', correct: true },
            { text: 'Tercer grado de consanguinidad (ej. tío/sobrino).', correct: false },
            { text: 'Primer grado de afinidad (ej. suegro).', correct: false }
        ],
        explanation: 'Los apuntes especifican los límites: "parentesco de consanguinidad dentro del cuarto grado" (primos hermanos) o "de afinidad dentro del segundo" (cuñados, suegros). El más lejano de todos es, por tanto, el cuarto grado de consanguinidad.'
    },
    {
        question: 'Si el superior ordena de oficio la abstención de un funcionario, ¿qué está haciendo?',
        answers: [
            { text: 'Está iniciando una recusación.', correct: false },
            { text: 'Está ejecutando el deber de abstención que el funcionario no cumplió.', correct: true },
            { text: 'Está dictando un acto de trámite nulo.', correct: false },
            { text: 'Está vulnerando la presunción de imparcialidad del funcionario.', correct: false }
        ],
        explanation: 'El deber de abstenerse es del funcionario, pero si no lo cumple, el superior puede actuar. Los apuntes dicen que "Los órganos superiores están facultados para ordenar de oficio" la abstención, asegurando así la imparcialidad que el subordinado ignoró.'
    },
    {
        question: '¿Por qué la recusación suspende el procedimiento principal?',
        answers: [
            { text: 'Para castigar a la Administración por tener funcionarios no imparciales.', correct: false },
            { text: 'Porque es necesario resolver primero quién es el funcionario competente para continuar.', correct: true },
            { text: 'Para dar tiempo al interesado a buscar más pruebas.', correct: false },
            { text: 'Realmente no lo suspende, solo abre un trámite paralelo.', correct: false }
        ],
        explanation: 'Es una medida cautelar lógica. No se puede seguir avanzando en el procedimiento si la persona que lo está tramitando (el instructor o el resolutor) está puesta en duda. Los apuntes indican que se suspende "hasta tanto se resuelva" el incidente.'
    },
    {
        question: 'Un funcionario debe tramitar una multa a una persona con la que tiene una "cuestión litigiosa pendiente" (un juicio). ¿Qué categoría de abstención es esta?',
        answers: [
            { text: 'Conflicto de intereses públicos y privados.', correct: true },
            { text: 'Prejuicio por vinculación previa.', correct: false },
            { text: 'No es causa de abstención, es un asunto personal.', correct: false },
            { text: 'Amistad íntima.', correct: false }
        ],
        explanation: 'Los apuntes dividen las causas en dos grupos. El primero es "Circunstancias que presumen un conflicto de intereses públicos y privados", y dentro de este grupo se incluye "Tener cuestión litigiosa pendiente con el interesado".'
    },
    {
        question: 'Si un funcionario es "amigo" del interesado, ¿es siempre causa de abstención?',
        answers: [
            { text: 'Sí, cualquier tipo de amistad lo es.', correct: false },
            { text: 'No, la ley solo habla de "enemistad manifiesta", no de amistad.', correct: false },
            { text: 'No, solo si es "amistad íntima", no una amistad superficial.', correct: true },
            { text: 'Sí, pero solo si el interesado lo recusa.', correct: false }
        ],
        explanation: 'La ley matiza el nivel de relación. Los apuntes especifican que la causa es "Tener amistad íntima", lo que excluye un conocimiento superficial o una simple relación cordial.'
    },
    {
        question: '¿Cuál es la consecuencia de que la resolución sobre la recusación "no quepa recurso"?',
        answers: [
            { text: 'Que el interesado queda indefenso ante esa decisión.', correct: false },
            { text: 'Que el acto final del procedimiento ya no se puede recurrir.', correct: false },
            { text: 'Que el interesado debe esperar y alegar ese vicio al recurrir el acto final.', correct: true },
            { text: 'Que el interesado debe acudir directamente al Tribunal Constitucional.', correct: false }
        ],
        explanation: 'Que no quepa recurso contra el acto de trámite (la decisión sobre la recusación) no significa que el vicio no pueda alegarse. Los apuntes aclaran: "...sin perjuicio de la posibilidad de alegar la recusación al interponer el recurso que proceda contra el acto que termine el procedimiento".'
    },
    {
        question: '¿En qué se diferencian las causas de abstención de "conflicto de intereses" y las de "prejuicio"?',
        answers: [
            { text: 'Las de conflicto son personales/económicas (amigo, interés) y las de prejuicio son por contacto previo (perito, testigo).', correct: true },
            { text: 'Las de conflicto suspenden el plazo y las de prejuicio no.', correct: false },
            { text: 'Las de conflicto son subsanables y las de prejuicio causan nulidad de pleno derecho.', correct: false },
            { text: 'No hay diferencia, los apuntes usan los términos como sinónimos.', correct: false }
        ],
        explanation: 'Los apuntes dividen las causas en dos grupos. "Conflicto de intereses" (interés personal, familia, amistad, ser administrador). "Prejuicio" (vinculación previa por haber sido perito o testigo).'
    },
    {
        question: '¿Qué dos derechos del ciudadano (mencionados en los apuntes) se garantizan con la abstención y recusación?',
        answers: [
            { text: 'Derecho a la objetividad y a la imparcialidad.', correct: true },
            { text: 'Derecho a un procedimiento rápido y gratuito.', correct: false },
            { text: 'Derecho a la igualdad y a la jerarquía.', correct: false },
            { text: 'Derecho a la audiencia y a la prueba.', correct: false }
        ],
        explanation: 'El Art. 103.1 CE (citado) exige "objetividad". Y los apuntes comienzan diciendo que los ciudadanos tienen "derecho a que sus asuntos se traten de manera objetiva e imparcial".'
    },
    {
        question: '¿Por qué la ley obliga a abstenerse por parentesco de afinidad (ej. suegro) si no hay vínculo de sangre?',
        answers: [
            { text: 'Porque se presume un "conflicto de intereses" similar al familiar.', correct: true },
            { text: 'Porque se presume que el suegro ha sido testigo en el procedimiento.', correct: false },
            { text: 'Porque el suegro es considerado "administrador" de la sociedad.', correct: false },
            { text: 'Realmente la ley no obliga, es una recomendación de buena fe.', correct: false }
        ],
        explanation: 'La ley presume que la relación familiar, sea de sangre (consanguinidad) o política (afinidad), genera un "conflicto de intereses". Por eso los apuntes incluyen el "parentesco de... afinidad dentro del segundo grado" en la misma lista que el interés personal o la amistad íntima.'
    },
    {
        question: '¿El deber de abstenerse se aplica solo a los actos resolutorios (la decisión final)?',
        answers: [
            { text: 'Sí, solo afecta a quien firma la resolución.', correct: false },
            { text: 'No, los apuntes indican que alcanza también a los "actos de trámite".', correct: true },
            { text: 'Solo se aplica a los actos de trámite, no a la resolución.', correct: false },
            { text: 'Solo se aplica a los informes, no a las resoluciones.', correct: false }
        ],
        explanation: 'El deber es amplio para garantizar la limpieza de todo el proceso. Los apuntes señalan que "El deber de abstenerse para intervenir en el procedimiento alcanza no solo a los actos resolutorios, sino también a los actos de trámite".'
    },
    {
        question: 'Si un interesado presenta una recusación sin fundamento, ¿qué ocurre?',
        answers: [
            { text: 'El funcionario es apartado igualmente "por si acaso".', correct: false },
            { text: 'El funcionario niega la causa, el superior investiga y la desestima (acuerda "No sustituir").', correct: true },
            { text: 'El funcionario debe admitir la causa para evitar problemas.', correct: false },
            { text: 'El interesado es sancionado por presentar escritos sin fundamento.', correct: false }
        ],
        explanation: 'El esquema de la pág. 26 muestra la vía del "Autoridad o agente Rechaza la causa". Esto lleva a "Informes / Comprobaciones" y finalmente el "Superior acuerda". Si no hay fundamento, el superior acordará "No sustituir".'
    },
    {
        question: '¿Cuál es el plazo MÁXIMO que tiene el superior para resolver una recusación (si el funcionario la niega)?',
        answers: [
            { text: '1 día.', correct: false },
            { text: '3 días.', correct: true },
            { text: '10 días.', correct: false },
            { text: 'No hay plazo, cuando pueda.', correct: false }
        ],
        explanation: 'Los apuntes establecen un plazo muy corto para este incidente: "Si por el contrario, el recusado niega la causa de recusación, el superior resolverá en el plazo de 3 días".'
    },
    {
        question: '¿En qué se diferencia el motivo de "interés personal" del de "ser administrador de la sociedad"?',
        answers: [
            { text: 'El "interés personal" es más amplio y el de "ser administrador" es un caso concreto de conflicto de interés.', correct: true },
            { text: 'El "interés personal" es solo para el funcionario y el de "administrador" para sus familiares.', correct: false },
            { text: 'El "interés personal" es causa de nulidad y el de "administrador" de anulabilidad.', correct: false },
            { text: 'No hay diferencia, son el mismo motivo.', correct: false }
        ],
        explanation: 'Ambos son "conflictos de intereses". El "interés personal" es la cláusula general. "Ser administrador" es una concreción de ese interés, tan relevante que la ley la ha tipificado de forma separada para que no haya dudas.'
    },
    {
        question: '¿Quién tiene la carga de la prueba en una recusación si el funcionario niega la causa?',
        answers: [
            { text: 'El funcionario (debe probar su imparcialidad).', correct: false },
            { text: 'El superior (debe investigar de oficio).', correct: false },
            { text: 'El interesado (debe probar la causa que alega).', correct: true },
            { text: 'No hay prueba, el superior decide discrecionalmente.', correct: false }
        ],
        explanation: 'Si el funcionario la niega, la carga recae en quien alega. Los apuntes dicen: "La recusación en el caso de que no sea aceptada exige la prueba de estar incurso en causa de abstención no bastando meras presunciones".'
    },
    {
        question: '¿Qué dos derechos del funcionario entran en conflicto con la recusación?',
        answers: [
            { text: 'Su derecho al honor y su deber de imparcialidad.', correct: false },
            { text: 'Su derecho a la promoción interna y su salario.', correct: false },
            { text: 'Su deber de resolver y su deber de abstenerse.', correct: true },
            { text: 'Su derecho de vacaciones y su deber de obediencia.', correct: false }
        ],
        explanation: 'El funcionario tiene la obligación de tramitar y resolver (principio de oficialidad). Pero si concurre una causa, tiene la obligación contraria: abstenerse. La recusación es el mecanismo del ciudadano cuando el funcionario no cumple este segundo deber.'
    },
    {
        question: '¿Qué es más grave, tener "amistad" o tener "amistad íntima" a efectos de abstención?',
        answers: [
            { text: 'Ambas son igual de graves.', correct: false },
            { text: 'Solo la "amistad íntima" es causa de abstención.', correct: true },
            { text: 'Solo la "amistad" normal es causa, la íntima no se puede probar.', correct: false },
            { text: 'Ninguna es causa, solo la enemistad.', correct: false }
        ],
        explanation: 'La ley matiza el grado de la relación. Los apuntes son claros al citar la causa como "amistad íntima", lo que significa que una simple amistad o ser conocido no es suficiente para obligar a la abstención.'
    },
    {
        question: '¿Puede un superior ordenar a un funcionario que se abstenga, aunque nadie lo haya recusado?',
        answers: [
            { text: 'No, eso sería prejuzgar al funcionario.', correct: false },
            { text: 'Solo si el funcionario es de otra Administración.', correct: false },
            { text: 'Sí, los apuntes dicen que los superiores pueden ordenarlo "de oficio".', correct: true },
            { text: 'No, la abstención es un acto puramente voluntario del funcionario.', correct: false }
        ],
        explanation: 'Sí. El deber de imparcialidad es de orden público. Los apuntes indican: "Los órganos superiores están facultados para ordenar de oficio a las personas en quienes se dé alguna de las circunstancias señaladas a que se abstengan...".'
    },
    {
        question: '¿Cuál es el fundamento constitucional del deber de objetividad de la Administración?',
        answers: [
            { text: 'El Art. 103.1 de la Constitución.', correct: true },
            { text: 'El Art. 23.2 de la LRJSP.', correct: false },
            { text: 'El Art. 97 de la Constitución.', correct: false },
            { text: 'El Art. 14 de la Constitución.', correct: false }
        ],
        explanation: 'Los apuntes inician el tema citando su base constitucional: "La Constitución en su art 103.1 exige a la Administración que actúe con objetividad...".'
    },
    {
        question: 'Si un funcionario es recusado y admite la causa, ¿qué hace el superior?',
        answers: [
            { text: 'Inicia un expediente disciplinario por no haberse abstenido.', correct: false },
            { text: 'Acuerda su sustitución "acto seguido".', correct: true },
            { text: 'Abre el periodo de 3 días para informes.', correct: false },
            { text: 'Deniega la recusación por extemporánea.', correct: false }
        ],
        explanation: 'Es la vía rápida del esquema (pág. 26). Si "Autoridad o agente admite la causa", la flecha va directa a "Superior acuerda sustitución", y de ahí a "Se reanuda el procedimiento".'
    },
    {
        question: '¿Qué implica que el acto que resuelve la recusación "no quepa recurso"?',
        answers: [
            { text: 'Que es un acto de trámite no cualificado.', correct: true },
            { text: 'Que es un acto nulo de pleno derecho.', correct: false },
            { text: 'Que agota la vía administrativa.', correct: false },
            { text: 'Que el funcionario es apartado para siempre.', correct: false }
        ],
        explanation: 'Es un acto de trámite. Los apuntes indican (Art. 24.5) que "contra las resoluciones adoptadas en esta materia no cabe recurso". Esto es porque se considera que no decide el fondo del asunto ni impide continuar, por lo que el vicio deberá alegarse junto con el recurso al acto final.'
    },
    {
        question: '¿Cuál de estas causas se basa en una "vinculación previa con el asunto" (prejuicio)?',
        answers: [
            { text: 'Tener interés personal.', correct: false },
            { text: 'Ser administrador de una sociedad interesada.', correct: false },
            { text: 'Haber intervenido como perito.', correct: true },
            { text: 'Tener amistad íntima.', correct: false }
        ],
        explanation: 'Los apuntes clasifican las causas en dos grupos. La intervención como perito o testigo pertenece al segundo grupo: "Circunstancias que presumen un prejuicio al existir una vinculación previa con el asunto".'
    },
    {
        question: '¿Cuál de estas causas se basa en un "conflicto de intereses públicos y privados"?',
        answers: [
            { text: 'Haber sido testigo en el procedimiento.', correct: false },
            { text: 'Tener parentesco de afinidad de segundo grado.', correct: true },
            { text: 'Haber sido perito en el procedimiento.', correct: false },
            { text: 'Todas las anteriores son conflictos de intereses.', correct: false }
        ],
        explanation: 'Los apuntes clasifican las causas en dos grupos. El parentesco, la amistad, la enemistad, el interés personal y ser administrador son "Circunstancias que presumen un conflicto de intereses públicos y privados".'
    },
    {
        question: '¿Qué dos acciones puede realizar el interesado si detecta una causa de abstención en un funcionario?',
        answers: [
            { text: 'Esperar a que el funcionario se abstenga o recusarlo él mismo.', correct: true },
            { text: 'Presentar una queja o un recurso de alzada.', correct: false },
            { text: 'Pedir la nulidad o la anulabilidad.', correct: false },
            { text: 'Iniciar una declinatoria o una inhibitoria.', correct: false }
        ],
        explanation: 'El interesado tiene una vía pasiva (esperar a que el funcionario cumpla su "deber legal de abstenerse") o una vía activa (ejercer su derecho a "promover... la recusación").'
    }
];

questions_hard['tema4'] = [
    {
        question: '¿Cuál de estas afirmaciones sobre la recusación es FALSA?',
        answers: [
            { text: 'Se puede interponer en cualquier momento de la tramitación.', correct: false },
            { text: 'El funcionario recusado debe informar al superior al día siguiente.', correct: false },
            { text: 'La resolución que la decide es un acto de trámite no recurrible de forma separada.', correct: false },
            { text: 'Si el funcionario la niega, el superior resuelve en 10 días.', correct: true }
        ],
        explanation: 'Esta afirmación es FALSA. El plazo es mucho más corto para no paralizar el procedimiento. Los apuntes indican que si el recusado niega la causa, "el superior resolverá en el plazo de 3 días".'
    },
    {
        question: 'Si un funcionario es recusado y "admite la causa", ¿qué hace el superior?',
        answers: [
            { text: 'Abre un plazo de 3 días para informes y comprobaciones.', correct: false },
            { text: 'Acuerda la sustitución "acto seguido", sin más trámites.', correct: true },
            { text: 'Inicia un expediente disciplinario al funcionario por no haberse abstenido.', correct: false },
            { text: 'Suspende el procedimiento durante 1 mes.', correct: false }
        ],
        explanation: 'Es la vía rápida que muestran los apuntes y el esquema. Si el funcionario "admite la causa", el superior "aprecia la concurrencia" y "acordará la sustitución acto seguido". No requiere la investigación de 3 días.'
    },
    {
        question: 'Un funcionario es "accionista mayoritario" (dueño del 80%) de Telefónica. ¿Debe abstenerse si tramita una sanción a Telefónica?',
        answers: [
            { text: 'Sí, porque es "administrador" de la sociedad.', correct: false },
            { text: 'Sí, porque tiene un claro "interés personal" en el asunto.', correct: true },
            { text: 'No, porque los apuntes dicen que "no basta ser accionista, ni siquiera mayoritario".', correct: false },
            { text: 'Solo si el interesado (Telefónica) lo recusa.', correct: false }
        ],
        explanation: 'Esta es una pregunta compleja. Los apuntes dicen que ser "administrador" es causa. Y aclaran que "(no basta ser accionista... ni siquiera mayoritario)". Sin embargo, la primera causa listada es "Tener interés personal en el asunto". Ser dueño del 80% es un interés personal directo y claro, por lo que SÍ debería abstenerse por esa primera causa.'
    },
    {
        question: '¿Cuál es la diferencia de efectos entre que el superior ordene la abstención "de oficio" o que el interesado promueva la "recusación"?',
        answers: [
            { text: 'Ninguna, el resultado final es el mismo (apartar al funcionario).', correct: false },
            { text: 'La orden de oficio no suspende el procedimiento, la recusación sí lo suspende.', correct: true },
            { text: 'La orden de oficio es recurrible y la recusación no.', correct: false },
            { text: 'La orden de oficio es para familiares y la recusación para enemigos.', correct: false }
        ],
        explanation: 'La diferencia clave es la suspensión. La abstención (sea voluntaria u ordenada de oficio) es un acto interno que no paraliza nada. En cambio, los apuntes son claros: "El planteamiento de la recusación va a determinar la suspensión de la tramitación del procedimiento".'
    },
    {
        question: '¿En qué se diferencian las dos grandes categorías de causas de abstención que mencionan los apuntes?',
        answers: [
            { text: 'Las primeras (conflicto de interés) son subjetivas y las segundas (prejuicio) son objetivas.', correct: true },
            { text: 'Las primeras son obligatorias y las segundas voluntarias.', correct: false },
            { text: 'Las primeras causan nulidad y las segundas anulabilidad.', correct: false },
            { text: 'Las primeras suspenden el plazo y las segundas no.', correct: false }
        ],
        explanation: 'Los apuntes las dividen en: 1. "Conflicto de intereses" (interés personal, familia, amistad) que son relaciones subjetivas del funcionario con las partes. 2. "Prejuicio" (ser perito o testigo) que es una vinculación objetiva con el asunto, independientemente de quién sea el interesado.'
    },
    {
        question: '¿Por qué la ley dice que la resolución de la recusación "no cabe recurso" pero luego permite "alegar la recusación al interponer el recurso contra el acto final"?',
        answers: [
            { text: 'Porque es un acto de trámite no cualificado (no impide continuar) y solo se puede impugnar junto con el acto final.', correct: true },
            { text: 'Porque el primer recurso es ante la Administración y el segundo ante el Juez.', correct: false },
            { text: 'Porque los apuntes contienen una contradicción.', correct: false },
            { text: 'Porque el primer recurso es de alzada y el segundo de reposición.', correct: false }
        ],
        explanation: 'Es la teoría de los actos de trámite. La decisión sobre la recusación (Art. 24.5) es un acto de trámite que no pone fin al procedimiento ni causa indefensión por sí mismo. Por ello, no se recurre de forma autónoma, sino que el vicio (si lo hay) se alega al recurrir la resolución final.'
    },
    {
        question: '¿Un funcionario debe abstenerse si es amigo íntimo del ABOGADO del interesado?',
        answers: [
            { text: 'No, la ley solo dice "con cualquiera de los interesados".', correct: false },
            { text: 'Sí, porque el abogado es un representante y la ley incluye a los representantes.', correct: true },
            { text: 'Solo si el abogado también es familiar.', correct: false },
            { text: 'No, porque el abogado no es el interesado directo.', correct: false }
        ],
        explanation: 'La ley (y los apuntes al referirse a "alguna de las personas antes mencionadas" tras listar "interesados") incluye a los representantes. La amistad íntima con el abogado del interesado se considera un conflicto de interés y es causa de abstención.'
    },
    {
        question: '¿Qué dos circunstancias deben darse para que se admita una recusación si el funcionario la niega?',
        answers: [
            { text: 'Que el superior lo decida en 3 días y que haya informes.', correct: true },
            { text: 'Que se presente por escrito y que el funcionario la admita.', correct: false },
            { text: 'Que el procedimiento esté suspendido y que el interesado pague una tasa.', correct: false },
            { text: 'Que el interesado tenga amistad con el superior y que la causa sea grave.', correct: false }
        ],
        explanation: 'Si el funcionario la niega, se abre la investigación. Los apuntes (y el esquema) indican que el superior "resolverá en el plazo de 3 días", pero necesita "previos informes y comprobaciones que considere oportuno".'
    },
    {
        question: 'Si un funcionario es recusado por "enemistad manifiesta" y él lo niega, ¿basta con que el interesado presente "meras presunciones"?',
        answers: [
            { text: 'Sí, el principio es "pro-interesado".', correct: false },
            { text: 'No, los apuntes exigen "prueba de estar incurso en causa de abstención".', correct: true },
            { text: 'Sí, si la presunción es razonable.', correct: false },
            { text: 'No, porque la enemistad no es causa de abstención.', correct: false }
        ],
        explanation: 'La carga de la prueba es del recusante si el recusado lo niega. Los apuntes son claros: "La recusación en el caso de que no sea aceptada exige la prueba de estar incurso en causa de abstención no bastando meras presunciones".'
    },
    {
        question: '¿Cuál es la diferencia entre el parentesco de consanguinidad y el de afinidad?',
        answers: [
            { text: 'Consanguinidad es familia de sangre (primo) y afinidad es familia política (cuñado).', correct: true },
            { text: 'Consanguinidad es familia directa (hijo) y afinidad es indirecta (sobrino).', correct: false },
            { text: 'Consanguinidad es hasta 4º grado y afinidad hasta 2º grado (FALSO, esa es la consecuencia, no la definición).', correct: false },
            { text: 'No hay diferencia a efectos legales.', correct: false }
        ],
        explanation: 'Es una distinción jurídica básica. La consanguinidad se refiere a la familia "de sangre" (padres, hijos, hermanos, tíos, primos). La afinidad se refiere a la familia "política", la que se adquiere por el matrimonio (suegros, yernos/nueras, cuñados).'
    },
    {
        question: '¿Un funcionario debe abstenerse si interviene su primo hermano?',
        answers: [
            { text: 'No, el primo es 5º grado de consanguinidad.', correct: false },
            { text: 'Sí, el primo hermano es 4º grado de consanguinidad.', correct: true },
            { text: 'No, el parentesco solo aplica a padres e hijos.', correct: false },
            { text: 'Solo si además es su amigo íntimo.', correct: false }
        ],
        explanation: 'El cómputo de grados es clave. El primo hermano es el 4º grado de consanguinidad (yo -> padre -> abuelo -> tío -> primo). Los apuntes fijan el límite en "consanguinidad dentro del cuarto grado", por lo tanto, sí debe abstenerse.'
    },
    {
        question: '¿Un funcionario debe abstenerse si interviene el cónyuge de su hermano (su cuñado/a)?',
        answers: [
            { text: 'No, porque no es familia de sangre.', correct: false },
            { text: 'Sí, porque es 2º grado de afinidad.', correct: true },
            { text: 'No, porque el límite de afinidad es el 1er grado.', correct: false },
            { text: 'Solo si el interesado es su hermano, no su cuñado.', correct: false }
        ],
        explanation: 'El cónyuge del hermano (cuñado/a) es 2º grado de afinidad (yo -> padre -> hermano -> cuñado). Los apuntes fijan el límite en "afinidad dentro del segundo grado", por lo tanto, sí debe abstenerse.'
    },
    {
        question: '¿Cuál de estas afirmaciones sobre la recusación es FALSA según el esquema de la pág. 26?',
        answers: [
            { text: 'El funcionario recusado tiene 1 día para pronunciarse.', correct: false },
            { text: 'Si el funcionario admite la causa, el superior acuerda la sustitución.', correct: false },
            { text: 'Si el funcionario rechaza la causa, el superior debe pedir informes.', correct: false },
            { text: 'La resolución del superior (estimando o no) es recurrible en alzada.', correct: true }
        ],
        explanation: 'Esta afirmación es FALSA. El esquema (pág. 26) y los apuntes (Art. 24.5) indican claramente que "Contra las resoluciones adoptadas en esta materia no cabe recurso".'
    },
    {
        question: '¿Qué dos circunstancias previas (una del funcionario, otra del interesado) pueden llevar a la sustitución del funcionario?',
        answers: [
            { text: 'La abstención (del funcionario) o la recusación (del interesado).', correct: true },
            { text: 'La avocación (del superior) o la delegación (del funcionario).', correct: false },
            { text: 'La nulidad (del acto) o la anulabilidad (del trámite).', correct: false },
            { text: 'La declinatoria (del interesado) o la inhibitoria (del interesado).', correct: false }
        ],
        explanation: 'El tema 4 gira en torno a estas dos figuras como garantías de imparcialidad. La "abstención" es el deber del funcionario de apartarse él mismo. La "recusación" es el derecho del interesado a pedir que lo aparten. Ambas buscan el mismo fin: la sustitución.'
    },
    {
        question: 'Si un funcionario se abstiene, ¿se suspende el procedimiento?',
        answers: [
            { text: 'Sí, igual que en la recusación.', correct: false },
            { text: 'No, el superior simplemente nombra un sustituto y el procedimiento continúa.', correct: true },
            { text: 'Sí, por un plazo de 3 días.', correct: false },
            { text: 'Solo si el interesado lo solicita.', correct: false }
        ],
        explanation: 'Los apuntes solo mencionan la suspensión para la "recusación". La abstención es un acto interno ("deber legal"), el funcionario lo comunica al superior y este "resolverá lo procedente" (nombrar sustituto), pero el procedimiento no se paraliza formalmente como con la recusación.'
    }
];
// --- FIN BANCO TEMA 4 ---

//---------------------------------------------------
//--- BANCO DE PREGUNTAS: TEMA 5
//---------------------------------------------------

questions_easy['tema5'] = [
    {
        question: '¿Cómo definen los apuntes un "acto administrativo"?',
        answers: [
            { text: 'Como una norma general con rango inferior a la ley.', correct: false },
            { text: 'Como una declaración de voluntad, juicio, conocimiento o deseo de la Administración.', correct: true },
            { text: 'Como un contrato firmado entre la Administración y un ciudadano.', correct: false },
            { text: 'Como una sentencia dictada por un tribunal administrativo.', correct: false }
        ],
        explanation: 'Los apuntes lo definen como "cualquier declaración de voluntad, de juicio, de conocimiento o de deseo, emanada de un sujeto de la Administración Pública en el ejercicio de una potestad administrativa distinta a la potestad reglamentaria".'
    },
    {
        question: 'Un acto que da una "licencia" o "autorización" es un acto...',
        answers: [
            { text: 'Desfavorable.', correct: false },
            { text: 'De trámite.', correct: false },
            { text: 'Favorable.', correct: true },
            { text: 'Nulo.', correct: false }
        ],
        explanation: 'Según la clasificación por su contenido, los apuntes clasifican como "Favorables" los actos como "autorizaciones, licencias, admisiones, concesiones, exenciones...".'
    },
    {
        question: 'Una "sanción" o una "expropiación" es un acto...',
        answers: [
            { text: 'Favorable.', correct: false },
            { text: 'Desfavorable.', correct: true },
            { text: 'Presunto.', correct: false },
            { text: 'Firme.', correct: false }
        ],
        explanation: 'Según la clasificación por su contenido, los apuntes clasifican como "Desfavorables" los actos como "sanciones, prohibiciones, exacciones, fiscales, expropiaciones".'
    },
    {
        question: 'Cuando la Administración no contesta en plazo y la ley lo considera una estimación, estamos ante un acto...',
        answers: [
            { text: 'Expreso.', correct: false },
            { text: 'Tácito.', correct: false },
            { text: 'Presunto.', correct: true },
            { text: 'De trámite.', correct: false }
        ],
        explanation: 'Los apuntes clasifican los actos por su modo de expresión. El acto "Presunto" se produce por la "situación de inactividad de la Administración (Silencio)".'
    },
    {
        question: 'Un "acuerdo" que se toma durante la tramitación de un expediente es un acto...',
        answers: [
            { text: 'Definitivo.', correct: false },
            { text: 'De trámite.', correct: true },
            { text: 'Favorable.', correct: false },
            { text: 'Desfavorable.', correct: false }
        ],
        explanation: 'Según la clasificación por su nivel en el procedimiento, los apuntes distinguen los actos "De trámite (acuerdos)" y los "Definitivos (resoluciones)".'
    },
    {
        question: 'Una "resolución" que pone fin al procedimiento es un acto...',
        answers: [
            { text: 'De trámite.', correct: false },
            { text: 'Tácito.', correct: false },
            { text: 'Definitivo.', correct: true },
            { text: 'Presunto.', correct: false }
        ],
        explanation: 'Según la clasificación por su nivel en el procedimiento, los apuntes distinguen los actos "De trámite (acuerdos)" y los "Definitivos (resoluciones)".'
    },
    {
        question: 'Un acto que "agota la vía administrativa" se dice que...',
        answers: [
            { text: 'No causa estado.', correct: false },
            { text: 'Es un acto de trámite.', correct: false },
            { text: 'Es un acto presunto.', correct: false },
            { text: 'Causa estado.', correct: true }
        ],
        explanation: 'Es la clasificación "Según su impugnabilidad en vía administrativa". Los apuntes distinguen los que "Causan estado (agotan la vía administrativa)" y los que "No causan estado".'
    },
    {
        question: 'Un acto que se dirige a "una pluralidad indeterminada de personas" es un acto...',
        answers: [
            { text: 'Singular.', correct: false },
            { text: 'General.', correct: true },
            { text: 'Plúrimo.', correct: false },
            { text: 'Presunto.', correct: false }
        ],
        explanation: 'Es la clasificación "Según el número de destinatarios". Los apuntes diferencian entre "Singulares", "Generales" (pluralidad indeterminada) y "Plúrimos" (varios destinatarios concretos).'
    },
    {
        question: 'Un acto que ya no puede ser recurrido (porque pasó el plazo o se agotaron los recursos) se denomina...',
        answers: [
            { text: 'Acto firme.', correct: true },
            { text: 'Acto de trámite.', correct: false },
            { text: 'Acto presunto.', correct: false },
            { text: 'Acto nulo.', correct: false }
        ],
        explanation: 'Según la "posibilidad general de impugnación", los apuntes definen los actos "Firmes" como aquellos que lo son "por no haber sido recurridos en plazo/ por haber agotado todos los recursos".'
    },
    {
        question: '¿Qué presunción tienen los actos administrativos según el Art. 39.1 de la Ley 39/2015?',
        answers: [
            { text: 'Se presumen nulos hasta que se demuestre lo contrario.', correct: false },
            { text: 'Se presumen válidos.', correct: true },
            { text: 'Se presumen ineficaces hasta que se publiquen.', correct: false },
            { text: 'Se presumen confidenciales.', correct: false }
        ],
        explanation: 'El Art. 39.1 LPAC establece que "los actos de las Administraciones Públicas... se presumirán válidos". Los apuntes aclaran que es una presunción "iuris tantum" (admite prueba en contra).'
    },
    {
        question: '¿Qué significa que la presunción de validez es "iuris tantum"?',
        answers: [
            { text: 'Que no admite prueba en contra.', correct: false },
            { text: 'Que es una presunción absoluta.', correct: false },
            { text: 'Que admite prueba en contra.', correct: true },
            { text: 'Que solo se aplica en juicios.', correct: false }
        ],
        explanation: 'Los apuntes indican que "nos encontramos ante una presunción iuris tantum -que admite prueba en contra- en base a la cual se considera que todo acto administrativo reúne sus elementos".'
    },
    {
        question: '¿Cuál es la categoría de invalidez más grave para un acto administrativo?',
        answers: [
            { text: 'La nulidad radical, absoluta o de pleno Derecho.', correct: true },
            { text: 'La anulabilidad o nulidad relativa.', correct: false },
            { text: 'La irregularidad no invalidante.', correct: false },
            { text: 'El defecto de forma.', correct: false }
        ],
        explanation: 'Según la gravedad, los apuntes distinguen tres grados: "Nulidad radical... (la más grave), Nulidad relativa o anulabilidad... [y] Las irregularidades".'
    },
    {
        question: '¿Qué categoría de invalidez se considera "insubsanable" (no se puede arreglar)?',
        answers: [
            { text: 'La anulabilidad.', correct: false },
            { text: 'La irregularidad.', correct: false },
            { text: 'La nulidad de pleno derecho.', correct: true },
            { text: 'El defecto de forma.', correct: false }
        ],
        explanation: 'Una de las diferencias clave es que "La nulidad es un vicio insubsanable... Sin embargo los actos administrativos anulables pueden ser convalidados o subsanados posteriormente".'
    },
    {
        question: '¿Qué categoría de invalidez puede ser "convalidada" o "subsanada"?',
        answers: [
            { text: 'La nulidad de pleno derecho.', correct: false },
            { text: 'La anulabilidad (nulidad relativa).', correct: true },
            { text: 'Cualquier vicio, si la Administración quiere.', correct: false },
            { text: 'Los actos constitutivos de delito.', correct: false }
        ],
        explanation: 'Los apuntes indican que "los actos administrativos anulables pueden ser convalidados o subsanados posteriormente" (Art. 52 LPAC). Los actos nulos, en cambio, son insubsanables.'
    },
    {
        question: '¿Cuál es la regla general en nuestro ordenamiento para una infracción? ¿Nulidad o anulabilidad?',
        answers: [
            { text: 'La nulidad de pleno derecho es la regla general.', correct: false },
            { text: 'La anulabilidad ("cualquier infracción") es la regla general.', correct: true },
            { text: 'La irregularidad es la regla general.', correct: false },
            { text: 'Depende de si el acto es favorable o desfavorable.', correct: false }
        ],
        explanation: 'La regla general es la anulabilidad. Los apuntes (citando el Art. 48) dicen: "se establece como regla general que las infracciones... provocarán la anulabilidad del acto". La nulidad radical (Art. 47) es una lista tasada y excepcional.'
    },
    {
        question: '¿Qué vicio de invalidez "prescribe" (no se puede alegar) por el paso del tiempo?',
        answers: [
            { text: 'La nulidad de pleno derecho.', correct: false },
            { text: 'La anulabilidad.', correct: true },
            { text: 'Ambas, nulidad y anulabilidad.', correct: false },
            { text: 'Ninguna, la invalidez nunca prescribe.', correct: false }
        ],
        explanation: 'Los apuntes señalan como diferencia que "La nulidad es un vicio imprescriptible... en tanto que la anulabilidad prescribe por el transcurso de un determinado plazo de tiempo".'
    },
    {
        question: '¿Qué significa que la nulidad tiene efectos "ex tunc"?',
        answers: [
            { text: 'Que solo tiene efectos desde que se declara.', correct: false },
            { text: 'Que tiene efectos retroactivos (desde el origen).', correct: true },
            { text: 'Que no tiene ningún efecto.', correct: false },
            { text: 'Que es subsanable.', correct: false }
        ],
        explanation: 'Los apuntes indican que "La declaración de nulidad de un acto tiene efectos retroactivos (ex tunc), esto es, provoca la eliminación radical del acto y todas las consecuencias del mismo".'
    },
    {
        question: '¿Qué significa que la anulabilidad tiene efectos "ex nunc"?',
        answers: [
            { text: 'Que tiene efectos retroactivos (desde el origen).', correct: false },
            { text: 'Que solo produce efectos desde el momento en que se declara la anulación.', correct: true },
            { text: 'Que es un vicio imprescriptible.', correct: false },
            { text: 'Que es insubsanable.', correct: false }
        ],
        explanation: 'A diferencia de la nulidad, "la anulabilidad de un acto provoca sus efectos desde el momento en que se produce la concreta declaración (ex nunc), no afecta a actos anteriores".'
    },
    {
        question: '¿Cuál de estos SÍ es un vicio de NULIDAD de pleno derecho (Art. 47 LPAC)?',
        answers: [
            { text: 'Cualquier defecto de forma.', correct: false },
            { text: 'Los actos que lesionen derechos de amparo constitucional.', correct: true },
            { text: 'Actuar fuera de plazo, si el plazo no es esencial.', correct: false },
            { text: 'Cualquier infracción del ordenamiento jurídico.', correct: false }
        ],
        explanation: 'Los apuntes listan las causas tasadas de nulidad del Art. 47.1, y la primera es: "a) Los que lesionen los derechos y libertades susceptibles de amparo constitucional (arts 14 a 29, y 30.2 CE)".'
    },
    {
        question: '¿Cuál de estos NO es un vicio de NULIDAD de pleno derecho (Art. 47 LPAC)?',
        answers: [
            { text: 'Los dictados por órgano manifiestamente incompetente.', correct: false },
            { text: 'Los que tengan un contenido imposible.', correct: false },
            { text: 'Los que incurran en "desviación de poder".', correct: true },
            { text: 'Los que sean constitutivos de infracción penal.', correct: false }
        ],
        explanation: 'La "desviación de poder" no está en la lista de nulidad radical del Art. 47. Los apuntes la mencionan explícitamente en el Art. 48 como una causa de ANULABILIDAD.'
    },
    {
        question: '¿Cuándo un "defecto de forma" (vicio formal) hace que el acto sea anulable?',
        answers: [
            { text: 'Siempre, cualquier defecto de forma es anulable.', correct: false },
            { text: 'Solo si el acto carece de requisitos formales indispensables o causa indefensión.', correct: true },
            { text: 'Nunca, los defectos de forma son siempre irregularidades.', correct: false },
            { text: 'Solo si el acto es nulo de pleno derecho.', correct: false }
        ],
        explanation: 'No todo vicio formal invalida. Los apuntes (Art. 48.2) dicen que "el defecto de forma sólo determinará la anulabilidad cuando el acto carezca de los requisitos formales indispensables... o dé lugar a la indefensión".'
    },
    {
        question: '¿Qué es una "irregularidad no invalidante"?',
        answers: [
            { text: 'Un vicio muy grave que causa nulidad.', correct: false },
            { text: 'Un vicio de escasa entidad que no conduce a la eliminación del acto.', correct: true },
            { text: 'Un acto dictado por órgano incompetente.', correct: false },
            { text: 'Un acto con contenido imposible.', correct: false }
        ],
        explanation: 'Los apuntes definen la "irregularidad" como "un vicio de muy escaso relieve y de tan poca entidad que no conduce a la eliminación del acto administrativo". Un ejemplo es un defecto de forma que no causa indefensión.'
    },
    {
        question: 'El "principio general de conservación de los actos" (favor acti) significa que...',
        answers: [
            { text: 'La Administración debe guardar todos los actos en un archivo.', correct: false },
            { text: 'El ordenamiento jurídico intenta mantener los actos válidos, incluso si tienen vicios.', correct: true },
            { text: 'Los actos nulos no se pueden anular.', correct: false },
            { text: 'Los actos solo pueden ser anulados por el Consejo de Estado.', correct: false }
        ],
        explanation: 'Significa que "el ordenamiento jurídico procura a toda costa su supervivencia, afanándose en mantenerlos incluso cuando se encuentren envueltos en supuestos de invalidez".'
    },
    {
        question: '¿Qué es la "convalidación" de un acto (Art. 52 LPAC)?',
        answers: [
            { text: 'Subsanar los vicios de un acto NULO.', correct: false },
            { text: 'Subsanar los vicios de un acto ANULABLE.', correct: true },
            { text: 'Confirmar la validez de un acto perfecto.', correct: false },
            { text: 'Anular un acto favorable.', correct: false }
        ],
        explanation: 'La convalidación es un mecanismo de conservación. Los apuntes (Art. 52) dicen: "La Administración podrá convalidar los actos anulables, subsanando los vicios de que adolezcan". No se pueden convalidar los actos nulos.'
    },
    {
        question: '¿Qué diferencia hay entre "validez" y "eficacia" de un acto?',
        answers: [
            { text: 'Son lo mismo.', correct: false },
            { text: 'Validez se refiere a los elementos intrínsecos (legales) y eficacia a los extrínsecos (cuándo produce efectos).', correct: true },
            { text: 'Validez es si es nulo y eficacia si es anulable.', correct: false },
            { text: 'Validez es si está firmado y eficacia si está notificado.', correct: false }
        ],
        explanation: 'Los apuntes lo diferencian: "La validez estudia los elementos intrínsecos del acto... La eficacia, por el contrario, se refiere a los elementos extrínsecos... para que su contenido pueda llevarse a efecto".'
    },
    {
        question: 'El principio de "ejecutividad" (autotutela declarativa) significa que los actos...',
        answers: [
            { text: '...deben ser ejecutados por un Juez.', correct: false },
            { text: '...producen efectos desde la fecha en que se dicten (Art 39.1).', correct: true },
            { text: '...pueden ser ejecutados a la fuerza por la Administración.', correct: false },
            { text: '...son siempre nulos.', correct: false }
        ],
        explanation: 'La "ejecutividad" (Art 39.1) es la "autotutela declarativa". Los apuntes indican que "los actos administrativos son aptos para producir efectos desde el mismo momento en que son dictados".'
    },
    {
        question: 'La "ejecutoriedad" (autotutela ejecutiva) es la potestad de la Administración para...',
        answers: [
            { text: 'Declarar sus actos válidos.', correct: false },
            { text: 'Ejecutar un acto por sí misma (a la fuerza) si el particular no cumple.', correct: true },
            { text: 'Notificar sus actos.', correct: false },
            { text: 'Publicar sus actos.', correct: false }
        ],
        explanation: 'Los apuntes diferencian "ejecutividad" (produce efectos) de "ejecutoriedad", que es "la potestad de la Administración para ejecutar un acto por sí misma cuando el particular no lo hace".'
    },
    {
        question: '¿En qué casos un acto puede tener "eficacia retroactiva" (producir efectos antes de dictarse)?',
        answers: [
            { text: 'Cuando produce efectos desfavorables.', correct: false },
            { text: 'Cuando sustituye a un acto anulado o produce efectos favorables sin lesionar a terceros.', correct: true },
            { text: 'Nunca, la retroactividad está prohibida.', correct: false },
            { text: 'Solo si se publica en el BOE.', correct: false }
        ],
        explanation: 'La regla general es la eficacia desde que se dicta. Las excepciones de "eficacia retroactiva" (hacia atrás) son, según los apuntes, "Actos dictados en sustitución de otros anulados" y "Actos que produzcan efectos favorables y no lesionen derechos a terceros".'
    },
    {
        question: 'La "notificación" de un acto es un requisito de...',
        answers: [
            { text: 'Validez (si falta, el acto es nulo).', correct: false },
            { text: 'Eficacia (si falta, el acto es válido pero no produce efectos).', correct: true },
            { text: 'Nulidad (si falta, es nulo de pleno derecho).', correct: false },
            { text: 'Carácter discrecional (la Administración decide si notifica).', correct: false }
        ],
        explanation: 'La notificación "afecta a la eficacia del acto pero no a su validez". Es un "requisito de eficacia" cuando es preceptiva (Art. 40.1).'
    },
    {
        question: '¿Qué debe incluir el "contenido de la notificación" (Art. 40 LPAC)?',
        answers: [
            { text: 'Un resumen del acto.', correct: false },
            { text: 'El contenido íntegro, si agota vía administrativa y el pie de recursos.', correct: true },
            { text: 'Solo el pie de recursos.', correct: false },
            { text: 'Solo el nombre del interesado y la fecha.', correct: false }
        ],
        explanation: 'Los apuntes exigen tres elementos mínimos: "1. El contenido íntegro del acto... 2. La indicación de si el acto agota o no la vía administrativa. 3. El denominado pie de recursos".'
    },
    {
        question: '¿Qué ocurre si una notificación es "defectuosa" (ej. falta el pie de recursos)?',
        answers: [
            { text: 'El acto es nulo de pleno derecho.', correct: false },
            { text: 'El acto es válido, pero ineficaz, y no empiezan a correr los plazos para recurrir.', correct: true },
            { text: 'El acto es anulable.', correct: false },
            { text: 'El interesado tiene 3 días para subsanarla.', correct: false }
        ],
        explanation: 'Una notificación defectuosa "implica que el acto, si bien válido, es ineficaz y no puede desplegar sus efectos". La consecuencia más importante es que "no comienzan a transcurrir los plazos de interposición de los recursos".'
    },
    {
        question: '¿Cuándo se entiende "rechazada" una notificación electrónica obligatoria?',
        answers: [
            { text: 'Si no se accede en 24 horas.', correct: false },
            { text: 'Si no se accede en 3 días.', correct: false },
            { text: 'Si transcurren 10 días naturales desde la puesta a disposición sin acceder.', correct: true },
            { text: 'Si el interesado la rechaza expresamente; si no, nunca.', correct: false }
        ],
        explanation: 'Es el rechazo presunto. Los apuntes (Art. 43 LPAC) establecen que "se entenderá rechazada cuando hayan transcurrido diez días naturales desde la puesta a disposición de la notificación sin que se acceda a su contenido".'
    },
    {
        question: '¿En qué caso se usa la "publicación sustitutoria" (Art. 45 LPAC)?',
        answers: [
            { text: 'Cuando se intenta notificar y se falla dos veces.', correct: false },
            { text: 'Cuando el acto tiene una pluralidad indeterminada de destinatarios (ej. una convocatoria de oposición).', correct: true },
            { text: 'Cuando el interesado lo pide.', correct: false },
            { text: 'Cuando el acto es nulo.', correct: false }
        ],
        explanation: 'La publicación "sustituye" a la notificación. Los apuntes dicen que procede "Cuando el acto tenga por destinatario a una pluralidad indeterminada de personas" o en "procedimiento selectivo o de concurrencia competitiva".'
    },
    {
        question: '¿En qué caso se usa la "publicación supletoria" (Art. 44 LPAC)?',
        answers: [
            { text: 'En procedimientos de concurrencia competitiva.', correct: false },
            { text: 'Cuando se desconoce al interesado, se ignora el domicilio, o la notificación falla (ej. 2 intentos).', correct: true },
            { text: 'Cuando el acto es favorable al interesado.', correct: false },
            { text: 'Cuando la Administración quiere dar publicidad extra, además de notificar.', correct: false }
        ],
        explanation: 'La publicación "suple" (reemplaza) a una notificación fallida. Los apuntes dicen (Art. 44) que se usa "cuando los interesados... sean desconocidos, se ignore el lugar... o bien, intentada ésta, no se hubiese podido practicar".'
    },
    {
        question: 'Si en una notificación en papel no hay nadie en casa, ¿cuántos intentos debe hacer la Administración?',
        answers: [
            { text: 'Uno solo. Si falla, va al BOE.', correct: false },
            { text: 'Dos intentos en total, en horas distintas (con 3h de diferencia).', correct: true },
            { text: 'Tres intentos, uno cada día.', correct: false },
            { text: 'Debe llamar por teléfono al interesado.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 42.2 LPAC) establecen el procedimiento: "se hará constar esta circunstancia... intento que se repetirá por una sola vez y en una hora distinta dentro de los tres días siguientes", con el requisito de la franja horaria (antes/después de las 15h).'
    }
];

questions_medium['tema5'] = [
    {
        question: 'Un Ayuntamiento construye un edificio de oficinas en un terreno expropiado para un parque. ¿Qué tipo de acto es esta actuación?',
        answers: [
            { text: 'Un acto expreso, porque la construcción es clara.', correct: false },
            { text: 'Un acto tácito, que implica una voluntad (y permite al expropiado pedir la reversión).', correct: true },
            { text: 'Un acto presunto, por silencio administrativo.', correct: false },
            { text: 'Un acto nulo por contenido imposible.', correct: false }
        ],
        explanation: 'Este es el ejemplo exacto de "Acto Tácito" que dan los apuntes. Es una "actuación de la Administración que conlleva implícitamente una declaración de voluntad". La construcción (el acto tácito) permite al particular "iniciar procedimiento para recuperar lo expropiado (Derecho de reversión)".'
    },
    {
        question: '¿Cuál es la diferencia entre un acto "general" y un "acto plúrimo"?',
        answers: [
            { text: 'General es para muchos indeterminados; Plúrimo es para muchos determinados.', correct: true },
            { text: 'General es un reglamento; Plúrimo es un acto.', correct: false },
            { text: 'General es favorable; Plúrimo es desfavorable.', correct: false },
            { text: 'No hay diferencia, son lo mismo.', correct: false }
        ],
        explanation: 'Ambos se dirigen a varios destinatarios, pero los apuntes los distinguen. "Generales" (pluralidad indeterminada, ej. convocatoria de oposición). "Plúrimos" (se dirige a varios destinatarios concretos e identificables, ej. la lista de aprobados).'
    },
    {
        question: '¿Por qué un "defecto de forma" (ej. omitir un informe no esencial) es solo una "irregularidad no invalidante"?',
        answers: [
            { text: 'Porque todos los defectos de forma son irrelevantes.', correct: false },
            { text: 'Porque el Art. 48.2 dice que solo invalida si causa indefensión o es un requisito indispensable.', correct: true },
            { text: 'Porque los vicios formales siempre causan nulidad de pleno derecho.', correct: false },
            { text: 'Porque el acto es favorable al interesado.', correct: false }
        ],
        explanation: 'Los apuntes (interpretando el Art. 48.2 "a sensu contrario") dicen que son irregularidades "los vicios meramente formales que no generen indefensión ni supongan requisitos indispensables para que el acto alcance su fin".'
    },
    {
        question: '¿Cuál es la diferencia entre "ejecutividad" (autotutela declarativa) y "ejecutoriedad" (autotutela ejecutiva)?',
        answers: [
            { text: 'Ejecutividad es la validez; Ejecutoriedad es la eficacia.', correct: false },
            { text: 'Ejecutividad es que el acto produce efectos (Art. 39.1); Ejecutoriedad es que la Admón. puede ejecutarlo a la fuerza.', correct: true },
            { text: 'Ejecutividad es la ejecución forzosa; Ejecutoriedad es la presunción de validez.', correct: false },
            { text: 'No hay diferencia, los apuntes los usan como sinónimos.', correct: false }
        ],
        explanation: 'Los apuntes diferencian: "Ejecutividad" (autotutela declarativa) es que los actos "producirán efectos desde la fecha en que se dicten". "Ejecutoriedad" (autotutela ejecutiva) es "la potestad de la Administración para ejecutar un acto por sí misma cuando el particular no lo hace".'
    },
    {
        question: 'Un acto que se dicta "prescindiendo total y absolutamente del procedimiento" es...',
        answers: [
            { text: 'Anulable, por defecto de forma.', correct: false },
            { text: 'Nulo de pleno derecho.', correct: true },
            { text: 'Una irregularidad no invalidante.', correct: false },
            { text: 'Un acto tácito.', correct: false }
        ],
        explanation: 'Este es uno de los vicios más graves. Los apuntes (Art. 47.1.e) lo incluyen en la lista de Nulidad de Pleno Derecho: "Los dictados prescindiendo total y absolutamente del procedimiento legalmente establecido".'
    },
    {
        question: 'Un acto anulable por "incompetencia no determinante de nulidad" (ej. lo dicta un Director General en vez del Ministro), ¿cómo puede arreglarse?',
        answers: [
            { text: 'No puede arreglarse, es nulo.', correct: false },
            { text: 'Mediante "conversión" en otro acto.', correct: false },
            { text: 'Mediante "convalidación" por el órgano competente (el Ministro).', correct: true },
            { text: 'Mediante "conservación" de los trámites.', correct: false }
        ],
        explanation: 'Este es el ejemplo clásico de "convalidación". Los apuntes (Art. 52.3) dicen: "Si el vicio consistiera en incompetencia no determinante de nulidad, la convalidación podrá realizarse por el órgano competente cuando sea superior jerárquico del que dictó el acto viciado".'
    },
    {
        question: '¿Qué es la "conversión" de un acto viciado (Art. 50 LPAC)?',
        answers: [
            { text: 'Un acto nulo o anulable que tiene los elementos de OTRO acto válido, produce los efectos de este último.', correct: true },
            { text: 'Repetir un trámite que estaba mal hecho.', correct: false },
            { text: 'Anular las partes viciadas de un acto, salvando el resto.', correct: false },
            { text: 'Darle eficacia retroactiva a un acto.', correct: false }
        ],
        explanation: 'Es un tipo de conservación. Los apuntes (Art. 50) dicen: "Los actos nulos o anulables que, sin embargo, contengan los elementos constitutivos de otro distinto producirán los efectos de éste".'
    },
    {
        question: '¿Qué significa que la nulidad de un acto (Art. 49) "no implicará la de los sucesivos en el procedimiento que sean independientes"?',
        answers: [
            { text: 'Que si se anula un acto, se anula siempre todo el procedimiento.', correct: false },
            { text: 'Que la nulidad es "insubsanable".', correct: false },
            { text: 'Que los trámites posteriores válidos (ej. informes) se pueden salvar si no dependen del acto nulo.', correct: true },
            { text: 'Que los actos nulos pueden ser convalidados.', correct: false }
        ],
        explanation: 'Es el principio de "conservación". Si un acto de trámite (ej. una prueba) es nulo, pero los informes posteriores no dependen de esa prueba, esos informes se pueden conservar (Art. 49.1 LPAC).'
    },
    {
        question: 'Un acto es anulable por "desviación de poder". ¿Qué significa eso?',
        answers: [
            { text: 'Que el órgano era incompetente.', correct: false },
            { text: 'Que el acto tiene un contenido imposible.', correct: false },
            { text: 'Que se ha usado una potestad para un fin distinto del previsto por la ley.', correct: true },
            { text: 'Que el acto lesiona derechos fundamentales.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 48.1) dicen que son anulables los actos que incurran en "cualquier infracción del ordenamiento jurídico, incluso la desviación de poder". Este vicio consiste en usar una potestad legal (ej. sancionar) para un fin privado o un fin público distinto (ej. "castigar" a alguien por motivos políticos).'
    },
    {
        question: 'Un acto es dictado "fuera de plazo". ¿Es siempre anulable?',
        answers: [
            { text: 'Sí, siempre es anulable por incumplir la ley.', correct: false },
            { text: 'No, los apuntes dicen que solo lo será "cuando así lo imponga la naturaleza del término o plazo".', correct: true },
            { text: 'No, es una mera irregularidad que nunca invalida el acto.', correct: false },
            { text: 'Sí, es nulo de pleno derecho por prescindir del procedimiento.', correct: false }
        ],
        explanation: 'Actuar fuera de plazo es una irregularidad como regla general. Los apuntes (Art. 48.3) dicen que "sólo implicará la anulabilidad del acto cuando así lo imponga la naturaleza del término o plazo" (es decir, si el plazo era esencial).'
    },
    {
        question: '¿Cuál es la diferencia entre "eficacia demorada" y "eficacia retroactiva"?',
        answers: [
            { text: 'La demorada produce efectos en el futuro; la retroactiva en el pasado.', correct: true },
            { text: 'La demorada es para actos nulos; la retroactiva para anulables.', correct: false },
            { text: 'La demorada requiere notificación; la retroactiva requiere publicación.', correct: false },
            { text: 'No hay diferencia, ambas son contrarias a la regla general.', correct: false }
        ],
        explanation: 'La regla general es que el acto produce efectos "desde la fecha en que se dicten". Los apuntes indican que la "Eficacia Retroactiva" es para un "Momento anterior" y la "Eficacia Demorada" es para un "Momento posterior" (ej. cuando se notifica).'
    },
    {
        question: 'Una notificación que no incluye el "pie de recursos" (qué recursos caben) es...',
        answers: [
            { text: 'Nula de pleno derecho.', correct: false },
            { text: 'Una notificación defectuosa (acto válido pero ineficaz).', correct: true },
            { text: 'Perfectamente válida si el acto es desfavorable.', correct: false },
            { text: 'Un acto presunto.', correct: false }
        ],
        explanation: 'El "pie de recursos" es un contenido obligatorio. Su omisión, según los apuntes, hace que la notificación sea "defectuosa". Esto implica que "el acto, si bien válido, es ineficaz" y "no comienzan a transcurrir los plazos" para recurrir.'
    },
    {
        question: 'Si recibes una notificación defectuosa (sin pie de recursos), ¿cómo puedes "subsanarla" (arreglarla)?',
        answers: [
            { text: 'Esperando 10 días a que caduque.', correct: false },
            { text: 'Pidiendo la nulidad del acto.', correct: false },
            { text: 'Interponiendo el recurso que proceda (ej. alzada).', correct: true },
            { text: 'No se puede subsanar, el acto es nulo.', correct: false }
        ],
        explanation: 'Los apuntes indican que la notificación defectuosa se subsana si el destinatario "interpone contra el mismo el recurso que resulte procedente" o si "realice actuaciones de las que se deduzca que conoce el contenido".'
    },
    {
        question: 'Si estás obligado a recibir notificaciones electrónicas y la Admón. te la pone a disposición, ¿cuándo se entiende rechazada?',
        answers: [
            { text: 'A los 10 días hábiles si no accedes.', correct: false },
            { text: 'A los 10 días naturales si no accedes.', correct: true },
            { text: 'Solo si la rechazas expresamente.', correct: false },
            { text: 'A los 3 días si no contestas al aviso del email.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 43.2 LPAC) son claros: "se entenderá rechazada cuando hayan transcurrido diez días naturales desde la puesta a disposición de la notificación sin que se acceda a su contenido".'
    },
    {
        question: '¿El "aviso" de notificación que llega al email o al móvil es la notificación en sí misma?',
        answers: [
            { text: 'Sí, desde que llega el email empieza a contar el plazo.', correct: false },
            { text: 'No, es un simple aviso; la notificación real está en la Sede Electrónica.', correct: true },
            { text: 'Sí, pero solo si el interesado responde a ese email.', correct: false },
            { text: 'No, ese aviso es ilegal y vulnera la protección de datos.', correct: false }
        ],
        explanation: 'El aviso no es la notificación. Los apuntes dicen que la Admón. "enviarán un aviso... informándole de la puesta a disposición". Pero aclara: "La falta de práctica de este aviso no impedirá que la notificación sea considerada plenamente válida". La notificación real es la "comparecencia en la sede".'
    },
    {
        question: 'Si intentan notificarte en papel en tu casa a las 11:00h y no estás, ¿cuándo debe ser el segundo intento?',
        answers: [
            { text: 'Ese mismo día a las 14:00h.', correct: false },
            { text: 'En una hora distinta, después de las 15:00h, en los 3 días siguientes.', correct: true },
            { text: 'Al día siguiente a la misma hora (11:00h).', correct: false },
            { text: 'Ya no hay segundo intento, se pasa directamente al BOE.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 42.2) exigen dos cosas: "en una hora distinta dentro de los tres días siguientes" y "En caso de que el primer intento... se haya realizado antes de las quince horas, el segundo intento deberá realizarse después de las quince horas".'
    },
    {
        question: '¿Qué es un "acto plúrimo"?',
        answers: [
            { text: 'Un acto con contenido imposible.', correct: false },
            { text: 'Un acto con varios destinatarios concretos e identificables.', correct: true },
            { text: 'Un acto con una pluralidad indeterminada de destinatarios.', correct: false },
            { text: 'Un acto que se publica en varios boletines oficiales.', correct: false }
        ],
        explanation: 'Los apuntes distinguen entre "Generales" (destinatarios indeterminados) y "Plúrimos". Un acto plúrimo es el que, aunque se publique colectivamente (ej. una lista de aprobados), se dirige a varias personas concretas e identificables.'
    },
    {
        question: '¿Cuál es la diferencia entre "acto expreso" y "acto tácito"?',
        answers: [
            { text: 'Expreso es por silencio; Tácito es por escrito.', correct: false },
            { text: 'Expreso es una declaración explícita; Tácito es una actuación que implica voluntad.', correct: true },
            { text: 'Expreso es favorable; Tácito es desfavorable.', correct: false },
            { text: 'Expreso es del Gobierno; Tácito es de un Ministro.', correct: false }
        ],
        explanation: 'Los apuntes los diferencian por su modo de expresión. "Expresos: La Administración efectúa una declaración explícita". "Tácito: Actuación de la Administración que conlleva implícitamente una declaración de voluntad" (como el ejemplo de la construcción en el terreno expropiado).'
    },
    {
        question: '¿Qué es un "acto de trámite"?',
        answers: [
            { text: 'La resolución final que pone fin al procedimiento.', correct: false },
            { text: 'Un acto que se produce durante el procedimiento, pero que no es la resolución final.', correct: true },
            { text: 'Un acto que no necesita ser notificado.', correct: false },
            { text: 'Un acto que se realiza verbalmente.', correct: false }
        ],
        explanation: 'Según la clasificación "Según su nivel en el procedimiento", los apuntes distinguen los actos "De trámite (acuerdos)" (que son los actos preparatorios) y los "Definitivos (resoluciones)" (que ponen fin).'
    },
    {
        question: '¿Un acto que "no causa estado" puede ser recurrido directamente ante los tribunales?',
        answers: [
            { text: 'Sí, siempre.', correct: false },
            { text: 'No, primero debe interponerse el recurso de alzada para agotar la vía administrativa.', correct: true },
            { text: 'No, esos actos no se pueden recurrir nunca.', correct: false },
            { text: 'Sí, pero solo si es nulo de pleno derecho.', correct: false }
        ],
        explanation: 'Un acto que "no causa estado" (o "no agota la vía administrativa") no puede ir a la vía contencioso-administrativa. Como se verá en el Tema 7, es obligatorio interponer el Recurso de Alzada (Art. 121 LPAC) para que resuelva el superior jerárquico.'
    },
    {
        question: '¿Cuál es la regla general sobre la eficacia de un acto? ¿Cuándo produce efectos?',
        answers: [
            { text: 'Cuando se notifica.', correct: false },
            { text: 'Cuando lo autoriza un juez.', correct: false },
            { text: 'Desde la fecha en que se dicten.', correct: true },
            { text: 'Cuando se publica en el BOE.', correct: false }
        ],
        explanation: 'La regla general es la "ejecutividad". El Art. 39.1 (citado en los apuntes) dice que "producirán efectos desde la fecha en que se dicten, salvo que en ellos se disponga otra cosa" (como la necesidad de notificación).'
    },
    {
        question: '¿Cuál es un ejemplo de "eficacia demorada" (posterior)?',
        answers: [
            { text: 'Un acto que sustituye a uno anulado.', correct: false },
            { text: 'Un acto que debe ser notificado (produce efectos al notificarse).', correct: true },
            { text: 'Un acto que da efectos favorables.', correct: false },
            { text: 'Un acto dictado por órgano incompetente.', correct: false }
        ],
        explanation: 'La eficacia demorada es cuando el acto, aunque válido, no produce efectos hasta un momento posterior. Los apuntes citan como ejemplo principal "Cuando el acto deba ser notificado o publicado" (la eficacia se demora hasta ese momento).'
    },
    {
        question: 'Si una notificación en papel falla dos veces (domicilio), ¿cuál es el siguiente paso?',
        answers: [
            { text: 'Se intenta un tercer y último intento.', correct: false },
            { text: 'Se procede a la publicación en el Boletín Oficial (BOE).', correct: true },
            { text: 'Se considera que el interesado ha renunciado.', correct: false },
            { text: 'Se archiva el procedimiento por caducidad.', correct: false }
        ],
        explanation: 'Los apuntes, al explicar la notificación en papel (Art. 42.2), indican que tras el segundo intento infructuoso, "se procederá a su publicación en el Boletín Oficial" (lo que se conoce como publicación supletoria o edictal).'
    },
    {
        question: '¿Puede un mayor de 14 años recoger una notificación en papel en el domicilio del interesado?',
        answers: [
            { text: 'No, solo el interesado o un mayor de 18 años.', correct: false },
            { text: 'Sí, si se halla en el domicilio y hace constar su identidad.', correct: true },
            { text: 'No, la ley prohíbe entregar notificaciones a menores de edad.', correct: false },
            { text: 'Solo si es familiar de primer grado.', correct: false }
        ],
        explanation: 'Sí. Los apuntes (Art. 42.2) establecen que si el interesado no está, "podrá hacerse cargo de la misma cualquier persona mayor de catorce años que se encuentre en el domicilio y haga constar su identidad".'
    },
    {
        question: 'Una convocatoria de oposiciones (dirigida a miles de personas indeterminadas) debe notificarse...',
        answers: [
            { text: '...mediante notificación individual a cada posible interesado.', correct: false },
            { text: '...mediante "publicación sustitutoria" (Art. 45).', correct: true },
            { text: '...mediante "publicación supletoria" (Art. 44).', correct: false },
            { text: '...mediante un acto tácito.', correct: false }
        ],
        explanation: 'Este es el caso paradigmático de "publicación sustitutoria". Los apuntes (Art. 45) dicen que procede "Cuando el acto tenga por destinatario a una pluralidad indeterminada de personas" o en "procedimientos selectivos o de concurrencia competitiva".'
    },
    {
        question: '¿Cuál es el vicio si un acto se dicta "prescindiendo total y absolutamente del procedimiento"?',
        answers: [
            { text: 'Anulabilidad por defecto de forma.', correct: false },
            { text: 'Nulidad de pleno derecho.', correct: true },
            { text: 'Irregularidad no invalidante.', correct: false },
            { text: 'Contenido imposible.', correct: false }
        ],
        explanation: 'Este es un vicio de nulidad radical, el más grave. Los apuntes (Art. 47.1.e) lo listan como causa de nulidad: "Los dictados prescindiendo total y absolutamente del procedimiento legalmente establecido".'
    },
    {
        question: 'Un error al sumar unas cantidades en una multa (error material o de hecho), ¿qué tipo de vicio es?',
        answers: [
            { text: 'Nulidad de pleno derecho.', correct: false },
            { text: 'Anulabilidad.', correct: false },
            { text: 'Irregularidad no invalidante (se puede rectificar).', correct: true },
            { text: 'Contenido imposible.', correct: false }
        ],
        explanation: 'Los apuntes listan como ejemplo de "irregularidades no invalidantes" los "Errores materiales o de hecho: Ej. Suma incorrecta, error medición de superficie...". Estos se pueden rectificar en cualquier momento.'
    },
    {
        question: 'Un acto es anulable. La Administración se da cuenta y lo arregla dictando el acto de "convalidación". ¿Desde cuándo produce efectos el acto arreglado?',
        answers: [
            { text: 'Desde la fecha del acto original (retroactivamente).', correct: true },
            { text: 'Desde la fecha en que se dicta la convalidación.', correct: false },
            { text: 'Nunca, la convalidación no produce efectos.', correct: false },
            { text: 'Desde que lo ratifica un juez.', correct: false }
        ],
        explanation: 'La convalidación (Art. 52.2) sanea el acto desde su origen. Los apuntes indican: "El acto de convalidación producirá efecto desde su fecha [del acto original], salvo lo dispuesto en el artículo 39.3 para la retroactividad de los actos administrativos".'
    },
    {
        question: '¿Qué es el "pie de recursos"?',
        answers: [
            { text: 'La parte del acto que contiene la firma del titular.', correct: false },
            { text: 'La indicación en la notificación de si el acto agota la vía adm. y qué recursos caben.', correct: true },
            { text: 'El sello de registro de entrada del recurso.', correct: false },
            { text: 'El justificante de pago de la tasa del recurso.', correct: false }
        ],
        explanation: 'Es un contenido obligatorio de la notificación. Los apuntes lo definen como "3. El denominado pie de recursos", que debe incluir "La indicación de si el acto agota o no la vía administrativa".'
    }
];

questions_hard['tema5'] = [
    {
        question: '¿Cuál es la diferencia entre un acto "general" (ej. convocatoria) y un "reglamento" (ej. orden ministerial)?',
        answers: [
            { text: 'El reglamento innova el ordenamiento (es norma) y el acto general lo aplica (es acto).', correct: true },
            { text: 'El reglamento se publica y el acto general se notifica.', correct: false },
            { text: 'El reglamento lo dicta el Gobierno y el acto general un Ministro.', correct: false },
            { text: 'No hay diferencia, ambos son normas generales.', correct: false }
        ],
        explanation: 'Esta es la distinción más compleja. Un reglamento (Tema 2) es una norma, "innova el ordenamiento". Un acto general (Tema 5), aunque se dirija a una pluralidad indeterminada, "se limita a ejecutar lo previsto por dichas normas". La convocatoria (acto general) aplica la norma (reglamento de oposiciones).'
    },
    {
        question: 'Un acto por silencio (presunto) adquiere facultades "cuando se carezca de los requisitos esenciales". ¿Qué vicio tiene?',
        answers: [
            { text: 'Es un acto tácito válido.', correct: false },
            { text: 'Es nulo de pleno derecho (Art. 47.1.f).', correct: true },
            { text: 'Es anulable por defecto de forma.', correct: false },
            { text: 'Es una irregularidad no invalidante.', correct: false }
        ],
        explanation: 'Este es un límite al silencio positivo. Los apuntes (Art. 47.1.f) indican que son NULOS "Los actos expresos o presuntos contrarios al ordenamiento jurídico por los que se adquieren facultades o derechos cuando se carezca de los requisitos esenciales".'
    },
    {
        question: 'Un acto es anulable (vicio leve), pero nadie lo recurre en plazo. ¿En qué se convierte?',
        answers: [
            { text: 'En nulo de pleno derecho.', correct: false },
            { text: 'En un acto firme e inatacable (salvo revisión de oficio).', correct: true },
            { text: 'Caduca automáticamente.', correct: false },
            { text: 'Se convierte en una irregularidad subsanada.', correct: false }
        ],
        explanation: 'La anulabilidad prescribe. Si un acto anulable "no [es] recurrido en plazo", los apuntes indican que se convierte en un "Acto Firme". Aunque era inválido, la seguridad jurídica impide que se pueda recurrir por vías ordinarias.'
    },
    {
        question: 'Un acto es nulo (vicio grave). El interesado se da cuenta 5 años después. ¿Puede recurrirlo?',
        answers: [
            { text: 'No, los plazos de recurso (1 o 2 meses) han pasado.', correct: false },
            { text: 'No, porque la nulidad prescribe a los 4 años.', correct: false },
            { text: 'Sí, porque la nulidad es imprescriptible (aunque debe usar la Revisión de Oficio, no un recurso ordinario).', correct: true },
            { text: 'Sí, puede interponer un recurso de alzada en cualquier momento.', correct: false }
        ],
        explanation: 'La nulidad es "imprescriptible" (no caduca). Sin embargo, los "recursos siempre se encuentran sujetos a un plazo". Por tanto, pasados los plazos de recurso, la única vía que queda es la "revisión de oficio" (Art. 106), que se puede iniciar "en cualquier momento".'
    },
    {
        question: 'Un acto es nulo por "contenido imposible" (ej. dar licencia para construir en el mar). La Admón. se da cuenta. ¿Puede "convalidarlo"?',
        answers: [
            { text: 'Sí, mediante una autorización especial.', correct: false },
            { text: 'No, la "convalidación" (Art. 52) solo sirve para actos ANULABLES, no para actos NULOS.', correct: true },
            { text: 'Sí, si el interesado está de acuerdo.', correct: false },
            { text: 'No, pero puede usar la "conversión".', correct: false }
        ],
        explanation: 'Los apuntes son claros. El Art. 52 dice: "La Administración podrá convalidar los actos anulables...". El Art. 47 (Nulidad) no prevé esta figura. Un acto nulo es insubsanable.'
    },
    {
        question: '¿Cuál es la diferencia entre "acto nulo por incompetencia" y "acto anulable por incompetencia"?',
        answers: [
            { text: 'La nulidad es por incompetencia "manifiesta" (materia/territorio); la anulabilidad es por incompetencia jerárquica.', correct: true },
            { text: 'La nulidad es si falta la firma; la anulabilidad si falta el pie de recursos.', correct: false },
            { text: 'La nulidad es para actos desfavorables; la anulabilidad para favorables.', correct: false },
            { text: 'No hay diferencia, toda incompetencia causa nulidad.', correct: false }
        ],
        explanation: 'La ley distingue la gravedad. Es Nulidad (Art. 47.1.b) si es "manifiestamente incompetente por razón de la materia o del territorio". Es Anulabilidad (Art. 52.3) si es por "incompetencia no determinante de nulidad" (ej. la jerárquica), la cual sí es convalidable.'
    },
    {
        question: '¿Qué es un "acto de trámite cualificado"?',
        answers: [
            { text: 'Un acto de trámite dictado por un Ministro.', correct: false },
            { text: 'Un acto de trámite que, excepcionalmente, sí se puede recurrir por separado (ej. causa indefensión).', correct: true },
            { text: 'Un acto de trámite que es nulo de pleno derecho.', correct: false },
            { text: 'Un sinónimo de resolución definitiva.', correct: false }
        ],
        explanation: 'La regla general es que los actos de trámite (acuerdos) no se recurren. La excepción (no explicada en detalle en este tema, pero implícita en la indefensión del Art. 48.2) son los "actos de trámite cualificados": aquellos que deciden el fondo, causan indefensión o perjuicio irreparable, y sí se pueden recurrir por separado.'
    },
    {
        question: 'La "ejecución forzosa" (ej. un embargo) se basa en la autotutela...',
        answers: [
            { text: '...declarativa (ejecutividad).', correct: false },
            { text: '...ejecutiva (ejecutoriedad).', correct: true },
            { text: '...inter partes.', correct: false },
            { text: '...erga omnes.', correct: false }
        ],
        explanation: 'Los apuntes distinguen ambas autotutelas. La "ejecución forzosa" (embargos, multas coercitivas...) es la manifestación de la "potestad... de ejecutar un acto por sí misma", es decir, la "autotutela ejecutiva" o "ejecutoriedad".'
    },
    {
        question: 'Si recibes una notificación en papel y otra electrónica del mismo acto, ¿cuál es la fecha de notificación válida?',
        answers: [
            { text: 'La de la notificación electrónica, que es la preferente.', correct: false },
            { text: 'La que se hubiera producido en primer lugar.', correct: true },
            { text: 'La que elija el interesado.', correct: false },
            { text: 'Ninguna, el acto es nulo por duplicidad de notificación.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 41.7 LPAC) resuelven este conflicto: "Cuando el interesado fuera notificado por distintos cauces, se tomará como fecha de notificación la de aquélla que se hubiera producido en primer lugar".'
    },
    {
        question: 'Un acto es anulable (vicio leve), pero el interesado recurre y la Administración lo "convalida". ¿Qué significa esto?',
        answers: [
            { text: 'Que la Administración ignora el vicio y sigue adelante.', correct: false },
            { text: 'Que la Administración anula el acto y empieza de nuevo.', correct: false },
            { text: 'Que la Administración "subsana" o "arregla" el vicio (ej. añade la autorización que faltaba).', correct: true },
            { text: 'Que la Administración declara el acto nulo de pleno derecho.', correct: false }
        ],
        explanation: 'La convalidación (Art. 52 LPAC) es el mecanismo de "sanación". Los apuntes dicen que la Admón. "podrá convalidar los actos anulables, subsanando los vicios de que adolezcan". Por ejemplo, si lo dictó un órgano incompetente, lo convalida el superior.'
    },
    {
        question: 'Si la Administración dicta un acto "prescindiendo total y absolutamente del procedimiento", ¿qué tipo de vicio es?',
        answers: [
            { text: 'Irregularidad no invalidante.', correct: false },
            { text: 'Nulidad de pleno derecho (Art. 47.1.e).', correct: true },
            { text: 'Anulabilidad por defecto de forma (Art. 48.2).', correct: false },
            { text: 'Anulabilidad por desviación de poder (Art. 48.1).', correct: false }
        ],
        explanation: 'Este es un vicio de Nulidad Radical (Art. 47.1.e), listado en los apuntes. Es mucho más grave que un simple "defecto de forma" (que sería anulable); es la ausencia total del cauce legal.'
    },
    {
        question: '¿Qué es un acto "tácito" según el ejemplo de los apuntes?',
        answers: [
            { text: 'Un silencio administrativo.', correct: false },
            { text: 'Una actuación material (construir un edificio) que implica una voluntad (cambiar el fin de la expropiación).', correct: true },
            { text: 'Un acto verbal no documentado.', correct: false },
            { text: 'Un acto que debe ser publicado en el BOE.', correct: false }
        ],
        explanation: 'Los apuntes distinguen "presunto" (silencio) de "tácito". Definen el tácito como una "Actuación de la Administración que conlleva implícitamente una declaración de voluntad", y ponen el ejemplo de construir oficinas en terreno expropiado para un parque.'
    },
    {
        question: '¿Cuál es la diferencia entre "publicación supletoria" (Art. 44) y "publicación sustitutoria" (Art. 45)?',
        answers: [
            { text: 'La supletoria es en el BOE y la sustitutoria en el tablón de edictos.', correct: false },
            { text: 'La supletoria es para actos nulos y la sustitutoria para anulables.', correct: false },
            { text: 'La supletoria REEMPLAZA una notificación fallida; la sustitutoria SUSTITUYE la notificación desde el inicio (ej. oposiciones).', correct: true },
            { text: 'No hay diferencia, son lo mismo.', correct: false }
        ],
        explanation: 'La "supletoria" (Art. 44) se usa cuando "intentada... no se hubiese podido practicar" (suple el fallo). La "sustitutoria" (Art. 45) se usa desde el principio en lugar de la notificación (la sustituye) cuando hay "pluralidad indeterminada" o "procedimiento selectivo".'
    },
    {
        question: 'Un acto es anulable (vicio leve) y se recurre. El órgano superior lo anula. ¿Desde cuándo deja de tener efectos?',
        answers: [
            { text: 'Desde el origen ("ex tunc"), como si nunca hubiera existido.', correct: false },
            { text: 'Desde que se declara la anulación ("ex nunc"), sin afectar a los efectos pasados.', correct: true },
            { text: 'Nunca, los actos anulables no se pueden anular, solo convalidar.', correct: false },
            { text: 'Desde que el interesado lo decida.', correct: false }
        ],
        explanation: 'Es una diferencia clave con la nulidad. Los apuntes dicen que "la anulabilidad de un acto provoca sus efectos desde el momento en que se produce la concreta declaración (ex nunc), no afecta a actos anteriores".'
    },
    {
        question: '¿En qué se diferencia la "conservación de actos" (Art. 51) de la "convalidación" (Art. 52)?',
        answers: [
            { text: 'La conservación salva trámites ya hechos; la convalidación arregla el vicio del acto (ej. incompetencia).', correct: true },
            { text: 'La conservación es para actos nulos; la convalidación para anulables.', correct: false },
            { text: 'La conservación la hace el juez; la convalidación la Administración.', correct: false },
            { text: 'No hay diferencia, son lo mismo.', correct: false }
        ],
        explanation: 'La "conservación" (Art. 51) salva "aquellos actos y trámites cuyo contenido se hubiera mantenido igual". La "convalidación" (Art. 52) "subsana los vicios" del acto anulable (ej. el órgano competente lo firma ahora, o se pide la autorización que faltaba).'
    }
];
// --- FIN BANCO TEMA 5 ---

//---------------------------------------------------
//--- BANCO DE PREGUNTAS: TEMA 6
//---------------------------------------------------

questions_easy['tema6'] = [
    {
        question: '¿Cómo definen los apuntes el "procedimiento administrativo"?',
        answers: [
            { text: 'El cauce formal para el ejercicio de las potestades administrativas.', correct: true },
            { text: 'Un recurso contra un acto de la Administración.', correct: false },
            { text: 'La decisión final que toma la Administración.', correct: false },
            { text: 'Un juicio entre el ciudadano y la Administración.', correct: false }
        ],
        explanation: 'Los apuntes lo definen como "el modo de elaboración o producción de los actos y normas" y, más sencillamente, como "Es el cauce formal para el ejercicio de las potestades administrativas".'
    },
    {
        question: '¿Qué principio implica que la Administración debe impulsar el procedimiento por sí misma?',
        answers: [
            { text: 'Principio de contradicción.', correct: false },
            { text: 'Principio de oficialidad.', correct: true },
            { text: 'Principio de gratuidad.', correct: false },
            { text: 'Principio de publicidad.', correct: false }
        ],
        explanation: 'Es el "Principio de oficialidad" (Art. 71.1 LPAC). Los apuntes indican que "se impulsará y tramitará siempre de oficio por la Administración", sin importar si empezó de oficio o a instancia de parte.'
    },
    {
        question: 'El derecho de los interesados a "defender sus derechos en igualdad" (presentar alegaciones, pruebas...) se basa en el...',
        answers: [
            { text: 'Principio de oficialidad.', correct: false },
            { text: 'Principio de celeridad.', correct: false },
            { text: 'Principio de contradicción.', correct: true },
            { text: 'Principio de gratuidad.', correct: false }
        ],
        explanation: 'Es el "Principio de contradicción". Los apuntes señalan que "es necesario que todos los interesados o afectados tengan la posibilidad de defender sus derechos en igualdad... en la fase de audiencia, en la de alegaciones y en la de pruebas".'
    },
    {
        question: 'Como regla general, ¿es gratuito un procedimiento administrativo para el interesado?',
        answers: [
            { text: 'No, siempre hay que pagar tasas.', correct: false },
            { text: 'No, solo es gratuito si se gana.', correct: false },
            { text: 'Solo es gratuito si se inicia de oficio.', correct: false },
            { text: 'Sí, por el principio de gratuidad, aunque existen excepciones (tasas, pruebas).', correct: true }
        ],
        explanation: 'Los apuntes mencionan el "Principio de gratuidad", indicando que "el procedimiento no comporta gastos para el interesado". Sin embargo, aclaran que hay excepciones, como el pago de algunas pruebas o las tasas por licencias.'
    },
    {
        question: '¿Qué principio exige a la Administración "guardar los expedientes en orden riguroso de incoación" si son homogéneos?',
        answers: [
            { text: 'Principio de celeridad.', correct: false },
            { text: 'Principio de igualdad.', correct: true },
            { text: 'Principio de oficialidad.', correct: false },
            { text: 'Principio de publicidad.', correct: false }
        ],
        explanation: 'Es el "Principio de igualdad". Los apuntes lo definen como la "imposición a la Administración de guardar los expedientes en orden riguroso de incoación en asuntos de naturaleza homogénea".'
    },
    {
        question: '¿Qué principio exige "acordar en un solo acto todos los trámites que admitan un impulso simultáneo"?',
        answers: [
            { text: 'Principio de celeridad.', correct: true },
            { text: 'Principio de contradicción.', correct: false },
            { text: 'Principio de imparcialidad.', correct: false },
            { text: 'Principio de gratuidad.', correct: false }
        ],
        explanation: 'Es el "Principio de celeridad". Los apuntes indican que este principio "exige que se acuerden en un solo acto todos los trámites que... admitan un impulso simultáneo, y no sea obligado su cumplimiento sucesivo".'
    },
    {
        question: 'Las figuras de "abstención y recusación" garantizan el...',
        answers: [
            { text: 'Principio de oficialidad.', correct: false },
            { text: 'Principio de imparcialidad.', correct: true },
            { text: 'Principio de celeridad.', correct: false },
            { text: 'Principio de publicidad.', correct: false }
        ],
        explanation: 'Son las garantías del "Principio de imparcialidad". Los apuntes (citando la CE) obligan a la objetividad y por ello "Se establece la abstención y recusación... de las personas que tengan que intervenir".'
    },
    {
        question: '¿Cuáles son las dos formas de INICIAR un procedimiento?',
        answers: [
            { text: 'De oficio o a instancia de parte (solicitud).', correct: true },
            { text: 'Mediante alegaciones o mediante pruebas.', correct: false },
            { text: 'Por resolución o por caducidad.', correct: false },
            { text: 'Por orden del superior o por denuncia.', correct: false }
        ],
        explanation: 'El Art. 54 LPAC (citado en los apuntes) es claro: "Los procedimientos administrativos pueden iniciarse de oficio por la propia administración o a solicitud de persona interesada".'
    },
    {
        question: '¿Los procedimientos sancionadores (que restringen derechos) se inician normalmente...?',
        answers: [
            { text: 'A instancia de parte.', correct: false },
            { text: 'De oficio.', correct: true },
            { text: 'Por terminación convencional.', correct: false },
            { text: 'Mediante silencio positivo.', correct: false }
        ],
        explanation: 'Los apuntes indican que "Se inician de oficio los procedimientos administrativos que restringen derechos de los ciudadanos. Ejemplo: procedimientos sancionadores, recaudatorios...".'
    },
    {
        question: '¿Los procedimientos para pedir una licencia (que amplían derechos) se inician normalmente...?',
        answers: [
            { text: 'De oficio.', correct: false },
            { text: 'Por orden del superior.', correct: false },
            { text: 'A instancia de parte (solicitud).', correct: true },
            { text: 'Por denuncia.', correct: false }
        ],
        explanation: 'Los apuntes indican que "Se inician a instancia del interesado los procedimientos... de los que pueden derivarse actos declarativos o ampliatorios de la esfera de los derechos... Ejemplo: autorizaciones, licencias...".'
    },
    {
        question: '¿Cuál de estos NO es un modo de iniciación "de oficio"?',
        answers: [
            { text: 'Por propia iniciativa.', correct: false },
            { text: 'Por orden del superior.', correct: false },
            { text: 'Por denuncia.', correct: false },
            { text: 'Por subsanación y mejora.', correct: true }
        ],
        explanation: 'La "subsanación y mejora" no es una forma de iniciar, sino un trámite que ocurre después de una iniciación "a instancia de parte" (solicitud) defectuosa. Las formas "de oficio" listadas son: propia iniciativa, orden superior, petición razonada y denuncia.'
    },
    {
        question: 'Poner en conocimiento de la Administración un hecho que podría justificar un procedimiento (ej. una infracción) se llama...',
        answers: [
            { text: 'Denuncia.', correct: true },
            { text: 'Solicitud.', correct: false },
            { text: 'Petición razonada.', correct: false },
            { text: 'Orden del superior.', correct: false }
        ],
        explanation: 'Es la "Denuncia" (Art. 62). Los apuntes la definen como el acto por el que "cualquier persona puede poner en conocimiento de un órgano administrativo la existencia de un determinado hecho que pudiera justificar la iniciación de oficio".'
    },
    {
        question: 'Si una solicitud "a instancia de parte" tiene errores, ¿qué debe hacer la Administración?',
        answers: [
            { text: 'Inadmitirla y archivarla directamente.', correct: false },
            { text: 'Requerir al interesado que subsane los defectos en un plazo de 10 días.', correct: true },
            { text: 'Iniciar un procedimiento sancionador al interesado.', correct: false },
            { text: 'Pasarla al superior jerárquico.', correct: false }
        ],
        explanation: 'La Administración no puede inadmitirla directamente. Los apuntes (Art. 68) indican que está "obligada en todo caso a requerir al solicitante que en un plazo de 10 días deberá subsanar la falta o error".'
    },
    {
        question: '¿Qué pasa si el interesado no subsana los defectos de su solicitud en el plazo de 10 días?',
        answers: [
            { text: 'Se le da un nuevo plazo de 10 días.', correct: false },
            { text: 'La Administración debe continuar el procedimiento.', correct: false },
            { text: 'Se le tendrá por desistido de su petición.', correct: true },
            { text: 'Se produce silencio positivo.', correct: false }
        ],
        explanation: 'El requerimiento de subsanación debe incluir "indicación de que si no lo hiciera se le tendrá por desistido de su petición".'
    },
    {
        question: '¿Cómo se llama la fase del procedimiento donde se comprueban los datos antes de resolver?',
        answers: [
            { text: 'Iniciación.', correct: false },
            { text: 'Instrucción.', correct: true },
            { text: 'Finalización.', correct: false },
            { text: 'Resolución.', correct: false }
        ],
        explanation: 'Es la "Instrucción del procedimiento" (Art. 75-83). Los apuntes la definen como "aquellas actuaciones necesarias para conocer y comprobar los datos sobre los que se ha de basar la resolución administrativa".'
    },
    {
        question: '¿Qué son las "alegaciones" en la fase de instrucción?',
        answers: [
            { text: 'La resolución final de la Administración.', correct: false },
            { text: 'Las manifestaciones o argumentos que presentan las partes para defender sus intereses.', correct: true },
            { text: 'Los informes de los técnicos de la Administración.', correct: false },
            { text: 'Las pruebas documentales.', correct: false }
        ],
        explanation: 'Los apuntes definen las "Alegaciones" como "las manifestaciones o exposiciones que las partes implicadas... presentan para defender sus intereses. Incluyen argumentos, hechos y justificaciones".'
    },
    {
        question: '¿Qué es el "trámite de audiencia"?',
        answers: [
            { text: 'La consulta pública previa antes de redactar un reglamento.', correct: false },
            { text: 'La oportunidad de las partes de ser escuchadas y presentar alegaciones ANTES de que se tome la decisión.', correct: true },
            { text: 'El derecho a recurrir la resolución final.', correct: false },
            { text: 'El derecho a acceder al expediente una vez terminado.', correct: false }
        ],
        explanation: 'El "Trámite de Audiencia" es fundamental. Los apuntes lo definen como "el proceso mediante el cual se garantiza a las partes implicadas la oportunidad de ser escuchadas... antes de que se tome una decisión".'
    },
    {
        question: '¿Cuál es la forma NORMAL de terminación de un procedimiento?',
        answers: [
            { text: 'La caducidad.', correct: false },
            { text: 'La renuncia.', correct: false },
            { text: 'La resolución.', correct: true },
            { text: 'El desistimiento.', correct: false }
        ],
        explanation: 'El procedimiento termina por varias causas, pero la forma ordinaria es la "Resolución" (Art. 88), que es "acto administrativo dictado por el órgano competente que pone fin al procedimiento".'
    },
    {
        question: '¿Qué es la "terminación convencional"?',
        answers: [
            { text: 'Un sinónimo de la resolución normal.', correct: false },
            { text: 'Un acuerdo o pacto entre la Administración y los interesados que pone fin al procedimiento.', correct: true },
            { text: 'Cuando el procedimiento caduca.', correct: false },
            { text: 'Cuando el interesado renuncia a su derecho.', correct: false }
        ],
        explanation: 'Es una forma de terminación. Los apuntes (Art. 86) la definen como la "posibilidad [de] terminación del procedimiento mediante un acuerdo bilateral entre la Administración y los interesados".'
    },
    {
        question: '¿Cuál es la diferencia entre "desistimiento" y "renuncia"?',
        answers: [
            { text: 'No hay diferencia, son lo mismo.', correct: false },
            { text: 'El desistimiento es del procedimiento (se puede volver a pedir); la renuncia es al derecho (no se puede volver a pedir).', correct: true },
            { text: 'El desistimiento lo hace la Administración; la renuncia el interesado.', correct: false },
            { text: 'El desistimiento es para actos favorables; la renuncia para desfavorables.', correct: false }
        ],
        explanation: 'Ambos son un abandono del interesado. Los apuntes aclaran: "En el desistimiento el interesado declara su voluntad de no continuar con el procedimiento. Sin embargo en la renuncia se abandona el derecho".'
    },
    {
        question: '¿Qué es la "caducidad"?',
        answers: [
            { text: 'Cuando el interesado renuncia a su derecho.', correct: false },
            { text: 'La extinción del procedimiento por paralización o por superar el plazo máximo.', correct: true },
            { text: 'Un sinónimo de silencio negativo.', correct: false },
            { text: 'Un recurso administrativo.', correct: false }
        ],
        explanation: 'La caducidad (Art. 95 y 25) es la "Extinción del procedimiento... por la paralización del mismo... o por sobrepasar el tiempo máximo... para la tramitación del mismo".'
    },
    {
        question: 'Si un procedimiento se paraliza 3 meses por culpa del interesado, ¿qué puede declarar la Administración?',
        answers: [
            { text: 'Silencio positivo.', correct: false },
            { text: 'La caducidad del procedimiento.', correct: true },
            { text: 'La nulidad del procedimiento.', correct: false },
            { text: 'La renuncia del interesado.', correct: false }
        ],
        explanation: 'Es la "caducidad por inactividad del interesado" (Art. 95). Los apuntes indican que se da tras una paralización imputable al interesado, un requerimiento de la Admón., y una "Inactividad del interesado (3 meses)".'
    },
    {
        question: '¿Qué es el "silencio administrativo"?',
        answers: [
            { text: 'La obligación de la Administración de guardar secreto.', correct: false },
            { text: 'El efecto que se produce cuando la Administración no resuelve en el plazo legal.', correct: true },
            { text: 'Un tipo de recurso.', correct: false },
            { text: 'Un acto verbal de la Administración.', correct: false }
        ],
        explanation: 'Los apuntes lo definen como "la constatación del plazo de tiempo para resolver sin que la Administración haya dictado resolución expresa".'
    },
    {
        question: 'En procedimientos iniciados por el interesado, ¿cuál es la REGLA GENERAL del silencio?',
        answers: [
            { text: 'Silencio positivo (estimatorio).', correct: true },
            { text: 'Silencio negativo (desestimatorio).', correct: false },
            { text: 'Caducidad.', correct: false },
            { text: 'Nulidad.', correct: false }
        ],
        explanation: 'La "Norma general" (Art. 24.1) es el "Silencio positivo. El vencimiento del plazo máximo... legitima al interesado... para entenderla estimada por silencio administrativo".'
    },
    {
        question: '¿Cuál de estos SÍ es una EXCEPCIÓN a la regla general del silencio positivo?',
        answers: [
            { text: 'Una solicitud de licencia de obras.', correct: false },
            { text: 'Una solicitud de beca.', correct: false },
            { text: 'Procedimientos de ejercicio del derecho de petición (Art. 29 CE).', correct: true },
            { text: 'Cualquier solicitud de un ciudadano.', correct: false }
        ],
        explanation: 'Los apuntes listan varias excepciones (Art. 24.1) donde el silencio es NEGATIVO. La primera es "Procedimiento de ejercicio del derecho de petición (29 CE)".'
    },
    {
        question: '¿En qué caso el silencio SÍ es NEGATIVO (desestimatorio) en procedimientos iniciados por el interesado?',
        answers: [
            { text: 'En una solicitud de licencia de apertura.', correct: false },
            { text: 'En procedimientos de responsabilidad patrimonial (reclamar indemnización).', correct: true },
            { text: 'En una solicitud de ayuda económica simple.', correct: false },
            { text: 'La regla general es siempre negativo.', correct: false }
        ],
        explanation: 'Los apuntes listan las excepciones al silencio positivo. Entre ellas, los "procedimientos de responsabilidad patrimonial de las Administraciones Públicas" tienen silencio negativo.'
    },
    {
        question: '¿Qué efecto tiene el silencio POSITIVO (estimatorio)?',
        answers: [
            { text: 'Es una "ficción jurídica" solo para poder recurrir.', correct: false },
            { text: 'Tiene consideración de "acto administrativo finalizador" (es un verdadero acto).', correct: true },
            { text: 'Obliga a la Administración a iniciar un nuevo procedimiento.', correct: false },
            { text: 'El procedimiento caduca.', correct: false }
        ],
        explanation: 'El silencio positivo es un acto real. Los apuntes dicen que "tiene a todos los efectos la consideración de acto administrativo finalizador del procedimiento... es como si de un acto expreso se tratase, un verdadero acto administrativo".'
    },
    {
        question: '¿Qué efecto tiene el silencio NEGATIVO (desestimatorio)?',
        answers: [
            { text: 'Es un "verdadero acto administrativo" que deniega la solicitud.', correct: false },
            { text: 'Permite al interesado interponer el recurso que proceda (es una "ficción jurídica").', correct: true },
            { text: 'Produce la caducidad del procedimiento.', correct: false },
            { text: 'Obliga a la Administración a estimar la solicitud.', correct: false }
        ],
        explanation: 'El silencio negativo no es un acto real. Los apuntes dicen que "tiene, por el contrario, los solos efectos de permitir a los interesados la interposición del recurso... es una ficción jurídica construida con el objeto de que el interesado pueda llegar a la vía judicial".'
    },
    {
        question: '¿Se puede acreditar un silencio positivo con un "certificado acreditativo"?',
        answers: [
            { text: 'No, solo se puede acreditar con la resolución expresa.', correct: false },
            { text: 'Sí, y el órgano competente debe expedirlo de oficio en 15 días (o el interesado puede pedirlo).', correct: true },
            { text: 'No, el silencio positivo no necesita acreditarse.', correct: false },
            { text: 'Sí, pero solo lo puede expedir un Juez.', correct: false }
        ],
        explanation: 'Sí. Los apuntes indican que el silencio positivo "podrá acreditarse = por cualquier medio... incluido el certificado acreditativo del silencio producido". Este "se expedirá de oficio... en el plazo de quince días... Sin perjuicio... el interesado podrá pedirlo".'
    },
    {
        question: 'En un procedimiento iniciado DE OFICIO (ej. sancionador) que es desfavorable, ¿qué pasa si la Admón. no resuelve en plazo?',
        answers: [
            { text: 'Se produce la caducidad del procedimiento (se archiva).', correct: true },
            { text: 'Se entiende que el interesado tiene razón (silencio positivo).', correct: false },
            { text: 'Se entiende que la Admón. tiene razón (silencio negativo).', correct: false },
            { text: 'Se duplica el plazo para resolver.', correct: false }
        ],
        explanation: 'En procedimientos iniciados de oficio, si son "susceptibles de producir efectos desfavorables o de gravamen (ej. sancionadores), se producirá la caducidad".'
    },
    {
        question: 'Si se produce silencio POSITIVO, y la Administración dicta una resolución "tardía", ¿qué puede decir esa resolución?',
        answers: [
            { text: 'Puede ser estimatoria o desestimatoria.', correct: false },
            { text: 'Únicamente podrá dictarse estimando la petición (confirmando el silencio).', correct: true },
            { text: 'Siempre debe ser desestimatoria.', correct: false },
            { text: 'Debe declarar la caducidad.', correct: false }
        ],
        explanation: 'La Administración queda vinculada por su silencio positivo. Los apuntes (Art. 24.3) dicen: "Si el silencio es positivo la resolución expresa posterior únicamente podrá dictarse estimando la petición".'
    },
    {
        question: 'Si se produce silencio NEGATIVO, y la Administración dicta una resolución "tardía", ¿qué puede decir esa resolución?',
        answers: [
            { text: 'Puede ser estimatoria o desestimatoria.', correct: true },
            { text: 'Únicamente podrá dictarse desestimando la petición.', correct: false },
            { text: 'Únicamente podrá dictarse estimando la petición.', correct: false },
            { text: 'Debe declarar la caducidad.', correct: false }
        ],
        explanation: 'El silencio negativo solo es una ficción para recurrir, no vincula a la Admón. Los apuntes (Art. 24.3) dicen: "Si el silencio es negativo, la resolución expresa posterior no está vinculada al carácter negativo del silencio... la resolución puede ser tanto positiva como negativa".'
    },
    {
        question: '¿Qué es el trámite de "información pública"?',
        answers: [
            { text: 'Un sinónimo del trámite de audiencia.', correct: false },
            { text: 'La notificación individual a los interesados.', correct: false },
            { text: 'La exposición del procedimiento al público en general para que cualquiera pueda opinar.', correct: true },
            { text: 'El derecho de acceso a los archivos de la Administración.', correct: false }
        ],
        explanation: 'A diferencia de la audiencia (para "partes implicadas"), la "Información Pública" (Art. 83) "implica la exposición... al público en general, permitiendo que cualquier persona interesada pueda presentar observaciones".'
    },
    {
        question: 'En un recurso de alzada, si la Administración no contesta en plazo (silencio), ¿qué sentido tiene ese silencio?',
        answers: [
            { text: 'Negativo (se desestima el recurso).', correct: false },
            { text: 'Positivo (se estima el recurso), salvo en ciertas materias.', correct: true },
            { text: 'Caducidad del recurso.', correct: false },
            { text: 'No hay silencio, debe resolver siempre.', correct: false }
        ],
        explanation: 'Es la gran excepción. Los apuntes (Art. 24.1) indican que la regla general es silencio negativo para "Acciones impugnatorias: Recursos...", pero mencionan la "Singularidad del recurso de alzada": si se interpone contra un silencio negativo previo, un segundo silencio es POSITIVO.'
    }
];

questions_medium['tema6'] = [
    {
        question: '¿Cuál es la diferencia entre "iniciación por petición razonada" e "iniciación por denuncia"?',
        answers: [
            { text: 'La petición razonada la hace un órgano administrativo y la denuncia cualquier persona.', correct: true },
            { text: 'La petición razonada es para actos favorables y la denuncia para desfavorables.', correct: false },
            { text: 'La petición razonada vincula al órgano a iniciar, la denuncia no.', correct: false },
            { text: 'No hay diferencia, son lo mismo.', correct: false }
        ],
        explanation: 'La "petición razonada" (Art. 61) es de "otros órganos" administrativos. La "denuncia" (Art. 62) es el acto por el que "cualquier persona" (sea ciudadano u otro órgano) pone en conocimiento los hechos.'
    },
    {
        question: 'Si presenta una solicitud "presencialmente" estando obligado a hacerlo electrónicamente, ¿qué ocurre?',
        answers: [
            { text: 'La solicitud es nula y se archiva.', correct: false },
            { text: 'La Administración la tramita sin problemas.', correct: false },
            { text: 'Se le requiere para que la subsane presentándola electrónicamente.', correct: true },
            { text: 'Se le tiene por desistido automáticamente.', correct: false }
        ],
        explanation: 'Es un defecto de forma subsanable. Los apuntes (Art. 68.4) indican que "la Administración Pública requerirá al interesado para que la subsane a través de presentación electrónica". La fecha de presentación será la de la subsanación.'
    },
    {
        question: '¿Cuál es la diferencia entre "trámite de audiencia" e "información pública"?',
        answers: [
            { text: 'La audiencia es para los interesados directos; la información pública es para el público en general.', correct: true },
            { text: 'La audiencia es al final; la información pública es al principio.', correct: false },
            { text: 'La audiencia es obligatoria; la información pública es voluntaria.', correct: false },
            { text: 'No hay diferencia, son lo mismo.', correct: false }
        ],
        explanation: 'Los apuntes los definen de forma separada. El "Trámite de Audiencia" (Art. 82) es "para las partes implicadas". La "Información Pública" (Art. 83) es "la exposición... al público en general, permitiendo que cualquier persona... pueda presentar observaciones".'
    },
    {
        question: '¿Qué son las "actuaciones complementarias" (Art. 87)?',
        answers: [
            { text: 'Trámites que el interesado pide al inicio del procedimiento.', correct: false },
            { text: 'Actuaciones que el órgano resolutor pide ANTES de dictar resolución, aunque la instrucción haya terminado.', correct: true },
            { text: 'Las pruebas que se practican en la fase de instrucción.', correct: false },
            { text: 'Las alegaciones que se presentan en el trámite de audiencia.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 87) las sitúan en la fase de finalización: "Aunque ya haya concluido la instrucción, el órgano competente para resolver puede considerar necesario realizar algunas actuaciones complementarias" (con plazos de 7 días para alegar y 15 para practicarlas).'
    },
    {
        question: '¿Qué significa que la resolución debe ser "congruente" (Art. 88)?',
        answers: [
            { text: 'Que debe ser siempre favorable al interesado.', correct: false },
            { text: 'Que no puede agravar la situación inicial del interesado (salvo nuevo procedimiento).', correct: true },
            { text: 'Que debe estar escrita en un lenguaje claro.', correct: false },
            { text: 'Que debe ser dictada por el órgano competente.', correct: false }
        ],
        explanation: 'La congruencia (Art. 88.2) implica que la resolución "será congruente con las peticiones formuladas por éste [el interesado], sin que en ningún caso pueda agravar su situación inicial y sin perjuicio de la potestad de la Administración de incoar de oficio un nuevo procedimiento".'
    },
    {
        question: '¿Se puede usar la "terminación convencional" (un acuerdo) en un procedimiento sobre una potestad reglada?',
        answers: [
            { text: 'Sí, si la Administración y el interesado están de acuerdo.', correct: false },
            { text: 'No, los apuntes la limitan a potestades discrecionales.', correct: true },
            { text: 'Sí, pero solo si es para materias de la UE.', correct: false },
            { text: 'No, la terminación convencional está prohibida en España.', correct: false }
        ],
        explanation: 'No. Los apuntes listan los "límites de la terminación convencional". Uno de ellos es que "No cabe cuando se trate de una potestad reglada". Solo cabe "cuando se trate de una potestad discrecional, que permita a la Administración elegir entre distintas soluciones".'
    },
    {
        question: 'Si un interesado "desiste" de un procedimiento, ¿puede iniciarlo otra vez más tarde?',
        answers: [
            { text: 'No, el desistimiento extingue el derecho.', correct: false },
            { text: 'Sí, porque el desistimiento es solo del procedimiento, no del derecho (mientras no prescriba).', correct: true },
            { text: 'Solo si la Administración le da permiso.', correct: false },
            { text: 'Solo si el procedimiento se había iniciado de oficio.', correct: false }
        ],
        explanation: 'Esta es la diferencia clave con la renuncia. El desistimiento "es solo del procedimiento". En la caducidad (que tiene efectos similares), los apuntes aclaran que "no impide que el particular pueda ejercitar nuevamente su derecho en tanto este no haya prescrito". Lo mismo aplica al desistimiento.'
    },
    {
        question: 'Si un interesado "renuncia" a su derecho en un procedimiento, ¿puede iniciar el procedimiento otra vez?',
        answers: [
            { text: 'Sí, en cualquier momento.', correct: false },
            { text: 'No, porque la renuncia es al derecho subyacente, no solo al procedimiento.', correct: true },
            { text: 'Sí, pero solo si paga una tasa.', correct: false },
            { text: 'No, salvo que el derecho esté en la Constitución.', correct: false }
        ],
        explanation: 'Es la diferencia con el desistimiento. Los apuntes dicen que "en la renuncia se abandona el derecho". Si se abandona el derecho (y la ley lo permite), este se extingue y no se puede volver a pedir.'
    },
    {
        question: 'En un procedimiento sancionador (iniciado de oficio), si pasan 3 meses paralizado por culpa del interesado, ¿qué ocurre?',
        answers: [
            { text: 'Caducidad por inactividad del interesado (Art. 95).', correct: true },
            { text: 'Silencio negativo (se entiende que el interesado es culpable).', correct: false },
            { text: 'Caducidad por exceso de plazo (Art. 25).', correct: false },
            { text: 'Silencio positivo (se entiende que el interesado es inocente).', correct: false }
        ],
        explanation: 'Esta es la "caducidad por paralización del procedimiento imputable al interesado" (Art. 95). Los apuntes exigen 3 requisitos: paralización imputable al interesado, requerimiento de la Admón., e inactividad de 3 meses.'
    },
    {
        question: 'En un procedimiento sancionador (iniciado de oficio), si pasa el plazo máximo (ej. 6 meses) y la Admón. no ha resuelto, ¿qué ocurre?',
        answers: [
            { text: 'Caducidad por exceso del plazo máximo (Art. 25).', correct: true },
            { text: 'Silencio negativo (se entiende que la sanción se impone).', correct: false },
            { text: 'Caducidad por inactividad del interesado (Art. 95).', correct: false },
            { text: 'Silencio positivo (la sanción desaparece).', correct: false }
        ],
        explanation: 'Este es el "Exceso del plazo máximo para resolver" (Art. 25) en procedimientos iniciados de oficio. Los apuntes dicen: "En los procedimientos en que la Administración ejercite potestades sancionadoras... se producirá la caducidad".'
    },
    {
        question: '¿Cuál es la "singularidad del recurso de alzada" respecto al silencio administrativo?',
        answers: [
            { text: 'Que siempre tiene silencio negativo, sin excepción.', correct: false },
            { text: 'Que si se interpone contra un silencio negativo previo, el silencio del alzada es POSITIVO.', correct: true },
            { text: 'Que el plazo para entender el silencio es de 6 meses.', correct: false },
            { text: 'Que produce la caducidad del procedimiento.', correct: false }
        ],
        explanation: 'Es la famosa "doble negación". Los apuntes lo explican: "Silencio negativo + silencio negativo = silencio positivo". Si pides algo (silencio negativo) y recurres en alzada (y vuelven a callar), la ley entiende que te han dado la razón (silencio positivo), salvo en las excepciones del 24.1.'
    },
    {
        question: 'Pido una licencia (silencio positivo). La Admón. no contesta en plazo. ¿Tengo la licencia?',
        answers: [
            { text: 'No, es un silencio negativo y debo recurrir.', correct: false },
            { text: 'Sí, porque el silencio positivo "tiene a todos los efectos la consideración de acto administrativo".', correct: true },
            { text: 'No, el procedimiento ha caducado.', correct: false },
            { text: 'Solo si pido el certificado de silencio y me lo dan.', correct: false }
        ],
        explanation: 'Sí. En la regla general (silencio positivo), el silencio "es como si de un acto expreso se tratase, un verdadero acto administrativo". El certificado (que se puede pedir) solo "acredita" algo que ya se ha producido.'
    },
    {
        question: 'Pido una indemnización (responsabilidad patrimonial). La Admón. no contesta. ¿Tengo la indemnización?',
        answers: [
            { text: 'Sí, por silencio positivo (regla general).', correct: false },
            { text: 'No, es una de las excepciones de silencio negativo (Art. 24.1).', correct: true },
            { text: 'Sí, pero solo si la pido de nuevo.', correct: false },
            { text: 'No, el procedimiento ha caducado.', correct: false }
        ],
        explanation: 'Este es un caso de excepción. Los apuntes (Art. 24.1) listan los casos de silencio negativo, entre ellos: "procedimientos de responsabilidad patrimonial de las Administraciones Públicas".'
    },
    {
        question: '¿La Administración está obligada a resolver expresamente aunque se haya producido silencio administrativo?',
        answers: [
            { text: 'No, el silencio sustituye a la resolución.', correct: false },
            { text: 'Sí, los apuntes dicen que la Admón. "no la exime... de su obligación de resolver".', correct: true },
            { text: 'Solo si el silencio fue negativo.', correct: false },
            { text: 'Solo si el silencio fue positivo.', correct: false }
        ],
        explanation: 'Sí. El Art. 24.3 (citado en los apuntes) establece que la producción de silencio "no exime... de su obligación de resolver". Lo que pasa es que esa resolución tardía estará "vinculada" si el silencio fue positivo.'
    },
    {
        question: '¿Qué es el "principio de publicidad" en el procedimiento (Art. 74)?',
        answers: [
            { text: 'La obligación de publicar todos los procedimientos en el BOE.', correct: false },
            { text: 'El derecho de los interesados a conocer el estado de la tramitación y acceder al expediente.', correct: true },
            { text: 'El trámite de información pública.', correct: false },
            { text: 'El deber de notificar la resolución final.', correct: false }
        ],
        explanation: 'Los apuntes lo definen como "la publicidad de las actuaciones... en relación con las partes... al derecho que tienen los administrados a acceder a los procedimientos". (No confundir con el trámite de *Información* Pública, que es para el público general).'
    },
    {
        question: 'Si un interesado debe aportar un documento en 10 días, ¿puede pedir una ampliación?',
        answers: [
            { text: 'No, los plazos para interesados son improrrogables.', correct: false },
            { text: 'Sí, pero solo si el procedimiento se inició de oficio.', correct: false },
            { text: 'Sí, los apuntes indican que se puede ampliar hasta 5 días si hay dificultades.', correct: true },
            { text: 'No, solo la Administración puede ampliar sus propios plazos.', correct: false }
        ],
        explanation: 'Sí. Al hablar de la subsanación (10 días), los apuntes añaden: "Este plazo... podrá ser ampliado prudencialmente hasta 5 días, a petición del interesado o a iniciativa del órgano cuando... presente dificultades especiales".'
    },
    {
        question: '¿Cuál es la diferencia entre "denuncia" (Art. 62) y "petición razonada" (Art. 61)?',
        answers: [
            { text: 'La denuncia es anónima y la petición no.', correct: false },
            { text: 'La denuncia es de un ciudadano y la petición de un órgano.', correct: true },
            { text: 'La denuncia obliga a iniciar el procedimiento y la petición no.', correct: false },
            { text: 'La denuncia es para sancionar y la petición para actos favorables.', correct: false }
        ],
        explanation: 'La diferencia es el emisor. Los apuntes definen la "denuncia" (Art. 62) como el acto de "cualquier persona". La "petición razonada" (Art. 61) es la que formula "cualquier órgano administrativo" que no tiene competencia para iniciar.'
    },
    {
        question: 'Si un órgano recibe una "petición razonada" de otro, ¿está obligado a iniciar el procedimiento?',
        answers: [
            { text: 'Sí, la petición de un órgano es vinculante.', correct: false },
            { text: 'No, pero debe comunicar al otro órgano por qué no lo inicia.', correct: true },
            { text: 'Sí, pero solo si es de un órgano superior jerárquico.', correct: false },
            { text: 'No, puede archivarla sin más trámite.', correct: false }
        ],
        explanation: 'No es vinculante. Los apuntes (Art. 61) dicen: "Esta petición no vincula el inicio del procedimiento, pero sí que deberá comunicar al órgano que la hubiera formulado los motivos por los que no inicia el procedimiento".'
    },
    {
        question: 'En un procedimiento iniciado por solicitud, la Administración considera que faltan datos. ¿Qué plazo da para subsanar?',
        answers: [
            { text: '3 días.', correct: false },
            { text: '10 días.', correct: true },
            { text: '1 mes.', correct: false },
            { text: '15 días.', correct: false }
        ],
        explanation: 'Es el plazo estándar de subsanación. Los apuntes (Art. 68) indican que se "requerirá al solicitante que en un plazo de 10 días deberá subsanar la falta o error".'
    },
    {
        question: 'El "principio de contradicción" (dar audiencia, alegaciones, prueba) ¿pone en igualdad a la Administración y al ciudadano?',
        answers: [
            { text: 'Sí, es una igualdad total entre ambas partes.', correct: false },
            { text: 'No, los apuntes aclaran que la igualdad es "entre administrados", pero no entre estos y la Administración.', correct: true },
            { text: 'No, la Administración siempre tiene la razón.', correct: false },
            { text: 'Sí, es la base del derecho administrativo.', correct: false }
        ],
        explanation: 'Es una igualdad matizada. Los apuntes señalan que este principio busca la "defensa en igualdad". Pero aclara: "La igualdad se establece entre administrados, pero no entre estos y la Administración" (que tiene la potestad de decidir).'
    },
    {
        question: '¿Qué es el "principio de oficialidad"?',
        answers: [
            { text: 'Que el procedimiento debe ser público y transparente.', correct: false },
            { text: 'Que el procedimiento debe iniciarse siempre de oficio.', correct: false },
            { text: 'Que la Administración impulsará y tramitará de oficio el procedimiento, aunque lo iniciara el interesado.', correct: true },
            { text: 'Que la resolución debe publicarse en el Boletín Oficial.', correct: false }
        ],
        explanation: 'El "Principio de oficialidad" (Art. 71.1) significa que, una vez iniciado, la Administración es la "dueña" del impulso. Los apuntes dicen que "se impulsará y tramitará siempre de oficio por la Administración".'
    },
    {
        question: '¿Qué es un "informe" en la fase de instrucción?',
        answers: [
            { text: 'Las alegaciones del interesado.', correct: false },
            { text: 'Documentos de expertos o técnicos con evaluaciones sobre aspectos del caso.', correct: true },
            { text: 'La resolución final del procedimiento.', correct: false },
            { text: 'Las pruebas presentadas por el interesado.', correct: false }
        ],
        explanation: 'Los apuntes definen los "Informes" como "documentos elaborados por expertos, técnicos, funcionarios u organismos especializados, que contienen evaluaciones, opiniones o análisis sobre aspectos relevantes del caso".'
    },
    {
        question: '¿En qué se diferencia la "terminación convencional" del "desistimiento"?',
        answers: [
            { text: 'La convencional es un acuerdo bilateral (Admón.-Interesado); el desistimiento es un acto unilateral (solo del interesado).', correct: true },
            { text: 'La convencional es para actos nulos; el desistimiento para anulables.', correct: false },
            { text: 'La convencional la hace la Administración; el desistimiento el Juez.', correct: false },
            { text: 'No hay diferencia, ambos terminan el procedimiento.', correct: false }
        ],
        explanation: 'La "terminación convencional" (Art. 86) es un "acuerdo bilateral". El "desistimiento" (Art. 94) es un "abandono por parte del interesado" (acto unilateral).'
    },
    {
        question: '¿Cuál es la consecuencia de que un procedimiento sobrepase el plazo máximo de tramitación?',
        answers: [
            { text: 'Siempre es silencio positivo.', correct: false },
            { text: 'Depende: puede ser silencio (positivo o negativo) si lo inició el interesado, o caducidad si lo inició la Admón.', correct: true },
            { text: 'Siempre es caducidad.', correct: false },
            { text: 'Siempre es silencio negativo.', correct: false }
        ],
        explanation: 'Depende de quién lo inicie. Los apuntes (Art. 24 y 25) lo dejan claro: si es "a solicitud del interesado", la regla es el silencio (positivo o negativo). Si es "iniciado de oficio" (y desfavorable), "se producirá la caducidad".'
    },
    {
        question: '¿Qué significa que la resolución debe ser "congruente" sin "agravar la situación inicial"?',
        answers: [
            { text: 'Que la Admón. no puede pedir más papeles al interesado.', correct: false },
            { text: 'Que si pides una licencia de obra, no te pueden poner una multa en esa misma resolución.', correct: true },
            { text: 'Que la resolución debe ser siempre favorable.', correct: false },
            { text: 'Que el procedimiento debe ser rápido.', correct: false }
        ],
        explanation: 'La "congruencia" (Art. 88.2) prohíbe la "reformatio in peius" (reforma a peor). Los apuntes dicen que la resolución "en ningún caso pueda agravar su situación inicial". Si pides una licencia (acto favorable), no pueden aprovechar para sancionarte (acto desfavorable).'
    },
    {
        question: 'En un procedimiento iniciado a solicitud (regla general), ¿qué ocurre si la Administración no resuelve en plazo?',
        answers: [
            { text: 'Se entiende estimado (silencio positivo) y la Admón. está obligada a dar un certificado si se pide.', correct: true },
            { text: 'Se entiende desestimado (silencio negativo) y la Admón. debe declarar la caducidad.', correct: false },
            { text: 'El interesado debe volver a presentar la solicitud.', correct: false },
            { text: 'El procedimiento caduca y se archiva.', correct: false }
        ],
        explanation: 'La "Norma general" (Art. 24.1) es el "Silencio positivo". Y este (Art. 24.4) "podrá acreditarse... incluido el certificado acreditativo del silencio producido", que el interesado "podrá pedirlo en cualquier momento".'
    },
    {
        question: '¿Cuándo la "caducidad" NO impide que el interesado vuelva a iniciar el mismo procedimiento?',
        answers: [
            { text: 'Nunca, la caducidad siempre extingue el derecho.', correct: false },
            { text: 'Cuando la caducidad fue por paralización imputable al interesado (Art. 95).', correct: true },
            { text: 'Cuando la caducidad fue por exceso de plazo en un sancionador (Art. 25).', correct: false },
            { text: 'Solo si el interesado paga una multa.', correct: false }
        ],
        explanation: 'La caducidad del Art. 95 (por culpa del interesado) solo archiva el expediente. Los apuntes dicen que "no impide que el particular pueda ejercitar nuevamente su derecho en tanto este no haya prescrito". (En cambio, la caducidad de un sancionador -Art. 25- sí extingue la acción).'
    },
    {
        question: '¿En qué se diferencian el "principio de publicidad" y el de "transparencia" (mencionados en el T3)?',
        answers: [
            { text: 'La publicidad es el acceso al expediente por los interesados; la transparencia es el acceso del público general.', correct: true },
            { text: 'La publicidad es para actos; la transparencia para reglamentos.', correct: false },
            { text: 'La publicidad es obligatoria; la transparencia es voluntaria.', correct: false },
            { text: 'No hay diferencia, son lo mismo.', correct: false }
        ],
        explanation: 'Aunque relacionados, el "Principio de publicidad" (Tema 6) se refiere al "derecho que tienen los administrados [interesados] a acceder a los procedimientos". El "Principio de transparencia" (Tema 3, Art. 3 LRJSP) es más amplio y se refiere al acceso del público general (Ley 19/2013).'
    },
    {
        question: '¿Es obligatorio para la Administración usar los "modelos oficiales" de solicitud?',
        answers: [
            { text: 'Sí, la Administración está obligada a usarlos.', correct: false },
            { text: 'No, los apuntes dicen que el uso de estos modelos por los interesados es "voluntario".', correct: true },
            { text: 'Sí, y el interesado también está obligado a usarlos.', correct: false },
            { text: 'No, los modelos oficiales están prohibidos.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 66.4) aclaran que la Admón. debe ponerlos a disposición, pero "Estos modelos [serán] de «uso voluntario»" para los interesados (salvo que una norma específica lo haga obligatorio).'
    }
];

questions_hard['tema6'] = [
    {
        question: '¿Cuál de estas afirmaciones sobre el silencio administrativo en RECURSOS es FALSA?',
        answers: [
            { text: 'En un Recurso de Reposición, el silencio es negativo (desestimatorio).', correct: false },
            { text: 'En un Recurso de Alzada (regla general), el silencio es negativo.', correct: false },
            { text: 'En un Recurso de Alzada contra un silencio negativo previo, el silencio es positivo.', correct: false },
            { text: 'Si un Recurso de Alzada (contra silencio negativo) da silencio positivo, la Admón. puede dictar resolución tardía desestimando.', correct: true }
        ],
        explanation: 'Esta afirmación es FALSA. El silencio positivo (incluido el del doble silencio en alzada) vincula a la Administración. Los apuntes (Art. 24.3) dicen que "Si el silencio es positivo la resolución expresa posterior únicamente podrá dictarse estimando la petición".'
    },
    {
        question: 'Si una Administración inicia DE OFICIO un procedimiento para dar una subvención a un ciudadano y no resuelve en plazo, ¿qué ocurre?',
        answers: [
            { text: 'Se produce la caducidad.', correct: false },
            { text: 'Se entiende estimada (silencio positivo).', correct: false },
            { text: 'Se entiende desestimada (silencio negativo).', correct: true },
            { text: 'El ciudadano debe subsanar la solicitud.', correct: false }
        ],
        explanation: 'Este es el caso del Art. 25.1.a (procedimientos iniciados de oficio). Los apuntes lo dividen en dos: los desfavorables (caducidad) y los "Procedimientos que impliquen reconocimiento... de derechos" (favorables), en los que se produce "Silencio negativo".'
    },
    {
        question: '¿Cuál es la diferencia entre "terminación convencional" (Art. 86) y "desistimiento" (Art. 94) si hay varios interesados?',
        answers: [
            { text: 'La terminación convencional les afecta a todos; el desistimiento solo a quien lo formula.', correct: true },
            { text: 'Ambos afectan solo a quien los firma.', correct: false },
            { text: 'El desistimiento les afecta a todos; la convencional solo a quien firma.', correct: false },
            { text: 'Ambos requieren la aprobación de todos los interesados.', correct: false }
        ],
        explanation: 'El desistimiento es un acto individual: "el desistimiento o la renuncia sólo afectarán a quienes lo hayan formulado". La terminación convencional (Art. 86) es un "acuerdo bilateral" que pone fin al procedimiento para los firmantes, y usualmente busca una solución global.'
    },
    {
        question: 'Si un procedimiento se paraliza 4 meses por culpa de la Administración (ej. no pide un informe), ¿qué ocurre?',
        answers: [
            { text: 'Caducidad por inactividad del interesado (Art. 95).', correct: false },
            { text: 'El interesado puede pedir la caducidad por inactividad de la Admón.', correct: false },
            { text: 'Nada, la Admón. puede seguir, pero el plazo para el silencio (o caducidad Art. 25) sigue corriendo.', correct: true },
            { text: 'El procedimiento se anula por vicios formales.', correct: false }
        ],
        explanation: 'La "caducidad por paralización" (Art. 95) es solo "imputable al interesado". Si la culpa es de la Administración, no hay caducidad por esta vía. Simplemente, el plazo máximo para resolver (Art. 25) sigue corriendo y, si se supera, se producirá silencio o caducidad por exceso de plazo.'
    },
    {
        question: '¿Cuál es el único supuesto en el que un silencio administrativo negativo se convierte en positivo?',
        answers: [
            { text: 'Cuando se pide una licencia de obras.', correct: false },
            { text: 'Cuando se interpone un Recurso de Alzada contra un silencio negativo previo (salvo excepciones).', correct: true },
            { text: 'Cuando se interpone un Recurso de Reposición contra un silencio negativo.', correct: false },
            { text: 'En procedimientos de responsabilidad patrimonial.', correct: false }
        ],
        explanation: 'Es la "Singularidad del recurso de alzada" (Art. 24.1). Los apuntes lo explican: si pides algo (silencio negativo) e interpones alzada (y hay silencio otra vez), ese segundo silencio "es positivo o estimatorio".'
    },
    {
        question: '¿Cuál de estos SÍ es un límite a la "terminación convencional" (Art. 86)?',
        answers: [
            { text: 'No se puede usar si el interesado no está de acuerdo.', correct: false },
            { text: 'No se puede usar si la Administración no está de acuerdo.', correct: false },
            { text: 'No se puede usar en materias reservadas a la Ley o sobre potestades regladas.', correct: true },
            { text: 'No se puede usar en procedimientos iniciados de oficio.', correct: false }
        ],
        explanation: 'Los apuntes listan los límites: "No cabe cuando se trate de materias reservadas a la ley", "No cabe cuando se trate de una potestad reglada" (solo discrecionales), y no puede infringir el interés público o la igualdad.'
    },
    {
        question: '¿Cuál es la diferencia entre "alegaciones" (Art. 76) y "trámite de audiencia" (Art. 82)?',
        answers: [
            { text: 'Las alegaciones se presentan al inicio (junto a la solicitud) y la audiencia es al final.', correct: false },
            { text: 'Las alegaciones son escritas y la audiencia es verbal.', correct: false },
            { text: 'Las alegaciones se pueden presentar en cualquier momento; la audiencia es un trámite específico al final de la instrucción.', correct: true },
            { text: 'Las alegaciones son para el interesado; la audiencia para el público general.', correct: false }
        ],
        explanation: 'Las "alegaciones" se pueden presentar "en cualquier momento del procedimiento anterior al trámite de audiencia" (Art. 76). El "trámite de audiencia" (Art. 82) es un trámite específico y final, "inmediatamente antes de redactar la propuesta de resolución".'
    },
    {
        question: '¿Cuándo un "defecto de forma" (vicio formal) SÍ invalida el acto (anulabilidad)?',
        answers: [
            { text: 'Cuando causa "indefensión" al interesado.', correct: true },
            { text: 'Cuando el acto se dicta fuera de plazo.', correct: false },
            { text: 'Cuando hay un error material en una suma.', correct: false },
            { text: 'Siempre, todo defecto de forma invalida el acto.', correct: false }
        ],
        explanation: 'La regla general es que los defectos de forma son irregularidades no invalidantes. La excepción (Art. 48.2), que los convierte en anulables, es "cuando el acto carezca de los requisitos formales indispensables... o dé lugar a la indefensión de los interesados".'
    },
    {
        question: 'Si un procedimiento se paraliza 4 meses por culpa del interesado y la Admón. lo declara caducado (Art. 95), ¿puede el interesado volver a pedirlo?',
        answers: [
            { text: 'No, el derecho ha prescrito.', correct: false },
            { text: 'Sí, la caducidad por esta causa no impide iniciar un nuevo procedimiento si el derecho no ha prescrito.', correct: true },
            { text: 'No, la caducidad es una forma de terminación definitiva.', correct: false },
            { text: 'Sí, pero solo si paga una sanción por la paralización.', correct: false }
        ],
        explanation: 'Los apuntes son claros sobre los efectos de la caducidad del Art. 95: "la caducidad de un procedimiento no impide que el particular pueda ejercitar nuevamente su derecho en tanto este no haya prescrito".'
    },
    {
        question: '¿En cuál de estas situaciones la Administración NO tiene obligación de resolver expresamente?',
        answers: [
            { text: 'Procedimientos con silencio positivo.', correct: false },
            { text: 'Procedimientos con silencio negativo.', correct: false },
            { text: 'Procedimientos iniciados de oficio que caducan.', correct: false },
            { text: 'En la terminación convencional (se firma un acuerdo).', correct: true }
        ],
        explanation: 'En los silencios (positivo y negativo) la Admón. "no la exime... de su obligación de resolver". En la caducidad, debe "dictar resolución" declarándola. En el desistimiento/renuncia, debe "aceptar". En la "terminación convencional" (Art. 86), se sustituye la resolución por un "acuerdo bilateral".'
    },
    {
        question: '¿Qué es una "petición razonada" (Art. 61)?',
        answers: [
            { text: 'Una solicitud de un interesado con muchos argumentos.', correct: false },
            { text: 'Una denuncia anónima.', correct: false },
            { text: 'Una propuesta de iniciación de oficio que un órgano hace a otro (que es el competente).', correct: true },
            { text: 'La resolución final del procedimiento.', correct: false }
        ],
        explanation: 'Es una de las formas de inicio "de oficio". Los apuntes (Art. 61) la definen como la que formula "cualquier órgano administrativo... que no tiene competencia para iniciar el procedimiento" al órgano que sí la tiene.'
    },
    {
        question: '¿Cuál es la diferencia entre "renuncia" (Art. 94) y "caducidad" (Art. 95)?',
        answers: [
            { text: 'La renuncia es un acto unilateral del interesado; la caducidad es declarada por la Admón. por inactividad.', correct: true },
            { text: 'La renuncia es al derecho; la caducidad es al procedimiento (FALSO, la caducidad del 25 es al derecho de sancionar).', correct: false },
            { text: 'La renuncia es de la Admón.; la caducidad del interesado.', correct: false },
            { text: 'No hay diferencia, ambas extinguen el derecho.', correct: false }
        ],
        explanation: 'La "renuncia" (Art. 94) es un acto voluntario del interesado ("abandono... del derecho"). La "caducidad" (Art. 95) es una consecuencia declarada por la Administración ("Declaración expresa y archivo") debida a la "inactividad del interesado" tras un requerimiento.'
    },
    {
        question: 'Según el Art. 88 LPAC, ¿puede una resolución ser "incongruente"?',
        answers: [
            { text: 'Sí, puede resolver sobre cosas no pedidas (si están conexas y se da audiencia previa).', correct: true },
            { text: 'No, debe limitarse estrictamente a lo pedido por el interesado.', correct: false },
            { text: 'Sí, puede agravar la situación del interesado si lo motiva.', correct: false },
            { text: 'No, la incongruencia es causa de nulidad de pleno derecho.', correct: false }
        ],
        explanation: 'La congruencia (Art. 88) es flexible. Debe resolver lo pedido, pero los apuntes (Art. 88.1) añaden que "puede pronunciarse también sobre otras cuestiones no planteadas... Sólo cuando se trate de cuestiones conexas... [y] debe informar al interesado... y darle la oportunidad de formular nuevas alegaciones".'
    },
    {
        question: '¿Cuál es la principal diferencia entre el silencio en procedimientos iniciados de oficio y a solicitud de parte?',
        answers: [
            { text: 'En los de oficio la regla es la caducidad (si son desfavorables); en los de solicitud la regla es el silencio positivo.', correct: true },
            { text: 'En los de oficio siempre es silencio negativo; en los de solicitud siempre es positivo.', correct: false },
            { text: 'En los de oficio el plazo es de 3 meses; en los de solicitud es de 6 meses.', correct: false },
            { text: 'No hay diferencia, en ambos la regla es el silencio positivo.', correct: false }
        ],
        explanation: 'Son regímenes opuestos. En "iniciados a solicitud" (Art. 24), la "Norma general: Silencio positivo". En "iniciados de oficio" (Art. 25), si son desfavorables/sancionadores, "se producirá la caducidad"; y si son favorables, es silencio negativo.'
    },
    {
        question: '¿Cuál de estos SÍ es un caso de Silencio Negativo en procedimientos iniciados a solicitud del interesado?',
        answers: [
            { text: 'Una solicitud de licencia urbanística (regla general).', correct: false },
            { text: 'Una solicitud de beca de estudios.', correct: false },
            { text: 'Una solicitud de acceso a un servicio público (ej. plaza en guardería).', correct: false },
            { text: 'Una impugnación (recurso) contra un acto previo.', correct: true }
        ],
        explanation: 'Los apuntes listan las excepciones (Art. 24.1) a la regla general del silencio positivo. Una de ellas es: "5. Acciones impugnatorias: Recursos administrativos, revisión de oficio...". (Salvo la excepción de la alzada contra silencio).'
    }
];
// --- FIN BANCO TEMA 6 ---

//---------------------------------------------------
//--- BANCO DE PREGUNTAS: TEMA 7
//---------------------------------------------------

questions_easy['tema7'] = [
    {
        question: '¿Qué recurso administrativo se interpone contra actos que NO ponen fin a la vía administrativa?',
        answers: [
            { text: 'Recurso de Reposición.', correct: false },
            { text: 'Recurso Extraordinario de Revisión.', correct: false },
            { text: 'Recurso de Alzada.', correct: true },
            { text: 'Declaración de Lesividad.', correct: false }
        ],
        explanation: 'El Recurso de Alzada (Art. 121.1 LPAC) es el recurso jerárquico que se interpone contra actos que "NO ponen fin a la vía administrativa". Es obligatorio (preceptivo) para poder acudir después a la vía judicial.'
    },
    {
        question: '¿Qué recurso administrativo se puede interponer (potestativamente) contra actos que SÍ ponen fin a la vía administrativa?',
        answers: [
            { text: 'Recurso de Reposición.', correct: true },
            { text: 'Recurso de Alzada.', correct: false },
            { text: 'Revisión de Oficio.', correct: false },
            { text: 'Recurso de Amparo.', correct: false }
        ],
        explanation: 'El Recurso de Reposición (Art. 123.1 LPAC) es el que "Se interpone contra actos que ponen fin a la vía administrativa". Es "potestativo" porque el interesado puede optar por ponerlo o ir directamente a la vía contencioso-administrativa.'
    },
    {
        question: '¿Quién es el órgano competente para resolver un RECURSO DE ALZADA?',
        answers: [
            { text: 'El mismo órgano que dictó el acto.', correct: false },
            { text: 'El superior jerárquico del órgano que dictó el acto.', correct: true },
            { text: 'El Consejo de Estado.', correct: false },
            { text: 'Un Juez de lo contencioso-administrativo.', correct: false }
        ],
        explanation: 'Al ser un recurso jerárquico, los apuntes indican (Art. 121.2) que "Resuelve el recurso de alzada el superior jerárquico del órgano que dictó el acto impugnado", ya que la decisión se "alza" o eleva.'
    },
    {
        question: '¿Quién es el órgano competente para resolver un RECURSO DE REPOSICIÓN?',
        answers: [
            { text: 'El superior jerárquico.', correct: false },
            { text: 'El Consejo de Estado.', correct: false },
            { text: 'Un Juez de lo contencioso-administrativo.', correct: false },
            { text: 'El mismo órgano que dictó el acto impugnado.', correct: true }
        ],
        explanation: 'Al ser un recurso "no jerárquico", los apuntes (Art. 123.1) señalan que "Compete resolver el recurso de reposición al mismo órgano que dicto el acto impugnado", pidiéndole que "reconsidere" su propia decisión.'
    },
    {
        question: '¿Cuál es el plazo para interponer un Recurso de Alzada contra un acto EXPRESO?',
        answers: [
            { text: '1 mes.', correct: true },
            { text: '15 días.', correct: false },
            { text: '3 meses.', correct: false },
            { text: 'En cualquier momento.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 122.1) establecen que el plazo de interposición es de "1 mes desde la notificación si hay resolución expresa". Si se pasa el plazo, el acto se vuelve firme.'
    },
    {
        question: '¿Cuál es el plazo para interponer un Recurso de Alzada contra un acto PRESUNTO (silencio)?',
        answers: [
            { text: '1 mes.', correct: false },
            { text: '10 días.', correct: false },
            { text: 'En cualquier momento.', correct: true },
            { text: 'No se puede recurrir un acto presunto.', correct: false }
        ],
        explanation: 'Contra la resolución presunta (silencio), los apuntes (Art. 122.1) indican que "podrán interponer el recurso de alzada en cualquier momento desde el dia siguiente que se produzca el silencio administrativo".'
    },
    {
        question: '¿Cuál es el plazo MÁXIMO que tiene la Administración para resolver un RECURSO DE ALZADA?',
        answers: [
            { text: '1 mes.', correct: false },
            { text: '3 meses.', correct: true },
            { text: '6 meses.', correct: false },
            { text: '10 días.', correct: false }
        ],
        explanation: 'El órgano competente (el superior jerárquico) "tiene que dictar una resolución expresa y notificarla en el plazo máximo de 3 meses" (Art. 121.2).'
    },
    {
        question: '¿Cuál es el plazo MÁXIMO que tiene la Administración para resolver un RECURSO DE REPOSICIÓN?',
        answers: [
            { text: '10 días.', correct: false },
            { text: '3 meses.', correct: false },
            { text: '6 meses.', correct: false },
            { text: '1 mes.', correct: true }
        ],
        explanation: 'El órgano competente (el mismo que dictó el acto) "tiene que dictar una resolución expresa y notificarla en el plazo máximo de 1 mes" (Art. 124.2).'
    },
    {
        question: 'Si la Administración no contesta a un RECURSO DE REPOSICIÓN en el plazo de 1 mes, el silencio es...',
        answers: [
            { text: 'Negativo (desestimatorio).', correct: true },
            { text: 'Positivo (estimatorio).', correct: false },
            { text: 'Caducidad del procedimiento.', correct: false },
            { text: 'Nulidad del acto.', correct: false }
        ],
        explanation: 'En el recurso de reposición, el silencio es siempre desestimatorio. Los apuntes (Art. 124.2) indican que "Una vez transcurrido ese plazo... el silencio es negativo o desestimatorio del recurso".'
    },
    {
        question: '¿Qué recurso es "preceptivo" (obligatorio) interponer antes de acudir a la vía judicial?',
        answers: [
            { text: 'El de Reposición.', correct: false },
            { text: 'El Extraordinario de Revisión.', correct: false },
            { text: 'El de Alzada (contra actos que no agotan la vía).', correct: true },
            { text: 'Ninguno, siempre se puede ir al juez.', correct: false }
        ],
        explanation: 'El Recurso de Alzada es "preceptiva para el interesado, antes de acudir a la jurisdicción contencioso-administrativa", ya que esta jurisdicción "sólo se pueden impugnar los actos que ponen fin a la vía administrativa".'
    },
    {
        question: '¿Qué recurso es "potestativo" (opcional) antes de acudir a la vía judicial?',
        answers: [
            { text: 'El de Alzada.', correct: false },
            { text: 'El de Reposición (contra actos que agotan la vía).', correct: true },
            { text: 'Ambos son potestativos.', correct: false },
            { text: 'Ninguno es potestativo, ambos son obligatorios.', correct: false }
        ],
        explanation: 'El Recurso de Reposición (Art. 123) es "potestativo". Los apuntes indican que "el particular podrá optar por presentar el recurso... o acudir directamente a la vía contencioso administrativa".'
    },
    {
        question: '¿Para qué sirve la "Revisión de Oficio" (Art. 106)?',
        answers: [
            { text: 'Para anular actos anulables.', correct: false },
            { text: 'Para interponer un recurso de alzada.', correct: false },
            { text: 'Para recurrir actos de trámite.', correct: false },
            { text: 'Para que la Administración declare la NULIDAD de actos firmes.', correct: true }
        ],
        explanation: 'Es el mecanismo más potente. Los apuntes (Art. 106) indican que su objeto es "la declaración de nulidad de actos definitivos... que hayan devenido firmes" y que adolezcan de vicios de "nulidad de pleno derecho".'
    },
    {
        question: '¿Cuál es el plazo para iniciar una "Revisión de Oficio" por nulidad?',
        answers: [
            { text: '1 mes.', correct: false },
            { text: '4 años.', correct: false },
            { text: '"En cualquier momento" (es imprescriptible).', correct: true },
            { text: '6 meses.', correct: false }
        ],
        explanation: 'Debido a la gravedad del vicio (nulidad), "no existe plazo para iniciar el procedimiento". Los apuntes (Art. 106) dicen que puede iniciarse "en cualquier momento", ya que la nulidad es "imprescriptible".'
    },
    {
        question: '¿Para qué sirve la "Declaración de Lesividad" (Art. 107)?',
        answers: [
            { text: 'Para anular actos favorables para la Admón. que son ANULABLES.', correct: true },
            { text: 'Para anular actos desfavorables nulos.', correct: false },
            { text: 'Para anular actos favorables que son NULOS.', correct: false },
            { text: 'Para anular reglamentos.', correct: false }
        ],
        explanation: 'Es el mecanismo de la Administración contra sus propios actos favorables viciados. Los apuntes (Art. 107) la definen como el mecanismo para "promover la anulación judicial de un acto administrativo favorable... y adolezca de vicios de anulabilidad".'
    },
    {
        question: '¿Cuál es el plazo para iniciar una "Declaración de Lesividad"?',
        answers: [
            { text: 'En cualquier momento.', correct: false },
            { text: '1 mes.', correct: false },
            { text: '4 años (desde que se dictó el acto).', correct: true },
            { text: '6 meses.', correct: false }
        ],
        explanation: 'A diferencia de la Revisión de Oficio, esta acción caduca. Los apuntes (Art. 107) señalan que "La declaración de lesividad deberá producirse en el plazo máximo de cuatro años desde que el acto fue dictado".'
    },
    {
        question: 'El "Recurso Extraordinario de Revisión" (Art. 125) se usa contra actos...',
        answers: [
            { text: 'Que no son firmes.', correct: false },
            { text: 'De trámite.', correct: false },
            { text: 'Que son reglamentos.', correct: false },
            { text: 'Que son firmes (en vía administrativa).', correct: true }
        ],
        explanation: 'Este recurso (Art. 113) es "extraordinario" precisamente porque se interpone "contra actos administrativos que ya son firmes, y no se pueden impugnar mediante recursos ordinarios".'
    },
    {
        question: '¿Cuál de estos NO es un recurso ordinario?',
        answers: [
            { text: 'El Recurso Extraordinario de Revisión.', correct: true },
            { text: 'El Recurso de Alzada.', correct: false },
            { text: 'El Recurso de Reposición.', correct: false },
            { text: 'Todos son ordinarios.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 113) clasifican los recursos. Los "ordinarios" son Alzada y Reposición. El de "Revisión" es el "recurso extraordinario".'
    },
    {
        question: '¿En qué se debe basar un recurso ordinario (alzada, reposición)?',
        answers: [
            { text: 'Solo en un error de hecho.', correct: false },
            { text: 'Solo en que han aparecido nuevos documentos.', correct: false },
            { text: 'En cualquier vulneración del ordenamiento jurídico.', correct: true },
            { text: 'Solo en que el acto es nulo de pleno derecho.', correct: false }
        ],
        explanation: 'Los apuntes indican que tanto la Alzada (Art. 121) como la Reposición (Art. 123) son "ordinarios", por lo que "se puede fundamentar en cualquier vulneración del ordenamiento jurídico".'
    },
    {
        question: '¿En qué se debe basar un recurso extraordinario de revisión?',
        answers: [
            { text: 'En cualquier vulneración de la ley.', correct: false },
            { text: 'Solo en las causas tasadas por la ley (error de hecho, falsedad, etc.).', correct: true },
            { text: 'En que el acto es desfavorable.', correct: false },
            { text: 'En que el acto no agota la vía administrativa.', correct: false }
        ],
        explanation: 'Es "extraordinario" (Art. 125) porque "la impugnación únicamente se puede fundamentar en las causas o circunstancias expresamente tipificadas en la ley" (error de hecho, documentos falsos, etc.).'
    },
    {
        question: '¿Cuál de estas SÍ es una causa del recurso extraordinario de revisión?',
        answers: [
            { text: 'Incompetencia jerárquica.', correct: false },
            { text: 'Error de hecho.', correct: true },
            { text: 'Desviación de poder.', correct: false },
            { text: 'Silencio administrativo.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 125.1) listan cuatro causas tasadas, siendo la primera: "a) Que al dictarlos se hubiera incurrido en error de hecho".'
    },
    {
        question: '¿Cuál es el plazo para recurrir por "error de hecho" en un recurso extraordinario de revisión?',
        answers: [
            { text: '1 mes.', correct: false },
            { text: '3 meses.', correct: false },
            { text: '6 meses.', correct: false },
            { text: '4 años.', correct: true }
        ],
        explanation: 'Los apuntes (Art. 125.1.a) especifican que para la causa de "error de hecho", el plazo de interposición es de "4 años" desde que se dictó el acto.'
    },
    {
        question: '¿Cuál es el plazo para recurrir en revisión si "aparecen documentos esenciales"?',
        answers: [
            { text: '3 meses (desde que se conocen los documentos).', correct: true },
            { text: '4 años.', correct: false },
            { text: '1 mes.', correct: false },
            { text: 'En cualquier momento.', correct: false }
        ],
        explanation: 'Para esta causa (Art. 125.1.b), los apuntes indican un "plazo de interposición 3 meses" (a contar desde el descubrimiento de los documentos).'
    },
    {
        question: '¿Quién resuelve el recurso extraordinario de revisión?',
        answers: [
            { text: 'El superior jerárquico.', correct: false },
            { text: 'El Consejo de Estado.', correct: false },
            { text: 'El mismo órgano que dictó el acto impugnado.', correct: true },
            { text: 'Un Juez.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 125.1) indican que "Compete resolver el recurso extraordinario de revisión, al mismo órgano que dictó el acto impugnado".'
    },
    {
        question: '¿Se puede iniciar la "Revisión de Oficio" (Art. 106) de un REGLAMENTO?',
        answers: [
            { text: 'Sí, los apuntes lo mencionan expresamente.', correct: true },
            { text: 'No, la revisión de oficio es solo para actos administrativos.', correct: false },
            { text: 'Solo si el reglamento es anulable.', correct: false },
            { text: 'Solo si lo pide un Juez.', correct: false }
        ],
        explanation: 'Sí. El Art. 106.2 (citado en los apuntes) se refiere a la nulidad de "las disposiciones administrativas", que es el término técnico para los reglamentos.'
    },
    {
        question: 'Un ciudadano detecta que un REGLAMENTO es nulo. ¿Puede pedir a la Administración que inicie la "Revisión de Oficio" de ese reglamento?',
        answers: [
            { text: 'Sí, puede hacerlo en cualquier momento.', correct: false },
            { text: 'No, la revisión de oficio de REGLAMENTOS solo puede instarse "de oficio" por la Administración.', correct: true },
            { text: 'Sí, pero solo en el plazo de 4 años.', correct: false },
            { text: 'No, los reglamentos no se pueden revisar.', correct: false }
        ],
        explanation: 'Los apuntes distinguen: la revisión de *actos* puede ser a instancia de parte. Pero "de reglamentos no es posible [a instancia de parte], pues su nulidad solo puede instarse de oficio".'
    },
    {
        question: 'En el procedimiento de "Revisión de Oficio", el dictamen del Consejo de Estado es...',
        answers: [
            { text: 'Preceptivo pero no vinculante.', correct: false },
            { text: 'Facultativo (opcional).', correct: false },
            { text: 'No vinculante y facultativo.', correct: false },
            { text: 'Preceptivo y vinculante.', correct: true }
        ],
        explanation: 'Los apuntes (Art. 106.2) señalan la necesidad de "previo dictamen favorable del Consejo de Estado". Aclaran que "no solo es preceptivo, sino que además es vinculante", lo que significa que si es desfavorable, la Admón. "no podría declarar nulo el acto".'
    },
    {
        question: 'En el "Recurso Extraordinario de Revisión", el dictamen del Consejo de Estado es...',
        answers: [
            { text: 'Preceptivo y vinculante.', correct: false },
            { text: 'Preceptivo pero no vinculante.', correct: true },
            { text: 'Facultativo (opcional).', correct: false },
            { text: 'No vinculante y facultativo.', correct: false }
        ],
        explanation: 'A diferencia de la Revisión de Oficio, los apuntes (Art. 125) indican que "Es preceptivo solicitar dictamen del Consejo de Estado... El dictamen es preceptivo pero no es vinculante".'
    },
    {
        question: '¿Cuál es el plazo para resolver una "Revisión de Oficio"?',
        answers: [
            { text: '6 meses.', correct: true },
            { text: '3 meses.', correct: false },
            { text: '1 mes.', correct: false },
            { text: 'No tiene plazo.', correct: false }
        ],
        explanation: 'Los apuntes indican que "El plazo de resolución presunta es de seis meses".'
    },
    {
        question: '¿Cuál es el plazo para resolver un "Recurso Extraordinario de Revisión"?',
        answers: [
            { text: '6 meses.', correct: false },
            { text: '3 meses.', correct: true },
            { text: '1 mes.', correct: false },
            { text: 'No tiene plazo.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 126.3) establecen que la resolución "tiene que ser expresa, y dictarse y notificarse en el plazo máximo de 3 meses".'
    },
    {
        question: 'Si pides una "Revisión de Oficio" y la Admón. no contesta en 6 meses, el silencio es...',
        answers: [
            { text: 'Positivo (se anula el acto).', correct: false },
            { text: 'Caducidad del procedimiento.', correct: false },
            { text: 'Negativo (desestimatorio).', correct: true },
            { text: 'Depende de la causa alegada.', correct: false }
        ],
        explanation: 'El silencio es desestimatorio. Los apuntes dicen: "El plazo de resolución presunta es de seis meses, que será desestimatoria -silencio administrativo negativo- cuando el procedimiento haya sido iniciado por el interesado".'
    },
    {
        question: 'Si pones un "Recurso Extraordinario de Revisión" y la Admón. no contesta en 3 meses, el silencio es...',
        answers: [
            { text: 'Positivo (se anula el acto).', correct: false },
            { text: 'Caducidad del procedimiento.', correct: false },
            { text: 'Depende de la causa alegada.', correct: false },
            { text: 'Negativo (desestimatorio).', correct: true }
        ],
        explanation: 'Los apuntes (Art. 126.3) indican que "transcurrido ese plazo, el recurso se entiende desestimado por silencio administrativo".'
    },
    {
        question: '¿Quién inicia la "Declaración de Lesividad"?',
        answers: [
            { text: 'El interesado afectado.', correct: false },
            { text: 'Solo la Administración, de oficio.', correct: true },
            { text: 'El Consejo de Estado.', correct: false },
            { text: 'Cualquier ciudadano.', correct: false }
        ],
        explanation: 'A diferencia de la Revisión de Oficio de actos, los apuntes (Art. 107) son claros: "El procedimiento solo puede iniciarse de oficio. No cabe que un particular ejerza una acción... dirigida a este objeto".'
    },
    {
        question: '¿Qué pasa después de que la Administración dicte la "Declaración de Lesividad"?',
        answers: [
            { text: 'La Administración debe interponer un recurso contencioso-administrativo (ir a juicio).', correct: true },
            { text: 'El acto queda anulado automáticamente.', correct: false },
            { text: 'El interesado debe interponer un recurso de alzada.', correct: false },
            { text: 'Se archiva el procedimiento.', correct: false }
        ],
        explanation: 'La declaración "habilita a la Administración a interponer un recurso contencioso-administrativo contra el acto que pretende anular". Es la propia Administración la que demanda ante un juez para anular su propio acto favorable.'
    },
    {
        question: '¿Qué plazo tiene la Admón. para resolver el procedimiento de Lesividad?',
        answers: [
            { text: '4 años.', correct: false },
            { text: '3 meses.', correct: false },
            { text: '6 meses (si no, caduca).', correct: true },
            { text: 'No tiene plazo.', correct: false }
        ],
        explanation: 'Los 4 años son para INICIARLO. Una vez iniciado, "El procedimiento tiene una duración máxima de seis meses, que de superarse provocarían caducidad".'
    },
    {
        question: '¿Quién tiene "legitimación" para poner un recurso administrativo?',
        answers: [
            { text: 'Cualquier ciudadano, aunque no le afecte.', correct: false },
            { text: 'Solo la Administración.', correct: false },
            { text: 'Solo el órgano que dictó el acto.', correct: false },
            { text: 'Quien ostente un derecho o interés legítimo.', correct: true }
        ],
        explanation: 'No cualquiera puede recurrir. Los apuntes (Art. 112) indican que "La legitimación para recurrir... se reconoce a cuantos ostenten un derecho o interés legítimo".'
    }
];

questions_medium['tema7'] = [
    {
        question: '¿Cuál es la diferencia fundamental entre el Recurso de Alzada y el de Reposición?',
        answers: [
            { text: 'Alzada es para actos nulos y Reposición para anulables.', correct: false },
            { text: 'Alzada (no agota vía, resuelve superior) vs Reposición (agota vía, resuelve mismo órgano).', correct: true },
            { text: 'Alzada tiene 1 mes de plazo para resolver y Reposición 3 meses.', correct: false },
            { text: 'Alzada es potestativo y Reposición es preceptivo.', correct: false }
        ],
        explanation: 'Las dos grandes diferencias son: 1) Objeto: Alzada contra actos que NO agotan vía; Reposición contra actos que SÍ agotan. 2) Órgano: Alzada resuelve el SUPERIOR; Reposición resuelve el MISMO órgano.'
    },
    {
        question: '¿Cuál es la diferencia fundamental entre "Revisión de Oficio" (Art. 106) y "Declaración de Lesividad" (Art. 107)?',
        answers: [
            { text: 'Revisión (Nulidad, actos firmes) vs Lesividad (Anulabilidad, actos favorables).', correct: true },
            { text: 'Revisión (Anulabilidad) vs Lesividad (Nulidad).', correct: false },
            { text: 'Revisión (plazo 4 años) vs Lesividad (imprescriptible).', correct: false },
            { text: 'Revisión (la inicia el interesado) vs Lesividad (la inicia la Admón.).', correct: false }
        ],
        explanation: 'Son mecanismos opuestos. La Revisión de Oficio (Art. 106) es para vicios de NULIDAD (los más graves). La Declaración de Lesividad (Art. 107) es para vicios de ANULABILIDAD (más leves) pero solo en actos FAVORABLES que la Admón. ya no puede revocar.'
    },
    {
        question: '¿Cuál es la diferencia clave entre el dictamen del C. de Estado en la "Revisión de Oficio" y en el "Recurso Extraordinario de Revisión"?',
        answers: [
            { text: 'En ambos es vinculante.', correct: false },
            { text: 'En ambos es no vinculante.', correct: false },
            { text: 'Es vinculante en el Extraordinario y no vinculante en el de Oficio.', correct: false },
            { text: 'Es vinculante en el de Oficio y no vinculante en el Extraordinario.', correct: true }
        ],
        explanation: 'En la "Revisión de Oficio" (Art. 106) el dictamen es "preceptivo y vinculante" (si dice no, la Admón. no puede anular). En el "Recurso Extraordinario de Revisión" (Art. 125) es "preceptivo pero no es vinculante" (la Admón. puede decidir anular aunque el dictamen sea contrario).'
    },
    {
        question: '¿Qué plazo de interposición es diferente entre el Recurso de Alzada y el de Reposición?',
        answers: [
            { text: 'El plazo para actos expresos (1 mes) es el mismo.', correct: false },
            { text: 'El plazo para actos presuntos (en cualquier momento) es el mismo.', correct: false },
            { text: 'El plazo de RESOLUCIÓN (3 meses en Alzada vs 1 mes en Reposición).', correct: true },
            { text: 'Ambos recursos tienen exactamente los mismos plazos en todo.', correct: false }
        ],
        explanation: 'Los plazos de *interposición* son idénticos (1 mes expreso, "en cualquier momento" presunto). La gran diferencia de plazos es la *resolución*: la Admón. tiene "3 meses" para resolver la Alzada y solo "1 mes" para resolver la Reposición.'
    },
    {
        question: '¿Cuál es la "singularidad del recurso de alzada" respecto al silencio administrativo (mencionada en Tema 6)?',
        answers: [
            { text: 'Que siempre tiene silencio negativo, sin excepción.', correct: false },
            { text: 'Que si impugna un silencio negativo previo, el silencio de la alzada es POSITIVO.', correct: true },
            { text: 'Que el plazo para entender el silencio es de 6 meses.', correct: false },
            { text: 'Que produce la caducidad del procedimiento.', correct: false }
        ],
        explanation: 'Es la famosa "doble negación" (Art. 24.1 LPAC). Los apuntes del Tema 6 lo aclaran: "Silencio negativo + silencio negativo = silencio positivo". Si pides algo (silencio negativo) y recurres en alzada (y hay silencio otra vez), la ley entiende que te han dado la razón (silencio positivo), salvo en las excepciones del 24.1.'
    },
    {
        question: '¿Cuál es la regla GENERAL del silencio en el Recurso de Alzada (según Tema 7)?',
        answers: [
            { text: 'Desestimatorio (negativo).', correct: true },
            { text: 'Estimatorio (positivo).', correct: false },
            { text: 'Caducidad.', correct: false },
            { text: 'No hay silencio, debe resolver siempre.', correct: false }
        ],
        explanation: 'La "singularidad del doble silencio" es la excepción. La regla general, como apuntan los apuntes del Tema 7 (Art. 121.2), es que "Transcurrido ese plazo [3 meses], el recurso puede entenderse desestimado por silencio negativo".'
    },
    {
        question: 'Si interpongo un Recurso de Reposición (potestativo), ¿puedo ir a la vez al juzgado (contencioso-administrativo)?',
        answers: [
            { text: 'Sí, la vía judicial está siempre abierta.', correct: false },
            { text: 'No, la interposición de la reposición cierra la vía judicial hasta que se resuelva.', correct: true },
            { text: 'Sí, pero solo si el acto es nulo de pleno derecho.', correct: false },
            { text: 'Solo si se pide la suspensión del acto.', correct: false }
        ],
        explanation: 'Interponerlo tiene una consecuencia. Los apuntes (Art. 123.2) avisan: "Si el interesado opta por presentar el recurso de reposición no podrá interponer el contencioso- administrativo hasta que produzca resolución expresa o presunta".'
    },
    {
        question: '¿Qué plazo tengo para ir al juzgado si me desestiman la REPOSICIÓN por silencio (pasa 1 mes)?',
        answers: [
            { text: '2 meses.', correct: false },
            { text: 'No puedo ir, el acto es firme.', correct: false },
            { text: '6 meses.', correct: true },
            { text: '1 mes.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 46.1 LJCA) indican que "El plazo para interponer el recurso contencioso-administrativo contra la resolución del recurso por silencio es de 6 meses".'
    },
    {
        question: '¿Qué plazo tengo para ir al juzgado si me desestiman la ALZADA por silencio (pasan 3 meses)?',
        answers: [
            { text: '2 meses.', correct: false },
            { text: '6 meses.', correct: true },
            { text: '3 meses.', correct: false },
            { text: 'En cualquier momento.', correct: false }
        ],
        explanation: 'Igual que en la reposición, el plazo para recurrir judicialmente un silencio negativo es de 6 meses (Art. 46.1 LJCA), como indican los apuntes del Tema 7.'
    },
    {
        question: '¿Qué plazo tengo para ir al juzgado si me desestiman la ALZADA con una resolución EXPRESA?',
        answers: [
            { text: '2 meses.', correct: true },
            { text: '1 mes.', correct: false },
            { text: '6 meses.', correct: false },
            { text: '3 meses.', correct: false }
        ],
        explanation: 'El plazo cambia si hay acto expreso. Los apuntes (Art. 46.1 LJCA) lo dicen: "El recurso contencioso debe interponerse en el plazo de 2 meses, cuando la desestimación de la alzada sea expresa".'
    },
    {
        question: '¿Cuál es la diferencia entre un recurso "ordinario" y uno "extraordinario"?',
        answers: [
            { text: 'Ordinario es para actos expresos; Extraordinario para actos presuntos.', correct: false },
            { text: 'Ordinario lo resuelve la Admón.; Extraordinario lo resuelve el Juez.', correct: false },
            { text: 'Ordinario es para actos no firmes; Extraordinario para actos firmes.', correct: false },
            { text: 'Ordinario (por cualquier vicio) vs Extraordinario (solo por causas tasadas).', correct: true }
        ],
        explanation: 'La diferencia es el motivo de impugnación. Los apuntes (Art. 125) dicen que el Extraordinario "únicamente se puede fundamentar en las causas... tipificadas". El Ordinario (Alzada, Reposición) "se puede fundamentar en cualquier vulneración del ordenamiento".'
    },
    {
        question: 'Un acto "firme" (porque no se recurrió en plazo) puede ser anulado...',
        answers: [
            { text: '...mediante un Recurso de Alzada.', correct: false },
            { text: '...mediante un Recurso de Reposición.', correct: false },
            { text: '...mediante Revisión de Oficio (si es nulo) o Recurso Extraordinario (si hay causas tasadas).', correct: true },
            { text: '...nunca, un acto firme es inatacable.', correct: false }
        ],
        explanation: 'La firmeza cede ante vicios graves o circunstancias excepcionales. Los apuntes indican que la "Revisión de Oficio" (Art. 106) y el "Recurso Extraordinario de Revisión" (Art. 113) son los mecanismos para atacar actos firmes.'
    },
    {
        question: '¿Puede un ciudadano iniciar una "Revisión de Oficio" (Art. 106) a instancia de parte?',
        answers: [
            { text: 'No, la Revisión de Oficio es siempre solo "de oficio".', correct: false },
            { text: 'Sí, pero los apuntes aclaran que solo para ACTOS, no para REGLAMENTOS.', correct: true },
            { text: 'Sí, tanto para actos como para reglamentos.', correct: false },
            { text: 'No, es un recurso judicial.', correct: false }
        ],
        explanation: 'Los apuntes distinguen: "también puede ser iniciado a instancia de parte... [para] declarar la nulidad de actos administrativos". Pero aclara: "de reglamentos no es posible, pues su nulidad solo puede instarse de oficio".'
    },
    {
        question: '¿Qué pasa si el C. de Estado emite un dictamen DESFAVORABLE en una Revisión de Oficio?',
        answers: [
            { text: 'La Administración no podría declarar nulo el acto.', correct: true },
            { text: 'No pasa nada, la Administración puede declararlo nulo igualmente.', correct: false },
            { text: 'El procedimiento caduca.', correct: false },
            { text: 'El interesado puede recurrir el dictamen.', correct: false }
        ],
        explanation: 'El dictamen en la Revisión de Oficio (Art. 106) es "preceptivo y vinculante". Los apuntes aclaran: "si el dictamen fuera desfavorable la Administración no podría declarar nulo el acto".'
    },
    {
        question: '¿Qué pasa si el C. de Estado emite un dictamen DESFAVORABLE en un Recurso Extraordinario de Revisión?',
        answers: [
            { text: 'La Administración no puede declarar la nulidad.', correct: false },
            { text: 'El procedimiento caduca.', correct: false },
            { text: 'El interesado debe ir al juzgado.', correct: false },
            { text: 'La Admón. puede declarar la nulidad igualmente (no es vinculante).', correct: true }
        ],
        explanation: 'A diferencia de la Revisión de Oficio, aquí el dictamen (Art. 125) "es preceptivo pero no es vinculante". La Administración tiene la decisión final, aunque el dictamen sea contrario.'
    },
    {
        question: '¿Para qué tipo de vicio está pensada la Declaración de Lesividad?',
        answers: [
            { text: 'Para vicios de Nulidad de pleno derecho.', correct: false },
            { text: 'Para cualquier vicio, sea de nulidad o anulabilidad.', correct: false },
            { text: 'Para vicios de Anulabilidad (nulidad relativa).', correct: true },
            { text: 'Solo para errores materiales o de hecho.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 107) reservan este mecanismo para vicios menos graves en actos favorables: "promover la anulación judicial de un acto... que adolezca de vicios de anulabilidad".'
    },
    {
        question: '¿Para qué tipo de vicio está pensada la Revisión de Oficio?',
        answers: [
            { text: 'Para vicios de Anulabilidad.', correct: false },
            { text: 'Para vicios de Nulidad de pleno derecho.', correct: true },
            { text: 'Solo para errores materiales.', correct: false },
            { text: 'Para cualquier infracción del ordenamiento.', correct: false }
        ],
        explanation: 'Los apuntes (Art. 106) reservan este mecanismo para los vicios más graves: "el acto o disposición... adolezcan de vicios de nulidad de pleno derecho previstos en el artículo 47.1".'
    },
    {
        question: '¿Qué dos recursos resuelve el "mismo órgano que dictó el acto"?',
        answers: [
            { text: 'Reposición y Extraordinario de Revisión.', correct: true },
            { text: 'Alzada y Reposición.', correct: false },
            { text: 'Alzada y Extraordinario de Revisión.', correct: false },
            { text: 'Alzada y Lesividad.', correct: false }
        ],
        explanation: 'El Recurso de Reposición (Art. 123.1) lo resuelve "el mismo órgano que dicto el acto". El Recurso Extraordinario de Revisión (Art. 125.1) también lo resuelve "al mismo órgano que dictó el acto impugnado".'
    },
    {
        question: '¿Cuál es el único recurso que resuelve el "superior jerárquico"?',
        answers: [
            { text: 'Reposición.', correct: false },
            { text: 'Extraordinario de Revisión.', correct: false },
            { text: 'Revisión de Oficio.', correct: false },
            { text: 'Alzada.', correct: true }
        ],
        explanation: 'El Recurso de Alzada (Art. 121.2) es el único recurso jerárquico, "Resuelve el recurso de alzada el superior jerárquico del órgano que dictó el acto impugnado".'
    },
    {
        question: '¿Cuál es el plazo más largo de interposición del Recurso Extraordinario de Revisión?',
        answers: [
            { text: '1 mes.', correct: false },
            { text: '3 meses.', correct: false },
            { text: '4 años (por error de hecho).', correct: true },
            { text: '6 meses.', correct: false }
        ],
        explanation: 'El plazo varía según la causa. Los apuntes (Art. 125.1) indican que para la causa a) "error de hecho", el plazo es de "4 años". Para las otras (documentos nuevos, falsedad, delito) es de "3 meses".'
    },
    {
        question: '¿Cuál es el plazo más corto de interposición del Recurso Extraordinario de Revisión?',
        answers: [
            { text: '1 mes.', correct: false },
            { text: '3 meses (documentos nuevos, falsedad, delito).', correct: true },
            { text: '4 años (error de hecho).', correct: false },
            { text: '10 días.', correct: false }
        ],
        explanation: 'El plazo varía según la causa. Los apuntes (Art. 125.1) indican que para las causas b), c) y d) (documentos nuevos, falsedad, delito) el plazo es de "3 meses".'
    },
    {
        question: 'Si la Administración no resuelve una Revisión de Oficio iniciada DE OFICIO en 6 meses...',
        answers: [
            { text: 'Caduca el procedimiento.', correct: true },
            { text: 'Se entiende estimada (silencio positivo).', correct: false },
            { text: 'Se entiende desestimada (silencio negativo).', correct: false },
            { text: 'El plazo se prorroga automáticamente.', correct: false }
        ],
        explanation: 'Los apuntes distinguen el silencio según quién inicia: "Si fue iniciado de oficio, se producirá la caducidad".'
    },
    {
        question: 'Si la Administración no resuelve una Revisión de Oficio iniciada A INSTANCIA DE PARTE en 6 meses...',
        answers: [
            { text: 'Caduca el procedimiento.', correct: false },
            { text: 'Se entiende estimada (silencio positivo).', correct: false },
            { text: 'El plazo se prorroga automáticamente.', correct: false },
            { text: 'Se entiende desestimada (silencio negativo).', correct: true }
        ],
        explanation: 'Los apuntes distinguen el silencio según quién inicia: "será desestimatoria -silencio administrativo negativo- cuando el procedimiento haya sido iniciado por el interesado".'
    },
    {
        question: '¿Qué plazo tiene la Admón. para declarar la Lesividad (Art. 107)?',
        answers: [
            { text: '6 meses desde que se dictó el acto.', correct: false },
            { text: 'En cualquier momento.', correct: false },
            { text: '4 años desde que se dictó el acto.', correct: true },
            { text: '1 mes desde que se detectó el vicio.', correct: false }
        ],
        explanation: 'Este es el plazo de caducidad de la acción. Los apuntes (Art. 107) dicen: "La declaración de lesividad deberá producirse en el plazo máximo de cuatro años desde que el acto fue dictado".'
    },
    {
        question: '¿Qué pasa si la Admón. no resuelve el procedimiento de Lesividad en el plazo de 6 meses?',
        answers: [
            { text: 'Se entiende estimada (silencio positivo).', correct: false },
            { text: 'Se produce la caducidad del procedimiento.', correct: true },
            { text: 'Se entiende desestimada (silencio negativo).', correct: false },
            { text: 'El plazo se prorroga 6 meses más.', correct: false }
        ],
        explanation: 'El plazo para iniciar es de 4 años, pero una vez iniciado, "El procedimiento tiene una duración máxima de seis meses, que de superarse provocarían caducidad".'
    },
    {
        question: '¿Se puede interponer un Recurso de Alzada contra la resolución de una Reposición?',
        answers: [
            { text: 'No, la reposición agota la vía administrativa.', correct: true },
            { text: 'Sí, siempre.', correct: false },
            { text: 'Solo si la reposición fue desestimada.', correct: false },
            { text: 'Solo si el acto original era nulo.', correct: false }
        ],
        explanation: 'No. El Recurso de Reposición (Art. 123) se interpone contra actos que "ponen fin a la vía administrativa". Por tanto, su resolución (expresa o presunta) también agota la vía, y no cabe Alzada (que es para actos que NO la agotan).'
    },
    {
        question: '¿Se puede interponer un Recurso de Reposición contra la resolución de una Alzada?',
        answers: [
            { text: 'Sí, siempre.', correct: false },
            { text: 'Solo si la alzada fue desestimada.', correct: false },
            { text: 'Solo si el acto original era nulo.', correct: false },
            { text: 'No, la alzada agota la vía administrativa.', correct: true }
        ],
        explanation: 'No. El Recurso de Alzada (Art. 121) se interpone contra actos que "NO ponen fin a la vía administrativa". Su resolución (dictada por el superior) SÍ pone fin a la vía, por lo que no cabe Reposición contra ella (solo cabría contencioso o, en su caso, revisión).'
    },
    {
        question: '¿Qué recurso NO es "preceptivo" (obligatorio) para ir al contencioso?',
        answers: [
            { text: 'El de Alzada.', correct: false },
            { text: 'El de Revisión de Oficio.', correct: false },
            { text: 'El de Reposición (es potestativo).', correct: true },
            { text: 'El Extraordinario de Revisión.', correct: false }
        ],
        explanation: 'El Recurso de Reposición (Art. 123) es "potestativo". Los apuntes indican que "el particular podrá optar por presentar el recurso... o acudir directamente a la vía contencioso administrativa". El de Alzada sí es preceptivo.'
    },
    {
        question: '¿Por qué la "revisión de oficio" es un mecanismo "excepcional"?',
        answers: [
            { text: 'Porque solo la pueden usar los Ministros.', correct: false },
            { text: 'Porque rompe la firmeza de los actos y la seguridad jurídica.', correct: true },
            { text: 'Porque requiere dictamen no vinculante.', correct: false },
            { text: 'Porque su plazo de resolución es de 6 meses.', correct: false }
        ],
        explanation: 'El Tribunal Supremo (citado en los apuntes) dice que "la finalidad del procedimiento de revisión de oficio es depurar los actos nulos de pleno derecho, evitando que se consoliden". Es excepcional porque permite anular actos firmes, rompiendo la "cosa juzgada" administrativa.'
    }
];

questions_hard['tema7'] = [
    {
        question: '¿Cuál de estas afirmaciones sobre el silencio administrativo en RECURSOS es FALSA?',
        answers: [
            { text: 'En un Recurso de Reposición (plazo 1 mes), el silencio es negativo.', correct: false },
            { text: 'En un Recurso de Alzada (plazo 3 meses), la regla general es silencio negativo.', correct: false },
            { text: 'Si un Recurso de Alzada (contra silencio negativo) da silencio positivo, la Admón. puede dictar resolución tardía desestimando.', correct: true },
            { text: 'En un Recurso Extraordinario de Revisión (plazo 3 meses), el silencio es negativo.', correct: false }
        ],
        explanation: 'Esta afirmación es FALSA. El silencio positivo (incluido el del doble silencio en alzada) vincula a la Administración. Los apuntes (Art. 24.3, Tema 6) dicen que "Si el silencio es positivo la resolución expresa posterior únicamente podrá dictarse estimando la petición".'
    },
    {
        question: '¿Qué tienen en común el plazo de resolución del Recurso de Alzada y el Recurso Extraordinario de Revisión?',
        answers: [
            { text: 'Ambos son de 1 mes.', correct: false },
            { text: 'Ambos son de 6 meses.', correct: false },
            { text: 'Ambos son de 3 meses.', correct: true },
            { text: 'No tienen nada en común.', correct: false }
        ],
        explanation: 'Los apuntes indican que el plazo máximo para resolver el Recurso de Alzada es de "3 meses" (Art. 121.2). Y el plazo para resolver el Recurso Extraordinario de Revisión es también de "3 meses" (Art. 126.3).'
    },
    {
        question: '¿Qué tienen en común el plazo de resolución de la Revisión de Oficio y la Declaración de Lesividad?',
        answers: [
            { text: 'Ambos son de 1 mes.', correct: false },
            { text: 'Ambos son de 3 meses.', correct: false },
            { text: 'Ambos son de 4 años.', correct: false },
            { text: 'Ambos son de 6 meses.', correct: true }
        ],
        explanation: 'Los apuntes indican que el plazo para resolver la Revisión de Oficio (iniciada a instancia de parte) es de "seis meses" (Art. 106). Y el plazo para resolver el procedimiento de Lesividad es también de "seis meses" (Art. 107).'
    },
    {
        question: '¿Cuál es la diferencia clave entre el Recurso de Reposición y el Recurso Extraordinario de Revisión?',
        answers: [
            { text: 'Ambos los resuelve el mismo órgano, pero uno es ordinario (acto no firme) y el otro extraordinario (acto firme y causas tasadas).', correct: true },
            { text: 'La Reposición la resuelve el superior y la Revisión el mismo órgano.', correct: false },
            { text: 'La Reposición es para actos nulos y la Revisión para anulables.', correct: false },
            { text: 'La Reposición tiene 3 meses de plazo y la Revisión 1 mes.', correct: false }
        ],
        explanation: 'Ambos los resuelve el mismo órgano (Art. 123.1 y 125.1). La diferencia es: Reposición (ordinario, "cualquier vicio", acto que agota vía pero no firme). Revisión (extraordinario, "causas tasadas", acto firme).'
    },
    {
        question: '¿Un acto NULO (Art. 47) puede ser objeto de "Declaración de Lesividad" (Art. 107)?',
        answers: [
            { text: 'Sí, si es un acto favorable.', correct: false },
            { text: 'No, la lesividad es solo para actos ANULABLES.', correct: true },
            { text: 'Sí, pero solo en el plazo de 4 años.', correct: false },
            { text: 'No, la lesividad es solo para actos desfavorables.', correct: false }
        ],
        explanation: 'No. Los apuntes son claros: la Declaración de Lesividad (Art. 107) es el mecanismo para "promover la anulación judicial de un acto administrativo favorable... y adolezca de vicios de anulabilidad". Para actos nulos se usa la Revisión de Oficio (Art. 106).'
    },
    {
        question: '¿Un acto ANULABLE (Art. 48) puede ser objeto de "Revisión de Oficio" (Art. 106)?',
        answers: [
            { text: 'Sí, si la Administración lo considera oportuno.', correct: false },
            { text: 'Sí, si el interesado lo pide.', correct: false },
            { text: 'No, la revisión de oficio es solo para actos NULOS (Art. 47.1).', correct: true },
            { text: 'Solo si el acto es desfavorable.', correct: false }
        ],
        explanation: 'No. Los apuntes son claros: la Revisión de Oficio (Art. 106) se usa cuando "el acto o disposición de referencia adolezcan de vicios de nulidad de pleno derecho previstos en el artículo 47.1". Para la anulabilidad se usa la lesividad (si es favorable) o la revocación (si es desfavorable).'
    },
    {
        question: 'Un acto favorable es NULO de pleno derecho y es firme. ¿Qué debe usar la Admón. para anularlo?',
        answers: [
            { text: 'Revisión de Oficio (Art. 106).', correct: true },
            { text: 'Declaración de Lesividad (Art. 107).', correct: false },
            { text: 'Recurso Extraordinario de Revisión (Art. 125).', correct: false },
            { text: 'Recurso de Alzada.', correct: false }
        ],
        explanation: 'Es un acto NULO y FIRME. El mecanismo para que la Administración anule sus propios actos firmes con vicio de NULIDAD es la Revisión de Oficio (Art. 106).'
    },
    {
        question: 'Un acto favorable es ANULABLE y es firme. ¿Qué debe usar la Admón. para anularlo?',
        answers: [
            { text: 'Revisión de Oficio (Art. 106).', correct: false },
            { text: 'No puede anularlo, un acto anulable firme es inatacable.', correct: false },
            { text: 'Recurso Extraordinario de Revisión (Art. 125).', correct: false },
            { text: 'Declaración de Lesividad (Art. 107).', correct: true }
        ],
        explanation: 'Es un acto FAVORABLE, ANULABLE y FIRME. La Revisión de Oficio es para nulidad. El Recurso de Revisión es para causas tasadas. El mecanismo exacto es la Declaración de Lesividad (Art. 107), que permite a la Admón. demandar su propio acto anulable favorable (si está en plazo de 4 años).'
    },
    {
        question: '¿Por qué el dictamen del C. de Estado es VINCULANTE en la Revisión de Oficio (Art. 106) y NO en el Recurso Extraordinario (Art. 125)?',
        answers: [
            { text: 'Porque la Revisión de Oficio la inicia la Admón. y el Recurso el interesado.', correct: false },
            { text: 'Porque la Revisión de Oficio es para actos nulos y el Recurso para anulables.', correct: false },
            { text: 'Porque la Revisión de Oficio rompe la firmeza de un acto (máxima garantía), mientras el Recurso se basa en causas tasadas objetivas.', correct: true },
            { text: 'El dictamen es vinculante en ambos casos.', correct: false }
        ],
        explanation: 'El dictamen es "preceptivo y vinculante" en la Revisión de Oficio (Art. 106) y "preceptivo pero no es vinculante" en el Recurso Extraordinario (Art. 125). La razón es la seguridad jurídica: anular "en cualquier momento" (Revisión Oficio) un acto firme es tan grave que requiere el "sí" del Consejo de Estado.'
    },
    {
        question: 'Si interpongo un Recurso de Alzada contra un silencio negativo y la Admón. no contesta (doble silencio), ¿qué ocurre?',
        answers: [
            { text: 'Se entiende desestimado (silencio negativo) por regla general.', correct: false },
            { text: 'Se entiende estimado (silencio positivo), salvo en las excepciones del Art. 24.1.', correct: true },
            { text: 'El procedimiento caduca.', correct: false },
            { text: 'Debo interponer un Recurso de Reposición.', correct: false }
        ],
        explanation: 'Es la "Singularidad del recurso de alzada" (citada en Tema 6): "Silencio negativo + silencio negativo = silencio positivo". Salvo en las materias de excepción (petición, dominio público, etc.).'
    },
    {
        question: '¿Se puede inadmitir un Recurso Extraordinario de Revisión "cuando carezca manifiestamente de fundamento"?',
        answers: [
            { text: 'No, esa causa de inadmisión es para la Revisión de Oficio.', correct: true },
            { text: 'Sí, es una causa de inadmisión para todos los recursos.', correct: false },
            { text: 'Solo si el dictamen del Consejo de Estado es desfavorable.', correct: false },
            { text: 'Sí, junto con no basarse en las causas tasadas.', correct: false }
        ],
        explanation: 'Los apuntes listan las causas de inadmisión de la Revisión de Oficio (Art. 106) y SÍ incluyen "Cuando carezca manifiestamente de fundamento". PERO, en el Recurso Extraordinario (Art. 125), solo menciona la inadmisión si "no se fundamente en alguna de las causas... tipificadas" o "se hubiesen desestimado... otros sustancialmente iguales".'
    },
    {
        question: '¿Puede un ciudadano iniciar una "Declaración de Lesividad"?',
        answers: [
            { text: 'Sí, si es el interesado directo.', correct: false },
            { text: 'Sí, si el acto es nulo.', correct: false },
            { text: 'Sí, en el plazo de 4 años.', correct: false },
            { text: 'No, los apuntes dicen que "solo puede iniciarse de oficio".', correct: true }
        ],
        explanation: 'La Declaración de Lesividad (Art. 107) es una herramienta exclusiva de la Administración contra sus propios actos favorables. Los apuntes son taxativos: "El procedimiento solo puede iniciarse de oficio. No cabe que un particular ejerza una acción".'
    },
    {
        question: 'Un acto se dicta basándose en un testimonio que AHORA se demuestra falso (sentencia firme). ¿Qué recurso cabe si el acto ya es firme?',
        answers: [
            { text: 'Revisión de Oficio.', correct: false },
            { text: 'Declaración de Lesividad.', correct: false },
            { text: 'Recurso Extraordinario de Revisión.', correct: true },
            { text: 'Recurso de Alzada.', correct: false }
        ],
        explanation: 'Esta es una de las causas tasadas del Recurso Extraordinario de Revisión (Art. 125.1.c), para actos firmes: "Que el acto se hubiera dictado con fundamento en documentos o testimonios declarados falsos".'
    },
    {
        question: '¿Cuál es el único recurso que NO se interpone contra un acto firme (o que agota la vía)?',
        answers: [
            { text: 'Recurso de Reposición.', correct: false },
            { text: 'Recurso de Alzada.', correct: true },
            { text: 'Recurso Extraordinario de Revisión.', correct: false },
            { text: 'Declaración de Lesividad (iniciada por la Admón.).', correct: false }
        ],
        explanation: 'El Recurso de Alzada (Art. 121) es el único que, por definición, se interpone contra actos que "NO ponen fin a la vía administrativa". Todos los demás (Reposición, Revisión, Lesividad) se activan, de una forma u otra, sobre actos que ya han agotado la vía.'
    },
    {
        question: '¿Qué ocurre si la Administración no dicta la "Declaración de Lesividad" en el plazo de 4 años desde que dictó el acto favorable?',
        answers: [
            { text: 'El acto anulable se vuelve inatacable por esta vía.', correct: true },
            { text: 'El procedimiento de lesividad caduca.', correct: false },
            { text: 'El plazo se prorroga a 6 meses.', correct: false },
            { text: 'Debe usar la Revisión de Oficio.', correct: false }
        ],
        explanation: 'Los 4 años (Art. 107) son el plazo de caducidad de la *acción* de lesividad. Los apuntes dicen: "La declaración de lesividad deberá producirse en el plazo máximo de cuatro años... una vez transcurrido dicho plazo el acto será inatacable" (por esta vía).'
    }
];
// --- FIN BANCO TEMA 7 ---

// --- Elementos del DOM ---
var mainMenu = document.getElementById('main-menu');
var difficultySelector = document.getElementById('difficulty-selector');
var quizMain = document.getElementById('quiz-main');

var topicButtons = document.querySelectorAll('.topic-btn');
var btnBackToTopics = document.getElementById('btn-back-to-topics');

var questionContainer = document.getElementById('question-container');
var questionText = document.getElementById('question-text');
var answerButtonsElement = document.getElementById('answer-buttons');

var statsBar = document.querySelector('.stats-bar'); 
var quizFooter = document.querySelector('.quiz-footer');
var controlsDiv = document.querySelector('.controls');
var prevButton = document.getElementById('prev-btn');
var menuButton = document.getElementById('menu-btn');
var nextButton = document.getElementById('next-btn');

var scoreText = document.getElementById('score-text');
var errorsText = document.getElementById('errors-text'); 

var explanationBox = document.getElementById('explanation-box');
var explanationHeader = document.getElementById('explanation-header');
var explanationText = document.getElementById('explanation-text');

var btnEasy = document.getElementById('btn-easy');
var btnMedium = document.getElementById('btn-medium');
var btnHard = document.getElementById('btn-hard');

var endGameControls = document.getElementById('end-game-controls');
var resultText = document.getElementById('result-text');
var restartButton = document.getElementById('restart-btn');

var difficultyTitle = document.getElementById('difficulty-title');
var quizTitle = document.getElementById('quiz-title');


// --- Variables del Quiz ---
var selectedTheme = ''; 
var selectedThemeName = ''; 
var questionsBank = []; 
var shuffledQuestions, currentQuestionIndex;
var score = 0;
var errors = 0; 
var totalQuestions = 0; 
var scoreHistory = {}; 

// --- Funciones del Quiz ---

// PASO 1: Seleccionar Tema
function selectTheme(theme, themeName) {
    selectedTheme = theme;
    selectedThemeName = themeName;
    difficultyTitle.innerHTML = "Seleccionar Dificultad<br><span style='font-size: 0.7em; color: #666;'>(" + themeName + ")</span>";
    
    mainMenu.classList.add('hide');
    difficultySelector.classList.remove('hide');
}

// PASO 2: Iniciar Quiz (seleccionar dificultad)
function startQuiz(difficulty) {
    if (difficulty === 'easy') {
        questionsBank = questions_easy[selectedTheme];
        totalQuestions = 35;
    } else if (difficulty === 'medium') {
        questionsBank = questions_medium[selectedTheme];
        totalQuestions = 30;
    } else {
        questionsBank = questions_hard[selectedTheme];
        totalQuestions = 15;
    }

    difficultySelector.classList.add('hide');
    endGameControls.classList.add('hide');
    quizMain.classList.remove('hide');
    quizFooter.classList.remove('hide');
    statsBar.classList.remove('hide'); 

    // Resetear estadísticas
    score = 0;
    errors = 0;
    scoreHistory = {};
    updateStats(); 
    
    quizTitle.innerText = selectedThemeName;
    
    shuffledQuestions = questionsBank.sort(function() { return Math.random() - 0.5 });
    shuffledQuestions.forEach(function(q) {
        q.isAnswered = false;
        q.userAnswerIndex = null;
    });

    currentQuestionIndex = 0;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Muestra una pregunta y sus respuestas
function showQuestion(question) {
    resetState();
    questionText.innerText = (currentQuestionIndex + 1) + ". " + question.question;

    // --- Visibilidad de Botones de Navegación ---
    if (currentQuestionIndex > 0) {
        prevButton.classList.remove('invisible');
    } else {
        prevButton.classList.add('invisible');
    }
    
    if (question.isAnswered) {
        if (shuffledQuestions.length > currentQuestionIndex + 1) {
            nextButton.innerText = "Siguiente";
        } else {
            nextButton.innerText = "Finalizar Quiz";
        }
        nextButton.classList.remove('invisible');
    } else {
        nextButton.classList.add('invisible');
    }
    // --- Fin Visibilidad ---

    // Crear botones de respuesta
    question.answers.forEach(function(answer, index) {
        var button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        button.dataset.index = index;
        
        if (answer.correct) {
            button.dataset.correct = true;
        }
        
        if (!question.isAnswered) {
             button.addEventListener('click', selectAnswer);
        }
       
        answerButtonsElement.appendChild(button);
    });

    // Si la pregunta YA ha sido respondida (al navegar atrás/adelante)
    if (question.isAnswered) {
        var selectedButton = answerButtonsElement.children[question.userAnswerIndex];
        var correct = selectedButton.dataset.correct === "true";
        
        if (correct) {
            explanationHeader.innerText = "¡Correcto!";
            explanationHeader.className = "correct";
        } else {
            explanationHeader.innerText = "Incorrecto";
            explanationHeader.className = "wrong";
        }
        explanationText.innerHTML = question.explanation;
        explanationBox.classList.remove('hide');

        for (var i = 0; i < answerButtonsElement.children.length; i++) {
            var btn = answerButtonsElement.children[i];
            btn.disabled = true; 
            setStatusClass(btn, btn.dataset.correct === "true"); 
        }
    }
}

// Resetea el estado entre preguntas
function resetState() {
    explanationBox.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Se ejecuta al hacer clic en una respuesta (SOLO la primera vez)
function selectAnswer(e) {
    var selectedButton = e.target;
    var correct = selectedButton.dataset.correct === "true";
    var selectedIndex = parseInt(selectedButton.dataset.index);

    var currentQuestion = shuffledQuestions[currentQuestionIndex];
    var firstAttempt = !currentQuestion.isAnswered;
    
    currentQuestion.isAnswered = true;
    currentQuestion.userAnswerIndex = selectedIndex;

    if (correct) {
        scoreHistory[currentQuestionIndex] = 1;
        explanationHeader.innerText = "¡Correcto!";
        explanationHeader.className = "correct";
    } else {
        scoreHistory[currentQuestionIndex] = 0;
        explanationHeader.innerText = "Incorrecto";
        explanationHeader.className = "wrong";
        if (firstAttempt) { 
            errors++;
        }
    }
    recalculateScore(); 
    updateStats(); 

    explanationText.innerHTML = currentQuestion.explanation;
    explanationBox.classList.remove('hide');

    for (var i = 0; i < answerButtonsElement.children.length; i++) {
        var button = answerButtonsElement.children[i];
        button.disabled = true; 
        setStatusClass(button, button.dataset.correct === "true");
    }

    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = "Siguiente";
    } else {
        nextButton.innerText = "Finalizar Quiz";
    }
    nextButton.classList.remove('invisible'); 
}

// Pone la clase 'correct' o 'wrong' a los botones
function setStatusClass(element, correct) {
    clearStatusClass(element);
    if (correct) {
        element.classList.add('correct');
    } else {
        if (element.disabled) { 
             var answeredIndex = shuffledQuestions[currentQuestionIndex].userAnswerIndex;
             if (parseInt(element.dataset.index) === answeredIndex && !correct) {
                 element.classList.add('wrong');
             }
        }
    }
}

// Limpia las clases de estado
function clearStatusClass(element) {
    element.classList.remove('correct');
    element.classList.remove('wrong');
}

// Recalcula el score total
function recalculateScore() {
    score = 0;
    for (var key in scoreHistory) {
        score += scoreHistory[key];
    }
}

// Actualiza el texto de los contadores
function updateStats() {
    scoreText.innerText = 'Puntuación: ' + score + ' / ' + totalQuestions;
    errorsText.innerText = 'Errores: ' + errors;
}

// --- Funciones de Navegación ---
function showNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion(shuffledQuestions[currentQuestionIndex]);
    } else {
        endQuiz();
    }
}

function showPrevQuestion() {
    currentQuestionIndex--;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Finaliza el quiz y muestra resultados
function endQuiz() {
    questionContainer.classList.add('hide');
    answerButtonsElement.classList.add('hide');
    quizFooter.classList.add('hide');
    statsBar.classList.add('hide'); 
    explanationBox.classList.add('hide');
    quizMain.classList.add('hide');
    
    difficultySelector.classList.add('hide');
    quizMain.classList.remove('hide');
    
    document.getElementById('quiz-header').classList.add('hide');
    
    var finalScore = (score / questionsBank.length) * 10;
    resultText.innerHTML = '<h2>¡Quiz completado!</h2><p>Tu puntuación final es: ' + score + ' de ' + questionsBank.length + '.</p><p>Total de errores (al primer intento): ' + errors + '</p><h3>(' + finalScore.toFixed(1) + '/10)</h3>';
    
    endGameControls.classList.remove('hide');
}

// Vuelve al menú de DIFICULTAD (botón en-juego)
function showDifficultyMenu() {
    quizMain.classList.add('hide');
    quizFooter.classList.add('hide'); 
    statsBar.classList.add('hide'); 
    
    document.getElementById('quiz-header').classList.remove('hide');
    questionContainer.classList.remove('hide');
    answerButtonsElement.classList.remove('hide');
    
    difficultySelector.classList.remove('hide');
}

// Vuelve al menú de TEMAS (botón al final o en dificultad)
function showMainMenu() {
    quizMain.classList.add('hide');
    endGameControls.classList.add('hide');
    difficultySelector.classList.add('hide');
    statsBar.classList.add('hide');
    
    document.getElementById('quiz-header').classList.remove('hide');
    questionContainer.classList.remove('hide');
    answerButtonsElement.classList.remove('hide');
    
    mainMenu.classList.remove('hide');
}

// --- Event Listeners (Versión compatible) ---

// Menú Principal (Temas)
topicButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        if (button.disabled) return;
        var theme = button.dataset.theme;
        var themeName = button.innerText.split(' (')[0]; 
        selectTheme(theme, themeName);
    });
});

// Menú Dificultad
btnEasy.addEventListener('click', function() { startQuiz('easy'); });
btnMedium.addEventListener('click', function() { startQuiz('medium'); });
btnHard.addEventListener('click', function() { startQuiz('hard'); });
btnBackToTopics.addEventListener('click', showMainMenu);

// Controles del Quiz
nextButton.addEventListener('click', showNextQuestion);
prevButton.addEventListener('click', showPrevQuestion);
menuButton.addEventListener('click', showDifficultyMenu); 
restartButton.addEventListener('click', showMainMenu);