import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.resolve(process.cwd(), "../data/vozia.db");

function getDb() {
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.exec(`
    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pregunta TEXT NOT NULL,
      respuesta TEXT NOT NULL,
      categoria TEXT NOT NULL DEFAULT 'General',
      creada_en TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);
  return db;
}

export type CallRow = {
  id: number;
  empresa_cliente: string;
  telefono_origen: string;
  motivo: string;
  cita_agendada: number;
  transcripcion: string | null;
  fecha: string;
};

export type FaqRow = {
  id: number;
  pregunta: string;
  respuesta: string;
  categoria: string;
  creada_en: string;
};

export function getCalls(): CallRow[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM llamadas ORDER BY fecha DESC, id DESC").all() as CallRow[];
  db.close();
  return rows;
}

export function getFaqs(): FaqRow[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM faqs ORDER BY id DESC").all() as FaqRow[];
  db.close();
  return rows;
}

export function addFaq(pregunta: string, respuesta: string, categoria: string): FaqRow {
  const db = getDb();
  const info = db
    .prepare("INSERT INTO faqs (pregunta, respuesta, categoria) VALUES (?, ?, ?)")
    .run(pregunta, respuesta, categoria);
  const row = db.prepare("SELECT * FROM faqs WHERE id = ?").get(info.lastInsertRowid) as FaqRow;
  db.close();
  return row;
}
