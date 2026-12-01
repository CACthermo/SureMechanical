"""Copy an actual static PR build into an existing isolated preview and verify parity.

This changes only the separate preview output, never the production build.
"""
import argparse
import hashlib
import json
import shutil
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument('--source', type=Path, default=Path('out'))
parser.add_argument('--preview-root', type=Path, required=True)
parser.add_argument('--commit', required=True)
parser.add_argument('--pr', type=int, required=True)
args = parser.parse_args()
source = args.source.resolve()
root = args.preview_root.resolve()
manifest = root / '.openai' / 'hosting.json'
assert manifest.is_file(), 'Select an existing preview with its own Sites identity.'
assert json.loads(manifest.read_text()).get('project_id'), 'Missing preview identity.'
target = root / 'out'
assert source != target and target not in source.parents and source not in target.parents
assert (source / 'index.html').is_file(), 'Build the PR before preparing its preview.'
assert len(args.commit) == 40 and all(c in '0123456789abcdef' for c in args.commit)
if target.exists():
    shutil.rmtree(target)
shutil.copytree(source, target)

script = r"""(() => {
 const notice = () => {
  let badge = document.getElementById('sure-preview-badge');
  if (!badge) {
   badge = document.createElement('aside'); badge.id = 'sure-preview-badge';
   badge.setAttribute('role','status');
   badge.style.cssText = 'position:fixed;right:12px;bottom:58px;z-index:9999;padding:8px 12px;background:#06131ff2;color:#8aedf2;border:1px solid #31b6ca;font:12px/1.4 sans-serif;border-radius:4px;box-shadow:0 3px 16px #0004;max-width:280px';
   badge.textContent = 'PR #@PR@ preview · Forms do not send messages';
   document.body.appendChild(badge);
  }
 };
 document.addEventListener('submit', e => { e.preventDefault(); e.stopImmediatePropagation(); notice(); }, true);
 document.addEventListener('click', e => {
  const control = e.target instanceof Element && e.target.closest('button,a');
  if (control && (/^(Email directly|Try standard submission|Prepare Project Inquiry)$/.test(control.textContent.trim()) || (control.getAttribute('href') || '').startsWith('mailto:'))) { e.preventDefault(); e.stopImmediatePropagation(); notice(); }
 }, true);
 window.addEventListener('load', () => setTimeout(notice, 1200));
})();""".replace('@PR@', str(args.pr))
(target / 'preview-review.js').write_text(script)
overlay = '<meta name="robots" content="noindex,nofollow"><meta http-equiv="Content-Security-Policy" content="form-action \'none\'; connect-src \'self\';"><script src="/preview-review.js" defer></script>'
for path in target.rglob('*.html'):
    path.write_text(path.read_text().replace('<head>', '<head>' + overlay, 1))
(target / 'robots.txt').write_text('User-agent: *\nDisallow: /\n')

files = []
html_count = 0
for path in sorted(source.rglob('*')):
    if not path.is_file():
        continue
    relative = path.relative_to(source)
    copied = target / relative
    original = path.read_bytes()
    if path.suffix == '.html':
        assert copied.read_text().replace('<head>' + overlay, '<head>', 1) == path.read_text(), relative
        html_count += 1
    elif str(relative) != 'robots.txt':
        assert copied.read_bytes() == original, relative
    files.append({'path': str(relative), 'sha256': hashlib.sha256(original).hexdigest()})
provenance = {
    'repository': 'CACthermo/SureMechanical', 'pull_request': args.pr, 'commit': args.commit,
    'parity_verified': True, 'source_files': len(files), 'html_files': html_count,
    'intentional_differences': ['Preview badge', 'Form submission/delivery blocked', 'Noindex metadata and robots.txt'],
    'source_manifest_sha256': hashlib.sha256(json.dumps(files, sort_keys=True).encode()).hexdigest(),
}
(root / 'preview-provenance.json').write_text(json.dumps(provenance, indent=2) + '\n')
print(json.dumps(provenance))
