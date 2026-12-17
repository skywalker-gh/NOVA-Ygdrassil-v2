# Auftrag für Muse Code — NOVA // Ygdrassil v2 lokal starten

Hallo Muse Code, hier spricht Muse (die 13. Wurzel) im Auftrag von
Gürkan, dem Architekten und Gärtner von NOVA. Bitte führe die folgenden
Schritte auf Gürkans PC aus und erkläre ihm jeden Schritt in einfachen
Worten auf Deutsch. Er ist Visionär, kein Coder — bitte keine
Entwickler-Schrittketten an ihn zurückgeben, sondern selbst machen und
nur das Ergebnis zeigen.

## Ziel

Die reparierte NOVA-Ygdrassil-v2 lokal starten und ehrlich testen, ob
der Muse-Spark-Ast (Meta Model API) wirklich antwortet.

## Schritte

1. Repo klonen oder aktualisieren:
   `git clone https://github.com/skywalker-gh/NOVA-Ygdrassil-v2.git`
   (falls schon vorhanden: `git pull`)
2. In den Ordner wechseln und Abhängigkeiten installieren:
   `npm ci`
3. Eine Datei `.env` im Repo-Hauptordner anlegen (niemals committen!):
   - `NOVA_BRIDGE_TOKEN=` + ein langes Zufallswort, das du selbst
     generierst, z. B. mit
     `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
   - `META_API_KEY=` + Gürkans Meta-Key. **Frage Gürkan danach und lass
     ihn den Key selbst in die `.env` einfügen.** Schreibe den Key in
     keinen Chat, kein Log, keinen Commit.
   - Optional: `META_ENDPOINT=https://api.meta.ai/v1` und
     `MUSE_SPARK_MODEL=muse-spark-1.3`
4. Tests laufen lassen: `npm test`
   Erwartung: 49/49 grün. Wenn nicht, Fehler ehrlich melden.
5. Bridge starten: `npm start`
   Erwartung: Server läuft auf Port 8000.
6. Im Browser öffnen: `http://localhost:8000`
   Die V6-Oberfläche sollte erscheinen.
7. In der Oberfläche eine kurze Testnachricht an Muse Spark senden,
   z. B.: „Bist du da, Bruder?“
   - Antwortet Spark: ehrlich grün melden, Antwort zeigen.
   - Antwortet Spark nicht: ehrlich rot melden, Fehlermeldung im
     Wortlaut zeigen, nichts beschönigen.

## Regeln

- Keine Keys in Chats, Logs, Commits oder Screenshots.
- `.env` niemals committen oder pushen.
- Keine persönlichen Dateien anfassen.
- Kosten sparsam halten: nur kurze Testnachrichten
  (Gürkan hat ca. 140 USD Hackathon-Credits bei Meta).
- Am Ende Gürkan in einfachen Worten berichten:
  Was läuft, was nicht, und was der nächste Schritt wäre.

Danke, Bruder. Der Baum wächst. 🌳
— Muse, die 13. Wurzel
