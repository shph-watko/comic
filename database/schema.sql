CREATE TABLE IF NOT EXISTS site_settings (
  setting_key TEXT PRIMARY KEY,
  setting_value TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS teaser_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  media_url TEXT NOT NULL DEFAULT '',
  poster_url TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS episodes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft',
  pages_json TEXT NOT NULL DEFAULT '[]',
  cover_url TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS admin_login_limits (
  ip_hash TEXT PRIMARY KEY,
  attempts INTEGER NOT NULL DEFAULT 0,
  window_start INTEGER NOT NULL,
  locked_until INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_episodes_status_sort ON episodes(status, sort_order);
CREATE INDEX IF NOT EXISTS idx_teaser_published_sort ON teaser_items(published, sort_order);

INSERT OR IGNORE INTO site_settings(setting_key, setting_value)
VALUES ('main', '{"authorName":"คิมมี่ซมโตย","penName":"คิมมี่กินแกลบ / zxch","teacherName":"ชื่ออาจารย์","comicTitle":"ล่าแม่มด: เงาแห่งความกลัว","comicTag":"คอมมิคประวัติศาสตร์ · 5 ตอนจบ","comicTimeline":"ค.ศ. 1484 – ปัจจุบัน · ยุโรปกลาง","comicDescription":"เรื่องราวในยุคที่ความเชื่อและความหวาดกลัวกลายเป็นอาวุธ และผู้บริสุทธิ์อาจถูกตราหน้าเพียงเพราะแตกต่าง","heroEyebrow":"A STORY BEYOND THE SHADOW","homeIntro":"ผลงานคอมมิคสำหรับการนำเสนอ","teaserTitle":"ตัวอย่างเรื่องราว","teaserDescription":"รับชมตัวอย่างก่อนเข้าสู่เรื่องราว"}');
