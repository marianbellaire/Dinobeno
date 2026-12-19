// Alle Spiel-Konstanten in "logischen" Pixeln. Die Canvas-Komponente skaliert diese
// logischen Koordinaten passend auf die tatsächliche Bildschirmgröße, damit sich das
// Spiel auf Handy, Tablet und Desktop gleich anfühlt (siehe GameCanvas.tsx).

// Feste Referenz-Höhe der Spielwelt. Die Breite ergibt sich dynamisch aus dem
// Seitenverhältnis des Bildschirms (mehr Weltausschnitt sichtbar auf breiten Screens).
export const LOGICAL_HEIGHT = 540;

export const GROUND_HEIGHT = 90;
export const GROUND_Y = LOGICAL_HEIGHT - GROUND_HEIGHT;

// Horizontale Spieler-Position als Anteil der sichtbaren Weltbreite.
export const PLAYER_X_RATIO = 0.18;

export const PLAYER_WIDTH = 84;
export const PLAYER_HEIGHT = 58;
export const PLAYER_DUCK_HEIGHT = 34;

// Bewusst schwebender Sprung (ca. 1 s Luftzeit): Das Zeitfenster für den richtigen
// Absprung ist Luftzeit minus Überflugzeit – nur das Welttempo zu senken würde es
// verkleinern statt vergrößern.
export const GRAVITY = 1400; // px/s²
export const BASE_JUMP_VELOCITY = -760; // px/s (negativ = nach oben)

export const BASE_GAME_SPEED = 240; // px/s, Grundtempo der Welt (Boden-Scroll)

// Mindestdauer eines Duck-Vorgangs, auch wenn ein Dino-Config einen kleineren Wert hat.
export const MIN_DUCK_SECONDS = 0.9;
// Tippen so kurz vor der Landung wird gemerkt und löst direkt danach den Sprung aus.
export const JUMP_BUFFER_SECONDS = 0.2;
// Ducken in der Luft = schneller Fall: Schwerkraft-Faktor + maximal erlaubte
// Aufwärtsgeschwindigkeit beim Auslösen (bremst einen laufenden Sprung sofort ab).
export const FAST_FALL_GRAVITY_MULTIPLIER = 2.6;
export const FAST_FALL_START_VELOCITY = 200; // px/s nach unten

// Mindestgröße für Touch-Buttons (Vorgabe: min. 44x44px).
export const TOUCH_TARGET_SIZE = 96;

// Ist weniger Weltbreite sichtbar (Handy im Hochformat), kommen Hindernisse zu plötzlich
// ins Bild – das Spiel pausiert dann und bittet, das Gerät zu drehen.
export const MIN_VISIBLE_WORLD_WIDTH = 600;

// --- Jäger ---
// Er holt nicht von allein auf, sondern nur, wenn der Spieler ein Hindernis trifft.
export const HUNTER_WIDTH = 74;
export const HUNTER_HEIGHT = 52;
// Ruheabstand des Jägers zum Spieler in logischen px (lauert am linken Bildrand).
export const INITIAL_HUNTER_GAP = 210;
// So viel näher rückt er pro getroffenem Hindernis (3 Fehler kurz hintereinander = Biss).
export const HUNTER_HIT_STEP = 60;
// Tempo, mit dem er sichtbar auf den neuen Abstand aufholt.
export const HUNTER_APPROACH_SPEED = 150; // px/s
// Tempo, mit dem er bei fehlerfreiem Lauf wieder zurückfällt (× Spieler-/Jäger-Tempo) …
export const HUNTER_RECOVERY_SPEED = 6.5; // px/s
// … und während eines ⚡-Boosts.
export const HUNTER_BOOST_RECOVERY_SPEED = 40; // px/s
// Ab diesem Abstand gilt der Jäger als "hat aufgeholt" (= Treffer). Bei Normalgröße
// sitzt sein Maul dann genau am Hinterteil des Spielers.
export const MIN_HUNTER_GAP = 40;
// Maul-Animation: beginnt sich bei diesem (effektiven) Abstand zu öffnen …
export const JAW_OPEN_START_GAP = 130;
// … und ist hier ganz aufgerissen.
export const JAW_FULL_OPEN_GAP = 70;
// Nach einem Biss fällt der Jäger mit diesem Tempo zurück (statt wegzuteleportieren).
export const HUNTER_RETREAT_SPEED = 380; // px/s

// --- Meteoriten (nur für den Jäger, siehe meteors.ts) ---
export const METEOR_SPEED = 300; // px/s
export const METEOR_SIZE = 12;
// Wachstum pro verschlungenem Meteoriten und Obergrenze (Faktor auf die Jäger-Größe).
export const METEOR_GROWTH = 0.08;
export const MAX_HUNTER_SCALE = 1.4;

// --- Hindernisse ---
export const OBSTACLE_SPAWN_MARGIN = 40; // Abstand hinter dem rechten Bildrand beim Spawn
export const OBSTACLE_SPAWN_INTERVAL_MIN = 2.4; // Sekunden
export const OBSTACLE_SPAWN_INTERVAL_MAX = 3.6; // Sekunden
// Fairness: Mindestabstand (in Sekunden Flugzeit, unabhängig vom Tempo) zwischen zwei
// Hindernissen – sonst wird es bei hohem Tempo unmöglich, nach einer Landung erneut zu
// springen bzw. von Springen auf Ducken umzuschalten.
export const MIN_OBSTACLE_GAP_SECONDS = 1.7;
export const MIN_OBSTACLE_SWITCH_GAP_SECONDS = 2.1;
// Unterkante von Duck-Hindernissen über dem Boden: höher als der geduckte Spieler
// (PLAYER_DUCK_HEIGHT), niedriger als der stehende (PLAYER_HEIGHT).
export const OVERHEAD_CLEARANCE = 40;

// --- Punkte & Leben ---
export const STARTING_LIVES = 3;
export const SCORE_PER_SECOND = 10; // kontinuierliche Punkte pro Sekunde Überleben
// Dauer der Unverwundbarkeit nach einem Treffer (+ visuelles Blinken).
export const INVINCIBILITY_SECONDS = 1.6;

// --- Power-ups & Ressourcen ---
export const PICKUP_SPAWN_INTERVAL_MIN = 3; // Sekunden
export const PICKUP_SPAWN_INTERVAL_MAX = 6; // Sekunden
export const PICKUP_SIZE = 26;
// Höhe des Mittelpunkts über dem Boden: bewusst so gewählt, dass ein laufender
// (stehender) Spieler automatisch einsammelt, ein duckender aber knapp darunter
// durchrutscht (Duck = "absichtlich verpassen").
export const PICKUP_Y_OFFSET = 55;

export const BERRY_BONUS_POINTS = 50;

export const BOOST_DURATION_SECONDS = 4;
