#!/usr/bin/env node

import { fileURLToPath } from "url";
import path from "path";

import fs from "fs";
import Lexer from "./lexer.ts";
import Parser from "./parser.ts";
import Interpreter from "./interpreter.ts";
import type { Module } from "./stmt.ts";

const lexer = new Lexer();
const parser = new Parser();
const interpreter = new Interpreter();

const exec = (code: string) => {
  const lexer = new Lexer();
  const parser = new Parser();

  const tokens = lexer.tokenize(code);
  const ast = parser.parse(tokens);

  const gen = interpreter.eval(ast);
  let r = gen.next();
  while (!r.done) {
    if (r.value.type !== "tick") {
      console.warn(
        `dasl: can only handle tick suspensions, got ${r.value.type}`,
      );
      process.exit(1);
    }
    r = gen.next();
  }

  interpreter.output().forEach((line) => console.log(line));
};

if (process.argv.length === 3) {
  if (process.argv[2] == "--version") {
    const here = path.dirname(fileURLToPath(import.meta.url));
    let dir = here;
    while (!fs.existsSync(path.join(dir, "package.json"))) {
      const parent = path.dirname(dir);
      if (parent === dir) {
        console.error("dasl: package.json not found");
        process.exit(1);
      }
      dir = parent;
    }
    const content = fs.readFileSync(path.join(dir, "package.json"));
    const obj = JSON.parse(content.toString());
    const version = obj.version;
    if (!version) {
      console.warn("dasl: package.json does not have a version number.");
      process.exit(1);
    }
    console.log("dauslang v" + obj.version);
    process.exit(0);
  }
  const here = path.dirname(fileURLToPath(import.meta.url));
  let dir = here;
  while (!fs.existsSync(path.join(dir, "_std"))) {
    const parent = path.dirname(dir);
    if (parent === dir) {
      console.warn("dasl: _std lib not found");
      process.exit(1);
    }
    dir = parent;
  }
  const STDLIB_ROOT = path.join(dir, "_std");

  const withExt = (p: string) => (p.endsWith(".dasl") ? p : p + ".dasl");

  const entry = path.resolve(process.argv[2]);
  const baseDir = path.dirname(entry);

  if (!fs.existsSync(entry)) {
    console.warn(`dasl: file not found: ${entry}`);
    process.exit(1);
  }

  let content = fs.readFileSync(entry, "utf-8");
  content = content.toString();

  const resolver = (src: string[]): Module => {
    const fromDir = interpreter.currentOrigin
      ? path.dirname(interpreter.currentOrigin)
      : baseDir;
    const build = (root: string) => {
      let target = root;
      for (const seg of src) {
        target =
          seg === "super" ? path.dirname(target) : path.join(target, seg);
      }
      return withExt(target);
    };

    const candidates =
      src[0] === "super"
        ? [build(fromDir)]
        : [build(fromDir), build(STDLIB_ROOT)];

    const file = candidates.find((p) => fs.existsSync(p));
    if (!file) {
      console.error(`dasl: imported module not found: ${src.join("::")}`);
      process.exit(1);
    }
    const mod = parser.parse(lexer.tokenize(fs.readFileSync(file, "utf-8")));
    mod.origin = file;
    return mod;
  };

  interpreter.currentOrigin = entry;
  interpreter.setResolver(resolver);

  try {
    exec(content);
  } catch (e) {
    interpreter.output().forEach((line) => console.log(line));
    console.error(e);
  }
} else {
  console.warn("usage: dasl <file> | --version");
  process.exit(1);
}
