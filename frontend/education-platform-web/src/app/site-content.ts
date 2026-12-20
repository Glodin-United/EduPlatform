export interface ContentCard {
  eyebrow?: string;
  title: string;
  text: string;
  link?: string;
  linkLabel?: string;
}

export interface SitePage {
  title: string;
  intro: string;
  sectionTitle?: string;
  sectionText?: string;
  cards?: ContentCard[];
}

export const sitePages: Record<string, SitePage> = {
  about: {
    title: 'Über Glodin United',
    intro: 'Eine unabhängige Organisation, die Menschen, Wissen und Ideen zusammenbringt, um gesellschaftliche Entwicklung verantwortungsvoll mitzugestalten.',
    sectionTitle: 'Wer wir sind',
    sectionText: 'Die United Organization for Global Development and Innovation versteht sich als gemeinwohlorientierte Bildungs-, Forschungs- und Entwicklungsorganisation. Wir fördern Austausch, Zusammenarbeit und die Entwicklung tragfähiger Lösungen. Unsere Arbeit orientiert sich an Menschlichkeit, Offenheit, Verantwortung und nachhaltiger Wirkung.',
    cards: [
      { eyebrow: 'Auftrag', title: 'Gemeinwohl im Mittelpunkt', text: 'Wir richten unsere Aktivitäten auf gesellschaftlichen Nutzen und einen verantwortungsvollen Umgang mit Ressourcen aus.' },
      { eyebrow: 'Arbeitsweise', title: 'Zusammenarbeit ermöglichen', text: 'Wir verbinden fachliche Perspektiven, ehrenamtliches Engagement und institutionelle Partnerschaften.' },
      { eyebrow: 'Haltung', title: 'Wirkung statt Selbstdarstellung', text: 'Wir wollen Vorhaben nachvollziehbar planen, sorgfältig umsetzen und ihre Ergebnisse transparent machen.' }
    ]
  },
  vision: {
    title: 'Vision, Mission und Grundsätze',
    intro: 'Unsere Orientierung ist eine Gesellschaft, in der Menschen Zugang zu Wissen, Entwicklungsmöglichkeiten und wirksamer Mitgestaltung haben.',
    sectionTitle: 'Unser Selbstverständnis',
    sectionText: 'Glodin United möchte Entwicklung nicht nur beschreiben, sondern konkrete Möglichkeiten schaffen, sie gemeinsam zu gestalten. Dafür verbinden wir Bildung, Forschung, Innovation und gesellschaftliches Engagement.',
    cards: [
      { title: 'Vision', text: 'Eine solidarische und zukunftsfähige Gesellschaft, in der Wissen geteilt und Potenzial verantwortungsvoll entfaltet wird.' },
      { title: 'Mission', text: 'Wir initiieren und unterstützen Bildungs-, Forschungs-, Entwicklungs- und Innovationsvorhaben mit gemeinwohlorientierter Zielsetzung.' },
      { title: 'Grundsätze', text: 'Menschlichkeit, Unabhängigkeit, Transparenz, Chancengerechtigkeit, Nachhaltigkeit und fachliche Sorgfalt prägen unser Handeln.' }
    ]
  },
  organization: {
    title: 'Organisation und Struktur',
    intro: 'Eine nachvollziehbare Organisationsstruktur schafft klare Zuständigkeiten, verlässliche Entscheidungswege und Raum für Zusammenarbeit.',
    sectionTitle: 'Föderal und fachlich vernetzt',
    sectionText: 'Die organisatorische Konzeption sieht eine übergreifende Ebene sowie kontinentale und nationale Strukturen vor. Die konkrete Einrichtung einzelner Ebenen und Einheiten erfolgt schrittweise und entsprechend den tatsächlichen organisatorischen Voraussetzungen.',
    cards: [
      { eyebrow: 'Leitung', title: 'Präsidium', text: 'Das Präsidium verantwortet die satzungsgemäße Leitung und die strategische Ausrichtung der Organisation.', link: '/praesidium', linkLabel: 'Zum Präsidium' },
      { eyebrow: 'Organisation', title: 'Ressorts und Fachbereiche', text: 'Fachliche Aufgaben werden in Ressorts, Referaten und Fachbereichen strukturiert.', link: '/ressorts', linkLabel: 'Struktur ansehen' },
      { eyebrow: 'Zusammenarbeit', title: 'Ehrenamt und Team', text: 'Engagierte Menschen bringen ihre Kompetenzen in Projekte und organisatorische Aufgaben ein.', link: '/team', linkLabel: 'Team kennenlernen' }
    ]
  },
  presidium: {
    title: 'Das Präsidium',
    intro: 'Das Präsidium bildet das zentrale Leitungsorgan der Organisation und trägt Verantwortung für die ordnungsgemäße Führung und strategische Entwicklung.',
    sectionTitle: 'Verantwortung und Leitung',
    sectionText: 'Die personelle Besetzung, Vertretungsregelungen und Zuständigkeiten werden nach Abschluss der vereinsrechtlichen Gründungs- und Registerverfahren verbindlich veröffentlicht. Bis dahin werden keine unbestätigten Personen- oder Funktionsangaben dargestellt.',
    cards: [
      { title: 'Satzungsgemäße Leitung', text: 'Wahrnehmung der Aufgaben des vertretungsberechtigten Organs im Rahmen der geltenden Satzung.' },
      { title: 'Strategische Entwicklung', text: 'Festlegung von Zielen, Prioritäten und organisatorischen Rahmenbedingungen.' },
      { title: 'Aufsicht und Transparenz', text: 'Sorgfältiger Umgang mit Ressourcen, nachvollziehbare Entscheidungen und angemessene Rechenschaft.' }
    ]
  },
  team: {
    title: 'Menschen bei Glodin United',
    intro: 'Eine Organisation lebt von den Menschen, die Verantwortung übernehmen, Wissen teilen und gemeinsam an Lösungen arbeiten.',
    sectionTitle: 'Engagement in unterschiedlichen Rollen',
    sectionText: 'Unser Team soll fachliche Vielfalt und unterschiedliche Formen des Engagements vereinen. Personenprofile werden erst veröffentlicht, wenn Funktionen, Einwilligungen und Angaben abgestimmt sind.',
    cards: [
      { title: 'Hauptamtliche Mitarbeit', text: 'Fachliche und organisatorische Aufgaben mit klar definierten Verantwortungsbereichen.' },
      { title: 'Ehrenamtliches Engagement', text: 'Mitwirkung in Projekten, Fachbereichen und der organisatorischen Entwicklung.' },
      { title: 'Fachliche Mitwirkung', text: 'Zeitlich oder thematisch begrenzte Unterstützung durch Expertinnen, Experten und Kooperationspartner.' }
    ]
  },
  departments: {
    title: 'Ressorts und Fachbereiche',
    intro: 'Unsere fachliche Arbeit wird in klar abgegrenzten Aufgabenbereichen organisiert, die miteinander kooperieren.',
    sectionTitle: 'Fachliche Arbeitsfelder',
    sectionText: 'Die Ressortstruktur wird bedarfsgerecht aufgebaut. Die folgende Übersicht beschreibt vorgesehene Arbeitsfelder und stellt keine Aussage über bereits vollständig besetzte Einheiten dar.',
    cards: [
      { title: 'Organisation und Verwaltung', text: 'Personal, Ehrenamt, Finanzen, Fördermittel, Controlling, Recht und Verwaltung.' },
      { title: 'Bildung und Qualifizierung', text: 'Bildungsangebote, Jugendförderung, Kompetenzentwicklung und Wissensvermittlung.' },
      { title: 'Forschung und Entwicklung', text: 'Anwendungsorientierte Forschung, Innovation und die Entwicklung gesellschaftlich relevanter Lösungen.' },
      { title: 'IT und Digitalisierung', text: 'Digitale Infrastruktur, Informationssicherheit, Datenverantwortung und technische Entwicklung.' },
      { title: 'Humanitäre Hilfe und Teilhabe', text: 'Gemeinwohlorientierte Unterstützung, Teilhabe und internationale Entwicklungszusammenarbeit.' },
      { title: 'Schutz und Nachhaltigkeit', text: 'Kinderschutz, Tierschutz und verantwortungsvolle ökologische Entwicklung.' }
    ]
  },
  projects: {
    title: 'Projekte und Initiativen',
    intro: 'Aus gesellschaftlichen Herausforderungen entstehen konkrete Vorhaben. Wir entwickeln Projekte mit klarer Zielsetzung und nachvollziehbarer Wirkung.',
    sectionTitle: 'Von der Idee zur Umsetzung',
    sectionText: 'Projektinformationen werden veröffentlicht, sobald Ziele, Verantwortlichkeiten, Finanzierung und Umsetzungsstand belastbar dokumentiert sind. Die nachfolgenden Themenfelder beschreiben den inhaltlichen Rahmen.',
    cards: [
      { eyebrow: 'Bildung', title: 'Zugang zu Wissen', text: 'Initiativen zur Förderung von Bildung, Medienkompetenz und lebenslangem Lernen.' },
      { eyebrow: 'Innovation', title: 'Digitale Teilhabe', text: 'Entwicklung und Nutzung digitaler Lösungen, die Teilhabe und Zusammenarbeit erleichtern.' },
      { eyebrow: 'Gesellschaft', title: 'Engagement stärken', text: 'Unterstützung von Menschen und Initiativen, die sich für das Gemeinwohl einsetzen.' }
    ]
  },
  education: {
    title: 'Bildung, Forschung und Entwicklung',
    intro: 'Wissen ist eine zentrale Voraussetzung für selbstbestimmte Teilhabe und nachhaltige gesellschaftliche Entwicklung.',
    sectionTitle: 'Wissen wirksam machen',
    sectionText: 'Glodin United verbindet Bildungsarbeit mit Forschung, Entwicklung und Innovation. Dabei sollen wissenschaftliche Sorgfalt, verständliche Vermittlung und praktische Anwendbarkeit zusammenwirken.',
    cards: [
      { title: 'Bildung', text: 'Kompetenzen fördern, Wissen zugänglich machen und Lernmöglichkeiten eröffnen.' },
      { title: 'Forschung', text: 'Fragestellungen systematisch untersuchen und Erkenntnisse nachvollziehbar aufbereiten.' },
      { title: 'Entwicklung und Innovation', text: 'Erkenntnisse in verantwortungsvolle, praxistaugliche Ansätze überführen.' }
    ]
  },
  participate: {
    title: 'Mitwirken und unterstützen',
    intro: 'Gesellschaftliche Entwicklung gelingt durch Menschen, die ihre Zeit, Fähigkeiten und Perspektiven einbringen.',
    sectionTitle: 'Engagement mit Perspektive',
    sectionText: 'Ob ehrenamtlich, fachlich oder als Kooperationspartner: Möglichkeiten der Mitwirkung sollen transparent beschrieben und an klare Aufgaben sowie verlässliche Ansprechpersonen gebunden werden.',
    cards: [
      { title: 'Ehrenamt', text: 'Unterstütze organisatorische Aufgaben oder bringe dich in ein konkretes Vorhaben ein.' },
      { title: 'Fachliche Mitarbeit', text: 'Teile deine Kenntnisse und unterstütze die Entwicklung fachlicher Konzepte.' },
      { title: 'Kooperation', text: 'Entwickle mit uns gemeinsame Ansätze und tragfähige Partnerschaften.' }
    ]
  },
  news: {
    title: 'Aktuelles und Veröffentlichungen',
    intro: 'Hier informieren wir über Entwicklungen, öffentliche Termine, Projektergebnisse und Veröffentlichungen der Organisation.',
    sectionTitle: 'Informationen aus der Organisation',
    sectionText: 'Dieser Bereich ist für redaktionell gepflegte Meldungen vorgesehen. Veröffentlichungen werden mit Datum, verantwortlicher Stelle und gegebenenfalls weiterführenden Dokumenten versehen.',
    cards: [
      { title: 'Organisationsmitteilungen', text: 'Beschlüsse, organisatorische Entwicklungen und wichtige Hinweise.' },
      { title: 'Projektberichte', text: 'Einblicke in Ziele, Fortschritte und Ergebnisse unserer Vorhaben.' },
      { title: 'Publikationen', text: 'Fachbeiträge, Berichte und Informationsmaterialien.' }
    ]
  },
  contact: {
    title: 'Kontakt',
    intro: 'Du möchtest mit Glodin United in Kontakt treten, eine Kooperation anregen oder dich über Möglichkeiten der Mitwirkung informieren?',
    sectionTitle: 'Wir freuen uns auf deine Nachricht',
    sectionText: 'Für allgemeine Anfragen erreichst du die Organisation unter info@glodin-united.org. Bitte übermittle über diesen Kontaktweg keine vertraulichen oder besonders schützenswerten personenbezogenen Daten.',
    cards: [
      { title: 'Allgemeine Anfragen', text: 'info@glodin-united.org', link: 'mailto:info@glodin-united.org', linkLabel: 'E-Mail schreiben' },
      { title: 'Mitwirkung', text: 'Informationen zu Engagement und Zusammenarbeit findest du auf unserer Mitwirkungsseite.', link: '/mitwirken', linkLabel: 'Mitwirken' }
    ]
  },
  legal: {
    title: 'Impressum',
    intro: 'Angaben gemäß § 5 DDG. Diese Angaben müssen vor einer Veröffentlichung vollständig geprüft und ergänzt werden.',
    sectionTitle: 'Anbieterkennzeichnung',
    sectionText: 'United Organization for Global Development and Innovation\nGlodin United Organization\nRechtsform: Verein in Gründung\nVertretungsberechtigtes Organ: gemäß Satzung und nach wirksamer Bestellung\nE-Mail: info@glodin-united.org\n\nAnschrift, vertretungsberechtigte Personen, Registerangaben und gegebenenfalls Umsatzsteuerangaben sind vor dem Livebetrieb verbindlich einzutragen. Diese Seite ist ein redaktioneller Platzhalter und noch kein vollständiges Impressum.',
    cards: [
      { title: 'Verantwortlich für Inhalte', text: 'Die verantwortliche Person im Sinne des § 18 Abs. 2 MStV muss vor Veröffentlichung mit ladungsfähiger Anschrift ergänzt werden.' }
    ]
  },
  privacy: {
    title: 'Datenschutzhinweise',
    intro: 'Der Schutz personenbezogener Daten ist Bestandteil einer verantwortungsvollen Organisationsarbeit.',
    sectionTitle: 'Vor Veröffentlichung zu vervollständigen',
    sectionText: 'Diese Seite enthält noch keine vollständige Datenschutzerklärung. Vor dem produktiven Betrieb müssen insbesondere Hosting, Serverprotokolle, Kontaktaufnahme, Cookies, eingebundene Dienste, Aufbewahrungsfristen und Betroffenenrechte anhand der tatsächlich eingesetzten Technik geprüft und dokumentiert werden.',
    cards: [
      { title: 'Verantwortliche Stelle', text: 'Die vollständigen Kontaktdaten der datenschutzrechtlich verantwortlichen Stelle sind vor Veröffentlichung einzutragen.' },
      { title: 'Technische Dienste', text: 'Alle externen Dienste und Empfänger personenbezogener Daten müssen transparent benannt werden.' }
    ]
  }
};