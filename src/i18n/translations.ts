import type { SupportedLocale } from "./locales";
import {
    builderDe,
    builderEn,
    builderFr,
    builderIt,
    builderSi,
    type BuilderMessages,
} from "./builderMessages";
import {
    connectFormDe,
    connectFormEn,
    connectFormFr,
    connectFormIt,
    connectFormSi,
    type ConnectFormMessages,
} from "./connectFormMessages";

export type { BuilderMessages, ConnectFormMessages };

export type AppMessages = {
    common: {
        ok: string;
        back: string;
        unknownError: string;
        language: string;
        pwaReloadConfirm: string;
    };
    app: {
        configLoadError: string;
        errorLoadingTitle: string;
        mqttConnectFailed: string;
    };
    connectionInfo: {
        userName: string;
        protocol: string;
        hostName: string;
        port: string;
        path: string;
        mqttProtocol: string;
        clientId: string;
        disconnect: string;
    };
    mqttStatus: Record<
        | "Disconnected"
        | "Connecting"
        | "Closed"
        | "Offline"
        | "Connected"
        | "Error"
        | "Reconnecting"
        | "Disconnecting",
        string
    >;
    connectForm: ConnectFormMessages;
    upload: {
        nameLabel: string;
    };
    builder: BuilderMessages;
};

const en: AppMessages = {
    common: {
        ok: "OK",
        back: "Back",
        unknownError: "Unknown error.",
        language: "Language",
        pwaReloadConfirm: "New content available. Reload?",
    },
    app: {
        configLoadError: "Cannot load the application configuration",
        errorLoadingTitle: "Error loading SmartehMqtt",
        mqttConnectFailed: "Failed to connect to MQTT broker",
    },
    connectionInfo: {
        userName: "User name:",
        protocol: "Protocol:",
        hostName: "Host name:",
        port: "Port:",
        path: "Path:",
        mqttProtocol: "MQTT protocol:",
        clientId: "Client Id:",
        disconnect: "Disconnect",
    },
    mqttStatus: {
        Disconnected: "Disconnected",
        Connecting: "Connecting",
        Closed: "Closed",
        Offline: "Offline",
        Connected: "Connected",
        Error: "Error",
        Reconnecting: "Reconnecting",
        Disconnecting: "Disconnecting",
    },
    connectForm: connectFormEn,
    upload: {
        nameLabel: "Name:",
    },
    builder: builderEn,
};

const si: AppMessages = {
    ...en,
    common: {
        ok: "V redu",
        back: "Nazaj",
        unknownError: "Neznana napaka.",
        language: "Jezik",
        pwaReloadConfirm: "Na voljo je nova vsebina. Osvežim stran?",
    },
    app: {
        configLoadError: "Konfiguracije aplikacije ni mogoče naložiti",
        errorLoadingTitle: "Napaka pri nalaganju SmartehMqtt",
        mqttConnectFailed: "Povezava z MQTT brokerjem ni uspela",
    },
    connectionInfo: {
        userName: "Uporabniško ime:",
        protocol: "Protokol:",
        hostName: "Gostitelj:",
        port: "Vrata:",
        path: "Pot:",
        mqttProtocol: "MQTT protokol:",
        clientId: "ID odjemalca:",
        disconnect: "Prekini povezavo",
    },
    mqttStatus: {
        Disconnected: "Brez povezave",
        Connecting: "Vezava …",
        Closed: "Zaprto",
        Offline: "Brez povezave",
        Connected: "Povezano",
        Error: "Napaka",
        Reconnecting: "Ponovna vzpostavitev …",
        Disconnecting: "Prekinjanje …",
    },
    connectForm: connectFormSi,
    upload: {
        nameLabel: "Ime:",
    },
    builder: builderSi,
};

const it: AppMessages = {
    ...en,
    common: {
        ok: "OK",
        back: "Indietro",
        unknownError: "Errore sconosciuto.",
        language: "Lingua",
        pwaReloadConfirm: "Nuovo contenuto disponibile. Ricaricare?",
    },
    app: {
        configLoadError: "Impossibile caricare la configurazione dell'applicazione",
        errorLoadingTitle: "Errore durante il caricamento di SmartehMqtt",
        mqttConnectFailed: "Connessione al broker MQTT non riuscita",
    },
    connectionInfo: {
        userName: "Nome utente:",
        protocol: "Protocollo:",
        hostName: "Host:",
        port: "Porta:",
        path: "Percorso:",
        mqttProtocol: "Protocollo MQTT:",
        clientId: "ID client:",
        disconnect: "Disconnetti",
    },
    mqttStatus: {
        Disconnected: "Disconnesso",
        Connecting: "Connessione in corso",
        Closed: "Chiuso",
        Offline: "Offline",
        Connected: "Connesso",
        Error: "Errore",
        Reconnecting: "Riconnessione",
        Disconnecting: "Disconnessione",
    },
    connectForm: connectFormIt,
    upload: {
        nameLabel: "Nome:",
    },
    builder: builderIt,
};

const fr: AppMessages = {
    ...en,
    common: {
        ok: "OK",
        back: "Retour",
        unknownError: "Erreur inconnue.",
        language: "Langue",
        pwaReloadConfirm: "Nouveau contenu disponible. Recharger ?",
    },
    app: {
        configLoadError: "Impossible de charger la configuration de l'application",
        errorLoadingTitle: "Erreur de chargement de SmartehMqtt",
        mqttConnectFailed: "Échec de la connexion au courtier MQTT",
    },
    connectionInfo: {
        userName: "Nom d'utilisateur :",
        protocol: "Protocole :",
        hostName: "Hôte :",
        port: "Port :",
        path: "Chemin :",
        mqttProtocol: "Protocole MQTT :",
        clientId: "ID client :",
        disconnect: "Déconnecter",
    },
    mqttStatus: {
        Disconnected: "Déconnecté",
        Connecting: "Connexion",
        Closed: "Fermé",
        Offline: "Hors ligne",
        Connected: "Connecté",
        Error: "Erreur",
        Reconnecting: "Reconnexion",
        Disconnecting: "Déconnexion",
    },
    connectForm: connectFormFr,
    upload: {
        nameLabel: "Nom :",
    },
    builder: builderFr,
};

const de: AppMessages = {
    ...en,
    common: {
        ok: "OK",
        back: "Zurück",
        unknownError: "Unbekannter Fehler.",
        language: "Sprache",
        pwaReloadConfirm: "Neuer Inhalt verfügbar. Neu laden?",
    },
    app: {
        configLoadError: "Anwendungskonfiguration kann nicht geladen werden",
        errorLoadingTitle: "Fehler beim Laden von SmartehMqtt",
        mqttConnectFailed: "Verbindung zum MQTT-Broker fehlgeschlagen",
    },
    connectionInfo: {
        userName: "Benutzername:",
        protocol: "Protokoll:",
        hostName: "Hostname:",
        port: "Port:",
        path: "Pfad:",
        mqttProtocol: "MQTT-Protokoll:",
        clientId: "Client-ID:",
        disconnect: "Trennen",
    },
    mqttStatus: {
        Disconnected: "Getrennt",
        Connecting: "Verbindung wird hergestellt",
        Closed: "Geschlossen",
        Offline: "Offline",
        Connected: "Verbunden",
        Error: "Fehler",
        Reconnecting: "Wiederverbindung",
        Disconnecting: "Verbindung wird getrennt",
    },
    connectForm: connectFormDe,
    upload: {
        nameLabel: "Name:",
    },
    builder: builderDe,
};

const catalog: Record<SupportedLocale, AppMessages> = {
    en,
    si,
    it,
    fr,
    de,
};

export function getMessages(locale: SupportedLocale): AppMessages {
    return catalog[locale] ?? en;
}
