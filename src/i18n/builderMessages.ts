/** Builder / theme UI strings (dashboard + styles tabs). */
export type BuilderMessages = {
    visualTab: string;
    advancedTab: string;
    paletteTitle: string;
    canvasTitle: string;
    pageTitle: string;
    defaultPageTitle: string;
    basicTemplateTitle: string;
    deleteWidget: string;
    duplicateWidget: string;
    emptyCanvas: string;
    generatedHint: string;
    loadBasicTemplate: string;
    propertiesTitle: string;
    selectWidgetHint: string;
    formatMin: string;
    formatMax: string;
    formatStep: string;
    themeTitle: string;
    pageBackground: string;
    cardBackground: string;
    accentColor: string;
    textColor: string;
    borderRadius: string;
    buttonStyle: string;
    themeHint: string;
    gridHint: string;
    dragToReorder: string;
    categories: {
        controls: string;
        display: string;
        tools: string;
        layout: string;
    };
    widgets: {
        inputCard: string;
        viewCard: string;
        sliderUnit: string;
        switchUnit: string;
        switchCard: string;
        buttonUnit: string;
        viewUnit: string;
        logTool: string;
        card: string;
    };
    fields: {
        title: string;
        topic: string;
        topicPubSub: string;
        subtopic: string;
        formatKind: string;
        retain: string;
        span: string;
        buttonLabel: string;
        iconText: string;
        topicPlaceholder: string;
    };
    spanOptions: {
        default: string;
        double: string;
        full: string;
    };
    buttonStyles: {
        standard: string;
        iconOnTop: string;
    };
    formats: {
        string: string;
        celsius: string;
        fahrenheit: string;
        percent: string;
        numeric: string;
        switchIconValue: string;
        bulbIconValue: string;
        moonIconValue: string;
        starIconValue: string;
        heartIconValue: string;
        switchIcon: string;
        bulbIcon: string;
        moonIcon: string;
        starIcon: string;
        heartIcon: string;
        linearGauge: string;
        progressGauge: string;
        dashboardGauge: string;
        circularGauge: string;
        simpleGauge: string;
        plcBOOL: string;
        plcSINT: string;
        plcUSINT: string;
        plcBYTE: string;
        plcINT: string;
        plcUINT: string;
        plcWORD: string;
        plcDINT: string;
        plcUDINT: string;
        plcDWORD: string;
        plcLINT: string;
        plcULINT: string;
        plcLWORD: string;
        plcREAL: string;
        plcLREAL: string;
    };
};

const formatsEn: BuilderMessages["formats"] = {
    string: "Text",
    celsius: "Temperature (°C)",
    fahrenheit: "Temperature (°F)",
    percent: "Percent",
    numeric: "Number (custom range)",
    switchIconValue: "Switch (button)",
    bulbIconValue: "Bulb (button)",
    moonIconValue: "Moon (button)",
    starIconValue: "Star (button)",
    heartIconValue: "Heart (button)",
    switchIcon: "Switch icon",
    bulbIcon: "Bulb icon",
    moonIcon: "Moon icon",
    starIcon: "Star icon",
    heartIcon: "Heart icon",
    linearGauge: "Linear gauge",
    progressGauge: "Progress gauge",
    dashboardGauge: "Dashboard gauge",
    circularGauge: "Circular gauge",
    simpleGauge: "Simple gauge",
    plcBOOL: "PLC BOOL",
    plcSINT: "PLC SINT",
    plcUSINT: "PLC USINT",
    plcBYTE: "PLC BYTE",
    plcINT: "PLC INT",
    plcUINT: "PLC UINT",
    plcWORD: "PLC WORD",
    plcDINT: "PLC DINT",
    plcUDINT: "PLC UDINT",
    plcDWORD: "PLC DWORD",
    plcLINT: "PLC LINT",
    plcULINT: "PLC ULINT",
    plcLWORD: "PLC LWORD",
    plcREAL: "PLC REAL",
    plcLREAL: "PLC LREAL",
};

export const builderEn: BuilderMessages = {
    visualTab: "Visual builder",
    advancedTab: "Advanced (code)",
    paletteTitle: "Add widgets",
    canvasTitle: "Dashboard layout",
    pageTitle: "Page title",
    defaultPageTitle: "My dashboard",
    basicTemplateTitle: "Basic units",
    deleteWidget: "Remove",
    duplicateWidget: "Copy",
    emptyCanvas:
        "Click a widget type on the left to add it. Drag rows to reorder.",
    generatedHint:
        "Your dashboard is saved as JSX automatically. Experts can edit code in the Advanced tab.",
    loadBasicTemplate: "Load starter template",
    propertiesTitle: "Properties",
    selectWidgetHint: "Select a widget to edit its settings.",
    formatMin: "Min",
    formatMax: "Max",
    formatStep: "Step",
    themeTitle: "Theme",
    pageBackground: "Page background",
    cardBackground: "Card background",
    accentColor: "Accent color",
    textColor: "Text color",
    borderRadius: "Corner radius (px)",
    buttonStyle: "Button style",
    themeHint:
        "Theme CSS is generated automatically. Use Advanced for custom CSS.",
    gridHint:
        "Same responsive grid as the live dashboard. Drag widgets to reorder; use Grid width for full row or double width.",
    dragToReorder: "Drag to reorder",
    categories: {
        controls: "Controls",
        display: "Display",
        tools: "Tools",
        layout: "Layout",
    },
    widgets: {
        inputCard: "Input card",
        viewCard: "View card",
        sliderUnit: "Slider",
        switchUnit: "Switch",
        switchCard: "Switch card",
        buttonUnit: "Button",
        viewUnit: "View (icon only)",
        logTool: "MQTT log",
        card: "Group (card)",
    },
    fields: {
        title: "Title",
        topic: "MQTT topic",
        topicPubSub: "MQTT topic (pub & sub)",
        subtopic: "Subscribe topic",
        formatKind: "Value format",
        retain: "Retain messages",
        span: "Grid width",
        buttonLabel: "Button label",
        iconText: "Icon text",
        topicPlaceholder: "SmartehMqtt/device/value",
    },
    spanOptions: {
        default: "Normal",
        double: "Double width",
        full: "Full row",
    },
    buttonStyles: {
        standard: "Standard",
        iconOnTop: "Icon on top",
    },
    formats: formatsEn,
};

const formatsSi: BuilderMessages["formats"] = {
    string: "Besedilo",
    celsius: "Temperatura (°C)",
    fahrenheit: "Temperatura (°F)",
    percent: "Odstotek",
    numeric: "Število (poljubno območje)",
    switchIconValue: "Stikalo (gumb)",
    bulbIconValue: "Žarnica (gumb)",
    moonIconValue: "Luna (gumb)",
    starIconValue: "Zvezda (gumb)",
    heartIconValue: "Srce (gumb)",
    switchIcon: "Ikona stikala",
    bulbIcon: "Ikona žarnice",
    moonIcon: "Ikona lune",
    starIcon: "Ikona zvezde",
    heartIcon: "Ikona srca",
    linearGauge: "Linearni merilnik",
    progressGauge: "Merilnik napredka",
    dashboardGauge: "Merilnik na plošči",
    circularGauge: "Krožni merilnik",
    simpleGauge: "Preprost merilnik",
    plcBOOL: "PLC BOOL",
    plcSINT: "PLC SINT",
    plcUSINT: "PLC USINT",
    plcBYTE: "PLC BYTE",
    plcINT: "PLC INT",
    plcUINT: "PLC UINT",
    plcWORD: "PLC WORD",
    plcDINT: "PLC DINT",
    plcUDINT: "PLC UDINT",
    plcDWORD: "PLC DWORD",
    plcLINT: "PLC LINT",
    plcULINT: "PLC ULINT",
    plcLWORD: "PLC LWORD",
    plcREAL: "PLC REAL",
    plcLREAL: "PLC LREAL",
};

export const builderSi: BuilderMessages = {
    ...builderEn,
    visualTab: "Vizualni urejevalnik",
    advancedTab: "Napredno (koda)",
    paletteTitle: "Dodaj gradnike",
    canvasTitle: "Postavitev nadzorne plošče",
    pageTitle: "Naslov strani",
    defaultPageTitle: "Moja nadzorna plošča",
    basicTemplateTitle: "Osnovne enote",
    deleteWidget: "Odstrani",
    duplicateWidget: "Kopiraj",
    emptyCanvas:
        "Kliknite vrsto gradnika na levi za dodajanje. Povlecite vrstice za razvrščanje.",
    generatedHint:
        "Nadzorna plošča se samodejno shrani kot JSX. Strokovnjaki lahko urejajo kodo v zavihku Napredno.",
    loadBasicTemplate: "Naloži začetno predlogo",
    propertiesTitle: "Lastnosti",
    selectWidgetHint: "Izberite gradnik za urejanje nastavitev.",
    formatMin: "Min",
    formatMax: "Maks",
    formatStep: "Korak",
    themeTitle: "Tema",
    pageBackground: "Ozadje strani",
    cardBackground: "Ozadje kartice",
    accentColor: "Poudarna barva",
    textColor: "Barva besedila",
    borderRadius: "Zaobljenost kotov (px)",
    buttonStyle: "Slog gumba",
    themeHint:
        "CSS teme se ustvari samodejno. Za lasten CSS uporabite Napredno.",
    gridHint:
        "Ista odzivna mreža kot na živi nadzorni plošči. Povlecite gradnike za razvrščanje; širina mreže za polno vrsto ali dvojno širino.",
    dragToReorder: "Povleci za razvrščanje",
    categories: {
        controls: "Kontrole",
        display: "Prikaz",
        tools: "Orodja",
        layout: "Postavitev",
    },
    widgets: {
        inputCard: "Vnosna kartica",
        viewCard: "Prikazna kartica",
        sliderUnit: "Drsnik",
        switchUnit: "Stikalo",
        switchCard: "Kartica stikala",
        buttonUnit: "Gumb",
        viewUnit: "Prikaz (samo ikona)",
        logTool: "MQTT dnevnik",
        card: "Skupina (kartica)",
    },
    fields: {
        title: "Naslov",
        topic: "MQTT tema",
        topicPubSub: "MQTT tema (objava in naročnina)",
        subtopic: "Tema naročnine",
        formatKind: "Oblika vrednosti",
        retain: "Obdrži sporočila",
        span: "Širina v mreži",
        buttonLabel: "Oznaka gumba",
        iconText: "Besedilo ikone",
        topicPlaceholder: "SmartehMqtt/naprava/vrednost",
    },
    spanOptions: {
        default: "Navadno",
        double: "Dvojna širina",
        full: "Polna vrsta",
    },
    buttonStyles: {
        standard: "Standardno",
        iconOnTop: "Ikona zgoraj",
    },
    formats: formatsSi,
};

const formatsIt: BuilderMessages["formats"] = {
    string: "Testo",
    celsius: "Temperatura (°C)",
    fahrenheit: "Temperatura (°F)",
    percent: "Percentuale",
    numeric: "Numero (intervallo personalizzato)",
    switchIconValue: "Interruttore (pulsante)",
    bulbIconValue: "Lampadina (pulsante)",
    moonIconValue: "Luna (pulsante)",
    starIconValue: "Stella (pulsante)",
    heartIconValue: "Cuore (pulsante)",
    switchIcon: "Icona interruttore",
    bulbIcon: "Icona lampadina",
    moonIcon: "Icona luna",
    starIcon: "Icona stella",
    heartIcon: "Icona cuore",
    linearGauge: "Indicatore lineare",
    progressGauge: "Indicatore di progresso",
    dashboardGauge: "Indicatore dashboard",
    circularGauge: "Indicatore circolare",
    simpleGauge: "Indicatore semplice",
    plcBOOL: "PLC BOOL",
    plcSINT: "PLC SINT",
    plcUSINT: "PLC USINT",
    plcBYTE: "PLC BYTE",
    plcINT: "PLC INT",
    plcUINT: "PLC UINT",
    plcWORD: "PLC WORD",
    plcDINT: "PLC DINT",
    plcUDINT: "PLC UDINT",
    plcDWORD: "PLC DWORD",
    plcLINT: "PLC LINT",
    plcULINT: "PLC ULINT",
    plcLWORD: "PLC LWORD",
    plcREAL: "PLC REAL",
    plcLREAL: "PLC LREAL",
};

export const builderIt: BuilderMessages = {
    ...builderEn,
    visualTab: "Builder visuale",
    advancedTab: "Avanzato (codice)",
    paletteTitle: "Aggiungi widget",
    canvasTitle: "Disposizione dashboard",
    pageTitle: "Titolo pagina",
    defaultPageTitle: "La mia dashboard",
    basicTemplateTitle: "Unità di base",
    deleteWidget: "Rimuovi",
    duplicateWidget: "Copia",
    emptyCanvas:
        "Clicca un tipo di widget a sinistra per aggiungerlo. Trascina le righe per riordinare.",
    generatedHint:
        "La dashboard viene salvata automaticamente come JSX. Gli esperti possono modificare il codice nella scheda Avanzato.",
    loadBasicTemplate: "Carica modello iniziale",
    propertiesTitle: "Proprietà",
    selectWidgetHint: "Seleziona un widget per modificarne le impostazioni.",
    formatMin: "Min",
    formatMax: "Max",
    formatStep: "Passo",
    themeTitle: "Tema",
    pageBackground: "Sfondo pagina",
    cardBackground: "Sfondo scheda",
    accentColor: "Colore accento",
    textColor: "Colore testo",
    borderRadius: "Raggio angoli (px)",
    buttonStyle: "Stile pulsante",
    themeHint:
        "Il CSS del tema viene generato automaticamente. Usa Avanzato per CSS personalizzato.",
    gridHint:
        "Stessa griglia reattiva della dashboard live. Trascina i widget per riordinare; usa Larghezza griglia per riga intera o doppia larghezza.",
    dragToReorder: "Trascina per riordinare",
    categories: {
        controls: "Controlli",
        display: "Visualizzazione",
        tools: "Strumenti",
        layout: "Layout",
    },
    widgets: {
        inputCard: "Scheda input",
        viewCard: "Scheda visualizzazione",
        sliderUnit: "Slider",
        switchUnit: "Interruttore",
        switchCard: "Scheda interruttore",
        buttonUnit: "Pulsante",
        viewUnit: "Vista (solo icona)",
        logTool: "Log MQTT",
        card: "Gruppo (scheda)",
    },
    fields: {
        title: "Titolo",
        topic: "Topic MQTT",
        topicPubSub: "Topic MQTT (pub e sub)",
        subtopic: "Topic sottoscrizione",
        formatKind: "Formato valore",
        retain: "Conserva messaggi",
        span: "Larghezza griglia",
        buttonLabel: "Etichetta pulsante",
        iconText: "Testo icona",
        topicPlaceholder: "SmartehMqtt/dispositivo/valore",
    },
    spanOptions: {
        default: "Normale",
        double: "Doppia larghezza",
        full: "Riga intera",
    },
    buttonStyles: {
        standard: "Standard",
        iconOnTop: "Icona in alto",
    },
    formats: formatsIt,
};

const formatsFr: BuilderMessages["formats"] = {
    string: "Texte",
    celsius: "Température (°C)",
    fahrenheit: "Température (°F)",
    percent: "Pourcentage",
    numeric: "Nombre (plage personnalisée)",
    switchIconValue: "Interrupteur (bouton)",
    bulbIconValue: "Ampoule (bouton)",
    moonIconValue: "Lune (bouton)",
    starIconValue: "Étoile (bouton)",
    heartIconValue: "Cœur (bouton)",
    switchIcon: "Icône interrupteur",
    bulbIcon: "Icône ampoule",
    moonIcon: "Icône lune",
    starIcon: "Icône étoile",
    heartIcon: "Icône cœur",
    linearGauge: "Jauge linéaire",
    progressGauge: "Jauge de progression",
    dashboardGauge: "Jauge tableau de bord",
    circularGauge: "Jauge circulaire",
    simpleGauge: "Jauge simple",
    plcBOOL: "PLC BOOL",
    plcSINT: "PLC SINT",
    plcUSINT: "PLC USINT",
    plcBYTE: "PLC BYTE",
    plcINT: "PLC INT",
    plcUINT: "PLC UINT",
    plcWORD: "PLC WORD",
    plcDINT: "PLC DINT",
    plcUDINT: "PLC UDINT",
    plcDWORD: "PLC DWORD",
    plcLINT: "PLC LINT",
    plcULINT: "PLC ULINT",
    plcLWORD: "PLC LWORD",
    plcREAL: "PLC REAL",
    plcLREAL: "PLC LREAL",
};

export const builderFr: BuilderMessages = {
    ...builderEn,
    visualTab: "Constructeur visuel",
    advancedTab: "Avancé (code)",
    paletteTitle: "Ajouter des widgets",
    canvasTitle: "Disposition du tableau de bord",
    pageTitle: "Titre de la page",
    defaultPageTitle: "Mon tableau de bord",
    basicTemplateTitle: "Unités de base",
    deleteWidget: "Supprimer",
    duplicateWidget: "Copier",
    emptyCanvas:
        "Cliquez sur un type de widget à gauche pour l'ajouter. Glissez les lignes pour réordonner.",
    generatedHint:
        "Votre tableau de bord est enregistré automatiquement en JSX. Les experts peuvent modifier le code dans l'onglet Avancé.",
    loadBasicTemplate: "Charger le modèle de départ",
    propertiesTitle: "Propriétés",
    selectWidgetHint: "Sélectionnez un widget pour modifier ses paramètres.",
    formatMin: "Min",
    formatMax: "Max",
    formatStep: "Pas",
    themeTitle: "Thème",
    pageBackground: "Arrière-plan de la page",
    cardBackground: "Arrière-plan de la carte",
    accentColor: "Couleur d'accent",
    textColor: "Couleur du texte",
    borderRadius: "Rayon des coins (px)",
    buttonStyle: "Style du bouton",
    themeHint:
        "Le CSS du thème est généré automatiquement. Utilisez Avancé pour un CSS personnalisé.",
    gridHint:
        "Même grille réactive que le tableau de bord en direct. Glissez les widgets pour réordonner ; utilisez Largeur grille pour une ligne entière ou double largeur.",
    dragToReorder: "Glisser pour réordonner",
    categories: {
        controls: "Contrôles",
        display: "Affichage",
        tools: "Outils",
        layout: "Disposition",
    },
    widgets: {
        inputCard: "Carte saisie",
        viewCard: "Carte affichage",
        sliderUnit: "Curseur",
        switchUnit: "Interrupteur",
        switchCard: "Carte interrupteur",
        buttonUnit: "Bouton",
        viewUnit: "Vue (icône seule)",
        logTool: "Journal MQTT",
        card: "Groupe (carte)",
    },
    fields: {
        title: "Titre",
        topic: "Sujet MQTT",
        topicPubSub: "Sujet MQTT (pub et sub)",
        subtopic: "Sujet d'abonnement",
        formatKind: "Format de valeur",
        retain: "Conserver les messages",
        span: "Largeur grille",
        buttonLabel: "Libellé du bouton",
        iconText: "Texte de l'icône",
        topicPlaceholder: "SmartehMqtt/appareil/valeur",
    },
    spanOptions: {
        default: "Normal",
        double: "Double largeur",
        full: "Ligne entière",
    },
    buttonStyles: {
        standard: "Standard",
        iconOnTop: "Icône en haut",
    },
    formats: formatsFr,
};

const formatsDe: BuilderMessages["formats"] = {
    string: "Text",
    celsius: "Temperatur (°C)",
    fahrenheit: "Temperatur (°F)",
    percent: "Prozent",
    numeric: "Zahl (eigener Bereich)",
    switchIconValue: "Schalter (Taste)",
    bulbIconValue: "Glühbirne (Taste)",
    moonIconValue: "Mond (Taste)",
    starIconValue: "Stern (Taste)",
    heartIconValue: "Herz (Taste)",
    switchIcon: "Schalter-Symbol",
    bulbIcon: "Glühbirnen-Symbol",
    moonIcon: "Mond-Symbol",
    starIcon: "Stern-Symbol",
    heartIcon: "Herz-Symbol",
    linearGauge: "Lineares Messgerät",
    progressGauge: "Fortschrittsanzeige",
    dashboardGauge: "Dashboard-Anzeige",
    circularGauge: "Kreisanzeige",
    simpleGauge: "Einfache Anzeige",
    plcBOOL: "PLC BOOL",
    plcSINT: "PLC SINT",
    plcUSINT: "PLC USINT",
    plcBYTE: "PLC BYTE",
    plcINT: "PLC INT",
    plcUINT: "PLC UINT",
    plcWORD: "PLC WORD",
    plcDINT: "PLC DINT",
    plcUDINT: "PLC UDINT",
    plcDWORD: "PLC DWORD",
    plcLINT: "PLC LINT",
    plcULINT: "PLC ULINT",
    plcLWORD: "PLC LWORD",
    plcREAL: "PLC REAL",
    plcLREAL: "PLC LREAL",
};

export const builderDe: BuilderMessages = {
    ...builderEn,
    visualTab: "Visueller Editor",
    advancedTab: "Erweitert (Code)",
    paletteTitle: "Widgets hinzufügen",
    canvasTitle: "Dashboard-Layout",
    pageTitle: "Seitentitel",
    defaultPageTitle: "Mein Dashboard",
    basicTemplateTitle: "Basiseinheiten",
    deleteWidget: "Entfernen",
    duplicateWidget: "Kopieren",
    emptyCanvas:
        "Klicken Sie links auf einen Widget-Typ zum Hinzufügen. Zeilen zum Sortieren ziehen.",
    generatedHint:
        "Ihr Dashboard wird automatisch als JSX gespeichert. Experten können im Tab Erweitert Code bearbeiten.",
    loadBasicTemplate: "Startvorlage laden",
    propertiesTitle: "Eigenschaften",
    selectWidgetHint: "Widget auswählen, um Einstellungen zu bearbeiten.",
    formatMin: "Min",
    formatMax: "Max",
    formatStep: "Schritt",
    themeTitle: "Design",
    pageBackground: "Seitenhintergrund",
    cardBackground: "Kartenhintergrund",
    accentColor: "Akzentfarbe",
    textColor: "Textfarbe",
    borderRadius: "Eckenradius (px)",
    buttonStyle: "Button-Stil",
    themeHint:
        "Design-CSS wird automatisch erzeugt. Für eigenes CSS den Tab Erweitert verwenden.",
    gridHint:
        "Gleiches responsives Raster wie im Live-Dashboard. Widgets zum Sortieren ziehen; Rasterbreite für volle Zeile oder doppelte Breite.",
    dragToReorder: "Ziehen zum Sortieren",
    categories: {
        controls: "Steuerung",
        display: "Anzeige",
        tools: "Werkzeuge",
        layout: "Layout",
    },
    widgets: {
        inputCard: "Eingabekarte",
        viewCard: "Anzeigekarte",
        sliderUnit: "Schieberegler",
        switchUnit: "Schalter",
        switchCard: "Schalterkarte",
        buttonUnit: "Taste",
        viewUnit: "Ansicht (nur Symbol)",
        logTool: "MQTT-Protokoll",
        card: "Gruppe (Karte)",
    },
    fields: {
        title: "Titel",
        topic: "MQTT-Thema",
        topicPubSub: "MQTT-Thema (Pub & Sub)",
        subtopic: "Abonnement-Thema",
        formatKind: "Werteformat",
        retain: "Nachrichten behalten",
        span: "Rasterbreite",
        buttonLabel: "Button-Beschriftung",
        iconText: "Symboltext",
        topicPlaceholder: "SmartehMqtt/geraet/wert",
    },
    spanOptions: {
        default: "Normal",
        double: "Doppelte Breite",
        full: "Volle Zeile",
    },
    buttonStyles: {
        standard: "Standard",
        iconOnTop: "Symbol oben",
    },
    formats: formatsDe,
};
