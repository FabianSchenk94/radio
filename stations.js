// Senderliste. Jeder Stream wurde am 16.12.2026 per HTTPS geprüft.
// g = Genres (Schlüssel aus GENRES), c = Kachelfarbe, k = Kürzel auf der Kachel
window.GENRES = [
  { id: "all", name: "Alle" },
  { id: "fav", name: "Favoriten" },
  { id: "hits", name: "Hits" },
  { id: "rock", name: "Rock" },
  { id: "retro", name: "80er & 90er" },
  { id: "dance", name: "Dance & Hip-Hop" },
  { id: "schlager", name: "Schlager" },
  { id: "chill", name: "Chill & Jazz" },
  { id: "info", name: "Info" },
  { id: "country", name: "US Country" },
  { id: "usa", name: "USA" },
];

window.STATIONS = [
  // Hits
  { id: "swr3", n: "SWR3", k: "SWR3", s: "Baden-Baden", c: "#e4002b", g: ["hits"], u: "https://liveradio.swr.de/sw282p3/swr3/play.mp3" },
  { id: "bigfm", n: "bigFM", k: "big", s: "Baden-Württemberg", c: "#00a5e5", g: ["hits"], u: "https://streams.bigfm.de/bigfm-bw-128-aac" },
  { id: "regenbogen", n: "Radio Regenbogen", k: "RR", s: "Mannheim", c: "#f39200", g: ["hits"], u: "https://streams.regenbogen.de/rr-mannheim-128-mp3" },
  { id: "radio7", n: "Radio 7", k: "7", s: "Ulm", c: "#d6001c", g: ["hits"], u: "https://streams.radio7.de/dab/mp3-192/web/" },
  { id: "antenne1", n: "Hitradio antenne 1", k: "a1", s: "Stuttgart", c: "#0058a3", g: ["hits"], u: "https://stream.antenne1.de/a1stg/livestream2.mp3" },
  { id: "dasding", n: "DASDING", k: "DD", s: "Junge Hits", c: "#7a2bd8", g: ["hits", "dance"], u: "https://liveradio.swr.de/sw282p3/dasding/play.mp3" },
  { id: "1live", n: "1LIVE", k: "1L", s: "Köln", c: "#ff2d6f", g: ["hits"], u: "https://wdr-1live-live.icecastssl.wdr.de/wdr/1live/live/mp3/128/stream.mp3" },
  { id: "antennebayern", n: "Antenne Bayern", k: "AB", s: "München", c: "#1d4ed8", g: ["hits"], u: "https://mp3channels.webradio.antenne.de/antenne" },
  { id: "977hitz", n: ".977 Hitz", k: "977", s: "Top 40 aus Florida", c: "#ec4899", g: ["hits", "usa"], u: "https://playerservices.streamtheworld.com/api/livestream-redirect/977_HITS_SC" },

  // Rock
  { id: "rockantenne", n: "Rock Antenne", k: "RA", s: "Rock rund um die Uhr", c: "#1f1f1f", g: ["rock"], u: "https://mp3channels.webradio.rockantenne.de/rockantenne" },
  { id: "bob", n: "RADIO BOB!", k: "BOB", s: "Rock & Alternative", c: "#c8102e", g: ["rock"], u: "https://streams.radiobob.de/bob-national/mp3-192/streams.radiobob.de/" },
  { id: "bobclassic", n: "BOB Classic Rock", k: "CR", s: "Rock-Klassiker", c: "#8b1a1a", g: ["rock"], u: "https://streams.radiobob.de/bob-classicrock/mp3-192/streams.radiobob.de/" },
  { id: "neue1077", n: "DIE NEUE 107.7", k: "107.7", s: "Stuttgart", c: "#e30613", g: ["rock"], u: "https://dieneue1077.cast.addradio.de/dieneue1077/simulcast/high/stream.mp3" },

  // 80er & 90er
  { id: "80s80s", n: "80s80s", k: "80s", s: "Nur 80er", c: "#ff3fa4", g: ["retro"], u: "https://streams.80s80s.de/web/mp3-192/streams.80s80s.de/" },
  { id: "rr90er", n: "Regenbogen 90er Eurodance", k: "90s", s: "Eurodance", c: "#00b3a4", g: ["retro", "dance"], u: "https://streams.regenbogen.de/rr-eurodance-128-mp3" },
  { id: "977-80s", n: ".977 80s", k: "80s", s: "80er aus den USA", c: "#9333ea", g: ["retro", "usa"], u: "https://playerservices.streamtheworld.com/api/livestream-redirect/977_80_SC" },
  { id: "u80s", n: "Underground 80s", k: "U80", s: "SomaFM, New Wave", c: "#334155", g: ["retro", "usa"], u: "https://ice4.somafm.com/u80s-128-mp3" },

  // Dance & Hip-Hop
  { id: "sunshine", n: "sunshine live", k: "SL", s: "Electronic Music", c: "#e0a100", g: ["dance"], u: "https://stream.sunshine-live.de/live/mp3-192/stream.sunshine-live.de/" },
  { id: "bigfm-edm", n: "bigFM EDM", k: "EDM", s: "EDM & Progressive", c: "#0ea5e9", g: ["dance"], u: "https://streams.bigfm.de/nitrox-128-mp3" },
  { id: "bigfm-deutschrap", n: "bigFM Deutschrap", k: "DR", s: "Deutschrap", c: "#111827", g: ["dance"], u: "https://streams.bigfm.de/bigfm-deutschrap-128-aac" },
  { id: "bigfm-usrap", n: "bigFM US Rap", k: "US", s: "US Rap & Hip-Hop", c: "#4b5563", g: ["dance"], u: "https://streams.bigfm.de/bigfm-usrap-128-aac" },

  // Schlager
  { id: "swr4", n: "SWR4 Baden-Württemberg", k: "SWR4", s: "Schlager & Oldies", c: "#e85d04", g: ["schlager"], u: "https://liveradio.swr.de/sw282p3/swr4bw/play.mp3" },
  { id: "harmony", n: "harmony Schlager", k: "♥", s: "Schlager pur", c: "#db2777", g: ["schlager"], u: "https://mp3.harmonyfm.de/hrmchannels/hqschlager.mp3" },
  { id: "paloma", n: "Radio Paloma", k: "RP", s: "Schlager & Volksmusik", c: "#0891b2", g: ["schlager"], u: "https://pool.radiopaloma.de/RADIOPALOMA.mp3" },

  // Chill & Jazz
  { id: "klassik", n: "Klassik Radio", k: "KR", s: "Klassik & Filmmusik", c: "#7c2d12", g: ["chill"], u: "https://live.streams.klassikradio.de/klassikradio-deutschland/stream/mp3" },
  { id: "bigfm-sunset", n: "bigFM Sunset Lounge", k: "SUN", s: "Lounge", c: "#f97316", g: ["chill"], u: "https://streams.bigfm.de/bigfm-sunsetlounge-128-mp3" },
  { id: "groovesalad", n: "Groove Salad", k: "GS", s: "SomaFM, Chill-out", c: "#65a30d", g: ["chill", "usa"], u: "https://ice6.somafm.com/groovesalad-128-mp3" },
  { id: "smoothjazz", n: "101 Smooth Jazz", k: "101", s: "Smooth Jazz", c: "#b45309", g: ["chill", "usa"], u: "https://jking.cdnstream1.com/b22139_128mp3" },
  { id: "radioparadise", n: "Radio Paradise", k: "RP", s: "Kalifornien, bunt gemischt", c: "#15803d", g: ["chill", "usa"], u: "https://stream.radioparadise.com/mp3-192" },

  // Info
  { id: "dlf", n: "Deutschlandfunk", k: "DLF", s: "Nachrichten & Kultur", c: "#004b87", g: ["info"], u: "https://st01.sslstream.dlf.de/dlf/01/128/mp3/stream.mp3?aggregator=web" },
  { id: "swraktuell", n: "SWR Aktuell", k: "SWR", s: "Nachrichten", c: "#0a0a0a", g: ["info"], u: "https://liveradio.swr.de/sw282p3/swraktuell/play.mp3" },
  { id: "swr1", n: "SWR1 Baden-Württemberg", k: "SWR1", s: "Musik & Information", c: "#0369a1", g: ["info"], u: "https://liveradio.swr.de/sw282p3/swr1bw/play.mp3" },
  { id: "npr", n: "NPR", k: "NPR", s: "US-Nachrichten", c: "#d62021", g: ["info", "usa"], u: "https://npr-ice.streamguys1.com/live.mp3" },

  // US Country
  { id: "977country", n: ".977 Country", k: "977", s: "Aktuelle Country-Hits", c: "#a16207", g: ["country", "usa"], u: "https://playerservices.streamtheworld.com/api/livestream-redirect/977_COUNTRY_SC" },
  { id: "highway181", n: "181.FM Highway 181", k: "181", s: "Neuer Country", c: "#b91c1c", g: ["country", "usa"], u: "https://listen.181fm.com/181-highway_128k.mp3" },
  { id: "kickin", n: "181.FM Kickin' Country", k: "KC", s: "Country-Hits", c: "#c2410c", g: ["country", "usa"], u: "https://listen.181fm.com/181-kickincountry_128k.mp3" },
  { id: "90scountry", n: "181.FM 90's Country", k: "90s", s: "Country der 90er", c: "#92400e", g: ["country", "usa"], u: "https://listen.181fm.com/181-90scountry_128k.mp3" },
  { id: "realcountry", n: "181.FM Real Country", k: "RC", s: "Klassischer Country", c: "#78350f", g: ["country", "usa"], u: "https://listen.181fm.com/181-realcountry_128k.mp3" },
  { id: "countryny", n: "Radio Country Live", k: "NY", s: "New York", c: "#1e40af", g: ["country", "usa"], u: "https://streaming.radiostreamlive.com/radiocountrylive_devices" },
  { id: "outlaw", n: "The Outlaw", k: "OUT", s: "Outlaw Country", c: "#3f3f46", g: ["country", "usa"], u: "https://ice24.securenetsystems.net/OUTLAW" },
  { id: "bootliquor", n: "Boot Liquor", k: "BL", s: "SomaFM, Americana", c: "#854d0e", g: ["country", "usa"], u: "https://ice2.somafm.com/bootliquor-128-mp3" },

  // USA (weitere)
  { id: "kexp", n: "KEXP", k: "KEXP", s: "Seattle, Indie & Alternative", c: "#0f172a", g: ["usa", "rock"], u: "https://kexp.streamguys1.com/kexp160.aac" },
  { id: "classicvinyl", n: "Classic Vinyl HD", k: "CV", s: "New York, Oldies", c: "#57534e", g: ["usa", "retro"], u: "https://icecast.walmradio.com:8443/classic" },
];
