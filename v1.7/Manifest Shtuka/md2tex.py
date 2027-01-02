#!/usr/bin/env python3
# md2tex.py — corpus .paper.md -> LaTeX (house style: \texttt ascii +
# \ensuremath symbols). Usage: md2tex.py IN.md OUT.tex TITLE SUBTITLE
import sys, re

IN, OUT, TITLE, SUB = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
raw = open(IN).read()

# ---- transliteration table (unicode -> ascii or tex cmd) ----
MAP = [
    ('̄', ''),          # combining macron (handled below as s-bar -> sbar)
    ('s̄', 'sbar'), ('ū', 'ubar'), ('t̄', 'tbar'),
    ('x̄', 'xbar'), ('v̄', 'vbar'), ('w̄', 'wbar'),
    ('λ', 'lambda'), ('Λ', 'Lambda'), ('σ', 'sigma'), ('Σ', 'Sigma'),
    ('δ', 'delta'), ('Δ', 'Delta'), ('ζ', 'zeta'), ('π', 'pi'), ('Π', 'Pi'),
    ('μ', 'mu'), ('ω', 'omega'), ('Ω', 'Omega'), ('τ', 'tau'), ('χ', 'chi'),
    ('ν', 'nu'), ('α', 'alpha'), ('β', 'beta'), ('γ', 'gamma'), ('Γ', 'Gamma'),
    ('φ', 'phi'), ('Φ', 'Phi'), ('ψ', 'psi'), ('ε', 'epsilon'), ('η', 'eta'),
    ('θ', 'theta'), ('Θ', 'Theta'), ('ι', 'iota'), ('κ', 'kappa'), ('ρ', 'rho'),
    ('ξ', 'xi'), ('Ξ', 'Xi'), ('ū', 'ubar'), ('s̄', 'sbar'),
    ('⟺', ' <=> '), ('⇔', ' <=> '), ('→', ' -> '), ('←', ' <- '),
    ('↔', ' <-> '), ('↦', ' |-> '), ('⇒', ' => '), ('⟹', ' => '),
    ('∈', ' in '), ('∉', ' notin '), ('⊆', ' subseteq '), ('⊂', ' subset '),
    ('⊃', ' supset '), ('∩', ' cap '), ('∪', ' cup '), ('∘', ' o '),
    ('≤', ' <= '), ('≥', ' >= '), ('≈', ' ~ '), ('≃', ' ~ '), ('≠', ' != '),
    ('≪', ' << '), ('≫', ' >> '), ('≡', ' === '), ('∼', ' ~ '),
    ('∤', ' !| '), ('≢', ' !== '),
    ('§', '\\S{}'), ('±', '+-'), ('∞', 'inf'), ('∓', '-+'), ('×', 'x'), ('⋅', '*'), ('·', '*'), ('∴', ' therefore '), ('⟸', ' <= '), ('₋', '-'), ('₊', '+'), ('∎', '[qed]'), ('ⁱ', '^i'), ('⁶', '^6'), ('¹', '^1'),
    ('√', 'sqrt'), ('∛', 'cbrt'), ('∂', 'd'), ('∇', 'nabla'),
    ('⟨', '<'), ('⟩', '>'), ('⌊', 'floor('), ('⌋', ')'),
    ('ℝ', 'R'), ('ℂ', 'C'), ('ℤ', 'Z'), ('ℕ', 'N'), ('ℚ', 'Q'), ('ℍ', 'H'),
    ('ℵ', 'aleph-'), ('∑', 'sum '), ('∏', 'prod '), ('∫', 'int '),
    ('°', ' deg'), ('ℓ', 'l'), ('⊕', '(+)'), ('⊗', '(x)'), ('⊥', '_|_'),
    ('⊤', 'T'), ('∧', ' /\\ '), ('∨', ' \\/ '), ('¬', '~'),
    ('‖', '||'), ('′', "'"), ('″', "''"), ('′', "'"),
    ('₁', '1'), ('₂', '2'), ('₃', '3'), ('₄', '4'), ('₅', '5'), ('₆', '6'),
    ('₇', '7'), ('₈', '8'), ('₉', '9'), ('₀', '0'), ('ᵢ', 'i'), ('ⱼ', 'j'),
    ('ₙ', 'n'), ('ₘ', 'm'), ('ₛ', 's'), ('ₜ', 't'), ('ₓ', 'x'), ('ₚ', 'p'),
    ('⁰', '^0'), ('¹', '^1'), ('²', '^2'), ('³', '^3'), ('⁴', '^4'), ('⁵', '^5'),
    ('⁶', '^6'), ('⁷', '^7'), ('⁸', '^8'), ('⁹', '^9'), ('ⁿ', '^n'), ('ᵀ', 'T'),
    ('ᵢ', 'i'), ('⁻', '^-'), ('⁺', '^+'), ('ᶠ', 'f'), ('ᵂ', 'W'), ('ᴰ', 'D'),
    ('ᵒ', 'o'), ('½', '1/2'), ('⅓', '1/3'), ('¼', '1/4'), ('⅔', '2/3'),
    ('¾', '3/4'), ('◦', 'o'), ('…', '...'), ('‥', '..'),
    ('“', '"'), ('”', '"'), ('‘', "'"), ('’', "'"),
    ('—', ' --- '), ('–', ' -- '), ('−', '-'),
    ('⟦', '[['), ('⟧', ']]'), ('≮', ' !< '), ('≯', ' !> '),
    ('⇑', '^^'), ('↦', ' |-> '), ('⧺', '++'), ('⊎', 'u+'),
    ('◌', ''), ('∠', 'angle '), ('⊥', '_|_'), ('∃', 'exists '),
    ('∀', 'forall '), ('⊢', '|- '), ('⊨', '|= '), ('★', '*'), ('∗', '*'),
    ('⁄', '/'), ('∙', '*'), ('≅', ' =~ '), ('≇', ' !~ '),
    ('ℜ', 'Re'), ('ℑ', 'Im'), ('∝', ' ~* '), ('≬', '><'),
    ('é', "\\'e"), ('è', '\\`e'), ('ê', '\\^e'), ('á', "\\'a"),
    ('í', "\\'i"), ('ó', "\\'o"), ('ú', "\\'u"), ('ñ', '\\~n'),
    ('ᴮ', 'B'), ('ᴬ', 'A'), ('ᴰ', 'D'), ('ᴱ', 'E'), ('ᴳ', 'G'),
    ('ᴴ', 'H'), ('ᴶ', 'J'), ('ᴷ', 'K'), ('ᴸ', 'L'), ('ᴹ', 'M'),
    ('ᴺ', 'N'), ('ᴼ', 'O'), ('ᴾ', 'P'), ('ᴿ', 'R'), ('ᵁ', 'U'),
    ('ⱽ', 'V'), ('ˣ', 'x'), ('ʸ', 'y'), ('ᶻ', 'z'), ('ᵇ', 'b'),
    ('ᶜ', 'c'), ('ᵈ', 'd'), ('ᵉ', 'e'), ('ᵍ', 'g'), ('ʰ', 'h'),
    ('ʲ', 'j'), ('ᵏ', 'k'), ('ˡ', 'l'), ('ᵐ', 'm'), ('ᵖ', 'p'),
    ('ʳ', 'r'), ('ᵗ', 't'), ('ᵘ', 'u'), ('ᵛ', 'v'), ('ʷ', 'w'),
]
SPECIALS = {'\\':'\\textbackslash{}','%':'\\%','&':'\\&','#':'\\#',
            '_':'\\_','{':'\\{','}':'\\}','~':'\\textasciitilde{}',
            '^':'\\textasciicircum{}','$':'\\$'}

def tr(s):
    # specials FIRST (they are ascii chars literally present in the md);
    # MAP second (its keys are all >126 unicode untouched by specials,
    # its values may contain backslashes/braces that must survive);
    # finally anything still >126 becomes '?'.
    out = []
    for ch in s:
        if ch in SPECIALS: out.append(SPECIALS[ch])
        else: out.append(ch)
    s = ''.join(out)
    for a, b in MAP: s = s.replace(a, b)
    # MAP-introduced carets (superscripts) -> \textasciicircum{};
    # spare the accent values already carrying a backslash (\^e)
    s = re.sub(r'(?<!\\)\^', r'\\textasciicircum{}', s)
    out = []
    for ch in s:
        o = ord(ch)
        if o > 126: out.append('?')
        else: out.append(ch)
    return ''.join(out)

def trcode(s):
    # for lstlisting (verbatim): unicode -> ascii via MAP only;
    # NO LaTeX escaping — lst prints literally.
    for a, b in MAP: s = s.replace(a, b)
    return ''.join('?' if ord(ch) > 126 else ch for ch in s)

def inline(s):
    s = re.sub(r'\*\*(.+?)\*\*', r'\\textbf{\1}', s)
    s = re.sub(r'(?<!\*)\*([^*\n]+?)\*(?!\*)', r'\\emph{\1}', s)
    s = re.sub(r'`([^`]+)`', r'\\texttt{\1}', s)
    return s

# ---- split into blocks; md is hard-wrapped, so join continuation
# lines into paragraphs BEFORE inline() so **bold** spanning line
# breaks still converts.
lines = raw.split('\n')

blocks = []          # list of (kind, payload)
i = 0
while i < len(lines):
    line = lines[i]
    if line.strip().startswith('```'):
        j = i + 1
        while j < len(lines) and not lines[j].strip().startswith('```'):
            j += 1
        blocks.append(('code', lines[i+1:j])); i = j + 1
        continue
    if re.match(r'^#{1,4} ', line):
        lv = len(line) - len(line.lstrip('#'))
        blocks.append(('h%d' % lv, line[lv:].strip())); i += 1
        continue
    if line.strip().startswith('|') and line.strip().endswith('|'):
        tbl = []
        while i < len(lines) and lines[i].strip().startswith('|'):
            tbl.append(lines[i].strip()); i += 1
        blocks.append(('table', tbl)); continue
    if re.match(r'^\s*- ', line):
        items = []
        while i < len(lines):
            if re.match(r'^\s*- ', lines[i]):
                items.append(re.sub(r'^\s*- ', '', lines[i])); i += 1
            elif lines[i].strip() and not re.match(r'^\s*\d+\. |^\s*- |^#{1,4} |^```|^\|', lines[i]) and items:
                items[-1] += ' ' + lines[i].strip(); i += 1   # wrapped continuation
            else:
                break
        blocks.append(('items', items)); continue
    if re.match(r'^\s*\d+\. ', line):
        items = []
        while i < len(lines):
            if re.match(r'^\s*\d+\. ', lines[i]):
                items.append(re.sub(r'^\s*\d+\. ', '', lines[i])); i += 1
            elif lines[i].strip() and not re.match(r'^\s*\d+\. |^\s*- |^#{1,4} |^```|^\|', lines[i]) and items:
                items[-1] += ' ' + lines[i].strip(); i += 1
            else:
                break
        blocks.append(('enum', items)); continue
    if line.strip() == '---':
        blocks.append(('hrule', None)); i += 1; continue
    if line.strip() == '':
        i += 1; continue
    # paragraph: gather until blank/structural
    para = [line.strip()]; i += 1
    while i < len(lines) and lines[i].strip() and not re.match(
            r'^#{1,4} |^```|^\||^\s*- |^\s*\d+\. |^---\s*$', lines[i]):
        para.append(lines[i].strip()); i += 1
    blocks.append(('para', ' '.join(para)))

# merge adjacent enum blocks (numbered-list items separated by blank lines
# are one list in the markdown — consecutive \item entries, not restarts)
merged = []
for kind, payload in blocks:
    if kind == 'enum' and merged and merged[-1][0] == 'enum':
        merged[-1][1].extend(payload)
    else:
        merged.append((kind, payload))
blocks = merged

# ---- title page pieces: first two headings are title/subtitle;
# first two paragraphs are the abstract + the prior-volumes note.
lead_h1 = lead_h2 = None
if blocks and blocks[0][0] == 'h1': lead_h1 = blocks.pop(0)[1]
if blocks and blocks[0][0] == 'h2': lead_h2 = blocks.pop(0)[1]
abstract = priorvols = None
if blocks and blocks[0][0] == 'para': abstract = blocks.pop(0)[1]
if blocks and blocks[0][0] == 'para': priorvols = blocks.pop(0)[1]

tex = []
tex.append(r"""% generated from """ + IN.split('/')[-1] + r""" --- md is canonical
\documentclass[12pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage[T1]{fontenc}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{mathptmx}
\usepackage{setspace}
\usepackage{microtype}
\usepackage{booktabs}
\usepackage{tabularx}
\usepackage{xltabular}
\usepackage{listings}
\lstset{basicstyle=\ttfamily\footnotesize,
        breaklines=true, columns=fullflexible}
\emergencystretch=1.5em

\begin{document}

% ---------- title page ----------
\begin{titlepage}
  \centering
  \vspace*{0.35in}
  {\Large\bfseries """ + tr(TITLE) + r"""\par}
  \vspace{0.1in}
  {\large\bfseries """ + SUB + r"""\par}""")
if lead_h2:
    tex.append(r"""  \vspace{0.12in}
  \begin{minipage}{0.92\textwidth}
    \centering\normalsize """ + inline(tr(lead_h2)) + r"""\par
  \end{minipage}""")
if abstract:
    tex.append(r"""  \vspace{0.2in}
  \begin{spacing}{1.0}
  \begin{minipage}{0.92\textwidth}
    \small\bfseries
    """ + inline(tr(abstract)) + r"""
  \end{minipage}
  \end{spacing}""")
if priorvols:
    tex.append(r"""  \vspace{0.15in}
  \begin{minipage}{0.92\textwidth}
    \footnotesize
    """ + inline(tr(priorvols)) + r"""
  \end{minipage}
  \vspace{0.1in}
  \begin{minipage}{0.92\textwidth}
    \footnotesize
    Canonical text: \texttt{""" + IN.split('/')[-1] + r"""} --- the
    v1.5 volume, self-contained. Tiers: \emph{proven} (standard
    mathematics or exact probe/Lean), \emph{verified} (numerical
    certificate), \emph{measured} (stated numerics and scope),
    \emph{reading} (the corpus's own primitive). Lean:
    \texttt{Naturalpi/DevinoidCriterion} (59 proven theorems
    + the read chain, 1 sorry).
  \end{minipage}""")
tex.append(r"""  \vfill
\end{titlepage}
""")

def emit_table(tbl):
    tex.append('\\begin{xltabular}{\\textwidth}{' + 'X' *
               len([c for c in tbl[0].strip('|').split('|')]) + '}')
    tex.append('\\toprule')
    header = [c.strip() for c in tbl[0].strip('|').split('|')]
    rows = [[c.strip() for c in r.strip('|').split('|')] for r in tbl[2:]]
    tex.append(' & '.join('\\footnotesize\\textbf{' + inline(tr(c)) + '}'
                          for c in header) + ' \\\\')
    tex.append('\\midrule\n\\endhead')
    ncol = len(header)
    for r in rows:
        r += [''] * (ncol - len(r))
        tex.append(' & '.join('\\footnotesize ' + inline(tr(c))
                              for c in r[:ncol]) + ' \\\\')
    tex.append('\\bottomrule\n\\end{xltabular}')

for kind, payload in blocks:
    if kind == 'code':
        tex.append('\\begin{lstlisting}')
        tex.extend(trcode(line) for line in payload)
        tex.append('\\end{lstlisting}')
    elif kind == 'h1':
        tex.append('\\section*{' + inline(tr(payload)) + '}')
    elif kind == 'h2':
        tex.append('\\section*{' + inline(tr(payload)) + '}')
    elif kind == 'h3':
        tex.append('\\subsection*{' + inline(tr(payload)) + '}')
    elif kind == 'h4':
        tex.append('\\subsubsection*{' + inline(tr(payload)) + '}')
    elif kind == 'table':
        emit_table(payload)
    elif kind == 'items':
        tex.append('\\begin{itemize}')
        tex.extend('\\item ' + inline(tr(x)) for x in payload)
        tex.append('\\end{itemize}')
    elif kind == 'enum':
        tex.append('\\begin{enumerate}')
        tex.extend('\\item ' + inline(tr(x)) for x in payload)
        tex.append('\\end{enumerate}')
    elif kind == 'hrule':
        tex.append('\\begin{center}* * *\\end{center}')
    elif kind == 'para':
        tex.append(inline(tr(payload)) + '\n')

tex.append('\\end{document}')
open(OUT, 'w').write('\n'.join(tex))
print('written', OUT, '(%d blocks)' % len(blocks))
