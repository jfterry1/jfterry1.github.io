/* Balderdash prompts.
   Each prompt: id (unique), cat (word | movie | book | album | other), clue (big text on screen, or ""),
   q (the question), a (the real answer, lightly scrambled so it isn't readable at a glance), img (file in images/, or "").
   Ask Claude to add or change prompts; it re-scrambles the answers for you. */
window.PROMPTS = [
  {"id": "n-nurdle", "cat": "word", "clue": "Nurdle", "q": "What does this word mean?", "a": "aHN1cmJodG9vdCBydW95IG90bm8gZXplZXVxcyB1b3kgZXRzYXBodG9vdCBmbyBldmF3IGxsYW1zIGVoVA==", "img": ""},
  {"id": "n-zarf", "cat": "word", "clue": "Zarf", "q": "What does this word mean?", "a": "cHVjIGVlZmZvYyB0b2ggYSBubyBldmVlbHMgZHJhb2JkcmFjIGVoVA==", "img": ""},
  {"id": "w-gongoozler", "cat": "word", "clue": "Gongoozler", "q": "What does this word mean?", "a": "bGFuYWMgYSBubyBzdGFvYiBnbmloY3RhdyBkbnVvcmEgc2RuYXRzIG9odyBlbm9lbW9T", "img": ""},
  {"id": "w-groak", "cat": "word", "clue": "Groak", "q": "What does this word mean?", "a": "ZXJhaHMgbGwneWVodCBnbmlwb2ggLHRhZSB5ZWh0IGVsaWh3IGVub2Vtb3MgdGEgZXJhdHMgb1Q=", "img": ""},
  {"id": "p-artfry", "cat": "other", "clue": "", "q": "What's his name, and what did he invent?", "a": "ZXRvbiB5a2NpdHMgZWh0IGRldG5ldm5pIG9odyAseXJGIHJ1aHRyQQ==", "img": "fry.jpg"},
  {"id": "p-blanchard", "cat": "other", "clue": "", "q": "What's her name, and what's she famous for?", "a": "Z25pdmlsIGEgcm9mIHNub29sbGFiIHlsZiBvdCBuYW1vdyB0c3JpZiBlaHQgLGRyYWhjbmFsQiBlaWhwb1M=", "img": "blanchard.jpg"},
  {"id": "p-breakfast", "cat": "album", "clue": "", "q": "What's this album called?", "a": "YWNpcmVtQSBuaSB0c2Fma2FlckI=", "img": "breakfast.jpg"},
  {"id": "p-chicken", "cat": "book", "clue": "", "q": "What's this Goosebumps book called, and what's it about? (Title; description)", "a": "c25la2NpaGMgb3RuaSBucnV0IHlsd29scyB5ZWh0IG9zIG1laHQgc2VzcnVjIGVocyBkbmEgLGRhbSBoY3RpdyBud290IGVodCBla2FtIHJldHNpcyBkbmEgcmVodG9yYiBhIDtuZWtjaWhDIG5la2NpaEM=", "img": "chicken.jpg"},
  {"id": "p-coaster", "cat": "other", "clue": "", "q": "What's this roller coaster called, and where is it?", "a": "YW5haWRuSSBuaSBoY2FlYiBhbmFpZG5JIHRhICxuaWF0bnVvTSBub2l0aXRzcmVwdVMgZm8gcmV0c2FvQyB0c29MIGVoVA==", "img": "coaster.jpg"},
  {"id": "p-courtship", "cat": "other", "clue": "", "q": "Who painted this, and what's it called?", "a": "cGloc3RydW9DIGVoVCAsZWlibW9yY3JlYkEgZWR1cnRyZUc=", "img": "courtship.jpg"},
  {"id": "p-eatthatfrog", "cat": "book", "clue": "", "q": "What's this self-help book called?", "a": "IWdvckYgdGFoVCB0YUU=", "img": "eatthatfrog.jpg"},
  {"id": "p-hubert", "cat": "other", "clue": "", "q": "Who is this saint, and what's he the patron saint of?", "a": "c2VpYmFyIG1vcmYgbm9pdGNldG9ycCBmbyB0bmlhcyBub3J0YXAgZWh0ICxlZ2VpTCBmbyB0cmVidUggdG5pYVM=", "img": "hubert.jpg"},
  {"id": "p-hugeships", "cat": "book", "clue": "", "q": "What's this book called?", "a": "c3BpaFMgZWd1SCBkaW92QSBvdCB3b0g=", "img": "hugeships.jpg"},
  {"id": "p-klarion", "cat": "other", "clue": "", "q": "What's this super villain's name, and what's his power?", "a": "ZW5pZ2FtaSBuYWMgdW95IGNpZ2FtIHNvYWhjIHluYSB0c29tbGEgb2QgbmFjIGVoICx5b0IgaGN0aVcgZWh0IG5vaXJhbEs=", "img": "klarion.jpg"},
  {"id": "p-kwolek", "cat": "other", "clue": "", "q": "What's her name, and what did she invent?", "a": "cmFsdmVrIGRldG5ldm5pIG9odyAsa2Vsb3dLIGVpbmFocGV0Uw==", "img": "kwolek.jpg"},
  {"id": "p-legend", "cat": "book", "clue": "", "q": "What's this Goosebumps book called, and what's it about? (One sentence)", "a": "c2duaWtpViBkbmEgc2VydXRhZXJjIGRyaWV3IGdub21hIHRzb2wgdGVnIGRuYSB0c2Vyb2YgbmdpZXJvZiBhIG5pIHRwaXJjc3VuYW0gdG5laWNuYSBuYSByb2YgdG51aCBkYWQgcmllaHQgcGxlaCBzZGlrIG93dCA6ZG5lZ2VMIHRzb0wgZWh0IGZvIGRuZWdlTA==", "img": "legend.jpg"},
  {"id": "p-lotito", "cat": "other", "clue": "", "q": "What's his name, and what's he famous for?", "a": "ZWNlaXAgeWIgZWNlaXAgZW5hbHByaWEgZXJpdG5lIG5hIGV0YSBlaCAsb3RpdG9MIGxlaGNpTQ==", "img": "lotito.jpg"},
  {"id": "p-maryanderson", "cat": "other", "clue": "", "q": "What's her name, and what did she invent?", "a": "cmVwaXcgZGxlaWhzZG5pdyBlaHQgZGV0bmV2bmkgb2h3ICxub3NyZWRuQSB5cmFN", "img": "maryanderson.jpg"},
  {"id": "p-oldtractors", "cat": "book", "clue": "", "q": "What's this book called?", "a": "bWVoVCBldm9MIG9oVyBuZU0gZWh0IGRuYSBzcm90Y2FyVCBkbE8=", "img": "oldtractors.jpg"},
  {"id": "p-troutmask", "cat": "album", "clue": "", "q": "What's this album called?", "a": "YWNpbHBlUiBrc2FNIHR1b3JU", "img": "troutmask.jpg"},
  {"id": "p-wallyamos", "cat": "other", "clue": "", "q": "What's his name, and what did he found?", "a": "c2Vpa29vYyBzb21BIHN1b21hRiBkZXRyYXRzIGVoICxzb21BIHlsbGFX", "img": "wallyamos.jpg"},
  {"id": "h-spypigeon", "cat": "other", "clue": "", "q": "Fill in the blank: what did India finally release in this real headline?", "a": "bm9lZ2lwIHlwcyBlc2VuaWhDIGRldGNlcHN1cyBB", "img": "pigeon.png"},
  {"id": "c-orangutan", "cat": "other", "clue": "", "q": "What's this chess opening called? (White moved the pawn to b4)", "a": "Z25pbmVwTyBuYXR1Z25hck8gZWhU", "img": "orangutan.jpg"}
];
