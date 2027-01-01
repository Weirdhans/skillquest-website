import type {Locale} from '@/lib/marketing';

export type ChangelogEntry = {
  date: string;
  title: string;
  description: string;
};

const changelogEntries: Record<Locale, ChangelogEntry[]> = {
  en: [
    {
      date: '2027-01-01',
      title: 'App version 1.0.13: reminders, a widget, and a skill of your own',
      description:
        'New and free: a practice reminder at the time you choose, a home screen widget and, with an account, a skill of your own. With Premium you can now save your own series of rounds and breaks. With Family you can send an encouragement, agree on a reward, and make a practice schedule.'
    },
    {
      date: '2026-12-25',
      title: 'App version 1.0.12: long-term goals and a weekly report',
      description:
        'New in Premium: long-term goals, insights, a comparison with the period before, a weekly goal for every skill, and five new themes. New in Family: a weekly report for each child.'
    },
    {
      date: '2026-11-14',
      title: 'A newsletter instead of a waitlist',
      description:
        'The product updates form is now a newsletter. You confirm with a link in your email, every newsletter has a link to unsubscribe in one click, and we only keep what we need for that.'
    },
    {
      date: '2026-10-30',
      title: 'SkillQuest is on Google Play',
      description:
        'On Android you no longer need a test group. Open SkillQuest on Google Play and tap Install.'
    },
    {
      date: '2026-07-24',
      title: 'Account emails now speak your language',
      description:
        "Confirmation, welcome, and install emails are fully localized in English, Dutch, German, French, Spanish, and Italian, matching SkillQuest's teal and orange branding."
    },
    {
      date: '2026-07-24',
      title: 'Stronger spam protection',
      description:
        'Signups are now rate-limited by IP address and protected by a hidden honeypot field, keeping the waitlist clean without adding friction for real users.'
    },
    {
      date: '2026-07-24',
      title: 'Tighter website security',
      description:
        'Added a strict Content-Security-Policy and other security headers, and closed a database policy that let signups bypass spam protection.'
    },
    {
      date: '2026-07-24',
      title: 'Answers on the support page',
      description:
        'Added answers to common questions about pricing, Family, focus timers, and privacy.'
    }
  ],
  nl: [
    {
      date: '2027-01-01',
      title: 'Appversie 1.0.13: herinneringen, een widget en een eigen vaardigheid',
      description:
        'Nieuw en gratis: een oefenherinnering op de tijd die jij kiest, een widget op je beginscherm en, met een account, een eigen vaardigheid. Met Premium bewaar je nu je eigen reeksen van rondes en pauzes. Met Familie stuur je een aanmoediging, spreek je een beloning af en maak je een oefenschema.'
    },
    {
      date: '2026-12-25',
      title: 'Appversie 1.0.12: langetermijndoelen en een weekrapport',
      description:
        'Nieuw in Premium: langetermijndoelen, inzichten, een vergelijking met de periode ervoor, een weekdoel voor elke vaardigheid en vijf nieuwe thema’s. Nieuw in Familie: een weekrapport per kind.'
    },
    {
      date: '2026-11-14',
      title: 'Een nieuwsbrief in plaats van een wachtlijst',
      description:
        'Het formulier voor productupdates is nu een nieuwsbrief. Je bevestigt je inschrijving met een link in je mail, in elke nieuwsbrief kun je je met één klik afmelden, en we bewaren alleen wat daarvoor nodig is.'
    },
    {
      date: '2026-10-30',
      title: 'SkillQuest staat op Google Play',
      description:
        'Op Android heb je geen testgroep meer nodig. Open SkillQuest in Google Play en tik op Installeren.'
    },
    {
      date: '2026-07-24',
      title: 'Accountmails spreken nu jouw taal',
      description:
        'Bevestigings-, welkoms- en installatiemails zijn volledig vertaald in het Engels, Nederlands, Duits, Frans, Spaans en Italiaans, passend bij de teal- en oranje huisstijl van SkillQuest.'
    },
    {
      date: '2026-07-24',
      title: 'Sterkere spambescherming',
      description:
        'Aanmeldingen worden nu per IP-adres beperkt in aantal en beschermd door een verborgen honeypot-veld, zodat de wachtlijst schoon blijft zonder extra drempels voor echte gebruikers.'
    },
    {
      date: '2026-07-24',
      title: 'Strengere websitebeveiliging',
      description:
        'Een strikt Content-Security-Policy en andere beveiligingsheaders toegevoegd, en een databasebeleid gesloten waarmee aanmeldingen de spambescherming konden omzeilen.'
    },
    {
      date: '2026-07-24',
      title: "Antwoorden op de supportpagina",
      description:
        'Antwoorden toegevoegd op veelgestelde vragen over prijzen, Familie, focustimers en privacy.'
    }
  ],
  de: [
    {
      date: '2027-01-01',
      title: 'App-Version 1.0.13: Erinnerungen, ein Widget und eine eigene Fähigkeit',
      description:
        'Neu und kostenlos: eine Übungserinnerung zu der Zeit, die du wählst, ein Widget für den Startbildschirm und, mit einem Konto, eine eigene Fähigkeit. Mit Premium speicherst du jetzt deine eigenen Serien aus Runden und Pausen. Mit Familie kannst du eine Ermutigung senden, eine Belohnung vereinbaren und einen Übungsplan erstellen.'
    },
    {
      date: '2026-12-25',
      title: 'App-Version 1.0.12: langfristige Ziele und ein Wochenbericht',
      description:
        'Neu in Premium: langfristige Ziele, Einblicke, ein Vergleich mit dem Zeitraum davor, ein Wochenziel für jede Fähigkeit und fünf neue Designs. Neu in Familie: ein Wochenbericht für jedes Kind.'
    },
    {
      date: '2026-11-14',
      title: 'Ein Newsletter statt einer Warteliste',
      description:
        'Das Formular für Produkt-Updates ist jetzt ein Newsletter. Du bestätigst die Anmeldung über einen Link in deiner E-Mail, jeder Newsletter enthält einen Link zum Abmelden mit einem Klick, und wir speichern nur das, was wir dafür benötigen.'
    },
    {
      date: '2026-10-30',
      title: 'SkillQuest gibt es bei Google Play',
      description:
        'Auf Android brauchst du keine Testgruppe mehr. Öffne SkillQuest bei Google Play und tippe auf „Installieren“.'
    },
    {
      date: '2026-07-24',
      title: 'Die E-Mails zu deinem Konto sind jetzt in deiner Sprache',
      description:
        'Bestätigungs-, Begrüßungs- und Installations-E-Mails sind vollständig ins Englische, Niederländische, Deutsche, Französische, Spanische und Italienische übersetzt und passen zum blaugrünen und orangefarbenen Branding von SkillQuest.'
    },
    {
      date: '2026-07-24',
      title: 'Besserer Spam-Schutz',
      description:
        'Anmeldungen werden jetzt pro IP-Adresse begrenzt und durch ein verstecktes Honeypot-Feld geschützt, wodurch die Warteliste sauber bleibt, ohne echte Nutzer zu behindern.'
    },
    {
      date: '2026-07-24',
      title: 'Mehr Sicherheit auf der Website',
      description:
        'Es wurde eine strenge Content-Security-Policy sowie weitere Sicherheits-Header hinzugefügt und eine Datenbankrichtlinie geschlossen, durch die sich Neuanmeldungen den Spam-Schutz umgehen konnten.'
    },
    {
      date: '2026-07-24',
      title: 'Antworten auf der Support-Seite',
      description:
        'Wir haben Antworten auf häufige Fragen zu Preisen, zum Familienabo, zu Fokus-Timern und zum Datenschutz hinzugefügt.'
    }
  ],
  fr: [
    {
      date: '2027-01-01',
      title: 'Version 1.0.13 de l’app : rappels, widget et compétence personnelle',
      description:
        'Nouveau et gratuit : un rappel pour pratiquer à l’heure que tu choisis, un widget pour ton écran d’accueil et, avec un compte, une compétence personnelle. Avec Premium, tu peux maintenant enregistrer tes propres séries de tours et de pauses. Avec Famille, tu peux envoyer un encouragement, convenir d’une récompense et créer un programme d’entraînement.'
    },
    {
      date: '2026-12-25',
      title: 'Version 1.0.12 de l’app : objectifs à long terme et rapport hebdomadaire',
      description:
        'Nouveau dans Premium : des objectifs à long terme, des analyses, une comparaison avec la période précédente, un objectif hebdomadaire pour chaque compétence et cinq nouveaux thèmes. Nouveau dans Famille : un rapport hebdomadaire pour chaque enfant.'
    },
    {
      date: '2026-11-14',
      title: "Une newsletter plutôt qu'une liste d'attente",
      description:
        'Le formulaire des actualités produit est désormais une newsletter. Tu confirmes ton inscription avec un lien reçu par e-mail, chaque newsletter contient un lien pour te désabonner en un clic, et nous ne conservons que ce qui est nécessaire pour cela.'
    },
    {
      date: '2026-10-30',
      title: 'SkillQuest est sur Google Play',
      description:
        'Sur Android, tu n’as plus besoin d’un groupe de test. Ouvre SkillQuest sur Google Play et appuie sur « Installer ».'
    },
    {
      date: '2026-07-24',
      title: 'Les e-mails liés à ton compte sont désormais dans ta langue',
      description:
        "Les e-mails de confirmation, de bienvenue et d'installation sont entièrement localisés en anglais, néerlandais, allemand, français, espagnol et italien, et reprennent les couleurs bleu sarcelle et orange de la marque SkillQuest."
    },
    {
      date: '2026-07-24',
      title: 'Une protection anti-spam plus efficace',
      description:
        "Les inscriptions sont désormais limitées par adresse IP et protégées par un champ honeypot caché, ce qui permet de garder la liste d'attente propre sans compliquer la vie des vrais utilisateurs."
    },
    {
      date: '2026-07-24',
      title: 'Une sécurité renforcée pour le site',
      description:
        "On a ajouté une politique de sécurité de contenu (Content-Security-Policy) stricte ainsi que d'autres en-têtes de sécurité, et on a supprimé une règle de la base de données qui permettait aux inscriptions de contourner la protection anti-spam."
    },
    {
      date: '2026-07-24',
      title: 'Des réponses sur la page Support',
      description:
        'On a ajouté des réponses aux questions fréquentes sur les tarifs, l’abonnement familial, les minuteurs de concentration et la confidentialité.'
    }
  ],
  es: [
    {
      date: '2027-01-01',
      title: 'Versión 1.0.13 de la app: recordatorios, un widget y una habilidad propia',
      description:
        'Nuevo y gratis: un recordatorio de práctica a la hora que elijas, un widget para la pantalla de inicio y, con una cuenta, una habilidad propia. Con Premium ahora puedes guardar tus propias series de rondas y descansos. Con Familia puedes enviar un mensaje de ánimo, acordar una recompensa y crear un plan de práctica.'
    },
    {
      date: '2026-12-25',
      title: 'Versión 1.0.12 de la app: objetivos a largo plazo y un informe semanal',
      description:
        'Nuevo en Premium: objetivos a largo plazo, análisis, una comparación con el periodo anterior, un objetivo semanal para cada habilidad y cinco temas nuevos. Nuevo en Familia: un informe semanal de cada hijo o hija.'
    },
    {
      date: '2026-11-14',
      title: 'Un boletín informativo en lugar de una lista de espera',
      description:
        'El formulario de actualizaciones del producto ahora es un boletín. Lo confirmas con un enlace que te llega por correo electrónico; cada boletín tiene un enlace para darte de baja con un solo clic, y solo guardamos lo necesario para eso.'
    },
    {
      date: '2026-10-30',
      title: 'SkillQuest está en Google Play',
      description:
        'En Android ya no necesitas un grupo de prueba. Abre SkillQuest en Google Play y pulsa «Instalar».'
    },
    {
      date: '2026-07-24',
      title: 'Los correos de tu cuenta ahora están en tu idioma',
      description:
        'Los correos electrónicos de confirmación, bienvenida e instalación están totalmente traducidos al inglés, neerlandés, alemán, francés, español e italiano, y siguen la imagen de marca de SkillQuest, con los colores verde azulado y naranja.'
    },
    {
      date: '2026-07-24',
      title: 'Mayor protección contra el spam',
      description:
        'Ahora los registros tienen un límite de velocidad por dirección IP y están protegidos por un campo honeypot oculto, lo que mantiene la lista de espera limpia sin crear dificultades a los usuarios reales.'
    },
    {
      date: '2026-07-24',
      title: 'Mayor seguridad en la web',
      description:
        'Hemos añadido una política de seguridad de contenido (Content-Security-Policy) estricta y otros encabezados de seguridad, y hemos desactivado una política de la base de datos que permitía que los registros eludieran la protección contra el spam.'
    },
    {
      date: '2026-07-24',
      title: 'Respuestas en la página de soporte',
      description:
        'Hemos añadido respuestas a preguntas frecuentes sobre los precios, el plan Familia, los temporizadores de concentración y la privacidad.'
    }
  ],
  it: [
    {
      date: '2027-01-01',
      title: 'Versione 1.0.13 dell’app: promemoria, un widget e un’abilità personale',
      description:
        'Nuovo e gratis: un promemoria per esercitarti all’ora che scegli tu, un widget per la schermata Home e, con un account, un’abilità personale. Con Premium ora puoi salvare le tue serie di giri e pause. Con Famiglia puoi inviare un incoraggiamento, concordare una ricompensa e creare un programma di pratica.'
    },
    {
      date: '2026-12-25',
      title: 'Versione 1.0.12 dell’app: obiettivi a lungo termine e un rapporto settimanale',
      description:
        'Nuovo in Premium: obiettivi a lungo termine, analisi, un confronto con il periodo precedente, un obiettivo settimanale per ogni abilità e cinque nuovi temi. Nuovo in Famiglia: un rapporto settimanale per ogni figlio.'
    },
    {
      date: '2026-11-14',
      title: 'Una newsletter invece di una lista d’attesa',
      description:
        'Il modulo per gli aggiornamenti sul prodotto ora è una newsletter. Confermi tramite un link nella tua email, ogni newsletter ha un link per disiscriverti con un clic e conserviamo solo i dati necessari a tal fine.'
    },
    {
      date: '2026-10-30',
      title: 'SkillQuest è su Google Play',
      description:
        'Su Android non serve più un gruppo di test. Apri SkillQuest su Google Play e tocca «Installa».'
    },
    {
      date: '2026-07-24',
      title: 'Le email relative al tuo account ora sono nella tua lingua',
      description:
        'Le email di conferma, benvenuto e installazione sono completamente localizzate in inglese, olandese, tedesco, francese, spagnolo e italiano, in linea con i colori del marchio SkillQuest (verde acqua e arancione).'
    },
    {
      date: '2026-07-24',
      title: 'Protezione anti-spam più efficace',
      description:
        "Le registrazioni sono ora soggette a un limite di frequenza per indirizzo IP e protette da un campo honeypot nascosto, il che permette di mantenere pulita la lista d'attesa senza creare difficoltà agli utenti reali."
    },
    {
      date: '2026-07-24',
      title: 'Maggiore sicurezza del sito',
      description:
        'Abbiamo aggiunto una Content-Security-Policy rigorosa e altre intestazioni di sicurezza, e abbiamo disattivato una politica del database che permetteva alle registrazioni di aggirare la protezione antispam.'
    },
    {
      date: '2026-07-24',
      title: 'Risposte nella pagina di supporto',
      description:
        'Abbiamo aggiunto le risposte alle domande più comuni su prezzi, piano Famiglia, timer di concentrazione e privacy.'
    }
  ]
};

export function getChangelogEntries(locale: Locale): ChangelogEntry[] {
  return changelogEntries[locale] ?? changelogEntries.en;
}
