#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditIncidentPostmortemDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-incident-postmortem-doctor

Audit incident postmortems for summary, timeline, impact, detection, root cause, mitigation, communication, what went well/wrong, action items, prevention, blamelessness, severity, and ownership.

Usage:\n  api-incident-postmortem-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditIncidentPostmortemDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-incident-postmortem-doctor: ${e.message}`);process.exit(2)}
