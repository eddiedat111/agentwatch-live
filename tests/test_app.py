from pathlib import Path
root=Path(__file__).parents[1]
html=(root/'app/index.html').read_text()
assert 'KILL SWITCH' in html and 'Live trace' in html and 'Receipt' in html
assert 'defineTable' in (root/'convex/schema.ts').read_text()
assert 'run stopped' in (root/'convex/runs.ts').read_text()
assert 'Sentry' in (root/'app/sentry.js').read_text()
assert 'Week 2' in (root/'hackathon.md').read_text()
print('5/5 PASS')
