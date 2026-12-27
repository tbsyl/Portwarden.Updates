# Portwarden Updates

Öffentliche Versionshinweise für [Portwarden Server](https://github.com/tbsyl/Portwarden.Updates/releases).

| Kanal | Signiertes Manifest |
| --- | --- |
| Stable | [stable.json](https://raw.githubusercontent.com/tbsyl/Portwarden.Updates/main/stable.json) |
| Beta einschließlich Stable | [beta.json](https://raw.githubusercontent.com/tbsyl/Portwarden.Updates/main/beta.json) |

Die Dateien enthalten die Base64-Felder `payload` und `signature`.
Die Signatur gilt für die dekodierten Payload-Bytes (ECDSA P-256, SHA-256, IEEE P1363).
Clients prüfen mit dem bereits in der Installation verankerten öffentlichen Schlüssel, anschließend Produkt, Schema, Kanal und Gültigkeit.
Die Manifeste werden nach Veröffentlichung einer Version und dienstags neu signiert und gelten 30 Tage.
Interne Spiegel können die Dateien unverändert übernehmen.

Dieses Repository enthält keine Installationspakete oder Zugangsdaten.
Docker-Updates erfolgen über die jeweilige Betriebsumgebung.
