'use strict';
const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const os=require('node:os');const path=require('node:path');const {auditText,auditDirectory,parse}=require('../src/audit');
test('parses comments and blank lines',()=>assert.deepEqual(parse('# comment\n\n.env\n node_modules/ '),['.env','node_modules/']));
test('reports missing secret and build rules',()=>{const r=auditText('');assert.ok(r.issues.some(x=>x.pattern==='.env'&&x.severity==='error'));assert.ok(r.issues.some(x=>x.pattern==='node_modules/'));});
test('accepts a complete recommended policy',()=>{const r=auditText('.env\n.env.*\n!.env.example\n*.pem\n*.key\nnode_modules/\ncoverage/\n.DS_Store');assert.deepEqual(r.issues,[]);});
test('warns when safe env example is not unignored',()=>{const r=auditText('.env\n.env.*');assert.ok(r.issues.some(x=>x.pattern==='!.env.example'));});
test('does not count commented rules',()=>{const r=auditText('# .env\n# *.pem');assert.ok(r.issues.some(x=>x.pattern==='.env'));});
test('reads a directory .gitignore',()=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ignore-audit-'));try{fs.writeFileSync(path.join(dir,'.gitignore'),'.env');assert.equal(auditDirectory(dir).checked,1);}finally{fs.rmSync(dir,{recursive:true,force:true});}});
test('reports missing .gitignore',()=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ignore-audit-'));try{assert.match(auditDirectory(dir).issues[0].message,/No .gitignore/);}finally{fs.rmSync(dir,{recursive:true,force:true});}});
