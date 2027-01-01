import type {Metadata} from 'next';
import Footer from '@/components/Footer';
import {Link, routing} from '@/i18n/routing';
import {createPageMetadata, faqJsonLd, isLocale} from '@/lib/marketing';

const SUPPORT_EMAIL = 'hello@skill-quest.app';
const WEBSITE_URL = 'https://www.skill-quest.app';

const locales = routing.locales;

type SupportCopy = {
  metaTitle: string;
  metaDescription: string;
  heading: string;
  subtitle: string;
  updatedLabel: string;
  updated: string;
  emailTitle: string;
  emailBody: string;
  emailButton: string;
  responseTitle: string;
  responseItems: string[];
  helpTitle: string;
  helpItems: Array<{title: string; body: string}>;
  includeTitle: string;
  includeItems: string[];
  linksTitle: string;
  privacyLink: string;
  deleteAccountLink: string;
  faqHeading: string;
  faq: Array<{question: string; answer: string}>;
};

const copyByLocale: Record<string, SupportCopy> = {
  nl: {
    metaTitle: 'Support - SkillQuest',
    metaDescription: 'Neem contact op met SkillQuest support voor hulp met je account, abonnement, timers of gegevens.',
    heading: 'Support',
    subtitle: 'Hulp nodig met SkillQuest? Stuur ons een bericht en we helpen je verder.',
    updatedLabel: 'Laatst bijgewerkt',
    updated: '2 januari 2027',
    emailTitle: 'Neem contact op',
    emailBody: 'Voor vragen over de app, je account, abonnementen, betalingen of privacy kun je ons mailen via {email}.',
    emailButton: 'E-mail support',
    responseTitle: 'Responstijden',
    responseItems: [
      'Algemene supportvragen: meestal binnen 5 werkdagen.',
      'Privacy- en gegevensverzoeken: binnen 30 dagen.',
      'Betalings- en abonnementsvragen: zo snel mogelijk, afhankelijk van de App Store of Google Play.'
    ],
    helpTitle: 'Waarmee kunnen we helpen?',
    helpItems: [
      {
        title: 'Account en login',
        body: 'Hulp met inloggen, accounttoegang, gebruikersnaam, profielgegevens en accountverwijdering.'
      },
      {
        title: 'Timers en voortgang',
        body: 'Vragen over focustimers, XP, actieve dagen, statistieken, synchronisatie of notificaties.'
      },
      {
        title: 'Abonnementen',
        body: 'Hulp met Premium, Familie, het herstellen van een aankoop en abonnementen in de App Store of Google Play.'
      },
      {
        title: 'Privacy en gegevens',
        body: 'Vragen over gegevens, export, correctie of verwijdering van je SkillQuest-account.'
      }
    ],
    includeTitle: 'Vermeld dit in je bericht',
    includeItems: [
      'Het e-mailadres van je SkillQuest-account.',
      'Je platform: iOS, Android of web.',
      'Je app-versie als je die weet.',
      'Een korte beschrijving van het probleem en eventuele foutmelding.'
    ],
    linksTitle: 'Nuttige links',
    privacyLink: 'Privacybeleid',
    deleteAccountLink: 'Account verwijderen',
    faqHeading: 'Veelgestelde vragen',
    faq: [
      {question: 'Kan ik SkillQuest gratis uitproberen?', answer: 'Ja. SkillQuest heeft een gratis versie waarin je vaardigheden bijhoudt, met focustimers, XP, levels en een gastmodus. Zo kun je het uitproberen voordat je een account maakt of een abonnement neemt.'},
      {question: 'Wat is het verschil tussen Gratis, Premium en Familie?', answer: 'Gratis: alle timertechnieken, XP, levels en statistieken per dag en week, tot 30 dagen terug. Met een account komen daar actieve dagen en vrienden bij, en uitdagingen voor volwassenen. Premium geeft je daarnaast statistieken per maand en jaar, inzichten, langetermijndoelen en meer. Met Familie krijgen maximaal 6 leden Premium, plus hulpmiddelen voor ouders.'},
      {question: 'Welke timertechnieken ondersteunt SkillQuest?', answer: 'SkillQuest ondersteunt Pomodoro, Deep Work, 52-17, Flowtime, Tot tijdstip en EMOM. Ze zijn allemaal gratis.'},
      {question: 'Kan ik Pomodoro gebruiken in SkillQuest?', answer: 'Ja, Pomodoro is een van de ingebouwde timertechnieken en is gratis.'},
      {question: 'Wat zijn XP, levels en actieve dagen?', answer: 'Elke focussessie levert XP op voor de vaardigheid die je hebt geoefend: 1 XP per volle minuut. XP telt op tot levels per vaardigheid. Een dag waarop je minstens 10 minuten oefent, telt als actieve dag. Een gemiste dag haalt niets weg, en je totaal aan actieve dagen wordt nooit teruggezet.'},
      {question: 'Wat kunnen ouders doen met Familie?', answer: 'Met Familie kunnen ouders op hun eigen telefoon de timer voor een kind starten, de volledige statistieken en een weekrapport bekijken, doelen instellen, een aanmoediging sturen, een beloning afspreken en een oefenschema maken. Alle leden (maximaal 6) krijgen ook Premium.'},
      {question: 'Kunnen ouders een timer voor hun kinderen starten?', answer: 'Ja. Met Familie kunnen ouders en de eigenaar van de familie timers starten voor kinderen binnen de familiegroep. De sessie is gekoppeld aan het account van het kind, zodat zijn of haar voortgang en oefentijd zichtbaar blijven.'},
      {question: 'Kan ik de vorderingen van mijn kind zien?', answer: 'Ja. In een gratis familiegroep zie je hoe lang je kind de afgelopen 7 dagen heeft geoefend. Met het familieabonnement zie je ook sessies, XP, tijd per vaardigheid en recente activiteit.'},
      {question: 'Is SkillQuest geschikt voor kinderen?', answer: 'SkillQuest is voor volwassenen en kinderen. Een kind dat jonger is dan de leeftijd waarop je in jouw land zelf toestemming mag geven voor een online dienst (tussen 13 en 16 jaar; in Nederland 16), kan alleen een account hebben met toestemming van een ouder of voogd. Tot een ouder ja zegt, blijft de voortgang op het apparaat van het kind. In het privacybeleid staat wat we verzamelen en wie wat ziet.'},
      {question: 'Hoe installeer ik SkillQuest op Android?', answer: 'Open SkillQuest op Google Play en tik op Installeren. De nieuwsbrief op deze site staat daar los van; je hebt die niet nodig om de app te installeren.'},
      {question: 'Hoe worden mijn gegevens beschermd?', answer: 'Toegangsregels bepalen wie je gegevens ziet, en verbindingen zijn versleuteld. Ouders zien de voortgang van hun kind als daar toestemming voor is gegeven. Vrienden zien je gebruikersnaam en weergavenaam. Ben je volwassen, dan zien ze ook je level en wat, wanneer en hoeveel je oefent, tenzij je het delen uitzet. Meer lees je in het privacybeleid.'},
      {question: 'Hoe kan ik mijn account verwijderen?', answer: 'Je kunt je account laten verwijderen via de app of via de pagina voor het verwijderen van accounts op deze website.'},
    ]
  },
  en: {
    metaTitle: 'Support - SkillQuest',
    metaDescription: 'Contact SkillQuest support for help with your account, subscription, timers, or data.',
    heading: 'Support',
    subtitle: 'Need help with SkillQuest? Send us a message and we will help you move forward.',
    updatedLabel: 'Last updated',
    updated: 'January 2, 2027',
    emailTitle: 'Contact us',
    emailBody: 'For questions about the app, your account, subscriptions, payments, or privacy, email us at {email}.',
    emailButton: 'Email support',
    responseTitle: 'Response times',
    responseItems: [
      'General support questions: usually within 5 business days.',
      'Privacy and data requests: within 30 days.',
      'Payment and subscription questions: as soon as possible, depending on the App Store or Google Play.'
    ],
    helpTitle: 'What can we help with?',
    helpItems: [
      {
        title: 'Account and login',
        body: 'Help with sign-in, account access, username, profile details, and account deletion.'
      },
      {
        title: 'Timers and progress',
        body: 'Questions about focus timers, XP, active days, statistics, synchronization, or notifications.'
      },
      {
        title: 'Subscriptions',
        body: 'Help with Premium, Family, restoring a purchase, and subscriptions in the App Store or Google Play.'
      },
      {
        title: 'Privacy and data',
        body: 'Questions about data access, export, correction, or deletion of your SkillQuest account.'
      }
    ],
    includeTitle: 'Include this in your message',
    includeItems: [
      'The email address linked to your SkillQuest account.',
      'Your platform: iOS, Android, or web.',
      'Your app version if you know it.',
      'A short description of the issue and any error message.'
    ],
    linksTitle: 'Useful links',
    privacyLink: 'Privacy Policy',
    deleteAccountLink: 'Account deletion',
    faqHeading: 'Frequently asked questions',
    faq: [
      {question: 'Can I try SkillQuest for free?', answer: 'Yes. SkillQuest has a free tier with skill tracking, focus timers, XP, levels, and Guest Mode, so you can try it before creating an account or subscribing.'},
      {question: 'What is the difference between Free, Premium, and Family?', answer: 'Free: all timer techniques, XP, levels, and statistics by day and week, up to 30 days back. With an account, also active days, friends, and challenges for adults. Premium adds statistics by month and year, insights, long-term goals, and more. Family gives up to 6 members Premium, plus tools for parents.'},
      {question: 'Which focus timer techniques does SkillQuest support?', answer: 'SkillQuest supports Pomodoro, Deep Work, 52-17, Flowtime, Until Time, and EMOM. All of them are free.'},
      {question: 'Can I use Pomodoro in SkillQuest?', answer: 'Yes, Pomodoro is one of the built-in focus timer techniques, available on the free tier.'},
      {question: 'What are XP, levels, and active days?', answer: 'Every focus session earns XP for the skill you practiced: 1 XP per full minute. XP adds up to levels per skill. A day on which you practice at least 10 minutes counts as an active day. A missed day takes nothing away, and your total of active days never resets.'},
      {question: 'What can parents do with Family?', answer: 'With Family, parents can start the timer for a child on their own phone, see full statistics and a weekly report, set goals, send an encouragement, agree on a reward, and make a practice schedule. Every member, up to 6, also gets Premium.'},
      {question: 'Can parents start timers for their children?', answer: 'Yes. With Family, parents and the family owner can start timers for children within the family group. The session is linked to the child\'s account, so their progress and practice time stay visible.'},
      {question: 'Can I see my child\'s progress?', answer: 'Yes. A free family group shows how long your child practiced in the last 7 days. With the Family subscription, you also see sessions, XP, time per skill, and recent activity.'},
      {question: 'Is SkillQuest suitable for children?', answer: 'SkillQuest is for adults and children. A child below the age of consent for online services in your country (between 13 and 16; 13 in the United States and the United Kingdom) can only have an account with the permission of a parent or guardian. Until a parent says yes, the progress stays on the child’s own device. The privacy policy explains what we collect and who sees what.'},
      {question: 'How do I install SkillQuest on Android?', answer: 'Open SkillQuest on Google Play and tap Install. The newsletter on this site is separate; you do not need it to install the app.'},
      {question: 'How is my data protected?', answer: 'Access rules decide who sees your data, and connections are encrypted. Parents see their child’s progress if permission is given. Friends see your username and display name. If you are an adult, they also see your level and what, when, and how much you practice, unless you turn sharing off. More in the privacy policy.'},
      {question: 'How do I delete my account?', answer: 'You can request account deletion from within the app, or via the account deletion page on this website.'},
    ]
  },
  de: {
    metaTitle: 'Support - SkillQuest',
    metaDescription: 'Kontaktiere den SkillQuest-Support für Hilfe bei Konto, Abonnement, Timern oder Daten.',
    heading: 'Support',
    subtitle: 'Brauchst du Hilfe mit SkillQuest? Schreib uns eine Nachricht und wir helfen dir weiter.',
    updatedLabel: 'Zuletzt aktualisiert',
    updated: '2. Januar 2027',
    emailTitle: 'Kontakt',
    emailBody: 'Bei Fragen zur App, zu deinem Konto, Abonnements, Zahlungen oder Datenschutz erreichst du uns unter {email}.',
    emailButton: 'Support mailen',
    responseTitle: 'Antwortzeiten',
    responseItems: [
      'Allgemeine Supportfragen: meist innerhalb von 5 Werktagen.',
      'Datenschutz- und Datenanfragen: innerhalb von 30 Tagen.',
      'Zahlungs- und Abonnementfragen: so schnell wie möglich, abhängig vom App Store oder von Google Play.'
    ],
    helpTitle: 'Wobei können wir helfen?',
    helpItems: [
      {
        title: 'Konto und Login',
        body: 'Hilfe bei Anmeldung, Kontozugriff, Benutzername, Profildaten und Kontolöschung.'
      },
      {
        title: 'Timer und Fortschritt',
        body: 'Fragen zu Fokus-Timern, XP, aktiven Tagen, Statistiken, Synchronisierung oder Benachrichtigungen.'
      },
      {
        title: 'Abonnements',
        body: 'Hilfe zu Premium, zum Familienabo, zum Wiederherstellen eines Kaufs und zu Abonnements im App Store oder bei Google Play.'
      },
      {
        title: 'Datenschutz und Daten',
        body: 'Fragen zu Datenzugriff, Export, Korrektur oder Löschung deines SkillQuest-Kontos.'
      }
    ],
    includeTitle: 'Bitte in deiner Nachricht angeben',
    includeItems: [
      'Die E-Mail-Adresse deines SkillQuest-Kontos.',
      'Deine Plattform: iOS, Android oder Web.',
      'Deine App-Version, falls bekannt.',
      'Eine kurze Beschreibung des Problems und eventuelle Fehlermeldungen.'
    ],
    linksTitle: 'Nützliche Links',
    privacyLink: 'Datenschutzrichtlinie',
    deleteAccountLink: 'Konto löschen',
    faqHeading: 'Häufig gestellte Fragen',
    faq: [
      {question: 'Kann ich SkillQuest kostenlos ausprobieren?', answer: 'Ja. SkillQuest bietet eine kostenlose Version mit Fähigkeiten, Fokus-Timern, XP, Levels und einem Gastmodus, sodass du es ausprobieren kannst, bevor du ein Konto erstellst oder ein Abonnement abschließt.'},
      {question: 'Was ist der Unterschied zwischen „Kostenlos“, „Premium“ und „Familie“?', answer: 'Kostenlos: alle Timer-Techniken, XP, Levels und Statistiken nach Tag und Woche, bis zu 30 Tage zurück. Mit einem Konto kommen aktive Tage, Freunde und Herausforderungen für Erwachsene dazu. Premium bringt Statistiken nach Monat und Jahr, Einblicke, langfristige Ziele und mehr. Mit „Familie“ bekommen bis zu 6 Mitglieder Premium, dazu kommen Funktionen für Eltern.'},
      {question: 'Welche Techniken für den Fokus-Timer unterstützt SkillQuest?', answer: 'SkillQuest unterstützt die Methoden Pomodoro, Deep Work, 52-17, Flowtime, Bis Uhrzeit und EMOM. Alle sind kostenlos.'},
      {question: 'Kann ich Pomodoro in SkillQuest nutzen?', answer: 'Ja, Pomodoro ist eine der integrierten Timer-Techniken und in der kostenlosen Version verfügbar.'},
      {question: 'Was sind XP, Levels und aktive Tage?', answer: 'Mit jeder Fokus-Sitzung sammelst du XP für die Fähigkeit, die du geübt hast: 1 XP pro volle Minute. Mit den XP steigt das Level der Fähigkeit. Ein Tag, an dem du mindestens 10 Minuten übst, zählt als aktiver Tag. Ein verpasster Tag nimmt dir nichts weg, und deine Gesamtzahl aktiver Tage wird nie zurückgesetzt.'},
      {question: 'Was können Eltern mit „Familie“ machen?', answer: 'Mit „Familie“ können Eltern den Timer für ein Kind auf dem eigenen Handy starten, vollständige Statistiken und einen Wochenbericht sehen, Ziele setzen, eine Ermutigung senden, eine Belohnung vereinbaren und einen Übungsplan erstellen. Außerdem bekommt jedes der bis zu 6 Mitglieder Premium.'},
      {question: 'Können Eltern für ihre Kinder einen Timer starten?', answer: 'Ja. Mit „Familie“ können Eltern und der Eigentümer der Familie Timer für die Kinder in der Familiengruppe starten. Die Sitzung ist mit dem Konto des Kindes verknüpft, sodass dessen Fortschritte und Übungszeit weiterhin sichtbar bleiben.'},
      {question: 'Kann ich die Fortschritte meines Kindes einsehen?', answer: 'Ja. Eine kostenlose Familiengruppe zeigt, wie lange dein Kind in den letzten 7 Tagen geübt hat. Mit „Familie“ siehst du auch die Sitzungen, die XP, die Zeit pro Fähigkeit und die letzten Aktivitäten.'},
      {question: 'Ist SkillQuest für Kinder geeignet?', answer: 'SkillQuest ist für Erwachsene und Kinder. Ein Kind unter dem Einwilligungsalter für Online-Dienste in deinem Land (zwischen 13 und 16 Jahren; in Deutschland 16) kann ein Konto nur mit der Erlaubnis eines Elternteils oder Erziehungsberechtigten haben. Bis ein Elternteil zustimmt, bleibt der Fortschritt auf dem Gerät des Kindes. In der Datenschutzrichtlinie steht, welche Daten wir erheben und wer was sieht.'},
      {question: 'Wie installiere ich SkillQuest auf Android?', answer: 'Öffne SkillQuest bei Google Play und tippe auf „Installieren“. Der Newsletter auf dieser Website hat damit nichts zu tun. Du brauchst ihn nicht, um die App zu installieren.'},
      {question: 'Wie werden meine Daten geschützt?', answer: 'Zugriffsregeln legen fest, wer deine Daten sieht, und die Verbindungen sind verschlüsselt. Eltern sehen den Fortschritt ihres Kindes, wenn die Erlaubnis dafür gegeben wurde. Freunde sehen deinen Benutzernamen und deinen Anzeigenamen. Bist du erwachsen, sehen sie auch dein Level und was, wann und wie viel du übst, es sei denn, du schaltest das Teilen aus. Mehr dazu steht in der Datenschutzrichtlinie.'},
      {question: 'Wie lösche ich mein Konto?', answer: 'Du kannst die Löschung deines Kontos direkt in der App oder über die Seite zur Kontolöschung auf dieser Website beantragen.'},
    ]
  },
  fr: {
    metaTitle: 'Support - SkillQuest',
    metaDescription: 'Contacte le support SkillQuest pour obtenir de l’aide avec ton compte, ton abonnement, tes minuteurs ou tes données.',
    heading: 'Support',
    subtitle: 'Besoin d’aide avec SkillQuest ? Envoie-nous un message, nous t’aiderons.',
    updatedLabel: 'Dernière mise à jour',
    updated: '2 janvier 2027',
    emailTitle: 'Nous contacter',
    emailBody: 'Pour toute question sur l’app, ton compte, les abonnements, les paiements ou la confidentialité, écris à {email}.',
    emailButton: 'Envoyer un e-mail',
    responseTitle: 'Délais de réponse',
    responseItems: [
      'Questions générales : généralement sous 5 jours ouvrables.',
      'Demandes de confidentialité et de données : sous 30 jours.',
      'Paiements et abonnements : dès que possible, en fonction de l’App Store ou de Google Play.'
    ],
    helpTitle: 'Comment pouvons-nous t’aider ?',
    helpItems: [
      {
        title: 'Compte et connexion',
        body: 'Aide pour la connexion, l’accès au compte, le nom d’utilisateur, le profil et la suppression du compte.'
      },
      {
        title: 'Minuteurs et progrès',
        body: 'Questions sur les minuteurs, les XP, les jours actifs, les statistiques, la synchronisation ou les notifications.'
      },
      {
        title: 'Abonnements',
        body: 'Aide pour Premium, Famille, la restauration d’un achat et les abonnements sur l’App Store ou Google Play.'
      },
      {
        title: 'Confidentialité et données',
        body: 'Questions sur l’accès, l’export, la correction ou la suppression des données SkillQuest.'
      }
    ],
    includeTitle: 'À inclure dans ton message',
    includeItems: [
      'L’adresse e-mail liée à ton compte SkillQuest.',
      'Ta plateforme : iOS, Android ou web.',
      'Ta version de l’app, si tu la connais.',
      'Une brève description du problème et le message d’erreur éventuel.'
    ],
    linksTitle: 'Liens utiles',
    privacyLink: 'Politique de confidentialité',
    deleteAccountLink: 'Suppression du compte',
    faqHeading: 'Questions fréquentes',
    faq: [
      {question: 'Est-ce que je peux essayer SkillQuest gratuitement ?', answer: 'Oui. SkillQuest propose une version gratuite avec suivi des compétences, minuteurs de concentration, XP, niveaux et mode invité, ce qui te permet de l\'essayer avant de créer un compte ou de t\'abonner.'},
      {question: 'Quelle est la différence entre les formules Gratuit, Premium et Famille ?', answer: 'Gratuit : toutes les techniques de minuteur, les XP, les niveaux et les statistiques par jour et par semaine, jusqu’à 30 jours en arrière. Avec un compte, tu as aussi les jours actifs, les amis et, pour les adultes, les défis. Premium ajoute les statistiques par mois et par année, les analyses, les objectifs à long terme et plus encore. L’abonnement familial inclut Premium pour 6 membres maximum, avec en plus des outils pour les parents.'},
      {question: 'Quelles techniques de minuteur de concentration SkillQuest prend-il en charge ?', answer: 'SkillQuest prend en charge les méthodes Pomodoro, Deep Work, 52-17, Flowtime, Jusqu’à l’heure et EMOM. Toutes sont gratuites.'},
      {question: 'Est-ce que je peux utiliser Pomodoro dans SkillQuest ?', answer: 'Oui, la méthode Pomodoro fait partie des techniques de minuteur de concentration intégrées, disponibles dans la version gratuite.'},
      {question: 'C’est quoi, les XP, les niveaux et les jours actifs ?', answer: 'Chaque séance te rapporte des XP pour la compétence que tu as travaillée : 1 XP par minute complète. Les XP s’accumulent pour te faire monter de niveau dans chaque compétence. Un jour où tu pratiques au moins 10 minutes compte comme jour actif. Un jour manqué ne t’enlève rien, et ton total de jours actifs ne revient jamais à zéro.'},
      {question: 'Que peuvent faire les parents avec l’abonnement familial ?', answer: 'Avec l’abonnement familial, les parents peuvent lancer le minuteur pour un enfant sur leur propre téléphone, voir ses statistiques complètes et un rapport hebdomadaire, fixer des objectifs, envoyer un encouragement, convenir d’une récompense et créer un programme d’entraînement. Chaque membre (6 au maximum) profite aussi de Premium.'},
      {question: 'Est-ce que les parents peuvent lancer un minuteur pour leurs enfants ?', answer: 'Oui. Avec l’abonnement familial, les parents et le propriétaire de la famille peuvent lancer des minuteurs pour les enfants du groupe familial. La session est associée au compte de l\'enfant, ce qui permet de suivre ses progrès et son temps d\'entraînement.'},
      {question: 'Est-ce que je peux suivre les progrès de mon enfant ?', answer: 'Oui. Un groupe familial gratuit montre combien de temps ton enfant a pratiqué au cours des 7 derniers jours. Avec l’abonnement familial, tu vois aussi les sessions, les XP, le temps par compétence et l’activité récente.'},
      {question: 'Est-ce que SkillQuest convient aux enfants ?', answer: 'SkillQuest s’adresse aux adultes et aux enfants. En dessous de l’âge du consentement numérique de ton pays (entre 13 et 16 ans ; 15 ans en France), un enfant ne peut avoir un compte qu’avec l’autorisation d’un parent ou d’un tuteur. Tant qu’un parent n’a pas dit oui, la progression reste sur l’appareil de l’enfant. La politique de confidentialité explique ce que nous collectons et qui voit quoi.'},
      {question: 'Comment installer SkillQuest sur Android ?', answer: 'Ouvre SkillQuest sur Google Play et appuie sur « Installer ». La newsletter de ce site est indépendante de l’app : tu n’en as pas besoin pour l’installer.'},
      {question: 'Comment mes données sont-elles protégées ?', answer: 'Des règles d’accès déterminent qui voit tes données, et les connexions sont chiffrées. Les parents voient la progression de leur enfant si l’autorisation a été donnée. Tes amis voient ton nom d’utilisateur et ton nom d’affichage. Si tu es adulte, ils voient aussi ton niveau et ce que tu pratiques, quand et combien de temps, sauf si tu désactives le partage. Plus de détails dans la politique de confidentialité.'},
      {question: 'Comment supprimer mon compte ?', answer: 'Tu peux demander la suppression de ton compte depuis l\'application ou via la page dédiée à la suppression de compte sur ce site web.'},
    ]
  },
  es: {
    metaTitle: 'Soporte - SkillQuest',
    metaDescription: 'Contacta con el soporte de SkillQuest para recibir ayuda con tu cuenta, tu suscripción, los temporizadores o tus datos.',
    heading: 'Soporte',
    subtitle: '¿Necesitas ayuda con SkillQuest? Envíanos un mensaje y te ayudaremos.',
    updatedLabel: 'Última actualización',
    updated: '2 de enero de 2027',
    emailTitle: 'Contacta con nosotros',
    emailBody: 'Para preguntas sobre la app, tu cuenta, suscripciones, pagos o privacidad, escríbenos a {email}.',
    emailButton: 'Enviar correo',
    responseTitle: 'Tiempos de respuesta',
    responseItems: [
      'Preguntas generales: normalmente en 5 días laborables.',
      'Solicitudes de privacidad y datos: en un plazo de 30 días.',
      'Pagos y suscripciones: lo antes posible, aunque depende de App Store o Google Play.'
    ],
    helpTitle: '¿En qué podemos ayudarte?',
    helpItems: [
      {
        title: 'Cuenta e inicio de sesión',
        body: 'Ayuda con acceso, nombre de usuario, perfil y eliminación de la cuenta.'
      },
      {
        title: 'Temporizadores y progreso',
        body: 'Preguntas sobre temporizadores, XP, días activos, estadísticas, sincronización o notificaciones.'
      },
      {
        title: 'Suscripciones',
        body: 'Ayuda con Premium, Familia, la restauración de compras y las suscripciones en App Store o Google Play.'
      },
      {
        title: 'Privacidad y datos',
        body: 'Preguntas sobre acceso, exportación, corrección o eliminación de tus datos de SkillQuest.'
      }
    ],
    includeTitle: 'Incluye esto en tu mensaje',
    includeItems: [
      'El correo asociado a tu cuenta de SkillQuest.',
      'Tu plataforma: iOS, Android o web.',
      'Tu versión de la app, si la sabes.',
      'Una breve descripción del problema y cualquier mensaje de error.'
    ],
    linksTitle: 'Enlaces útiles',
    privacyLink: 'Política de privacidad',
    deleteAccountLink: 'Eliminar cuenta',
    faqHeading: 'Preguntas frecuentes',
    faq: [
      {question: '¿Puedo probar SkillQuest gratis?', answer: 'Sí. SkillQuest tiene una versión gratuita con seguimiento de habilidades, temporizadores de concentración, XP, niveles y el modo invitado, así que puedes probarla antes de crear una cuenta o suscribirte.'},
      {question: '¿Cuál es la diferencia entre «Gratis», «Premium» y «Familia»?', answer: 'Gratis: todas las técnicas de temporizador, XP, niveles y estadísticas por día y semana, hasta 30 días atrás. Con una cuenta, también días activos, amigos y retos para adultos. Premium añade estadísticas por mes y año, análisis, objetivos a largo plazo y más. Familia ofrece Premium para un máximo de 6 miembros, además de herramientas para padres.'},
      {question: '¿Qué técnicas de temporizador de concentración incluye SkillQuest?', answer: 'SkillQuest incluye Pomodoro, Deep Work, 52-17, Flowtime, Hasta la hora y EMOM. Todas son gratis.'},
      {question: '¿Puedo usar Pomodoro en SkillQuest?', answer: 'Sí, Pomodoro es una de las técnicas de temporizador de concentración integradas, disponible en el plan gratuito.'},
      {question: '¿Qué son los XP, los niveles y los días activos?', answer: 'Cada sesión de concentración te da XP para la habilidad que hayas practicado: 1 XP por cada minuto completo. Los XP se van sumando hasta subir de nivel en cada habilidad. Un día en el que practicas al menos 10 minutos cuenta como día activo. Saltarte un día no te quita nada, y tu total de días activos nunca vuelve a cero.'},
      {question: '¿Qué pueden hacer los padres con «Familia»?', answer: 'Con «Familia», los padres pueden iniciar el temporizador para un hijo o hija desde su propio móvil, ver todas sus estadísticas y un informe semanal, fijar objetivos, enviar un mensaje de ánimo, acordar una recompensa y crear un plan de práctica. Además, cada miembro, hasta un máximo de 6, tiene Premium.'},
      {question: '¿Pueden los padres poner el temporizador por sus hijos?', answer: 'Sí. Con la suscripción «Familia», los padres y el propietario de la familia pueden iniciar temporizadores para los niños del grupo familiar. La sesión está vinculada a la cuenta del niño, así que su progreso y el tiempo que dedica a practicar siguen siendo visibles.'},
      {question: '¿Puedo ver cómo va mi hijo?', answer: 'Sí. Un grupo familiar gratuito muestra cuánto tiempo ha practicado tu hijo o hija en los últimos 7 días. Con la suscripción «Familia», también ves las sesiones, los XP, el tiempo por habilidad y la actividad reciente.'},
      {question: '¿SkillQuest es adecuada para niños?', answer: 'SkillQuest es para adultos y niños. Por debajo de la edad de consentimiento para servicios en línea de tu país (entre 13 y 16 años; 14 en España), un niño solo puede tener una cuenta con el permiso de un padre, una madre o un tutor. Hasta que un padre o una madre diga que sí, el progreso se queda en el dispositivo del niño. La política de privacidad explica qué recopilamos y quién ve qué.'},
      {question: '¿Cómo instalo SkillQuest en Android?', answer: 'Abre SkillQuest en Google Play y toca «Instalar». El boletín de esta web es aparte: no lo necesitas para instalar la app.'},
      {question: '¿Cómo se protegen mis datos?', answer: 'Las reglas de acceso determinan quién ve tus datos, y las conexiones están cifradas. Los padres ven el progreso de su hijo o hija si hay permiso para ello. Tus amigos ven tu nombre de usuario y tu nombre para mostrar. Si eres mayor de edad, también ven tu nivel y qué, cuándo y cuánto practicas, a menos que lo desactives. Más información en la política de privacidad.'},
      {question: '¿Cómo borro mi cuenta?', answer: 'Puedes solicitar la eliminación de tu cuenta desde la propia aplicación o a través de la página de eliminación de cuentas de esta web.'},
    ]
  },
  it: {
    metaTitle: 'Supporto - SkillQuest',
    metaDescription: 'Contatta il supporto SkillQuest per aiuto con account, abbonamento, timer o dati.',
    heading: 'Supporto',
    subtitle: 'Hai bisogno di aiuto con SkillQuest? Inviaci un messaggio e ti aiuteremo.',
    updatedLabel: 'Ultimo aggiornamento',
    updated: '2 gennaio 2027',
    emailTitle: 'Contattaci',
    emailBody: 'Per domande sull’app, l’account, gli abbonamenti, i pagamenti o la privacy, scrivici a {email}.',
    emailButton: 'Invia email',
    responseTitle: 'Tempi di risposta',
    responseItems: [
      'Domande generali: di solito entro 5 giorni lavorativi.',
      'Richieste privacy e dati: entro 30 giorni.',
      'Pagamenti e abbonamenti: il prima possibile, ma dipende da App Store o Google Play.'
    ],
    helpTitle: 'Come possiamo aiutarti?',
    helpItems: [
      {
        title: 'Account e accesso',
        body: 'Aiuto con l’accesso, l’account, il nome utente, il profilo e l’eliminazione dell’account.'
      },
      {
        title: 'Timer e progressi',
        body: 'Domande su timer, XP, giorni attivi, statistiche, sincronizzazione o notifiche.'
      },
      {
        title: 'Abbonamenti',
        body: 'Aiuto con Premium, Famiglia, il ripristino di un acquisto e gli abbonamenti su App Store o Google Play.'
      },
      {
        title: 'Privacy e dati',
        body: 'Domande su accesso, esportazione, correzione o eliminazione dei dati SkillQuest.'
      }
    ],
    includeTitle: 'Cosa includere nel messaggio',
    includeItems: [
      'L’email collegata al tuo account SkillQuest.',
      'La piattaforma: iOS, Android o web.',
      'La versione dell’app, se la conosci.',
      'Una breve descrizione del problema ed eventuali messaggi di errore.'
    ],
    linksTitle: 'Link utili',
    privacyLink: 'Informativa privacy',
    deleteAccountLink: 'Eliminazione account',
    faqHeading: 'Domande frequenti',
    faq: [
      {question: 'Posso provare SkillQuest gratis?', answer: 'Sì. SkillQuest offre un piano gratuito che include il monitoraggio delle abilità, i timer di concentrazione, l\'XP, i livelli e la Modalità ospite, così puoi provarlo prima di creare un account o di abbonarti.'},
      {question: 'Qual è la differenza tra Gratis, Premium e Famiglia?', answer: 'Gratis: tutte le tecniche di timer, XP, livelli e statistiche per giorno e settimana, fino a 30 giorni fa. Con un account, anche giorni attivi, amici e sfide per adulti. Premium aggiunge statistiche per mese e anno, analisi, obiettivi a lungo termine e altro ancora. Famiglia offre Premium a un massimo di 6 membri, più strumenti per i genitori.'},
      {question: 'Quali tecniche di timer di concentrazione supporta SkillQuest?', answer: 'SkillQuest supporta le tecniche Pomodoro, Deep Work, 52-17, Flowtime, Fino all’ora ed EMOM. Sono tutte gratuite.'},
      {question: 'Posso usare il metodo Pomodoro su SkillQuest?', answer: 'Sì, il Pomodoro è una delle tecniche di timer per la concentrazione integrate, disponibile nel piano gratuito.'},
      {question: 'Cosa sono gli XP, i livelli e i giorni attivi?', answer: 'Ogni sessione ti fa guadagnare XP per l’abilità che hai praticato: 1 XP per ogni minuto intero. Gli XP si sommano per raggiungere i livelli di ogni abilità. Un giorno in cui ti eserciti per almeno 10 minuti conta come giorno attivo. Un giorno saltato non ti toglie nulla e il tuo totale di giorni attivi non si azzera mai.'},
      {question: 'Cosa possono fare i genitori con il piano Famiglia?', answer: 'Con il piano Famiglia, i genitori possono avviare il timer per un figlio sul proprio telefono, vedere le statistiche complete e un rapporto settimanale, fissare obiettivi, inviare un incoraggiamento, concordare una ricompensa e creare un programma di pratica. Inoltre ogni membro, fino a 6, ha Premium.'},
      {question: 'I genitori possono avviare i timer per i propri figli?', answer: 'Sì. Con il piano Famiglia, i genitori e i proprietari possono avviare i timer per i figli all’interno del gruppo famiglia. La sessione è collegata all’account del figlio, quindi i suoi progressi e il tempo dedicato alla pratica rimangono visibili.'},
      {question: 'Posso vedere i progressi di mio figlio?', answer: 'Sì. Un gruppo famiglia gratuito mostra per quanto tempo tuo figlio si è esercitato negli ultimi 7 giorni. Con l’abbonamento Famiglia vedi anche le sessioni, gli XP, il tempo per abilità e l’attività recente.'},
      {question: 'SkillQuest è adatta ai bambini?', answer: 'SkillQuest è per adulti e bambini. Sotto l’età del consenso per i servizi online del tuo paese (tra 13 e 16 anni; 14 in Italia), un bambino può avere un account solo con il permesso di un genitore o di un tutore. Finché un genitore non dice sì, i progressi restano sul dispositivo del bambino. L’informativa sulla privacy spiega cosa raccogliamo e chi vede cosa.'},
      {question: 'Come installo SkillQuest su Android?', answer: 'Apri SkillQuest su Google Play e tocca «Installa». La newsletter di questo sito è una cosa a parte: non serve per installare l’app.'},
      {question: 'Come vengono protetti i miei dati?', answer: 'Le regole di accesso stabiliscono chi vede i tuoi dati, e le connessioni sono crittografate. I genitori vedono i progressi del figlio se è stato dato il permesso. Gli amici vedono il tuo nome utente e il tuo nome visualizzato. Se sei una persona adulta, vedono anche il tuo livello e cosa pratichi, quando e quanto, a meno che tu non disattivi la condivisione. Trovi di più nell’informativa sulla privacy.'},
      {question: 'Come faccio a eliminare il mio account?', answer: 'Puoi richiedere l\'eliminazione dell\'account direttamente dall\'app oppure tramite la pagina dedicata all\'eliminazione dell\'account su questo sito web.'},
    ]
  }
};

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  const safeLocale = isLocale(locale) ? locale : routing.defaultLocale;
  const copy = copyByLocale[safeLocale];

  return createPageMetadata({
    locale: safeLocale,
    path: '/support',
    title: copy.metaTitle,
    description: copy.metaDescription
  });
}

export default async function SupportPage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const copy = copyByLocale[locale] ?? copyByLocale.nl;
  const mailSubject = `SkillQuest support (${locale})`;
  const mailtoHref = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(mailSubject)}`;

  const hairline = {borderColor: 'var(--sq-border)'};

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(faqJsonLd(copy.faq))}}
      />
      <main className="theme-page min-h-screen">
        <header className="container-custom pb-10 pt-32 md:pt-36">
          <div className="max-w-3xl border-b pb-10" style={hairline}>
            <p className="text-sm font-semibold uppercase tracking-wide theme-eyebrow">
              {copy.updatedLabel}: <span className="nums">{copy.updated}</span>
            </p>
            <h1 className="mt-4 font-display text-section text-balance theme-title">
              {copy.heading}
            </h1>
            <p className="mt-4 text-lead theme-copy">{copy.subtitle}</p>
          </div>
        </header>

        <div className="container-custom pb-20">
          {/* Getting an email written is the job of this page, so the contact
              block leads and everything else is reference material below it. */}
          <div className="theme-highlight-band flex flex-col gap-5 rounded-2xl p-6 md:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-subsection font-bold theme-title">
                {copy.emailTitle}
              </h2>
              <p className="mt-2 theme-copy">
                {copy.emailBody.replace('{email}', SUPPORT_EMAIL)}
              </p>
            </div>
            <a href={mailtoHref} className="btn btn-primary whitespace-nowrap">
              {copy.emailButton}
            </a>
          </div>

          <section className="mt-16">
            <h2 className="font-display text-subsection font-bold theme-title">
              {copy.helpTitle}
            </h2>
            {/* Hairline grid rather than four boxes: the gap-px trick draws one
                shared rule between cells instead of four separate borders. */}
            <div
              className="mt-6 grid gap-px sm:grid-cols-2"
              style={{backgroundColor: 'var(--sq-border)'}}
            >
              {copy.helpItems.map((item) => (
                <div
                  key={item.title}
                  className="theme-page p-6"
                >
                  <h3 className="font-semibold theme-title">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed theme-copy">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-16 grid gap-10 border-t pt-12 md:grid-cols-2 md:gap-12" style={hairline}>
            <section>
              <h2 className="font-display text-subsection font-bold theme-title">
                {copy.responseTitle}
              </h2>
              <ul className="mt-5 space-y-3">
                {copy.responseItems.map((item) => (
                  <li key={item} className="flex gap-3 theme-copy">
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{backgroundColor: 'var(--sq-brand)'}}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-subsection font-bold theme-title">
                {copy.includeTitle}
              </h2>
              <ul className="mt-5 space-y-3">
                {copy.includeItems.map((item) => (
                  <li key={item} className="flex gap-3 theme-copy">
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{backgroundColor: 'var(--sq-border-strong)'}}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section id="faq" className="mt-16 scroll-mt-24 border-t pt-12" style={hairline}>
            <h2 className="font-display text-section text-balance theme-title">
              {copy.faqHeading}
            </h2>
            {/* Twelve answers open at once would bury the rest of the page, so
                they stay collapsed - a divided list, not twelve cards. */}
            <div className="mt-8 max-w-3xl border-t" style={hairline}>
              {copy.faq.map((item) => (
                <details
                  key={item.question}
                  className="group border-b"
                  style={hairline}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold marker:content-none theme-title">
                    <span>{item.question}</span>
                    <span
                      aria-hidden
                      className="shrink-0 text-xl leading-none transition-transform group-open:rotate-45 theme-eyebrow"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-5 pr-8 text-sm leading-relaxed theme-copy">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-16 border-t pt-12" style={hairline}>
            <h2 className="font-display text-subsection font-bold theme-title">
              {copy.linksTitle}
            </h2>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 theme-copy">
              <Link href="/privacy" className="underline hover:theme-title">
                {copy.privacyLink}
              </Link>
              <Link href="/delete-account" className="underline hover:theme-title">
                {copy.deleteAccountLink}
              </Link>
              <a href={WEBSITE_URL} className="underline hover:theme-title">
                www.skill-quest.app
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

