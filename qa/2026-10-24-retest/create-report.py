from pathlib import Path
import json
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'output' / 'pdf'
OUT.mkdir(parents=True, exist_ok=True)
target = OUT / 'retest_report_2026-10-24.pdf'
styles = getSampleStyleSheet()
navy = colors.HexColor('#07325F')
blue = colors.HexColor('#086FFA')
styles.add(ParagraphStyle(name='TitleVC', fontName='Helvetica-Bold', fontSize=25, leading=29, textColor=navy, spaceAfter=8))
styles.add(ParagraphStyle(name='SectionVC', fontName='Helvetica-Bold', fontSize=13, leading=17, textColor=navy, spaceBefore=13, spaceAfter=7))
styles.add(ParagraphStyle(name='BodyVC', fontName='Helvetica', fontSize=10.3, leading=14.5, textColor=colors.HexColor('#263B50'), spaceAfter=8))
styles.add(ParagraphStyle(name='SmallVC', fontName='Helvetica', fontSize=9, leading=12.5, textColor=colors.HexColor('#52677A'), spaceAfter=7))
styles.add(ParagraphStyle(name='CellVC', fontName='Helvetica', fontSize=9.7, leading=13, textColor=navy))
styles.add(ParagraphStyle(name='WhiteVC', fontName='Helvetica-Bold', fontSize=9.7, leading=13, textColor=colors.white))

def p(text, style='BodyVC'):
    return Paragraph(text, styles[style])

def table(rows, widths, header=True):
    data = [[p(text, 'WhiteVC' if header and i == 0 else 'CellVC') for text in row] for i, row in enumerate(rows)]
    result = Table(data, colWidths=widths, hAlign='LEFT')
    commands = [('VALIGN', (0,0), (-1,-1), 'TOP'), ('LEFTPADDING',(0,0),(-1,-1),10),
                ('RIGHTPADDING',(0,0),(-1,-1),10), ('TOPPADDING',(0,0),(-1,-1),10),
                ('BOTTOMPADDING',(0,0),(-1,-1),10), ('LINEBELOW',(0,0),(-1,-1),.4,colors.HexColor('#DCE5EE'))]
    if header: commands.append(('BACKGROUND',(0,0),(-1,0),navy))
    for i in range(1 if header else 0, len(rows)):
        if i % 2: commands.append(('BACKGROUND',(0,i),(-1,i),colors.HexColor('#F3F7FC')))
    result.setStyle(TableStyle(commands))
    return result

def footer(canvas, doc):
    canvas.setStrokeColor(colors.HexColor('#DCE5EE'))
    canvas.line(42, 36, A4[0]-42, 36)
    canvas.setFont('Helvetica', 8)
    canvas.setFillColor(navy)
    canvas.drawString(42, 23, 'PRIVATE REVIEW  |  24 OCTOBER 2026  |  vc﻿ampus.si'.replace('\ufeff',''))
    canvas.drawRightString(A4[0]-42, 23, f'{doc.page} / 2')

story = [p('v campus', 'SmallVC'), p('Website retest report', 'TitleVC'),
         p('24 October 2026 (IST)  |  Review copy  |  https://vcampus.si', 'SmallVC'),
         p('<b>Result: fixes deployed; retest passed.</b> Final legal approval remains deferred by the owner. No new regression was found in the checks below.'),
         p('Findings from the first report', 'SectionVC')]
story.append(table([
    ['ID / area', 'Fix and retest outcome'],
    ['F01 - Policy disclosure', 'Corrected the false no-transmission/preview statement. All notices disclose FormSubmit and the team inbox. <b>Final policy wording and business details remain for owner approval.</b>'],
    ['F02 - Plan and domain', 'Updated active plan, TODO, README and verification guidance to the actual email-connected scope and vc﻿ampus.si. The former Vercel alias is treated as retired; no redirect was added.'.replace('\ufeff','')],
    ['F03 - Past scheduling time', 'Rejects past date/time in the selected timezone, including earlier today. Timezone midnight boundaries and daylight-saving clock gaps/repeats passed automated checks.'],
    ['F04 - Phone input', 'Optional phone field accepts common international formats with 7-15 digits; non-phone text is rejected on Contact and Demo.'],
    ['F05 - Oversized counts', 'Campus/candidate counts require non-negative safe integers, maximum 9,007,199,254,740,991. Zero remains valid; negative, fractional and unsafe values are rejected.'],
    ['F06 - Audience copy', 'Shared product closing copy now addresses organizations; FAQ follow-up copy includes institutions and hiring teams.'],
], [139, 372]))
story += [p('Scope preserved', 'SectionVC'),
          p('Branding, page layout, routes, dashboard samples, media, employer enquiry preset, consent choices and existing FormSubmit delivery/payloads were retained. Existing uncommitted work was preserved. Submit validation also now enforces the existing text-length limits.'),
          PageBreak(), p('Retest results', 'TitleVC'),
          p('Verified after production deployment', 'SmallVC')]
story.append(table([
    ['Check', 'Outcome'],
    ['Build and automated tests', 'Production build passed. 16/16 tests passed: 7 existing delivery tests plus 9 validation/timezone tests.'],
    ['Responsive route checks', '80/80 structural cases passed: 19 content routes and the 404 view at 1440, 768, 390 and 320px. No sampled page overflow, duplicate IDs, missing main/H1 or unnamed custom buttons.'],
    ['Copy and content', '153/153 product/platform items remain present. All 14 FAQ answers expand; the Evidence & AI filter returns 5 questions. Approved B2B headline and audience positioning retained.'],
    ['UI regression checks', 'Desktop keyboard menus, mobile navigation, hero demo CTA, employer Contact preset, five dashboard views, round/chart inspection, policy dialog, film playback and desktop/mobile journey switching passed.'],
    ['Form regression checks', 'Required fields, consent, past dates, paired date/time and negative/fractional counts still reject invalid input. Valid phone/zero count/future preference and empty optional fields produced only the intentionally missing-consent error.'],
], [139, 372]))
story += [p('Remaining tasks for your review', 'SectionVC'),
          p('<b>1. Legal content - deferred as requested.</b> Review/approve the Privacy Notice, Terms of Use, Cookie Notice and verified business contact details. No final legal policy was invented or approved in this work.'),
          p('<b>2. Confirm real inbox receipt.</b> Send one clearly labelled test Contact enquiry and one Demo request from an address you control. Verify receipt, reply address, details and consent values. No test emails were sent during this retest.'),
          p('<b>3. Complete human acceptance.</b> Check iPhone/Android, Safari/Firefox/Edge, screen readers, reduced motion, zoom, slow-network retry and full video narration/caption quality. This Browser retest used viewport emulation.'),
          p('Deployment: dpl_4ZPKLxLJ1uu4rQsqEwSw82BWU3Uw. Evidence: qa/2026-10-24-retest/. The old Vercel alias was not restored; update any previously shared copies of that URL.', 'SmallVC')]

doc = SimpleDocTemplate(str(target), pagesize=A4, rightMargin=42, leftMargin=42, topMargin=35, bottomMargin=48,
                        title='v campus - Retest report - 24 October 2026', author='v campus QA')
doc.build(story, onFirstPage=footer, onLaterPages=footer)
reader = PdfReader(str(target))
assert len(reader.pages) == 2, f'Expected 2 pages, found {len(reader.pages)}'
assert all(page.extract_text().strip() for page in reader.pages)
print(json.dumps({'path': str(target), 'pages': len(reader.pages)}))
