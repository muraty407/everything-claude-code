# -*- coding: utf-8 -*-
"""„Fabel“-Stil (Wunsch des Nutzers vom 24.11., Referenz: ruhige Vektor-Storys mit Ein-Wort-Untertiteln).

Wahre Geschichten mit einer Lehre, erzählt wie eine Fabel: Bild zeigt genau, was gesagt wird.
    python3 content/fabel.py   →  content/fabel.json
Erkenntnisse (Stand 28.11.): Likes 7 % statt 3–4 % im alten Stil, ca. 10–12 % schauen ganz. Aber 0 Kommentare trotz
Ja/Nein-Schlussfrage und angepinntem A/B-Kommentar → ab fb05 eine Frage, die man mit EINEM Wort/einer Zahl beantwortet
(z. B. „Wie viele … schätzt du?“ oder „Welches Wort fällt dir ein?“). Video direkt nach der Schlussfrage enden lassen
(kein Musik-Ausklang, dort springen Zuschauer ab).
Quellen Hanoi 1902: https://en.wikipedia.org/wiki/Great_Hanoi_Rat_Massacre · https://www.atlasobscura.com/articles/hanoi-rat-massacre-1902
"""
import datetime as dt
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from lib import S, V  # noqa: E402
import build  # noqa: E402


def F(text, kind, label=None):
    seg = S(text, "space:stars")
    seg["fab"] = {"kind": kind, **({"label": label} if label else {})}
    return seg


FABELN = [
    ("2026-11-24", "17:00",
     V("ratten-von-hanoi", "Diese Ratte hat keinen Schwanz – und genau deshalb lebt sie noch", "#ffd98a",
       ("HANOI 1902", None),
       ("OHNE", "SCHWANZ", "HANOI 1902", "WAHRE GESCHICHTE", "city:night"),
       "Diese Ratte hat keinen Schwanz. Und genau deshalb lebt sie noch. Eine wahre Geschichte aus Hanoi, 1902. 🐀",
       ["geschichte", "psychologie", "wahregeschichte", "wissen"],
       [
           F("Diese Ratte hat keinen Schwanz. Und genau deshalb lebt sie noch.", "rat-notail"),
           F("Hanoi, 1902. Die Stadt gehört den Franzosen. Und unter ihren Villen leben unzählige Ratten.", "city", "HANOI · 1902"),
           F("Die Verwaltung hat eine Idee. Ein Cent für jeden Rattenschwanz.", "bounty"),
           F("Die Menschen liefern. Tausende Schwänze. Die Franzosen zahlen. Und sind zufrieden.", "pile"),
           F("Dann sieht ein Beamter etwas Seltsames. Ratten. Lebendig. Ohne Schwanz.", "spot"),
           F("Die Jäger schneiden nur den Schwanz ab. Und lassen die Ratte wieder frei. Damit sie Junge bekommt. Mit neuen Schwänzen.", "release"),
           F("Vor der Stadt entstehen sogar Rattenfarmen. Die Prämie wird gestrichen. Die Ratten bleiben.", "farm"),
           F("Bezahle Menschen für ein Problem. Und sie sorgen dafür, dass es bleibt.", "moral"),
       ])),
    # Quellen: https://en.wikipedia.org/wiki/Abraham_Wald · https://en.wikipedia.org/wiki/Survivorship_bias
    ("2026-11-24", "17:00",
     V("loecher-im-flugzeug", "Dieses Flugzeug ist voller Einschusslöcher – und genau deshalb kommt es zurück", "#ffd98a",
       ("1943", None),
       ("DIE LÖCHER", "IM FLUGZEUG", "1943", "WAHRE GESCHICHTE", "space:earth"),
       "Dieses Flugzeug ist voller Einschusslöcher. Und genau deshalb kommt es zurück. Eine wahre Geschichte von 1943. ✈️",
       ["geschichte", "psychologie", "wahregeschichte", "wissen"],
       [
           F("Dieses Flugzeug ist voller Einschusslöcher. Und genau deshalb kommt es zurück.", "plane-fly"),
           F("1943. Amerikanische Bomber kehren aus dem Krieg zurück. Zerschossen.", "return", "1943"),
           F("Die Offiziere zählen die Löcher. Die meisten sind an den Flügeln und am Rumpf.", "count"),
           F("Der Plan ist klar. Genau dort mehr Panzerung.", "armor"),
           F("Ein Mathematiker sagt: Nein. Abraham Wald.", "wald"),
           F("Ihr seht nur die Flugzeuge, die zurückgekommen sind. Die anderen wurden woanders getroffen. Am Motor.", "lost"),
           F("Wo die Löcher fehlen, muss die Panzerung hin.", "fix"),
           F("Schau nicht nur auf die, die es geschafft haben. Schau auf die, die fehlen.", "missing"),
       ])),
    # Quellen: https://en.wikipedia.org/wiki/1983_Soviet_nuclear_false_alarm_incident · https://en.wikipedia.org/wiki/Stanislav_Petrov
    ("2026-11-27", "18:00",
     V("fuenf-raketen", "Dieser Mann sieht fünf Atomraketen auf seinem Bildschirm – und meldet es nicht", "#ffd98a",
       ("1983", None),
       ("FÜNF", "RAKETEN", "1983", "WAHRE GESCHICHTE", "control:alarm"),
       "Dieser Mann sieht fünf Atomraketen auf seinem Bildschirm. Und er meldet es nicht. Eine wahre Geschichte von 1983. 🚀",
       ["geschichte", "psychologie", "wahregeschichte", "wissen"],
       [
           F("Dieser Mann sieht fünf Atomraketen auf seinem Bildschirm. Und er meldet es nicht.", "alarm"),
           F("September 1983. Ein Bunker bei Moskau. Stanislaw Petrow hat Nachtschicht.", "bunker", "1983"),
           F("Kurz nach Mitternacht heult die Sirene. Der Computer meldet: eine Rakete aus den USA. Dann fünf.", "five"),
           F("Seine Aufgabe: sofort melden. Dann folgt der Gegenschlag.", "phone"),
           F("Petrow zögert. Wer einen Atomkrieg beginnt, schickt nicht fünf Raketen. Sondern Hunderte.", "logic"),
           F("Er meldet: Fehlalarm. Und wartet. Nichts schlägt ein.", "wait"),
           F("Der Satellit hatte Sonnenlicht auf Wolken für Raketen gehalten.", "sun"),
           F("Ein Mann hat dem Computer nicht geglaubt. Hättest du es gemeldet?", "saved"),
       ])),
    # Quellen: https://en.wikipedia.org/wiki/Ignaz_Semmelweis · https://en.wikipedia.org/wiki/Historical_mortality_rates_of_puerperal_fever
    ("2026-11-28", "18:00",
     V("schuessel-wasser", "Dieser Arzt rettet Tausenden Müttern das Leben – und landet dafür in einer Anstalt", "#ffd98a",
       ("WIEN 1847", None),
       ("EINE SCHÜSSEL", "WASSER", "WIEN 1847", "WAHRE GESCHICHTE", "room:dark"),
       "Dieser Arzt rettet Tausenden Müttern das Leben. Und landet dafür in einer Anstalt. Wahre Geschichte aus Wien, 1847. 🧼",
       ["geschichte", "medizin", "wahregeschichte", "wissen"],
       [
           F("Dieser Arzt rettet Tausenden Müttern das Leben. Und landet dafür in einer Anstalt.", "wash-bars"),
           F("Wien, 1847. Bei den Ärzten sterben viele Mütter nach der Geburt. Nebenan, bei den Hebammen, viel weniger.", "wards", "WIEN · 1847"),
           F("Ignaz Semmelweis findet den Unterschied. Die Ärzte kommen direkt aus dem Leichensaal. Mit ungewaschenen Händen.", "morgue"),
           F("Er stellt eine Schüssel Chlorwasser auf. Jeder muss sich die Hände waschen.", "bowl"),
           F("Vorher starben achtzehn von hundert Müttern. Danach noch zwei.", "drop"),
           F("Doch die Kollegen sind beleidigt. Sie sollen schuld sein? Das Händewaschen wird wieder abgeschafft.", "mock"),
           F("Semmelweis verlässt Wien. Achtzehn Jahre später stirbt er in einer Anstalt.", "asylum", "1865"),
           F("Heute lernt das jeder Arzt am ersten Tag. Hättest du ihm geglaubt?", "today"),
       ])),
    # Quellen: https://en.wikipedia.org/wiki/Emu_War · https://www.britannica.com/topic/Emu-War
    ("2026-11-29", "18:00",
     V("emu-krieg", "Australien schickt Soldaten mit Maschinengewehren gegen Vögel – und verliert", "#ffd98a",
       ("AUSTRALIEN 1932", None),
       ("DER EMU", "KRIEG", "AUSTRALIEN 1932", "WAHRE GESCHICHTE", "mountains:day"),
       "Australien schickt Soldaten mit Maschinengewehren gegen Vögel. Und verliert. Wahre Geschichte von 1932. 🪶",
       ["geschichte", "australien", "wahregeschichte", "wissen"],
       [
           F("Australien schickt Soldaten mit Maschinengewehren gegen Vögel. Und verliert.", "emu-run"),
           F("1932. Zwanzigtausend Emus fressen im Westen Australiens die Weizenfelder leer.", "emu-field", "1932"),
           F("Die Bauern rufen die Armee. Sie schickt drei Soldaten. Zwei Maschinengewehre. Zehntausend Schuss.", "army"),
           F("Der Plan: Die Vögel stehen dicht zusammen. Ein paar Salven, und es ist vorbei.", "plan"),
           F("Doch beim ersten Schuss rennen die Emus in alle Richtungen. Kein Wagen holt sie ein.", "scatter"),
           F("Nach gut einem Monat zieht die Armee ab.", "leave"),
           F("Von zwanzigtausend Emus fehlen keine tausend.", "tally"),
           F("Die Emus haben gewonnen. Gegen welches Tier würdest du verlieren? Schreib ein Wort.", "emu-win"),
       ])),
    # Quellen: https://www.britannica.com/event/Montgomery-bus-boycott · https://kinginstitute.stanford.edu/montgomery-bus-boycott
    # · https://en.wikipedia.org/wiki/Montgomery_bus_boycott (1.12.1955 Festnahme, Boykott ab 5.12., 381 Tage, Browder v. Gayle)
    ("2026-11-30", "20:00",
     V("sitzplatz-im-bus", "Diese Frau bleibt einfach sitzen – und genau deshalb steht eine ganze Stadt auf", "#ffd98a",
       ("MONTGOMERY 1955", None),
       ("DER SITZPLATZ", "IM BUS", "MONTGOMERY 1955", "WAHRE GESCHICHTE", "city:night"),
       "Diese Frau bleibt einfach sitzen. Und genau deshalb steht eine ganze Stadt auf. Wahre Geschichte von 1955. 🚌",
       ["geschichte", "mut", "wahregeschichte", "wissen"],
       [
           F("Diese Frau bleibt einfach sitzen. Und genau deshalb steht eine ganze Stadt auf.", "bus-sit"),
           F("Montgomery, Alabama. Dezember 1955. Im Bus gilt ein Gesetz: Schwarze sitzen hinten. Weiße vorn.", "bus-rule", "MONTGOMERY · 1955"),
           F("Der Bus wird voll. Der Fahrer verlangt: Steh auf. Mach Platz für einen Weißen.", "bus-driver"),
           F("Rosa Parks ist zweiundvierzig. Sie sagt nur ein Wort. Nein.", "bus-no"),
           F("Sie wird verhaftet. Doch vier Tage später bleiben die Busse leer. Zehntausende gehen zu Fuß.", "bus-empty"),
           F("Bei Regen. Bei Hitze. Dreihunderteinundachtzig Tage lang.", "walk-days"),
           F("Dann entscheidet das höchste Gericht: Die Trennung im Bus ist verboten.", "court"),
           F("Manchmal reicht ein Nein. Wozu hast du zuletzt Nein gesagt? Schreib ein Wort.", "bus-front"),
       ])),
    # Quellen: https://en.wikipedia.org/wiki/Mann_Gulch_fire · https://www.fs.usda.gov/science-technology/fire/smokejumpers/missoula/history/mann-gulch
    # · https://lessons.wildfire.gov/incident/mann-gulch-fire-entrapment-fatalities-1949 (5.8.1949, 15 Springer, Wag Dodge, Gegenfeuer)
    ("2026-12-01", "20:00",
     V("feuer-im-feuer", "Dieser Feuerwehrmann zündet selbst ein Feuer an – und genau deshalb überlebt er", "#ffd98a",
       ("MONTANA 1949", None),
       ("DAS FEUER", "IM FEUER", "MONTANA 1949", "WAHRE GESCHICHTE", "mountains:day"),
       "Dieser Feuerwehrmann zündet selbst ein Feuer an. Und genau deshalb überlebt er. Wahre Geschichte von 1949. 🔥",
       ["geschichte", "feuerwehr", "wahregeschichte", "wissen"],
       [
           F("Dieser Feuerwehrmann zündet selbst ein Feuer an. Und genau deshalb überlebt er.", "fire-light"),
           F("Montana, im August 1949. Fünfzehn Männer springen mit Fallschirmen zu einem Waldbrand.", "jump", "MONTANA · 1949"),
           F("Dann dreht der Wind. Das Feuer rast den Hang hinauf. Schneller, als ein Mensch rennen kann.", "fire-chase"),
           F("Alle rennen um ihr Leben. Nur der Anführer bleibt stehen. Wag Dodge.", "dodge-stop"),
           F("Er zündet das Gras vor sich an. Und legt sich in die Asche.", "ash"),
           F("Er ruft seine Männer. Keiner folgt ihm. Sie rennen weiter.", "call"),
           F("Das große Feuer findet bei ihm nichts mehr zu brennen. Es zieht einfach vorbei.", "around"),
           F("Manchmal rettet dich das, wovor alle weglaufen. Wärst du stehen geblieben? Ja oder nein.", "after"),
       ])),
    # Quellen: https://www.cdc.gov/mmwr/preview/mmwrhtml/mm5334a1.htm · https://www.londonmuseum.org.uk/collections/london-stories/john-snow-cholera-broad-street-pump/
    # · https://epi-snow.ph.ucla.edu/Stream2_BSPoutbreak_c.html (Brauerei: 70 Arbeiter, keiner gestorben; Griff am 8.9.1854 entfernt)
    ("2026-12-02", "12:00",
     V("pumpengriff", "Dieser Arzt lässt einen Pumpengriff abschrauben – und genau deshalb hört das Sterben auf", "#ffd98a",
       ("LONDON 1854", None),
       ("DER", "PUMPENGRIFF", "LONDON 1854", "WAHRE GESCHICHTE", "city:night"),
       "Dieser Arzt lässt einen Pumpengriff abschrauben. Und genau deshalb hört das Sterben auf. Wahre Geschichte von 1854. 💧",
       ["geschichte", "medizin", "wahregeschichte", "wissen"],
       [
           F("Dieser Arzt lässt einen Pumpengriff abschrauben. Und genau deshalb hört das Sterben auf.", "pump-handle"),
           F("London, vor gut hundertsiebzig Jahren. In einem einzigen Viertel sterben in wenigen Tagen Hunderte an Cholera.", "soho", "LONDON · 1854"),
           F("Alle sind sicher: Es liegt an der schlechten Luft.", "miasma"),
           F("Der Arzt John Snow glaubt das nicht. Er zeichnet jeden Toten in eine Karte ein.", "map"),
           F("Fast alle Striche liegen um eine einzige Wasserpumpe.", "map-pump"),
           F("Nur die Arbeiter der Brauerei nebenan bleiben gesund. Sie trinken Bier. Kein Wasser.", "brewery"),
           F("Snow lässt den Griff der Pumpe entfernen. Kurz darauf ist die Seuche vorbei.", "pump-off"),
           F("Alle schauten in die Luft. Einer schaute auf die Zahlen. Luft oder Wasser: Was hättest du geglaubt?", "snow-end"),
       ])),
    # Quellen: https://www.history.com/this-day-in-history/december-3/first-human-heart-transplant · https://pmc.ncbi.nlm.nih.gov/articles/PMC6062759
    # · https://en.wikipedia.org/wiki/Denise_Darvall (3.12.1967, Groote Schuur, Kapstadt; 18 Tage; Vater gab die Erlaubnis)
    ("2026-12-02", "20:00",
     V("achtzehn-tage", "Dieses Herz schlägt in einem fremden Körper – nur achtzehn Tage. Genau deshalb leben heute Tausende", "#ffd98a",
       ("KAPSTADT 1967", None),
       ("ACHTZEHN", "TAGE", "KAPSTADT 1967", "WAHRE GESCHICHTE", "room:dark"),
       "Dieses Herz schlägt in einem fremden Körper. Nur achtzehn Tage. Und genau deshalb leben heute Tausende. ❤️",
       ["geschichte", "medizin", "wahregeschichte", "wissen"],
       [
           F("Dieses Herz schlägt in einem fremden Körper. Nur achtzehn Tage. Und genau deshalb leben heute Tausende.", "heart-beat"),
           F("Kapstadt, im Dezember 1967. Louis Washkansky liegt im Krankenhaus. Sein Herz gibt auf.", "patient", "KAPSTADT · 1967"),
           F("Noch nie hat ein Mensch mit dem Herzen eines anderen gelebt.", "never"),
           F("Dann stirbt eine junge Frau nach einem Unfall. Ihr Vater erlaubt, ihr Herz zu spenden.", "donor"),
           F("In der Nacht setzt der Chirurg Christiaan Barnard das fremde Herz ein.", "surgery"),
           F("Am Morgen schlägt es. Die ganze Welt staunt.", "new-beat"),
           F("Washkansky lebt nur achtzehn Tage. Viele nennen es einen Fehlschlag.", "eighteen"),
           F("Heute bekommen jedes Jahr Tausende ein neues Herz. Hättest du es gewagt? Ja oder nein.", "hearts"),
       ])),
    # Quellen: https://en.wikipedia.org/wiki/Four-minute_mile · https://www.history.com/articles/the-first-4-minute-mile-60-years-ago
    # · https://worldathletics.org/heritage/plaque/news/roger-bannister-sub-four-minute-mile-70-years (6.5.1954 Oxford 3:59,4; Landy 21.6.1954 Turku, 46 Tage später)
    ("2026-12-03", "12:00",
     V("vier-minuten", "Dieser Mann läuft eine Meile unter vier Minuten – alle hielten das für unmöglich", "#ffd98a",
       ("OXFORD 1954", None),
       ("VIER", "MINUTEN", "OXFORD 1954", "WAHRE GESCHICHTE", "city:night"),
       "Alle hielten es für unmöglich. Und genau deshalb schaffte es keiner. Bis einer es einfach tat. Wahre Geschichte von 1954. 🏃",
       ["geschichte", "motivation", "wahregeschichte", "wissen"],
       [
           F("Dieser Mann läuft eine Meile in unter vier Minuten. Alle hielten das für unmöglich. Und genau deshalb schaffte es vorher keiner.", "mile-hook"),
           F("England, im Mai 1954. Seit Jahren scheitern die besten Läufer der Welt an dieser Grenze.", "mile-wall", "ENGLAND · 1954"),
           F("Viele glauben: Der Körper schafft das einfach nicht.", "mile-body"),
           F("Roger Bannister ist Medizinstudent. Er trainiert nur in der Mittagspause.", "mile-student"),
           F("Dann läuft er. Drei Minuten, neunundfünfzig Sekunden.", "mile-run"),
           F("Die Grenze ist gefallen. Und jetzt passiert das Seltsame.", "mile-break"),
           F("Nur sechsundvierzig Tage später läuft der Nächste noch schneller. Danach immer mehr.", "mile-many"),
           F("Die Grenze war nie in den Beinen. Sie war im Kopf. Was hältst du für unmöglich? Ein Wort.", "mile-head"),
       ])),
    # Quellen: https://en.wikipedia.org/wiki/Choluteca_Bridge · https://structurae.net/structures/20008020 · https://en.wikipedia.org/wiki/Choluteca_River
    # (neue Brücke 1996–1998, Hurrikan Mitch Okt. 1998; Fluss grub neues Bett, Brücke stand über trockenem Grund; Details in Quellen uneinheitlich → vorsichtig formuliert)
    ("2026-12-03", "20:00",
     V("bruecke-ohne-fluss", "Diese Brücke übersteht den Sturm – aber der Fluss ist weg", "#ffd98a",
       ("HONDURAS 1998", None),
       ("BRÜCKE", "OHNE FLUSS", "HONDURAS 1998", "WAHRE GESCHICHTE", "city:night"),
       "Diese Brücke übersteht den Sturm. Aber der Fluss ist weg. Und genau deshalb kennt sie heute die halbe Welt. 🌉",
       ["geschichte", "veränderung", "wahregeschichte", "wissen"],
       [
           F("Diese Brücke steht. Nur der Fluss ist weg. Und genau deshalb kennt sie heute die halbe Welt.", "br-dry"),
           F("Honduras, Ende der Neunziger. Über den Fluss Choluteca wird eine neue Brücke gebaut. Stark und modern.", "br-build", "HONDURAS · 1998"),
           F("Kurz danach kommt Hurrikan Mitch. Tagelang fällt Regen.", "br-storm"),
           F("Straßen und Häuser werden weggespült.", "br-flood"),
           F("Als das Wasser geht, steht die neue Brücke noch.", "br-stands"),
           F("Aber der Fluss hat sich ein neues Bett gegraben. Er fließt jetzt neben der Brücke.", "br-moves"),
           F("Sie führt über trockenes Land. Ohne Straße. Ohne Fluss.", "br-nowhere"),
           F("Sie war gebaut für gestern. Die Welt hat sich einfach bewegt. Was ändert sich gerade bei dir? Ein Wort.", "br-end"),
       ])),
    # Quellen: https://www.history.com/this-day-in-history/October-20/fosbury-flops-to-an-olympic-record · https://en.wikipedia.org/wiki/Dick_Fosbury
    # · https://olympics.com/ioc/news/richard-fosbury-high-jump-revolution (20.10.1968 Gold, 2,24 m olympischer Rekord; 1972: 28 von 40 Springern mit Flop)
    ("2026-12-04", "12:00",
     V("rueckwaerts", "Dieser Mann springt rückwärts über die Latte – alle lachen, dann gewinnt er Gold", "#ffd98a",
       ("MEXIKO 1968", None),
       ("RÜCK", "WÄRTS", "MEXIKO 1968", "WAHRE GESCHICHTE", "city:night"),
       "Dieser Mann springt rückwärts über die Latte. Alle lachen. Und genau deshalb gewinnt er Gold. Wahre Geschichte von 1968. 🥇",
       ["geschichte", "motivation", "wahregeschichte", "wissen"],
       [
           F("Dieser Mann springt rückwärts über die Latte. Alle lachen. Und genau deshalb gewinnt er Gold.", "fos-hook"),
           F("Amerika, in den Sechzigern. Dick Fosbury ist ein schlechter Hochspringer. Die normale Technik liegt ihm nicht.", "fos-fail", "USA · 1960ER"),
           F("Also dreht er sich in der Luft um. Rücken zuerst.", "fos-turn"),
           F("Trainer schütteln den Kopf. Zuschauer lachen.", "fos-laugh"),
           F("Dann kommt Olympia in Mexiko. Er springt zwei Meter vierundzwanzig.", "fos-olymp"),
           F("Gold. Und olympischer Rekord.", "fos-gold"),
           F("Vier Jahre später springen achtundzwanzig von vierzig Springern wie er.", "fos-many"),
           F("Heute springt fast jeder so. Falsch war nie er. Nur die Gewohnheit. Was machst du anders als alle? Ein Wort.", "fos-end"),
       ])),
    # Quellen: https://www.culture.gouv.fr/actualites/plus-de-cent-ans-de-reve-avec-le-palais-ideal-du-facteur-cheval · https://www.facteurcheval.com/en/?p=1322
    # · https://www.mentalfloss.com/culture/architecture/palace-built-postman-using-stones-his-route (April 1879 Stein, 33 Jahre bis 1912, ca. 26 m lang, 1969 Denkmal)
    ("2026-12-04", "20:00",
     V("ein-stein", "Dieser Briefträger stolpert über einen Stein – heute steht dort ein Palast", "#ffd98a",
       ("FRANKREICH 1879", None),
       ("EIN", "STEIN", "FRANKREICH 1879", "WAHRE GESCHICHTE", "city:night"),
       "Dieser Briefträger stolpert über einen Stein. Und genau deshalb steht heute ein Palast in seinem Garten. 🪨",
       ["geschichte", "motivation", "wahregeschichte", "wissen"],
       [
           F("Dieser Briefträger stolpert über einen Stein. Und genau deshalb steht heute ein Palast in seinem Garten.", "ch-trip"),
           F("Frankreich, vor knapp hundertfünfzig Jahren. Ferdinand Cheval trägt jeden Tag die Post aus. Zu Fuß.", "ch-route", "FRANKREICH · 1879"),
           F("Der Stein hat eine seltsame Form. Er nimmt ihn mit.", "ch-stone"),
           F("Am nächsten Tag sammelt er mehr. Und fängt an zu bauen.", "ch-wall"),
           F("Die Nachbarn halten ihn für verrückt.", "ch-neighbors"),
           F("Er baut weiter. Allein. Dreiunddreißig Jahre lang.", "ch-years"),
           F("Dann ist er fertig. Ein Palast. Sechsundzwanzig Meter lang.", "ch-palace"),
           F("Heute steht er unter Denkmalschutz. Alles begann mit einem Stein. Was baust du gerade? Ein Wort.", "ch-end"),
       ])),
    # Quellen: https://d23.com/a-to-z/oswald-the-lucky-rabbit/ · https://thewaltdisneycompany.com/news/happy-85th-anniversary-oswald-the-lucky-rabbit/
    # · https://www.waltdisney.org/podcast/10-losing-oswald-lucky-rabbit (1928: Rechte bei Mintz/Universal, Zeichner abgeworben; neue Figur, Erfolg im Nov. 1928). Keine Markenfigur im Bild.
    ("2026-12-05", "12:00",
     V("verlorener-hase", "Diesem Zeichner wird seine beste Figur weggenommen – und genau deshalb kennt ihn heute die ganze Welt", "#ffd98a",
       ("USA 1928", None),
       ("DER VERLORENE", "HASE", "USA 1928", "WAHRE GESCHICHTE", "city:night"),
       "Diesem Zeichner wird seine beste Figur weggenommen. Und genau deshalb kennt ihn heute die ganze Welt. Walt Disney, 1928. ✏️",
       ["geschichte", "motivation", "wahregeschichte", "wissen"],
       [
           F("Diesem Zeichner wird seine beste Figur weggenommen. Und genau deshalb kennt ihn heute die ganze Welt.", "dis-hook"),
           F("Amerika, vor knapp hundert Jahren. Walt Disney hat Erfolg mit einem Zeichentrick-Hasen.", "dis-rabbit", "USA · 1928"),
           F("Er fährt nach New York. Er will einen neuen Vertrag.", "dis-train"),
           F("Doch die Rechte am Hasen gehören nicht ihm. Sie gehören seinem Auftraggeber.", "dis-contract"),
           F("Und der hat auch schon fast alle seine Zeichner abgeworben.", "dis-leave"),
           F("Disney fährt mit leeren Händen nach Hause.", "dis-empty"),
           F("Er fängt neu an. Mit einer neuen Figur. Diesmal gehört sie ihm.", "dis-new"),
           F("Noch im selben Jahr wird sie ein Riesenerfolg. Manchmal ist ein Verlust der Anfang. Was hast du verloren? Ein Wort.", "dis-end"),
       ])),
    # Quellen: https://www.history.com/articles/shackleton-endurance-survival · https://en.wikipedia.org/wiki/Voyage_of_the_James_Caird
    # · https://www.rmg.co.uk/discover/explore/sir-ernest-shackleton (Jan. 1915 im Eis, 21.11.1915 gesunken, 28 Mann, ca. 800 Seemeilen im Boot, 30.8.1916 alle gerettet)
    ("2026-12-05", "20:00",
     V("alle-achtundzwanzig", "Dieser Mann erreicht sein Ziel nie – und genau deshalb gilt er als großer Anführer", "#ffd98a",
       ("ANTARKTIS 1915", None),
       ("ALLE", "28", "ANTARKTIS 1915", "WAHRE GESCHICHTE", "city:night"),
       "Dieser Mann erreicht sein Ziel nie. Und genau deshalb gilt er als einer der größten Anführer. Shackleton, 1915. 🧊",
       ["geschichte", "führung", "wahregeschichte", "wissen"],
       [
           F("Dieser Mann erreicht sein Ziel nie. Und genau deshalb gilt er als einer der größten Anführer.", "sh-hook"),
           F("Vor gut hundertzehn Jahren. Ernest Shackleton will als Erster die Antarktis durchqueren.", "sh-sail", "ANTARKTIS · 1915"),
           F("Doch sein Schiff friert im Eis fest. Monate später wird es zerdrückt und sinkt.", "sh-sink"),
           F("Achtundzwanzig Männer stehen auf dem Eis. Weit weg von jeder Hilfe.", "sh-ice"),
           F("Shackleton ändert sein Ziel. Nicht mehr die Antarktis. Nur noch: Alle kommen heim.", "sh-goal"),
           F("Mit einem kleinen Boot fährt er über tausend Kilometer durch eisige Stürme.", "sh-boat"),
           F("Er holt Hilfe. Und kehrt zurück. Alle achtundzwanzig leben.", "sh-rescue"),
           F("Das Ziel verfehlt. Alle gerettet. Was zählt für dich mehr: Ziel oder Team? Ein Wort.", "sh-end"),
       ])),
    # Quellen: https://maritimemuseum.novascotia.ca/stories/vincent-coleman-and-halifax-explosion · https://en.wikipedia.org/wiki/Vince_Coleman_(train_dispatcher)
    # · https://thecanadianencyclopedia.ca/en/article/halifax-explosion (6.12.1917; Zug Nr. 10, ca. 300 Menschen; Wortlaut der Nachricht und Wirkung auf den Zug umstritten → vorsichtig formuliert)
    ("2026-12-06", "12:00",
     V("letzte-nachricht", "Dieser Mann könnte weglaufen – er bleibt an seinem Telegrafen", "#ffd98a",
       ("HALIFAX 1917", None),
       ("DIE LETZTE", "NACHRICHT", "HALIFAX 1917", "WAHRE GESCHICHTE", "city:night"),
       "Dieser Mann könnte weglaufen. Er bleibt an seinem Telegrafen. Heute vor 109 Jahren in Halifax. 📡",
       ["geschichte", "mut", "wahregeschichte", "wissen"],
       [
           F("Dieser Mann könnte weglaufen. Er bleibt an seinem Telegrafen. Und genau deshalb kennt Kanada bis heute seinen Namen.", "hx-hook"),
           F("Halifax, heute vor hundertneun Jahren. Im Hafen stoßen zwei Schiffe zusammen. Eines ist voll mit Sprengstoff.", "hx-ships", "HALIFAX · 6.12.1917"),
           F("Es brennt. Und es treibt auf die Stadt zu.", "hx-fire"),
           F("Vince Coleman arbeitet im Bahnhof direkt daneben. Er weiß, was das Schiff geladen hat. Er rennt los.", "hx-run"),
           F("Dann fällt ihm ein: Gleich kommt ein Zug. Mit dreihundert Menschen.", "hx-train"),
           F("Er kehrt um. Er tippt eine Warnung. Und am Ende: Lebt wohl, Jungs.", "hx-key"),
           F("Der Zug erreicht den Hafen nie. Und jeder Bahnhof weiß sofort: Halifax braucht Hilfe.", "hx-stop"),
           F("Coleman überlebt den Tag nicht. Seine Nachricht schon. Wärst du umgekehrt? Ja oder nein.", "hx-end"),
       ])),
    # Quellen: https://www.pbs.org/newshour/health/the-real-story-behind-the-worlds-first-antibiotic · https://sciencehistory.org/education/scientific-biographies/alexander-fleming/
    # · https://www.worldhistory.org/article/2490/discovery_of_penicillin/ (Sept. 1928, St Mary's London; Bedeutung erst 1940 durch Florey und Chain erkannt; Nobelpreis 1945)
    ("2026-12-06", "20:00",
     V("der-schimmel", "Dieser Forscher räumt sein Labor nicht auf – und genau deshalb leben heute Millionen", "#ffd98a",
       ("LONDON 1928", None),
       ("DER", "SCHIMMEL", "LONDON 1928", "WAHRE GESCHICHTE", "room:dark"),
       "Dieser Forscher räumt sein Labor nicht auf. Und genau deshalb leben heute Millionen Menschen. Wahre Geschichte von 1928. 🧫",
       ["geschichte", "medizin", "wahregeschichte", "wissen"],
       [
           F("Dieser Forscher räumt sein Labor nicht auf. Und genau deshalb leben heute Millionen Menschen.", "pen-hook"),
           F("London, vor knapp hundert Jahren. Alexander Fleming fährt in den Urlaub. Seine Schalen mit Bakterien bleiben einfach stehen.", "pen-leave", "LONDON · 1928"),
           F("Als er zurückkommt, ist eine Schale verschimmelt.", "pen-mold"),
           F("Eigentlich Müll. Aber er sieht genauer hin.", "pen-look"),
           F("Rund um den Schimmel sind alle Bakterien verschwunden.", "pen-ring"),
           F("Kaum jemand interessiert sich dafür. Über zehn Jahre lang.", "pen-ignore"),
           F("Dann machen andere Forscher daraus ein Medikament. Penicillin.", "pen-pill"),
           F("Es hat Millionen gerettet. Alles wegen einer schmutzigen Schale. Welcher Fehler hat dir schon geholfen? Ein Wort.", "pen-end"),
       ])),
]


def main():
    out = []
    for n, (date, time, v) in enumerate(FABELN, 1):
        e = build.enrich(v, day=n, id_=f"fb{n:02d}-{v['slug']}", date=dt.date.fromisoformat(date), post_time=time,
                         series="ZEITZEUGE", nxt="", badge="WAHRE GESCHICHTE", brand="ZEITZEUGE")
        e.update(fable=True, short=True, music="fabel/dark1.wav")
        e["pin"] = "Kennst du so ein Beispiel aus deinem Alltag? Schreib es in die Kommentare 👇"
        out.append(e)
    json.dump(out, open(os.path.join(HERE, "fabel.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("fabel.json:", [e["id"] for e in out])


if __name__ == "__main__":
    main()
