/** MQTT connection form labels and validation messages. */
export type ConnectFormMessages = {
    mqttTab: string;
    dashboardTab: string;
    stylesTab: string;
    connect: string;
    headerSmartehMqtt: string;
    headerDashboardConnection: string;
    url: string;
    user: string;
    password: string;
    clientId: string;
    keepAlive: string;
    protocolVersion: string;
    cleanSession: string;
    connectionTimeout: string;
    reconnectPeriod: string;
    lastWill: string;
    topic: string;
    payload: string;
    qos: string;
    retain: string;
    valUrlRequired: string;
    valKeepAlive: string;
    valProtocolVersion: string;
    valConnectTimeout: string;
    valReconnect: string;
    valWillTopic: string;
    valWillQos: string;
    valWillRetain: string;
    valDashboardUpload: string;
    connectionValuesErrorTitle: string;
    connectionValuesErrorMsg: string;
    connectionStorageErrorTitle: string;
    connectionStorageErrorMsg: string;
};

export const connectFormEn: ConnectFormMessages = {
    mqttTab: "MQTT Connection",
    dashboardTab: "Dashboard",
    stylesTab: "Styles",
    connect: "Connect",
    headerSmartehMqtt: "Smarteh MQTT",
    headerDashboardConnection: "Dashboard connection",
    url: "URL",
    user: "User",
    password: "Password",
    clientId: "Client ID",
    keepAlive: "Keep alive",
    protocolVersion: "Protocol version",
    cleanSession: "Clean session",
    connectionTimeout: "Connection timeout",
    reconnectPeriod: "Reconnect period",
    lastWill: "Last will message",
    topic: "Topic",
    payload: "Payload",
    qos: "QoS",
    retain: "Retain",
    valUrlRequired: "Please input the url of the MQTT broker.",
    valKeepAlive: "Please define a Keep alive value.",
    valProtocolVersion: "Please define a Protocol version.",
    valConnectTimeout: "Please define a Connection timeout value.",
    valReconnect: "Please define a Reconnect period value.",
    valWillTopic: "Please input the topic for the last will message.",
    valWillQos: "Please input the QoS for the last will message.",
    valWillRetain: "Please input the retain value for the last will message.",
    valDashboardUpload: "Please upload a dashboard definition file.",
    connectionValuesErrorTitle: "Connection values error",
    connectionValuesErrorMsg:
        "Please fix the values with validation messages",
    connectionStorageErrorTitle: "Connection error",
    connectionStorageErrorMsg:
        "Connection values cannot be stored locally. Please review the application permissions.",
};

export const connectFormSi: ConnectFormMessages = {
    mqttTab: "MQTT povezava",
    dashboardTab: "Nadzorna plošča",
    stylesTab: "Slogi",
    connect: "Poveži",
    headerSmartehMqtt: "Smarteh MQTT",
    headerDashboardConnection: "Povezava nadzorne plošče",
    url: "URL",
    user: "Uporabnik",
    password: "Geslo",
    clientId: "ID odjemalca",
    keepAlive: "Ohranjanje povezave",
    protocolVersion: "Različica protokola",
    cleanSession: "Čista seja",
    connectionTimeout: "Časovna omejitev povezave",
    reconnectPeriod: "Interval ponovne povezave",
    lastWill: "Zadnja volja (sporočilo)",
    topic: "Tema",
    payload: "Tovor",
    qos: "QoS",
    retain: "Obdrži",
    valUrlRequired: "Vnesite URL MQTT brokerja.",
    valKeepAlive: "Določite vrednost ohranjanja povezave.",
    valProtocolVersion: "Določite različico protokola.",
    valConnectTimeout: "Določite časovno omejitev povezave.",
    valReconnect: "Določite interval ponovne povezave.",
    valWillTopic: "Vnesite temo za sporočilo zadnje volje.",
    valWillQos: "Vnesite QoS za sporočilo zadnje volje.",
    valWillRetain: "Določite obdrževanje za sporočilo zadnje volje.",
    valDashboardUpload: "Naložite datoteko z definicijo nadzorne plošče.",
    connectionValuesErrorTitle: "Napaka v vrednostih povezave",
    connectionValuesErrorMsg: "Popravite vrednosti glede na sporočila validacije",
    connectionStorageErrorTitle: "Napaka pri povezavi",
    connectionStorageErrorMsg:
        "Vrednosti ni mogoče shraniti lokalno. Preverite dovoljenja aplikacije.",
};

export const connectFormIt: ConnectFormMessages = {
    mqttTab: "Connessione MQTT",
    dashboardTab: "Dashboard",
    stylesTab: "Stili",
    connect: "Connetti",
    headerSmartehMqtt: "Smarteh MQTT",
    headerDashboardConnection: "Connessione dashboard",
    url: "URL",
    user: "Utente",
    password: "Parola d'ordine",
    clientId: "ID client",
    keepAlive: "Mantenimento attivo",
    protocolVersion: "Versione protocollo",
    cleanSession: "Sessione pulita",
    connectionTimeout: "Timeout connessione",
    reconnectPeriod: "Periodo riconnessione",
    lastWill: "Testamento (ultimo messaggio)",
    topic: "Argomento",
    payload: "Corpo messaggio",
    qos: "QoS",
    retain: "Conserva",
    valUrlRequired: "Inserire l'URL del broker MQTT.",
    valKeepAlive: "Definire un valore di mantenimento attivo.",
    valProtocolVersion: "Definire la versione del protocollo.",
    valConnectTimeout: "Definire il timeout di connessione.",
    valReconnect: "Definire il periodo di riconnessione.",
    valWillTopic: "Inserire l'argomento per il messaggio di testamento.",
    valWillQos: "Inserire il QoS per il messaggio di testamento.",
    valWillRetain: "Impostare la conservazione per il messaggio di testamento.",
    valDashboardUpload: "Caricare un file di definizione della dashboard.",
    connectionValuesErrorTitle: "Errore nei valori di connessione",
    connectionValuesErrorMsg:
        "Correggere i valori in base ai messaggi di validazione",
    connectionStorageErrorTitle: "Errore di connessione",
    connectionStorageErrorMsg:
        "Impossibile salvare i valori in locale. Verificare i permessi dell'applicazione.",
};

export const connectFormFr: ConnectFormMessages = {
    mqttTab: "Connexion MQTT",
    dashboardTab: "Tableau de bord",
    stylesTab: "Styles",
    connect: "Connecter",
    headerSmartehMqtt: "Smarteh MQTT",
    headerDashboardConnection: "Connexion au tableau de bord",
    url: "URL",
    user: "Utilisateur",
    password: "Mot de passe",
    clientId: "ID client",
    keepAlive: "Maintien de connexion",
    protocolVersion: "Version du protocole",
    cleanSession: "Session propre",
    connectionTimeout: "Délai de connexion",
    reconnectPeriod: "Période de reconnexion",
    lastWill: "Dernière volonté (message)",
    topic: "Sujet",
    payload: "Charge utile",
    qos: "QoS",
    retain: "Conserver",
    valUrlRequired: "Saisir l'URL du courtier MQTT.",
    valKeepAlive: "Définir une valeur de maintien de connexion.",
    valProtocolVersion: "Définir la version du protocole.",
    valConnectTimeout: "Définir le délai de connexion.",
    valReconnect: "Définir la période de reconnexion.",
    valWillTopic: "Saisir le sujet du message de dernière volonté.",
    valWillQos: "Saisir le QoS du message de dernière volonté.",
    valWillRetain:
        "Définir la conservation pour le message de dernière volonté.",
    valDashboardUpload:
        "Téléverser un fichier de définition du tableau de bord.",
    connectionValuesErrorTitle: "Erreur de valeurs de connexion",
    connectionValuesErrorMsg:
        "Corrigez les valeurs selon les messages de validation",
    connectionStorageErrorTitle: "Erreur de connexion",
    connectionStorageErrorMsg:
        "Impossible d'enregistrer les valeurs localement. Vérifiez les permissions de l'application.",
};

export const connectFormDe: ConnectFormMessages = {
    mqttTab: "MQTT-Verbindung",
    dashboardTab: "Dashboard",
    stylesTab: "Stile",
    connect: "Verbinden",
    headerSmartehMqtt: "Smarteh MQTT",
    headerDashboardConnection: "Dashboard-Verbindung",
    url: "URL",
    user: "Benutzer",
    password: "Passwort",
    clientId: "Client-ID",
    keepAlive: "Verbindungsüberwachung",
    protocolVersion: "Protokollversion",
    cleanSession: "Saubere Sitzung",
    connectionTimeout: "Verbindungs-Timeout",
    reconnectPeriod: "Wiederverbindungsintervall",
    lastWill: "Letzter Wille (Nachricht)",
    topic: "Thema",
    payload: "Nutzdaten",
    qos: "QoS",
    retain: "Beibehalten",
    valUrlRequired: "Bitte die URL des MQTT-Brokers eingeben.",
    valKeepAlive: "Bitte einen Wert für die Verbindungsüberwachung angeben.",
    valProtocolVersion: "Bitte die Protokollversion angeben.",
    valConnectTimeout: "Bitte das Verbindungs-Timeout angeben.",
    valReconnect: "Bitte das Wiederverbindungsintervall angeben.",
    valWillTopic: "Bitte das Thema für die Last-Will-Nachricht eingeben.",
    valWillQos: "Bitte den QoS für die Last-Will-Nachricht eingeben.",
    valWillRetain:
        "Bitte Beibehalten für die Last-Will-Nachricht angeben.",
    valDashboardUpload:
        "Bitte eine Dashboard-Definitionsdatei hochladen.",
    connectionValuesErrorTitle: "Fehler bei Verbindungswerten",
    connectionValuesErrorMsg:
        "Bitte die Werte anhand der Validierungsmeldungen korrigieren",
    connectionStorageErrorTitle: "Verbindungsfehler",
    connectionStorageErrorMsg:
        "Werte können nicht lokal gespeichert werden. Bitte Anwendungsberechtigungen prüfen.",
};
