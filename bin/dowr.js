#!/usr/bin/env node
import { version, homepage } from "../index.js";

const args = process.argv.slice(2);

if (args.includes("-V") || args.includes("--version")) {
  console.log(`dowr ${version}`);
} else if (args.includes("-h") || args.includes("--help")) {
  console.log(`Usage: dowr [--version] [--help]

Command-line tool for Dowr, the end-to-end AI documentation service.
This early release prints version information only.

Learn more at ${homepage}`);
} else {
  console.log(`dowr ${version}`);
  console.log(`Dowr is under active development. See ${homepage}`);
}
