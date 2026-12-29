#!/usr/bin/env node
'use strict'
const codec = require('./CVNSS')
const {spawnSync} = require('node:child_process')
const path = require('node:path')
const fs = require('node:fs')
const [cmd, ...args] = process.argv.slice(2)
const table = codec.getTable()
function analyze(surface) {
  const canonical = codec.toCanonical(surface.toLowerCase())
  const {initial, vowel} = codec.splitCqnWord(canonical)
  const known = table.forward.has(canonical) || table.forward.has(vowel)
  const code = known ? codec.encodeWord(canonical) : null
  const candidates = [...new Set([table.forward.get(vowel),
    ...table.conflicts.filter(c => c.canonical === vowel).map(c => c.code)].filter(Boolean))]
  const mark = canonical.normalize('NFD').match(/[\u0300\u0301\u0303\u0309\u0323]/u)
  return {surface, canonical, initial, vowel, tone:mark ?
    {'̀':'huyen','́':'sac','̃':'nga','̉':'hoi','̣':'nang'}[mark[0]] : 'ngang',
    code, rimeCandidates:candidates, status:!known ? (candidates.length?'candidate':'unknown') :
      codec.decodeWord(code)===canonical ? 'encoded':'lossy'}
}
function main(){
  if(['book','review','truth','resolve','syllogism','restore','colors'].includes(cmd))
    return console.log(JSON.stringify(require('./logic/book').command(cmd,args),null,2))
  if(cmd==='--version') return console.log('Synlog 1.1.0')
  if(cmd==='audit') return console.log(JSON.stringify({...codec.audit(),rows:codec.rows.length,
    bijective:codec.verifyBijection().ok,details:table.conflicts},null,2))
  if(cmd==='analyze') return console.log(JSON.stringify(
    (args.join(' ').match(/[\p{L}\p{M}]+/gu)||[]).map(analyze),null,2))
  if(cmd!=='run'||args.length!==1) throw Error('Usage: node synlog.js run FILE.syn | analyze TEXT | audit | --version')
  const source=fs.readFileSync(args[0],'utf8').normalize('NFC')
  const variants=table.conflicts.map(c=>[c.canonical,c.code])
  const data={source,initials:codec.initialPairs,selected:[...table.forward],variants,
    rows:codec.rows, conflicts:table.conflicts.map(c=>[c.type,c.canonical,c.prev,c.code,c.source])}
  if(/exercise|review/.test(source)){
    const book=require('./logic/book')
    data.exercises=book.all().flatMap(({n,parts})=>parts.map(({part,answer})=>
      [n,part,typeof answer==='string'?answer:JSON.stringify(answer)]))
    data.reviews=book.review.map((answer,i)=>[i+1,answer])
  }
  const result=spawnSync('swipl',['-q','-f','none','-s',path.join(__dirname,'engine.pl')],
    {input:JSON.stringify(data),encoding:'utf8',timeout:30000,maxBuffer:8388608})
  if(result.error) throw result.error
  if(result.stderr) process.stderr.write(result.stderr)
  if(result.status===0) process.stdout.write(result.stdout)
  process.exitCode=result.status??1
}
try {main()} catch(e){console.error(e.message);process.exitCode=1}
