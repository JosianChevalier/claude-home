// @ts-check
// ADAPT THIS FILE SECOND. The language of the code the board shows: Kotlin here.

/** Words coloured as keywords in every code line. */
export const keywords = new Set([
  "package", "import", "class", "interface", "object", "fun", "val", "var", "return",
  "if", "else", "when", "for", "while", "in", "is", "as",
  "private", "public", "internal", "protected", "override", "open",
  "data", "sealed", "enum", "companion", "constructor", "init",
  "this", "super", "null", "true", "false",
  "throw", "try", "catch", "finally", "by", "get", "set", "value",
]);

/** Words that open a declaration: `show code` finds `~ Order.subtotal` by the one before its name. */
export const declarationKeywords = ["fun", "val", "var", "class", "object", "interface"];
