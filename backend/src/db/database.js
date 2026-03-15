const fs = require('fs')
const path = require('path')
const sqlite3 = require('sqlite3').verbose()
const { sqliteDbPath } = require('../config/env')

const resolvedPath = path.isAbsolute(sqliteDbPath)
  ? sqliteDbPath
  : path.resolve(process.cwd(), sqliteDbPath)

fs.mkdirSync(path.dirname(resolvedPath), { recursive: true })

const db = new sqlite3.Database(resolvedPath)

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function onRun(error) {
      if (error) {
        reject(error)
        return
      }

      resolve({
        id: this.lastID,
        changes: this.changes,
      })
    })
  })
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (error, row) => {
      if (error) {
        reject(error)
        return
      }

      resolve(row)
    })
  })
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (error, rows) => {
      if (error) {
        reject(error)
        return
      }

      resolve(rows)
    })
  })
}

module.exports = {
  db,
  run,
  get,
  all,
}
