// Genera los recordatorios semanales de «Me activo yo» como archivos .ics reales
// (uno por día de la semana y media hora, las 24 horas). En iPhone solo funciona
// abrir un .ics alojado y servido como text/calendar (ver app/_headers), no uno creado
// en el navegador. Cada archivo trae dos eventos semanales: el Antes a la hora elegida
// y el Después dos horas más tarde, cada uno con su aviso.   Uso: node scripts/generar-ics-meactivo.mjs
import { mkdirSync, writeFileSync } from "node:fs";
const dir = new URL("../app/assets/ics/meactivo/", import.meta.url);
mkdirSync(dir, { recursive: true });
const BYDAY = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];
const p2 = (n) => String(n).padStart(2, "0");
const hm = (min) => p2(Math.floor(min / 60) % 24) + p2(min % 60);
// RFC 5545: líneas de 75 octetos como máximo, plegadas con CRLF + espacio.
function plegar(linea) {
  const out = []; let actual = "", bytes = 0;
  for (const ch of linea) {
    const b = Buffer.byteLength(ch);
    if (bytes + b > (out.length ? 74 : 75)) { out.push(actual); actual = ""; bytes = 0; }
    actual += ch; bytes += b;
  }
  out.push(actual);
  return out.join("\r\n ");
}
// Evento semanal con aviso a la hora de inicio. El día 2024-01-0d cae en el día de la semana d (1 = lunes).
function evento(uid, d, min, resumen, descripcion) {
  const dia = d + Math.floor(min / (24 * 60)), m = min % (24 * 60), fin = m + 10;
  const bd = BYDAY[(dia - 1) % 7], fecha = "202401" + p2(dia);
  return [
    "BEGIN:VEVENT", `UID:${uid}`, "DTSTAMP:20240101T000000Z",
    `DTSTART:${fecha}T${hm(m)}00`,
    `DTEND:${fin >= 24 * 60 ? "202401" + p2(dia + 1) + "T" + hm(fin) : fecha + "T" + hm(fin)}00`,
    `RRULE:FREQ=WEEKLY;BYDAY=${bd}`, `SUMMARY:${resumen}`, `DESCRIPTION:${descripcion}`,
    "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:PT0M", `DESCRIPTION:${resumen}`, "END:VALARM",
    "END:VEVENT"
  ];
}
let n = 0;
for (let d = 1; d <= 7; d++) {
  for (let min = 0; min < 24 * 60; min += 30) {
    // UID estable por día: al volver a añadir el aviso de ese día, el calendario puede sustituir el anterior.
    const lineas = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//APRENS//Me activo yo//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      ...evento(`meactivoyo-antes-${d}@aprens`, d, min, "Me activo yo · Haz el Antes", "Dos minutos para poner tu listón y tus focos. La exigencia la pones tú\\, no el rival."),
      ...evento(`meactivoyo-despues-${d}@aprens`, d, min + 120, "Me activo yo · ¿Cómo ha ido? Haz el Después", "Un minuto para mirar cuánto te has exigido tú y qué te llevas."),
      "END:VCALENDAR", ""
    ];
    writeFileSync(new URL(`${d}-${hm(min)}.ics`, dir), lineas.map(plegar).join("\r\n"));
    n++;
  }
}
console.log(`${n} archivos en app/assets/ics/meactivo/`);
