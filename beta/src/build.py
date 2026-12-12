#!/usr/bin/env python3
"""Builds beta/index.html from src/base.html + src/extras.css + src/extras.js + src/changes.json.
Also writes beta/CHANGELOG.md. Run: python3 beta/src/build.py"""
import json, os, re
D = os.path.dirname(os.path.abspath(__file__))
B = os.path.dirname(D)
s = open(os.path.join(D, 'base.html')).read()
css = open(os.path.join(D, 'extras.css')).read()
js = open(os.path.join(D, 'extras.js')).read()
changes = json.load(open(os.path.join(D, 'changes.json')))

def rep(old, new, count=1):
    global s
    assert old in s, 'missing: ' + old[:80]
    s = s.replace(old, new, count)

# ---- base JS patches ----
rep("let push=()=>{};", "let push=()=>{};let BU=0;")
rep("if(d<1){roll($('#bigN'),h);", "if(BU===1){const H=Math.floor(e/HR);roll($('#bigN'),H.toLocaleString());$('#bigL').textContent=H===1?'hour clean':'hours clean'}else if(BU===2){const M=Math.floor(e/6e4);roll($('#bigN'),M.toLocaleString());$('#bigL').textContent='minutes clean'}else if(d<1){roll($('#bigN'),h);")
rep("$('#dayChip').textContent='Day '+(d+1);", "chipSet(d);")
rep("let rideI,rideEnd,rideStart,breathI;", "let rideI,rideEnd,rideStart,breathI;let RL=[];")
rep("$('#rideLine').textContent=LINES[0];", "RL=rideLines();$('#rideLine').textContent=RL[0];")
rep("%LINES.length;", "%RL.length;")
rep("l.textContent=LINES[k]", "l.textContent=RL[k]")
rep("const VIEWS=['today','journey','me'];", "const VIEWS=['today','journey','tools','me'];")
rep("const QW=[", "let QW=[")
# ---- HTML patches ----
rep('<em class="nm">Night</em></span>', '<em class="nm">Night</em><b class="beta" id="betaB" role="button" tabindex="0" aria-label="What\'s new in the beta">Beta</b></span>')
rep('<div class="cap" id="cap"></div>', '<div class="cap" id="cap"></div>\n      <div class="wstrip" id="wStrip" aria-label="This week" style="display:none"></div>')
rep('<div class="bubble" id="note" aria-live="polite"></div></div>',
    '<div class="bubble" id="note" aria-live="polite"></div></div>\n    <div class="qa" id="qa"></div>\n    <div id="focusW"></div>\n    <div class="card tonight quit-only" id="tonight" style="display:none"></div>\n    <div class="card review" id="reviewC" style="display:none"></div>')
rep('''<div class="card quit-only"><p class="lbl">Bored or restless?</p><p class="status">Don't sit in it. Do something else for 20 minutes.</p><div class="acts" style="grid-template-columns:1fr"><button class="btn press" id="bKit2">I'm bored</button></div></div>''', '<button id="bKit2" hidden></button>')
rep('<div class="card" id="checkin"></div>\n  </div>', '<div class="card" id="checkin"></div>\n    <div class="card chal" id="chal"></div>\n  </div>')
# journey
rep('<div class="stats" id="stats"></div>', '<div class="stats" id="stats"></div>\n    <div class="card" id="insC"></div>')
rep('<div class="cal" id="cal" style="margin-top:14px"></div>', '<div class="calh"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div><div class="cal" id="cal" style="margin-top:6px"></div><p class="lbl" style="margin-top:12px">Tap a day to see how it went. Dots mark check-ins.</p>')
rep('<div class="mini" id="mini" style="margin-top:14px"></div>\n    </div>', '<div class="mini" id="mini" style="margin-top:14px"></div>\n    </div>\n    <div class="card" id="notesC"></div>\n    <div class="card" id="revC"></div>\n    <button class="btn soft press" id="shareP">Share my progress</button>')
# tools view
rep('<!-- ============ ME ============ -->', '''<!-- ============ TOOLS ============ -->
<section class="view" id="v-tools">
  <div class="pad stack" style="padding-top:calc(22px + var(--sat))">
    <div><h2>Tools</h2><p class="mute" style="margin-top:6px">For when it hits. Pick whatever fits the moment.</p></div>
    <div id="nowTip"></div>
    <div class="tgrid" id="tgrid"></div>
    <div class="card" id="plansC"></div>
    <div class="card" id="sayC"></div>
    <div class="card helpc" id="helpC"></div>
  </div>
</section>

<!-- ============ ME ============ -->''')
# me
rep('<p class="lbl" style="margin-top:18px">Today I…</p>', '<p class="lbl" style="margin-top:18px">Today I…</p>')
rep('<div class="card plan"><h3>My plan</h3>', '<div class="card" id="goalC"></div>\n    <div class="card" id="bdgC"></div>\n    <div class="card plan"><h3>My plan</h3>')
rep('<label class="field" for="spend">Weekly spend on weed ($), to count money saved</label><input id="spend" type="number" inputmode="decimal" min="0" placeholder="0">',
    '''<label class="field" for="nmIn">Your first name (optional, for the daily note)</label><input id="nmIn" class="f" autocomplete="given-name" maxlength="24" placeholder="Name">
      <label class="field" for="spend" id="spendL">Weekly spend on weed ($), to count money saved</label><input id="spend" type="number" inputmode="decimal" min="0" placeholder="0">
      <label class="field" for="hrsIn">Hours a week it used to take up (optional)</label><input id="hrsIn" class="f" type="number" inputmode="decimal" min="0" placeholder="0">
      <label class="field" for="gN">Saving up for</label><input id="gN" class="f" maxlength="40" placeholder="e.g. new runners">
      <label class="field" for="gA">It costs ($)</label><input id="gA" class="f" type="number" inputmode="decimal" min="0" placeholder="0">''')
rep('<p class="lbl" id="syncNote" style="margin-top:16px;text-align:center"></p>',
    '''<div class="swrow"><span>Discreet mode<br><small class="lbl">Softer words, so nobody glancing at your screen knows</small></span><button class="sw" id="dSw" role="switch" aria-checked="false" aria-label="Discreet mode"><i></i></button></div>
      <h3 style="margin-top:28px">Reminders</h3><p class="lbl" style="margin-top:4px">Adds a repeating reminder to your phone's calendar. Delete it there any time.</p>
      <div class="row" style="margin-top:12px"><input id="remT" class="f" type="time" value="20:00" aria-label="Check-in reminder time" style="flex:1;min-height:52px"><button class="btn soft press" id="remD" style="width:auto;flex:none">Daily check-in</button></div>
      <button class="btn soft press" id="remW" style="margin-top:10px">Sunday review, 6 PM</button>
      <h3 style="margin-top:28px">Your data</h3><p class="lbl" style="margin-top:4px">The beta keeps its own copy. Your main Clearing app is never changed.</p>
      <button class="btn soft press" id="bkE" style="margin-top:12px">Save a backup file</button>
      <button class="btn soft press" id="bkI" style="margin-top:10px">Restore from a backup</button><input type="file" id="bkF" accept="application/json,.json" hidden>
      <button class="btn soft press" id="imLive" style="margin-top:10px">Bring over data from the main app</button>
      <button class="link" id="whatsN" style="display:block;margin:12px auto 0">What's new in the beta</button>
      <p class="lbl" id="syncNote" style="margin-top:16px;text-align:center"></p>''')
# nav
rep('<a href="#me" data-v="me">', '<a href="#tools" data-v="tools"><svg class="ic" viewBox="0 0 24 24"><path d="M14.5 6.5a4 4 0 0 0-5.6 5L3.5 17a1.8 1.8 0 0 0 2.5 2.5l5.5-5.4a4 4 0 0 0 5-5.6l-2.5 2.5-2.4-.6-.6-2.4z"/></svg><span>Tools</span></a>\n  <a href="#me" data-v="me">')
rep('</svg>Craving</button>', '</svg><span id="sosL">Craving</span></button>')
# ride overlay
rep('''<button class="link" id="rideX" style="color:#fff">I'm okay now</button></div>''', '''<button class="link" id="rideX" style="color:#fff">I'm okay now</button></div>
  <p class="lbl" id="rideBeat" style="text-align:center;margin-top:2px"></p>
  <div class="rpre" id="rpre"><p class="lbl">How strong is it, 1 to 10? (optional)</p><div class="scale10" id="rpreS"></div></div>''')
rep('<span class="lbl">Cravings peak, then fade</span></div></div>', '<span class="lbl">Cravings peak, then fade</span></div></div>\n  <div class="ridebar"><button id="rbPlans">My plans</button><button id="rbTools">Other tools</button><button id="rbText">Text a mate</button></div>')

# ---- inject css + js ----
rep('</style>\n</head>', css + '\n</style>\n</head>')
js = js.replace('/*CHANGES*/[]', json.dumps(changes, ensure_ascii=False))
js += "\n$('#whatsN').onclick=whatsNew;\n"
rep('/* ---------- routing ---------- */', js + '\n/* ---------- routing ---------- */')
open(os.path.join(B, 'index.html'), 'w').write(s)
md = '# Clearing Beta changelog\n\nA test copy of Clearing at `/beta/`. It keeps its own data (`clearing.beta.v1`), never syncs, and only ever reads the main app\'s data.\n\n' + '\n'.join(f'{i+1}. {c}' for i, c in enumerate(changes)) + '\n'
open(os.path.join(B, 'CHANGELOG.md'), 'w').write(md)
print('built', len(s), 'bytes,', len(changes), 'changes')
