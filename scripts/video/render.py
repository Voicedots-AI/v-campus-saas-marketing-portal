"""Render the local v campus explainer: original vector artwork, UI and speech.

Requires Pillow, numpy, ffmpeg, ffprobe; run narrate.ps1 first.
No browser recording, cloud rendering, stock footage or modification of the live journey.
"""
from pathlib import Path
from functools import lru_cache
import argparse, json, math, shutil, subprocess, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
WORK = ROOT / 'video-production'
OUT = ROOT / 'public' / 'media'
STORY = json.loads((Path(__file__).with_name('story.json')).read_text(encoding='utf8'))
W, H, FPS = 1920, 1080, 24
NAVY, BLUE, GREEN, GOLD, RED = '#07325f', '#086ffa', '#2da556', '#f9b013', '#e22422'
INK, MUTED, LINE = '#12395d', '#526b85', '#dce6f2'
WHITE = '#ffffff'

@lru_cache(None)
def font(size, weight='regular'):
    return ImageFont.truetype('C:/Windows/Fonts/' + {'regular':'segoeui.ttf','bold':'segoeuib.ttf','semi':'seguisb.ttf','mono':'consola.ttf'}[weight], size)

def text(d, xy, value, size=28, fill=INK, weight='regular', anchor=None):
    d.text(xy, str(value), font=font(size,weight), fill=fill, anchor=anchor)

def wrap(value, size, width, weight='regular'):
    lines=[]
    for paragraph in value.split('\n'):
        line=''
        for word in paragraph.split():
            trial=(line+' '+word).strip()
            if font(size,weight).getlength(trial)>width and line:
                lines.append(line); line=word
            else: line=trial
        lines.append(line)
    return lines

def paragraph(d, xy, value, size=28, width=620, fill=INK, weight='regular', leading=1.4):
    x,y=xy
    for line in wrap(value,size,width,weight):
        text(d,(x,y),line,size,fill,weight); y+=round(size*leading)
    return y

def rr(d, box, fill, radius=20, outline=None, width=1):
    d.rounded_rectangle(tuple(int(v) for v in box),radius,fill,outline,width)

def pill(d,x,y,label,color=BLUE,bg='#edf4ff',size=22,pad=18):
    width=font(size,'semi').getlength(label)+pad*2
    rr(d,(x,y,x+width,y+size+22),bg,14)
    text(d,(x+pad,y+7),label,size,color,'semi')
    return width

def line(d, coords, fill=LINE, width=2): d.line(coords,fill=fill,width=width,joint='curve')

def smooth(p):
    p=max(0,min(1,p)); return p*p*(3-2*p)

def alpha_paste(base, layer, xy=(0,0), opacity=1):
    if opacity<=0:return
    if opacity<.999:
        layer=layer.copy();layer.putalpha(layer.getchannel('A').point(lambda a:int(a*opacity)))
    base.alpha_composite(layer,(round(xy[0]),round(xy[1])))

def backdrop():
    yy,xx=np.mgrid[0:H,0:W]
    glow=np.exp(-(((xx-1420)/850)**2+((yy-420)/650)**2))
    top=np.array([4,20,40]); bottom=np.array([7,38,70])
    v=yy[:,:,None]/H
    arr=top*(1-v)+bottom*v+glow[:,:,None]*np.array([1,12,25])
    im=Image.fromarray(np.uint8(np.clip(arr,0,255)),'RGB').convert('RGBA')
    d=ImageDraw.Draw(im)
    for x in range(900,1900,100):
        for y in range(180,880,100):d.ellipse((x,y,x+2,y+2),fill='#214365')
    logo=Image.open(ROOT/'public/vcampus-logo.jpg').convert('RGB');logo.thumbnail((220,82),Image.Resampling.LANCZOS)
    rr(d,(78,48,330,153),'#ffffff',18)
    im.paste(logo,(94+(220-logo.width)//2,60+(82-logo.height)//2))
    text(d,(1830,66),'THE CAMPUS-TO-CORPORATE JOURNEY',21,'#9fb8d1','semi',anchor='ra')
    text(d,(1830,103),'v campus  /  Platform explainer',21,'#6e91b4',anchor='ra')
    return im

def person(d,cx,cy,scale=1,shirt='#1e6ac3',hair='#142337',skin='#c69173',female=False):
    """Original editorial figure, softly rounded shapes and an attentive expression."""
    def b(x1,y1,x2,y2):return (cx+x1*scale,cy+y1*scale,cx+x2*scale,cy+y2*scale)
    if female:
        d.ellipse(b(-47,-70,47,50),fill=hair)
    rr(d,b(-50,35,50,160),shirt,round(34*scale))
    rr(d,b(-10,9,10,49),skin,round(7*scale))
    d.ellipse(b(-37,-65,37,27),fill=skin)
    d.ellipse(b(-43,-22,-27,-2),fill=skin);d.ellipse(b(28,-22,43,-2),fill=skin)
    d.pieslice(b(-40,-76,43,4),180,358,fill=hair)
    d.polygon([(cx-39*scale,cy-33*scale),(cx-31*scale,cy-65*scale),(cx+24*scale,cy-61*scale),(cx+37*scale,cy-30*scale),(cx+12*scale,cy-44*scale),(cx-13*scale,cy-40*scale)],fill=hair)
    for ex in (-14,15):
        d.ellipse(b(ex-3,-15,ex+3,-9),fill='#253344')
        line(d,[(cx+(ex-5)*scale,cy-22*scale),(cx+(ex+4)*scale,cy-23*scale)],hair,max(1,round(2*scale)))
    d.arc(b(-11,-5,14,13),12,154,fill='#854f43',width=max(1,round(2*scale)))
    line(d,[(cx-23*scale,cy+38*scale),(cx,cy+58*scale),(cx+23*scale,cy+38*scale)],'#bcd4ee',max(1,round(3*scale)))

@lru_cache(None)
def student():
    im=Image.new('RGBA',(500,440));d=ImageDraw.Draw(im)
    d.ellipse((55,394,485,434),fill='#03152966')
    rr(d,(91,204,242,376),'#173454',32)
    person(d,175,134,1.03)
    # Relaxed seated legs and resting forearms; no mechanical limb animation.
    line(d,[(151,315),(130,379),(94,409)],'#213c5c',26)
    line(d,[(201,316),(239,375),(264,410)],'#2a4766',27)
    line(d,[(124,227),(170,291),(282,304)],'#2d75b8',27)
    line(d,[(219,226),(253,278),(324,299)],'#2d75b8',25)
    rr(d,(266,290,307,311),'#c69173',9);rr(d,(311,287,348,308),'#c69173',8)
    rr(d,(80,320,480,341),'#bfd2e5',9)
    line(d,[(111,342),(97,414)],'#7798b9',9);line(d,[(450,342),(466,414)],'#7798b9',9)
    d.polygon([(291,232),(462,232),(443,320),(310,320)],fill='#d6e5f4')
    line(d,[(291,232),(462,232),(443,320)],'#83a7cc',3)
    d.ellipse((366,266,385,285),fill=BLUE)
    rr(d,(302,318,456,325),'#7b9dbf',4)
    return im

@lru_cache(None)
def team(recruiter=False):
    im=Image.new('RGBA',(580,390));d=ImageDraw.Draw(im)
    d.ellipse((10,346,570,387),fill='#03152966')
    person(d,160,118,1.15,shirt='#266b93',female=not recruiter)
    person(d,397,115,1.12,shirt='#425a7a',skin='#d0a080')
    line(d,[(114,224),(151,278),(262,286)],'#266b93',29)
    line(d,[(444,221),(420,269),(338,287)],'#425a7a',29)
    rr(d,(242,271,278,296),'#c69173',9);rr(d,(325,273,356,298),'#d0a080',9)
    rr(d,(25,304,555,326),'#c2d8e9',10)
    line(d,[(73,326),(60,374)],'#7c9dbf',9);line(d,[(514,326),(526,374)],'#7c9dbf',9)
    d.polygon([(251,225),(344,225),(359,302),(235,302)],fill='#e3eef9')
    line(d,[(256,244),(334,244)],BLUE,4)
    for y in (258,270,282):line(d,[(257,y),(329,y)],'#8baccb',3)
    return im

def campus(d,x,y,s=1):
    def b(a,b,c,e):return (x+a*s,y+b*s,x+c*s,y+e*s)
    rr(d,b(0,90,310,250),'#dce8f5',12)
    rr(d,b(103,26,207,250),'#eef5fc',12)
    d.polygon([(x+89*s,y+42*s),(x+155*s,y),(x+222*s,y+42*s)],fill='#8bb2d9')
    d.ellipse(b(136,63,174,101),fill='#ffffff',outline='#8caecc',width=2)
    line(d,[(x+155*s,y+71*s),(x+155*s,y+83*s),(x+164*s,y+89*s)],NAVY,2)
    for ax in (23,62,229,268):
        for ay in (120,164,205):rr(d,b(ax,ay,ax+20,ay+26),'#74a7d1',4)
    rr(d,b(129,169,181,250),'#4178a6',14)
    text(d,(x+155*s,y+273*s),'COLLEGE',26,'#bdd6ed','semi',anchor='mm')

def card(im,x,y,w,h,title,subtitle=None):
    d=ImageDraw.Draw(im)
    rr(d,(x-6,y+15,x+w+6,y+h+16),'#020e1e55',30)
    rr(d,(x,y,x+w,y+h),'#ffffff',26,outline='#c9deef')
    rr(d,(x,y,x+w,y+74),'#f3f7fc',26)
    d.rectangle((x+1,y+47,x+w-1,y+74),fill='#f3f7fc')
    for i,c in enumerate(('#afc1d2','#b9cee1','#cbdce9')):d.ellipse((x+25+i*20,y+31,x+34+i*20,y+40),fill=c)
    text(d,(x+100,y+21),title,27,INK,'semi')
    if subtitle:text(d,(x+w-26,y+27),subtitle,18,MUTED,anchor='ra')

def bar(d,x,y,w,label,value,color=BLUE):
    text(d,(x,y),label,25,INK,'semi');text(d,(x+w,y),f'{round(value*100)}%',24,MUTED,anchor='ra')
    rr(d,(x,y+42,x+w,y+55),'#e7eff8',6)
    if value>0:rr(d,(x,y+42,x+max(13,w*value),y+55),color,6)

def ui(kind):
    im=Image.new('RGBA',(W,H));d=ImageDraw.Draw(im)
    x,y,w,h=900,224,930,610
    titles={'resume':'Resume workspace','assessment':'Assessment workspace','interview':'Interview practice','competency':'Capability insights','coach':'Career development plan','scorecard':'Connected candidate profile','placement':'Institutional readiness','recruitment':'Recruiter workspace'}
    if kind in ('ecosystem','connected','cta'):
        # Original campus architecture and illustrated stakeholder scenes.
        campus(d,930,265,.76)
        alpha_paste(im,student().resize((370,326),Image.Resampling.LANCZOS),(1180,440))
        alpha_paste(im,team(True).resize((370,249),Image.Resampling.LANCZOS),(1460,292))
        for box,label,sub in [((936,660,1190,758),'INSTITUTIONS','Guide readiness'),((1214,760,1486,858),'STUDENTS','Prepare with direction'),((1520,610,1815,708),'RECRUITERS','Review evidence')]:
            rr(d,box,'#153b60',18,outline='#3b6386')
            text(d,((box[0]+box[2])/2,box[1]+18),label,22,'#afd3f6','semi',anchor='ma')
            text(d,((box[0]+box[2])/2,box[1]+53),sub,21,'#ffffff',anchor='ma')
        line(d,[(1090,760),(1208,809)],'#3a80ba',3)
        line(d,[(1486,804),(1636,709)],'#3a80ba',3)
        return im
    card(im,x,y,w,h,titles[kind],'ILLUSTRATIVE')
    a,b=x+42,y+112
    if kind=='resume':
        text(d,(a,b),'Aarav Sharma',37,INK,'semi');text(d,(a,b+54),'Target role · Frontend Engineer',26,MUTED)
        pill(d,a,b+105,'React');pill(d,a+128,b+105,'SQL');pill(d,a+230,b+105,'Projects',GREEN,'#edf8f1')
        rr(d,(a,b+183,a+425,b+364),'#f4f8fd',16)
        text(d,(a+23,b+202),'PROJECT EVIDENCE',20,MUTED,'semi')
        paragraph(d,(a+23,b+244),'Built a responsive React application with a SQL-backed data model.',25,375)
        text(d,(a+470,b+188),'Role alignment',28,INK,'semi')
        paragraph(d,(a+470,b+243),'Connect skills and project experience to the target role.',25,330,fill=MUTED)
        text(d,(a+470,b+359),'Resume relevance · sample',22,MUTED)
    elif kind=='assessment':
        text(d,(a,b),'Evidence across core skills',33,INK,'semi')
        for i,(label,sub) in enumerate([('Aptitude & reasoning','Structured evaluation'),('Coding','Apply technical knowledge'),('Domain knowledge','Role-relevant fundamentals')]):
            yy=b+78+i*117;rr(d,(a,yy,a+840,yy+93),'#f3f7fc',15)
            text(d,(a+24,yy+13),label,27,INK,'semi');text(d,(a+24,yy+52),sub,23,MUTED)
        text(d,(a+540,b+433),'Progress shown is illustrative',20,MUTED)
    elif kind=='interview':
        rr(d,(a,b,a+400,b+320),'#e6eff8',18)
        person(d,a+200,b+143,.83,shirt='#2f618f',female=True)
        rr(d,(a,b+267,a+400,b+320),'#153b60',15)
        text(d,(a+200,b+282),'Role-relevant interview practice',21,'#ffffff',anchor='ma')
        text(d,(a+440,b+5),'Tell us about your',30,INK,'semi')
        text(d,(a+440,b+48),'React project.',30,INK,'semi')
        paragraph(d,(a+440,b+117),'How did you choose your approach?',26,355,fill=MUTED)
        pill(d,a+440,b+220,'Contextual follow-up',GREEN,'#edf8f1',21)
        text(d,(a+440,b+333),'Feedback grounded in evidence',23,MUTED)
    elif kind=='competency':
        text(d,(a,b),'12 dimensions. Connected insight.',31,INK,'semi')
        for i,(label,color) in enumerate([('Problem solving',BLUE),('Communication',GREEN),('Collaboration',GOLD),('Learning orientation',BLUE)]):
            yy=b+110+i*74;d.ellipse((a+470,yy+8,a+482,yy+20),fill=color);text(d,(a+500,yy),label,26,INK)
        text(d,(a+470,b+424),'Observable response evidence',21,MUTED)
    elif kind=='coach':
        text(d,(a,b),'Your next steps, with purpose.',33,INK,'semi')
        text(d,(a,b+54),'Target role · Frontend Engineer',25,MUTED)
        for i,(head,sub) in enumerate([('Data structures','Strengthen technical foundations'),('Role-specific projects','Build relevant project evidence'),('Structured answers','Practise clear communication')]):
            yy=b+122+i*100;rr(d,(a,yy,a+840,yy+82),'#f3f7fc',14)
            pill(d,a+16,yy+15,f'0{i+1}',BLUE,'#e4efff',21)
            text(d,(a+98,yy+8),head,26,INK,'semi');text(d,(a+98,yy+45),sub,22,MUTED)
    elif kind=='scorecard':
        rr(d,(a,b,a+840,b+90),'#edf4ff',14)
        text(d,(a+25,b+12),'Aarav Sharma',30,INK,'semi');text(d,(a+25,b+54),'Frontend Engineer · Engineering · Batch 2027',23,MUTED)
        for i,(label,status) in enumerate([('Resume relevance','82% · sample'),('Aptitude & reasoning','Strong · sample'),('Interview communication','Improving · sample')]):
            yy=b+127+i*91;line(d,[(a,yy+68),(a+840,yy+68)])
            text(d,(a+20,yy),label,27,INK,'semi');pill(d,a+485,yy-5,status,GREEN,'#edf8f1',22)
        text(d,(a+420,b+423),'Resume + assessments + interviews',24,MUTED,anchor='ma')
    elif kind=='placement':
        for i,(value,label) in enumerate([('Batch 2027','Cohort view'),('Engineering','Department view'),('Readiness','Trend over time')]):
            xx=a+i*290;rr(d,(xx,b,xx+266,b+100),'#f1f6fc',14)
            text(d,(xx+18,b+16),value,27,INK,'semi');text(d,(xx+18,b+60),label,21,MUTED)
        text(d,(a,b+134),'Cohort readiness trend',27,INK,'semi')
        rr(d,(a,b+345,a+840,b+418),'#edf8f1',13)
        text(d,(a+20,b+355),'Skill-gap insight · illustrative',22,'#237b48','semi')
        text(d,(a+20,b+388),'Communication practice needs attention in Batch 2027.',23,INK)
        text(d,(a,b+440),'Registered → Assessed → Career Ready → Interviewing → Offer → Placed',19,MUTED)
    elif kind=='recruitment':
        text(d,(a,b),'Frontend Engineer',34,INK,'semi')
        pill(d,a,b+65,'React');pill(d,a+132,b+65,'SQL');pill(d,a+235,b+65,'Problem solving',GREEN,'#edf8f1',21)
        text(d,(a,b+142),'Candidate shortlist',26,INK,'semi')
        rr(d,(a,b+192,a+840,b+325),'#f1f6fc',16)
        text(d,(a+24,b+207),'Aarav Sharma',28,INK,'semi')
        text(d,(a+24,b+250),'React project evidence',24,MUTED)
        text(d,(a+24,b+287),'Problem-solving assessment',24,MUTED)
        pill(d,a+535,b+223,'Human review',GREEN,'#e4f4e9',22)
        text(d,(a,b+369),'Interviewer review panel',25,INK,'semi')
        text(d,(a,b+418),'AI supports review. People make hiring decisions.',23,MUTED)
    return im

def base_scene(i):
    story=STORY[i]; im=BACKGROUND.copy();d=ImageDraw.Draw(im)
    text(d,(88,207),story['label'],22,'#7eb8f2','semi')
    end=paragraph(d,(84,266),story['title'],64,690,'#ffffff','semi',1.2)
    yy=paragraph(d,(88,end+28),story['accent'],30,670,'#79bbff','semi',1.35)+42
    for point in story['points']:
        d.ellipse((91,yy+14,99,yy+22),fill='#5dce9c')
        yy=paragraph(d,(118,yy),point,27,615,'#c2d6eb',leading=1.35)+20
    if story['kind']=='cta':
        rr(d,(88,yy+5,480,yy+85),BLUE,40)
        text(d,(284,yy+23),'Book a demo now  →',29,WHITE,'semi',anchor='ma')
    text(d,(1830,865),f'{i+1:02d} / {len(STORY):02d}',20,'#8daecc','semi',anchor='ra')
    # Burned-in narration remains legible independently of player caption support.
    rr(d,(78,945,1840,1042),'#06182f',16,outline='#24415e')
    caption=story['narration'].replace('Vee Campus','v campus')
    lines=wrap(caption,29,1680)
    y=958 if len(lines)>1 else 976
    for s in lines:
        text(d,(W/2,y),s,29,'#e7f0fa',anchor='ma');y+=39
    return im

def dynamics(im, kind, p, t):
    d=ImageDraw.Draw(im);q=smooth(min(1,p*1.8));a,b=942,336
    if kind=='resume':bar(d,a+470,b+404,332,'',.82*q)
    elif kind=='assessment':
        for i in range(3):
            v=smooth((p-.12*i)*2)
            rr(d,(a+575,b+112+i*117,a+801,b+125+i*117),'#dce8f5',6)
            if v:rr(d,(a+575,b+112+i*117,a+575+max(14,226*v),b+125+i*117),[BLUE,GREEN,GOLD][i],6)
    elif kind=='interview':
        for i in range(12):
            ht=8+23*(.5+.5*math.sin(t*4.2+i*.68))
            rr(d,(a+445+i*25,b+295-ht/2,a+454+i*25,b+295+ht/2),BLUE,4)
    elif kind=='competency':
        cx,cy=1164,568
        for r in (56,112,168):
            pts=[(cx+math.cos(-math.pi/2+j*math.tau/12)*r,cy+math.sin(-math.pi/2+j*math.tau/12)*r) for j in range(12)]
            d.polygon(pts,outline='#c7d7e7',width=2)
        for j in range(12):line(d,[(cx,cy),(cx+math.cos(-math.pi/2+j*math.tau/12)*168,cy+math.sin(-math.pi/2+j*math.tau/12)*168)],'#d5e1ee')
        pts=[(cx+math.cos(-math.pi/2+j*math.tau/12)*v*q,cy+math.sin(-math.pi/2+j*math.tau/12)*v*q) for j,v in enumerate([150,128,139,105,143,117,147,124,138,108,132,155])]
        d.polygon(pts,fill='#c9e2fc',outline=BLUE,width=4)
        for pt in pts:d.ellipse((pt[0]-4,pt[1]-4,pt[0]+4,pt[1]+4),fill=BLUE)
    elif kind=='coach':
        index=min(2,int(p*3));yy=b+122+index*100
        rr(d,(a+805,yy+25,a+822,yy+42),GREEN,8)
    elif kind=='scorecard':
        for i in range(min(3,int(p*4)+1)):
            yy=b+127+i*91;d.ellipse((a+814,yy+10,a+831,yy+27),fill=GREEN)
    elif kind=='placement':
        xx,yy=a+25,b+301
        line(d,[(xx,yy),(xx+795,yy)],'#cbddeb',2)
        pts=[(xx+j*113,yy-v) for j,v in enumerate([15,30,25,57,76,81,110,128])]
        count=max(2,round(2+q*6));line(d,pts[:count],BLUE,5)
        for px,py in pts[:count]:d.ellipse((px-5,py-5,px+5,py+5),fill=BLUE)
    elif kind=='recruitment':
        width=round(840*q);line(d,[(a,b+340),(a+width,b+340)],GREEN,4)
    elif kind in ('ecosystem','connected','cta'):
        for k,(sx,sy,ex,ey) in enumerate([(1090,760,1208,809),(1486,804,1636,709)]):
            v=(t*.22+k*.3)%1;xx=sx+(ex-sx)*v;yy=sy+(ey-sy)*v
            d.ellipse((xx-6,yy-6,xx+6,yy+6),fill='#75c3ff')

def frame(i,p,t):
    im=BASES[i].copy()
    # Incoming panels begin during the preceding crossfade and continue without
    # restarting their entrance at the next scene boundary.
    entry=smooth((p*STORY[i]['duration']+(.5 if i else 0))/1.1)
    layer=UIS[i].copy()
    dynamics(layer,STORY[i]['kind'],p,t)
    if entry<1:alpha_paste(im,layer,(0,round((1-entry)*22)),entry)
    else:alpha_paste(im,layer)
    kind=STORY[i]['kind']
    if kind not in ('ecosystem','connected','cta'):
        actor=ACTORS['team' if kind=='placement' else 'recruiter' if kind=='recruitment' else 'student']
        alpha_paste(im,actor,(650,705) if kind in ('placement','recruitment') else (710,650),entry)
    # A continuous understated progress line, without moving the people mechanically.
    d=ImageDraw.Draw(im);global_p=(sum(s['duration'] for s in STORY[:i])+p*STORY[i]['duration'])/60
    rr(d,(88,902,1830,908),'#254563',3)
    rr(d,(88,902,88+max(6,1742*global_p),908),'#4eabff',3)
    return im.convert('RGB')

def audio():
    upgraded=WORK/'narration-upgrade.json'
    aligned=WORK/'narration-natural-aligned.wav'
    if upgraded.exists() and aligned.exists():
        upgrade=json.loads(upgraded.read_text(encoding='utf8'))
        if upgrade.get('status')=='complete':
            shutil.copyfile(aligned,WORK/'narration.wav')
            return upgrade['timing']
    durations=[];filters=[];args=[]
    for i,s in enumerate(STORY):
        f=WORK/f'voice-{i:02}.wav'
        duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(f)]).strip())
        speed=max(1,duration/(s['duration']-.55))
        if speed>1.30:raise ValueError(f'Scene {i} narration is too long: {duration:.2f}s, needs {speed:.2f}x')
        durations.append({'scene':i+1,'original_seconds':duration,'tempo':speed,'slot_seconds':s['duration']})
        args+=['-i',str(f)]
        filters.append(f'[{i}:a]atempo={speed:.6f},aresample=48000,adelay=200:all=1,apad,atrim=0:{s["duration"]},asetpts=PTS-STARTPTS[a{i}]')
    filters.append(''.join(f'[a{i}]' for i in range(len(STORY)))+f'concat=n={len(STORY)}:v=0:a=1,loudnorm=I=-17:TP=-1.5:LRA=7[out]')
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y',*args,'-filter_complex',';'.join(filters),'-map','[out]','-ar','48000','-ac','2',str(WORK/'narration.wav')],check=True)
    (WORK/'audio-timing.json').write_text(json.dumps(durations,indent=2))
    return durations

def stamp(s,sep=','):
    ms=round(s*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02}{sep}{ms%1000:03}'

def captions():
    t=0;srt=[];vtt=['WEBVTT','']
    for i,s in enumerate(STORY):
        caption=s['narration'].replace('Vee Campus','v campus');end=t+s['duration']
        srt.extend([str(i+1),f'{stamp(t)} --> {stamp(end)}',caption,''])
        vtt.extend([f'{stamp(t,".")} --> {stamp(end,".")}',caption,'']);t=end
    (OUT/'vcampus-explainer-60s.srt').write_text('\n'.join(srt),encoding='utf8')
    (OUT/'vcampus-explainer-60s.vtt').write_text('\n'.join(vtt),encoding='utf8')
    (OUT/'vcampus-explainer-transcript.txt').write_text('\n\n'.join(f'{stamp(sum(x["duration"] for x in STORY[:i]),".")[:8]} — {s["title"].replace(chr(10)," ")}\n{s["narration"].replace("Vee Campus","v campus")}' for i,s in enumerate(STORY)),encoding='utf8')

def prepare():
    global BACKGROUND, BASES, UIS, ACTORS
    WORK.mkdir(exist_ok=True);OUT.mkdir(parents=True,exist_ok=True)
    BACKGROUND=backdrop();BASES=[base_scene(i) for i in range(len(STORY))];UIS=[ui(s['kind']) for s in STORY]
    ACTORS={'student':student().resize((345,304),Image.Resampling.LANCZOS),'team':team().resize((340,229),Image.Resampling.LANCZOS),'recruiter':team(True).resize((340,229),Image.Resampling.LANCZOS)}

def contact():
    sheet=Image.new('RGB',(1920,math.ceil(len(STORY)/3)*360),'#06182f')
    for i in range(len(STORY)):
        im=frame(i,.64,.64*STORY[i]['duration']);im.save(WORK/f'scene-{i:02}.png')
        sheet.paste(im.resize((640,360),Image.Resampling.LANCZOS),((i%3)*640,(i//3)*360))
    sheet.save(WORK/'contact-sheet.jpg',quality=92)
    frame(0,.64,3).save(OUT/'vcampus-explainer-poster.jpg',quality=94)

def render():
    audio_report=audio();captions()
    target=OUT/'vcampus-explainer-60s.mp4'
    cmd=['ffmpeg','-hide_banner','-loglevel','warning','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','pipe:0','-i',str(WORK/'narration.wav'),'-map','0:v','-map','1:a','-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t','60','-movflags','+faststart',str(target)]
    with (WORK/'encode.log').open('w') as log:
        proc=subprocess.Popen(cmd,stdin=subprocess.PIPE,stderr=log)
        try:
            total=0
            for i,s in enumerate(STORY):
                count=s['duration']*FPS
                for f in range(count):
                    p=f/count;im=frame(i,p,f/FPS)
                    # Blend only the last half-second into the following editorial scene.
                    if i<len(STORY)-1 and f>=count-12:
                        blend=smooth((f-(count-12))/12)
                        next_im=frame(i+1,(blend-1)*.5/STORY[i+1]['duration'],0)
                        im=Image.blend(im,next_im,blend)
                    proc.stdin.write(im.tobytes());total+=1
                print(f'Rendered scene {i+1}/{len(STORY)}: {s["kind"]} ({total} frames)',flush=True)
            proc.stdin.close();result=proc.wait()
            if result:raise RuntimeError((WORK/'encode.log').read_text())
        except BaseException:
            proc.kill();raise
    metadata=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(target)]))
    (WORK/'verification.json').write_text(json.dumps({'media':metadata,'audio_timing':audio_report,'modules':[s['title'].replace('\n',' ') for s in STORY[1:9]],'original_journey_unchanged':True},indent=2))
    print(f'Completed: {target}',flush=True)

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--stills-only',action='store_true');args=parser.parse_args()
    prepare();contact()
    if not args.stills_only:render()
