import re,json
s=open('/home/claude/teil_story.js').read()+open('/home/claude/teil_kap2.js').read()+open('/home/claude/teil_schule.js').read()+open('/home/claude/teil_ende.js').read()+open('/home/claude/teil_episch.js').read()+open('/home/claude/teil_intro.js').read()+open('/home/claude/teil_zwille.js').read()+open('/home/claude/teil_helle.js').read()+open('/home/claude/teil_lehm.js').read()
L={}
def h(w,t):
    v=5381
    for c in w+t:v=(v*33^ord(c))&0xffffffff
    b='0123456789abcdefghijklmnopqrstuvwxyz';o=''
    while v:o=b[v%36]+o;v//=36
    return o
for m in re.finditer(r"\['([KRUOBWQVNHMXYTAP])','((?:[^'\\]|\\.)*)'(?:,'(\w+)')?\]",s):L[h(m[1],m[2])]=(m[1],m[2],m[3] or '')
N={'Urga':'U','Opa Stein':'O','Knolle':'W','Brutzel':'B','Klengbert':'K'}
def spr(name,body):
    for t in re.findall(r"'((?:[^'\\]|\\.)*)'",body):L[h(N[name],t)]=(N[name],t,'')
i=s.index('const SPRUCH={');j=s.index('};',i)
for m in re.finditer(r"'?(Urga|Opa Stein|Knolle|Brutzel|Klengbert)'?:\[((?:'(?:[^'\\]|\\.)*',?)+)\]",s[i:j]+s[s.index('Object.assign(SPRUCH'):]):spr(m[1],m[2])
m=re.search(r"SPRUCH\.Klengbert\.push\((.*?)\);",s);spr('Klengbert',m[1])
RUFE={'K':['Hier lang, Kleiner.','Na komm. Ich warte.','Bleib in meiner Nähe.','Nicht trödeln. Es wird hier nicht heller.','Siehst du die Hütten? Da hat früher eure Straße angefangen.','Gut gemacht, Kleiner!','Pass auf, hinter dir!','Boah. Das hätte ich nie geschafft.','Nicht neben meinem Ohr!'],'R':['Wow, das leuchtet ja!','Baum fällt!','Zu hart. Dafür brauch ich was Besseres.','Lecker!','Hab dich!','Ich bin gleich wieder da!','Au! Das war gemein!','Aua!','Nochmal!','Für die Revolution!','Du bist zurückgekommen!','Platz da!','Iih, das stinkt ja nach Ei!'],'B':['Nächste Portion kommt!','Guter Stahl. Gute Pfanne.','Essen ist fertig!']}
RUFE.setdefault('Q',[]).append('Du wolltest doch wissen, wann wir die wieder ausgraben. Jetzt!');RUFE.setdefault('T',[]).append('Was … ist … das? Das kenne ich nicht.');RUFE['K']+=['Ganz nah ran, Kleiner! Und dann wirf!','Die Flasche, Kleiner! Im Sand, auf dem Spielplatz!','Der hat Steine am Bauch! Da hilft nur Champion Charlie!','Der hat Steine am Bauch! Dafür brauchst du Champion Charlie. Brutzels Maschine macht dir welche!','Der fliegt zu hoch zum Hauen! Nimm die Zwille!','Hier, noch einer! Diesmal triffst du!','Da kommt kein Schlag durch! Er hält die Zeit um sich fest!','Hier, den hab ich für dich gerollt! Big Boss Bakin! Der ist so schwer, den hält keiner an!','Die Zwille! Big Boss Bakin! Der ist so schwer, den hält keiner an!','Jetzt friert er zu! Die Hellebarde, Kleiner! Schlag halten, und nicht loslassen!','Ja! Jetzt drauf, solange er wackelt!','Er taut! Gleich haben wir ihn!','Zwille raus, Kleiner! Big Boss Bakin!','Halt drauf mit der Hellebarde! Nicht loslassen!'];RUFE['A']=['Killer Instinct 2000!'];RUFE['H']=['Hab ich dich gehört.','Nicht rennen auf dem Flur!','Ruhe!','Ich hör dich atmen.','Wer rennt da?','Alle Türen sind zu.','Einer fehlt noch.','Ich kenn deine Schritte.','Komm raus da.','Hier wird sich nicht versteckt.','Wo steckst du?','Du hast geatmet.','Stehen bleiben!','Hiergeblieben!','Ich krieg dich!','Achtung, eine Durchsage. Die Schule ist geschlossen.','Roggo, bitte sofort in den Keller.','Es fehlt noch ein Kind.','Die große Pause fällt heute aus.','Ich seh dein Licht.','Nachsitzen!','Geh in deine Klasse!'];RUFE['Y']=['Roggo? Wo bist du denn?']
for t in ['Aldi Alex, los!','Champion Charlie, los!','Big Boss Bakin, los!','Almdudler! Schmeckt wie Sommer!']:RUFE.setdefault('R',[]).append(t)
_h=open('/home/claude/teil_hilfe.js').read()
for t in re.findall(r",s:'((?:[^'\\\\]|\\\\.)*)'",_h)+re.findall(r"\w+:'((?:[^'\\\\]|\\\\.)*)'",_h[_h.index('const HI={'):_h.index('const HILF_=')]):RUFE['K'].append(t)
RUFE['X']=['Roggo, komm mal her.']
for m in re.finditer(r"ruf(?:Von)?\('([A-Z])','((?:[^'\\]|\\.)*)'",s):RUFE.setdefault(m[1],[]).append(m[2])
for w in RUFE:
    for t in RUFE[w]:L[h(w,t)]=(w,t,'ruf')
json.dump(L,open('zeilen.json','w'),ensure_ascii=False,indent=0)
if __name__=='__main__':
    from collections import Counter;print(len(L),Counter(v[0] for v in L.values()),sum(len(v[1]) for v in L.values()));print([v for v in L.values() if re.search(r'[0-9]|[A-ZÄÖÜ]{2}|…|„',v[1])])
