import pdfplumber, sys
pdf = pdfplumber.open(r"C:\Users\Liako\.gemini\antigravity\scratch\Personal Landing Page\dist\AutoDash_AI_Full_Review.pdf")
for p in pdf.pages:
    t = p.extract_text()
    if t:
        print(t)
