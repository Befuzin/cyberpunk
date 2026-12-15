/* Edit this file to add or change characters. Nothing else needs touching. */
/* ADD A CHARACTER: copy one block, make a folder for their files, edit text and paths.
   accent: yellow, cyan, red, purple, blue, green (or any hex like "#ff7a00").
   First file = the highlighted row (put the full pack first). The file type tag is read from the
   file name. Remove "video" or "credit" if unused. */
var CHARACTERS = [
  {
    name: "Vide",
    role: "Solo",
    bio: "Edit: two or three sentences about who this character is. Keep it spoiler-free, since anyone can read this page.",
    accent: "yellow",
    portrait: "vide/portrait.png",
    video: "vide/loop.webm",
    alt: "A face half in shadow, lit by scanlines, on scratched black film",

    files: [
      { path: "vide/vide-pack.zip",  label: "Full pack" },
      { path: "vide/Vide active game play sheet.pdf", label: "Character sheet" },
      { path: "vide/vide-portrait.png",   label: "Portrait" },
      { path: "vide/vide-token.png", label: "VTT token" },
      { path: "vide/vide.json", label: "Foundry Json" }
    ]
  }

];
