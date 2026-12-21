// Giro del callejero: una pregunta de giros del Centro de Madrid, con Sí / No, el resultado y la siguiente.
const M = Modifier, P = ColorProvider, { Normal, SemiBold, Bold } = FontWeight;
const K = { ground: P("#CBE86A", "#28360F"), ink: P("#1B2600", "#FFFFFF"), soft: P("#506020", "#BFC3B7"), box: P("#E2F2AD", "#1F2A0C"), line: P("#889E42", "#7A826A"), accent: P("#1B2600", "#CBE86A"), onAccent: P("#CBE86A", "#28360F"), track: P("#ADC758", "#4D5838") };
const APP = "https://albertoraez.github.io/callejeromadrid/";
// [calle de origen, rumbo (0 norte … 7 noroeste), giro (1 izquierda, 2 derecha), calle de destino, 1 se puede / 0 prohibido]
const Q = [["Calle de la Princesa",3,1,"Calle de Alberto Aguilera",0],["Calle de la Magdalena",2,2,"Calle de Atocha",1],["Calle de San Bernardo",0,2,"Calle del Espíritu Santo",1],["Calle del Almendro",5,2,"Costanilla de San Pedro",0],["Calle de Argumosa",3,1,"Ronda de Atocha",0],["Calle de la Magdalena",2,2,"Calle de Santa Isabel",1],["Calle de Valencia",7,1,"Calle de Miguel Servet",1],["Calle del Humilladero",0,1,"Plaza de la Puerta de Moros",1],["Calle de la Reina",2,2,"Calle del Clavel",1],["Calle del Divino Pastor",6,2,"Calle de San Bernardo",1],["Calle Imperial",5,2,"Calle de Toledo",0],["Calle de Colón",6,2,"Plaza de San Ildefonso",0],["Calle de San Roque",1,1,"Calle del Pez",1],["Paseo del Prado",0,2,"Calle de Alcalá",1],["Calle del Divino Pastor",6,1,"Calle de Ruiz",0],["Calle de Segovia",6,1,"Ronda de Segovia",0],["Calle del Dos de Mayo",4,2,"Calle de San Vicente Ferrer",1],["Calle de Sagasta",6,1,"Calle de Fuencarral",0],["Calle de Bailén",0,1,"Calle de la Morería",0],["Calle de Carranza",6,1,"Calle de Ruiz",0],["Calle de la Alameda",4,1,"Calle de Atocha",0],["Calle de Sagasta",6,1,"Calle de Mejía Lequerica",0],["Calle de Toledo",1,1,"Ronda de Segovia",1],["Calle de Lope de Vega",6,2,"Plaza de Jesús",1],["Calle Gran Vía",6,2,"Calle de Valverde",1],["Calle de San Mateo",5,2,"Calle de Fuencarral",0],["Calle Gran Vía",3,1,"Calle de San Bernardo",0],["Calle de Monteleón",0,1,"Calle de Carranza",0],["Calle Gran Vía",3,2,"Calle de Jacometrezo",0],["Paseo de Recoletos",4,2,"Calle de Bárbara de Braganza",0],["Calle de Miguel Servet",5,1,"Calle de Embajadores",0],["Calle de los Estudios",0,1,"Calle de Toledo",0],["Calle de Valencia",3,2,"Calle de Miguel Servet",1],["Calle del Reloj",7,1,"Calle del Río",0],["Calle de Barceló",1,2,"Calle de Mejía Lequerica",0],["Calle de Atocha",7,1,"Calle del Marqués de Toca",0],["Calle de Segovia",6,1,"Paseo de la Virgen del Puerto",0],["Calle del Sacramento",7,2,"Calle de San Nicolás",1],["Calle Gran Vía",2,1,"Calle de Valverde",0],["Calle de Bailén",4,1,"Calle de Don Pedro",0],["Calle de la Cava Baja",5,1,"Calle del Humilladero",0],["Calle de la Cava Baja",5,2,"Calle del Almendro",1],["Calle de Amaniel",0,1,"Calle del Conde Duque",1],["Calle de Génova",7,1,"Calle de Argensola",0],["Calle Gran Vía",2,1,"Calle de Hortaleza",0],["Calle de Ruiz",4,1,"Calle de Carranza",0],["Calle de Don Pedro",2,1,"Calle de la Redondilla",0],["Calle Imperial",5,1,"Calle de la Lechuga",1],["Calle del Duque de Alba",6,1,"Plaza de Cascorro",0],["Calle de Daoíz",6,1,"Calle de San Bernardo",1],["Calle de Fernando VI",7,2,"Calle de Campoamor",1],["Calle de la Palma",2,1,"Calle de Fuencarral",0],["Calle de Carranza",2,2,"Calle de Ruiz",1],["Calle de Campomanes",0,2,"Plaza de Santo Domingo",0],["Calle de Bailén",0,1,"Calle Mayor",0],["Calle del León",0,2,"Calle de Cervantes",1],["Calle del Clavel",4,1,"Calle Gran Vía",0],["Calle de la Palma",2,2,"Calle de San Bernardo",1],["Calle de Arrieta",3,1,"Calle de Campomanes",1],["Calle de Hortaleza",1,1,"Calle de San Mateo",1],["Calle de Atocha",3,1,"Calle de Fúcar",0],["Calle de Núñez de Arce",0,2,"Calle de la Cruz",1],["Calle del Noviciado",2,1,"Calle de San Bernardo",1],["Calle del Pez",6,1,"Calle de San Bernardo",1],["Calle de Bailén",0,2,"Calle de Don Pedro",1],["Calle de Daoíz",6,2,"Calle de San Bernardo",1],["Calle del Noviciado",2,2,"Calle de San Bernardo",1],["Calle de la Magdalena",2,1,"Calle de Atocha",0],["Calle de Fuencarral",0,1,"Calle de San Bernardo",1],["Paseo de Recoletos",0,1,"Calle de Bárbara de Braganza",0],["Calle de Pelayo",5,2,"Calle de San Mateo",1]];
const DIR = ["norte", "noreste", "este", "sureste", "sur", "suroeste", "oeste", "noroeste"], DIRS = ["N", "NE", "E", "SE", "S", "SO", "O", "NO"];
const SHORT = [[/^Calle de (la |los |las |el |del )?/, "C/ $1"], [/^Calle del /, "C/ del "], [/^Calle /, "C/ "], [/^Avenida /, "Av. "], [/^Plaza /, "Pl. "], [/^Paseo /, "P.º "], [/^Costanilla /, "Cost. "], [/^Travesía /, "Trav. "], [/^Carrera /, "Cra. "]];
const short = s => { for (const [a, b] of SHORT) if (a.test(s)) return s.replace(a, b); return s; };
// el nombre a secas, para los tamaños estrechos: «Fuencarral», «Pl. Santo Domingo»
const bare = s => short(s).replace(/^C\/ (de |del |la |los |las |el )?/, "").replace(/^(Pl\.|P\.º|Av\.|Cost\.|Trav\.|Cra\.) (de la |de los |de las |del |de )/, "$1 ");
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const edge = ctx => (ctx.width < 150 || ctx.height < 130 ? 16 : 20);
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 && size < 20 ? { lineHeight: size * 1.3 } : {}), ...more });
const pill = (text, onClick, fill, ink, m = M, high = 40, icon, enabled = true) => Button(m.height(high), { onClick, enabled, shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: fill, contentColor: ink }), contentPadding: PaddingValues({ start: icon ? 12 : 14, end: icon ? 16 : 14 }) }, icon ? [Icon(icon, M.size(20), { bold: true }), Spacer(M.width(6))] : null, say(text, 15, SemiBold));
const quiet = (text, onClick, m = M, high = 40) => OutlinedButton(m.height(high), { onClick, shape: CircleShape, border: BorderStroke(1, K.line), colors: ButtonDefaults.outlinedButtonColors({ contentColor: K.ink }), contentPadding: PaddingValues({ horizontal: 12 }) }, say(text, 15, SemiBold));
const disc = (icon, says, onClick, fill, ink) => FilledIconButton(M.size(40), { onClick, colors: IconButtonDefaults.filledIconButtonColors({ containerColor: fill, contentColor: ink }) }, Icon(icon, M.size(20), { bold: true, contentDescription: says }));

const qOf = (ctx, day) => Q[((day * 37) % Q.length + ctx.state.skip) % Q.length];
// El cruce, en w x h: la calle por la que vas sube desde abajo, la otra la corta; el giro va en el acento. Prohibido, tras responder: el giro discontinuo y un aspa.
const crossing = (m, w, h, k, ok, shown, says) => Canvas(m.semantics({ contentDescription: says }), { viewport: [w, h], contentScale: ContentScale.FillBounds }, d => {
  const tr = K.track, ac = K.accent, left = k === 1, r = Math.max(8, Math.min(16, w / 8, h / 4)), cx = w / 2, cy = Math.max(r, Math.min(h * 0.38, h - 3 * r)), ex = left ? r * 0.6 : w - r * 0.6;
  d.drawRoundRect({ color: tr, topLeft: Offset(0, cy - r), size: Size(w, 2 * r), cornerRadius: CornerRadius(r) });
  d.drawRoundRect({ color: tr, topLeft: Offset(cx - r, cy - r), size: Size(2 * r, h - cy + r), cornerRadius: CornerRadius(r) });
  const path = Path("M" + cx + " " + (h - r) + " L" + cx + " " + (cy + r) + " Q" + cx + " " + cy + " " + (left ? cx - r : cx + r) + " " + cy + " L" + ex + " " + cy);
  d.drawPath({ path, color: ac, style: Stroke({ width: Math.max(5, r * 0.45), cap: StrokeCap.Round, ...(shown && !ok ? { pathEffect: PathEffect.dashPathEffect([8, 8]) } : {}) }) });
  const a = r * 0.8; d.drawPath({ path: Path(left ? `M${ex - a * 0.2} ${cy} L${ex + a} ${cy - a} L${ex + a} ${cy + a} Z` : `M${ex + a * 0.2} ${cy} L${ex - a} ${cy - a} L${ex - a} ${cy + a} Z`), color: ac });
  if (shown && !ok) { const x = left ? cx - w / 4 : cx + w / 4, y = cy - 2.2 * r >= r ? cy - 2.2 * r : Math.min(h - r, cy + 2.2 * r), z = r * 0.45; d.drawCircle({ color: ac, radius: r, center: Offset(x, y) }); d.drawPath({ path: Path(`M${x - z} ${y - z} L${x + z} ${y + z} M${x + z} ${y - z} L${x - z} ${y + z}`), color: K.onAccent, style: Stroke({ width: 3, cap: StrokeCap.Round }) }); }
});

widget = {
  initialState: { skip: 0, ans: null, log: {} }, refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  actions: {
    answer(ctx, a) {
      const today = dayOf(ctx.now, ctx.timeZone), s = ctx.state;
      if (s.ans && s.ans.day === today && s.ans.skip === s.skip) return;
      const q = qOf(ctx, today), right = (a.v ? 1 : 0) === q[4];
      s.ans = { day: today, skip: s.skip, v: a.v ? 1 : 0 };
      const l = s.log[today] ?? [0, 0]; s.log[today] = [l[0] + (right ? 1 : 0), l[1] + 1];
      for (const d of Object.keys(s.log)) if (+d < today - 30) delete s.log[d];
    },
    next(ctx) { const s = ctx.state; s.skip = (s.skip + 1) % Q.length; s.ans = null; },
  },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.size, E = edge(ctx), s = ctx.state, today = dayOf(ctx.now, ctx.timeZone), q = qOf(ctx, today), fs = Math.min(ctx.fontScale, 1.3);
    const shown = !!(s.ans && s.ans.day === today && s.ans.skip === s.skip), right = shown && s.ans.v === q[4], log = s.log[today] ?? [0, 0];
    const narrow = W < 250, left = q[2] === 1, turn = left ? "a la izquierda" : "a la derecha", name = n => (narrow ? bare(n) : n);
    const says = "Cruce: por " + q[0] + " hacia el " + DIR[q[1]] + ", girar " + turn + " a " + q[3] + (shown ? (q[4] ? ", se puede" : ", prohibido") : "");
    const high = f === "large" ? 44 : 40, gap = Arrangement.spacedBy(8);
    const verdict = size => Row(M.fillMaxWidth(), { verticalAlignment: Alignment.CenterVertically, horizontalArrangement: Arrangement.spacedBy(6) },
      Icon(right ? "checkCircleFilled" : "xCircle", M.size(20), { tint: K.ink, contentDescription: right ? "Acierto" : "Fallo" }),
      say(q[4] ? "Se puede" : "Prohibido", size, SemiBold, K.ink, M.weight(1)));
    const dest = (size, m = M.fillMaxWidth()) => Text(name(q[3]), m, { fontWeight: Bold, color: K.ink, letterSpacing: 0, maxLines: 2, autoSize: TextAutoSize.StepBased({ minFontSize: 13, maxFontSize: size }) });
    // Sí / No; tras responder, «Otra» en el mismo sitio, y el resultado donde estaba la pregunta
    const foot = () => shown ? pill(W < 300 ? "Otra" : "Otra pregunta", action("next"), K.accent, K.onAccent, M.fillMaxWidth(), high, "arrowRight")
      : Row(M.fillMaxWidth(), { horizontalArrangement: gap }, pill("Sí", action("answer", { v: 1 }), K.accent, K.onAccent, M.weight(1), high), quiet("No", action("answer", { v: 0 }), M.weight(1), high));
    const root = (...parts) => Surface({ color: K.ground, contentColor: K.ink }, Column(M.fillMaxSize().padding(E), parts));
    // poco sitio: origen, rumbo y giro en 1 o 2 líneas (o el resultado), y el destino
    const brief = bare(q[0]) + " → " + DIRS[q[1]] + ", " + (left ? "izq." : "dcha.");
    const compact = size => Column(M.fillMaxWidth(), { verticalArrangement: Arrangement.spacedBy(4) },
      Box(M.fillMaxWidth().heightIn({ min: 20 }), { contentAlignment: Alignment.CenterStart }, shown ? verdict(13) : say(brief, 13, Normal, K.soft, M, { maxLines: 2 })), dest(size));
    // con sitio: la frase entera, el destino y la pregunta
    const full = size => Column(M.fillMaxWidth(), { verticalArrangement: Arrangement.spacedBy(4) }, say("Por " + name(q[0]) + ", hacia el " + DIR[q[1]], 13, Normal, K.soft, M, { maxLines: 3 }), dest(size),
      Box(M.fillMaxWidth().heightIn({ min: 22 }), { contentAlignment: Alignment.CenterStart }, shown ? verdict(narrow ? 13 : 15) : say("¿Girar " + turn + "?", narrow ? 13 : 15, SemiBold, K.ink, M, { maxLines: 2 })));
    const head = Row(M.fillMaxWidth().heightIn({ min: narrow ? 20 : 40 }), { verticalAlignment: Alignment.CenterVertically, horizontalArrangement: gap },
      say(W < 320 ? "Giro" : "Giro del callejero", narrow ? 13 : 15, Normal, K.soft, M.weight(1)), say("Hoy " + log[0] + "/" + log[1], narrow ? 13 : 15, Normal, K.soft, M, { fontFeatureSettings: "tnum" }),
      narrow ? null : IconButton(M.size(40), { onClick: openUrl(APP) }, Icon("arrowOutSquare", M.size(20), { tint: K.ink, contentDescription: "Abrir el callejero" })));
    if (f === "wide" && H < 160) return Surface({ color: K.ground, contentColor: K.ink }, Row(M.fillMaxSize().padding({ horizontal: E, vertical: 12 }), { verticalAlignment: Alignment.CenterVertically, horizontalArrangement: Arrangement.spacedBy(12) },
      Column(M.weight(1)).then ? null : null, Box(M.weight(1), compact(15)),
      shown ? disc("arrowRight", "Otra pregunta", action("next"), K.accent, K.onAccent)
        : Row({ horizontalArrangement: gap }, disc("check", "Sí, se puede", action("answer", { v: 1 }), K.accent, K.onAccent), disc("x", "No, prohibido", action("answer", { v: 0 }), K.box, K.ink))));
    if (f === "small") {
      if (H < 230 * fs) return root(compact(15), H >= 190 * fs ? Box(M.fillMaxWidth().weight(1).padding({ vertical: 8 }), crossing(M.fillMaxSize(), 100, 60, q[2], q[4], shown, says)) : [Spacer(M.weight(1)), Spacer(M.height(8))], foot());
      return root(full(17), Spacer(M.height(8)), Box(M.fillMaxWidth().weight(1), crossing(M.fillMaxSize(), 100, 80, q[2], q[4], shown, says)), Spacer(M.height(8)), foot());
    }
    if (f === "wide") {
      const roomy = H >= 240 * fs && W >= 320, cw = Math.min(W * 0.3, 140), ch = H - 2 * E - 52 - (roomy ? 44 : 0);
      return root(roomy ? [head, Spacer(M.height(4))] : null, Row(M.fillMaxWidth().weight(1), { horizontalArrangement: Arrangement.spacedBy(12) }, Box(M.weight(1), roomy ? full(20) : compact(17)),
        crossing(M.width(cw).fillMaxHeight(), cw, ch, q[2], q[4], shown, says)), Spacer(M.height(12)), foot());
    }
    // tall: el cruce bajo la pregunta. large: la pregunta y los aciertos de 14 días a un lado, el cruce al otro
    // el dibujo se encaja en el hueco que queda: su alto se calcula como el texto que lo precede
    const bw = W - 2 * E, lines = (t, size, k = 0.55) => Math.ceil(t.length * k * size * fs / bw), big = f === "tall" ? (narrow ? 17 : 20) : (W < 320 ? 20 : 28);
    const textH = lines("Por " + name(q[0]) + ", hacia el " + DIR[q[1]], 13) * 17 + Math.min(2, lines(name(q[3]), big, 0.6)) * big * 1.2 + Math.max(22, lines("¿Girar " + turn + "?", narrow ? 13 : 15) * 20) + 8;
    const bh = Math.max(40, H - 2 * E - (narrow ? 26 : 44) - textH - 8 - 12 - high - (f === "large" && H >= 360 * fs ? 62 : 0)), cross = bh >= 64 ? Box(M.fillMaxWidth().weight(1), crossing(M.fillMaxSize(), bw, bh, q[2], q[4], shown, says)) : Spacer(M.weight(1));
    if (f === "tall") return root(head, Spacer(M.height(6)), full(big), Spacer(M.height(8)), cross, Spacer(M.height(12)), foot());
    if (!(H >= 360 * fs && W >= 320)) return root(head, Spacer(M.height(4)), full(big), Spacer(M.height(8)), cross, Spacer(M.height(12)), foot());
    // large con sitio: al lado del cruce, los aciertos de hoy y de los últimos 14 días
    const days = Array.from({ length: 14 }, (_, i) => today - 13 + i);
    const side = Column(M.width(124).fillMaxHeight(), { verticalArrangement: Arrangement.spacedBy(4) },
      say("Aciertos hoy", 13, Normal, K.soft), say(log[0] + "/" + log[1], 28, Bold, K.ink, M, { fontFeatureSettings: "tnum" }), Spacer(M.weight(1)),
      Row(M.fillMaxWidth().height(48).semantics({ contentDescription: "Aciertos de los últimos 14 días" }), { verticalAlignment: Alignment.Bottom, horizontalArrangement: Arrangement.spacedBy(3) },
        days.map(d => { const l = s.log[d], v = l && l[1] ? l[0] / l[1] : 0; return Box(M.weight(1).height(Math.max(6, v * 48)).background(v > 0 || d === today ? K.accent : K.track, CircleShape)); })),
      say("Últimos 14 días", 13, Normal, K.soft));
    const top = Row(M.fillMaxWidth().heightIn({ min: 40 }), { verticalAlignment: Alignment.CenterVertically, horizontalArrangement: gap }, say("Giro del callejero", 15, Normal, K.soft, M.weight(1)),
      IconButton(M.size(40), { onClick: openUrl(APP) }, Icon("arrowOutSquare", M.size(20), { tint: K.ink, contentDescription: "Abrir el callejero" })));
    const cw2 = bw - 124 - 16;
    return root(top, Spacer(M.height(4)), full(big), Spacer(M.height(12)), Row(M.fillMaxWidth().weight(1), { horizontalArrangement: Arrangement.spacedBy(16) },
      Box(M.weight(1).fillMaxHeight(), crossing(M.fillMaxSize(), cw2, bh + 62, q[2], q[4], shown, says)), side), Spacer(M.height(12)), foot());
  },
};
