import SQLite from "react-native-sqlite-storage";

SQLite.enablePromise(true);

export const getDB = async () => {
  return SQLite.openDatabase({ name: "SurveyDB.db", location: "default" });
};

// LOGIN TABLE
export const createLoginTable = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_login (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mobile TEXT UNIQUE,        -- ✅ enforce uniqueness
      isSynced INTEGER DEFAULT 0
    );
  `);
};

export const insertLogin = async (db, mobile) => {
  await db.executeSql(
    `INSERT OR IGNORE INTO tbl_login (mobile, isSynced) VALUES (?, 0);`,
    [mobile]
  );
};

export const getUnsyncedLogins = async (db) => {
  const [result] = await db.executeSql(
    `SELECT * FROM tbl_login WHERE isSynced = 0;`
  );
  return result.rows.raw();
};

export const markLoginAsSynced = async (db, id) => {
  await db.executeSql(`UPDATE tbl_login SET isSynced = 1 WHERE id = ?;`, [id]);
};






// -------- EXISTING DATASCREEN TABLE -------- //
export const createDataScreenTable = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_datascreen (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      researcher_mobile TEXT,
      pc_name TEXT,
      ac_name TEXT,
      village_name TEXT,
      loc_id TEXT,
      isSynced INTEGER DEFAULT 0
    );
  `);
};

export const insertDataSelection = async (db, mobile, pc, ac, village, locId) => {
  await db.executeSql(
    `INSERT INTO tbl_datascreen (researcher_mobile, pc_name, ac_name, village_name, loc_id, isSynced)
     VALUES (?, ?, ?, ?, ?, 0);`,
    [mobile, pc, ac, village, locId]
  );
};

export const getUnsyncedDataSelections = async (db) => {
  const [result] = await db.executeSql(
    `SELECT * FROM tbl_datascreen WHERE isSynced = 0;`
  );
  return result.rows.raw();
};

export const markDataSelectionAsSynced = async (db, id) => {
  await db.executeSql(`UPDATE tbl_datascreen SET isSynced = 1 WHERE id = ?;`, [id]);
};

// -------- NEW: MASTER TABLES FOR OFFLINE -------- //
export const createMasterTables = async (db) => {
  // LokSabha (PC) with UNIQUE
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_pc (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      state_name TEXT,
      pc_name TEXT,
      researcher_mobile TEXT,
      UNIQUE(state_name, pc_name, researcher_mobile)
    );
  `);

  // VidhanSabha (AC) with UNIQUE
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_ac (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pc_name TEXT,
      ac_name TEXT,
      researcher_mobile TEXT,
      UNIQUE(pc_name, ac_name, researcher_mobile)
    );
  `);

  // Villages with UNIQUE
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_village (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ac_name TEXT,
      village_name TEXT,
      loc_id TEXT,
      researcher_mobile TEXT,
      UNIQUE(ac_name, village_name, loc_id, researcher_mobile)
    );
  `);
};

// Insert masters (Fix 2: clear old + insert new)
export const insertPCs = async (db, stateName, researcherMobile, pcs) => {
  await db.executeSql(
    `DELETE FROM tbl_pc WHERE state_name = ? AND researcher_mobile = ?;`,
    [stateName, researcherMobile]
  );

  for (const pc of pcs) {
    await db.executeSql(
      `INSERT OR IGNORE INTO tbl_pc (state_name, pc_name, researcher_mobile)
       VALUES (?, ?, ?);`,
      [stateName, pc, researcherMobile]
    );
  }
};

export const insertACs = async (db, pcName, researcherMobile, acs) => {
  await db.executeSql(
    `DELETE FROM tbl_ac WHERE pc_name = ? AND researcher_mobile = ?;`,
    [pcName, researcherMobile]
  );

  for (const ac of acs) {
    await db.executeSql(
      `INSERT OR IGNORE INTO tbl_ac (pc_name, ac_name, researcher_mobile)
       VALUES (?, ?, ?);`,
      [pcName, ac, researcherMobile]
    );
  }
};

export const insertVillages = async (db, acName, researcherMobile, villages) => {
  await db.executeSql(
    `DELETE FROM tbl_village WHERE ac_name = ? AND researcher_mobile = ?;`,
    [acName, researcherMobile]
  );

  for (const v of villages) {
    await db.executeSql(
      `INSERT OR IGNORE INTO tbl_village (ac_name, village_name, loc_id, researcher_mobile)
       VALUES (?, ?, ?, ?);`,
      [acName, v.name, v.locId, researcherMobile]
    );
  }
};

// Fetch offline masters (Fix 3: deduplicate in JS)
export const getPCs = async (db, researcherMobile, stateName) => {
  const [res] = await db.executeSql(
    `SELECT pc_name FROM tbl_pc WHERE researcher_mobile = ? AND state_name = ?;`,
    [researcherMobile, stateName]
  );
  const pcs = res.rows.raw().map(r => r.pc_name);
  return [...new Set(pcs)]; // remove duplicates in JS
};

export const getACs = async (db, researcherMobile, pcName) => {
  const [res] = await db.executeSql(
    `SELECT ac_name FROM tbl_ac WHERE researcher_mobile = ? AND pc_name = ?;`,
    [researcherMobile, pcName]
  );
  const acs = res.rows.raw().map(r => r.ac_name);
  return [...new Set(acs)]; // remove duplicates in JS
};

export const getVillages = async (db, researcherMobile, acName) => {
  const [res] = await db.executeSql(
    `SELECT village_name, loc_id FROM tbl_village WHERE researcher_mobile = ? AND ac_name = ?;`,
    [researcherMobile, acName]
  );
  const villages = res.rows.raw();
  // deduplicate by loc_id
  const uniqueMap = new Map();
  for (const v of villages) {
    uniqueMap.set(v.loc_id, v); 
  }
  return Array.from(uniqueMap.values());
};








//// ------- DASHBOARD CODE ----------/////

// Create Question Status Table
export const createQuestionStatusTable = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_question_status (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_id TEXT,
      researcher_mobile TEXT,
      question_no INTEGER,
      count INTEGER
    );
  `);
};

// Insert or Update Question Status
export const upsertQuestionStatus = async (db, loc_id, researcher_mobile, question_no, count) => {
  await db.executeSql(
    `INSERT OR REPLACE INTO tbl_question_status (id, loc_id, researcher_mobile, question_no, count)
     VALUES (
       (SELECT id FROM tbl_question_status WHERE loc_id=? AND researcher_mobile=? AND question_no=?),
       ?,?,?,?
     );`,
    [loc_id, researcher_mobile, question_no, loc_id, researcher_mobile, question_no, count]
  );
};

// Get Cached Question Status
export const getCachedQuestionStatus = async (db, loc_id, researcher_mobile) => {
  const [result] = await db.executeSql(
    `SELECT * FROM tbl_question_status WHERE loc_id=? AND researcher_mobile=? ORDER BY question_no;`,
    [loc_id, researcher_mobile]
  );
  return result.rows.raw();
};




/////---------