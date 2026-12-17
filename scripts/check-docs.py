"""Run after pnpm build, passing the path to the com.vrcfury.vrcfury package."""
import json
import re
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

docs = Path('src/content/docs')
dist = Path('dist')
errors = set()


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.links = set()
        self.screenshots = set()
        self.feed(path.read_text(encoding='utf8'))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.add(attrs['id'])
        link = attrs.get('href') or attrs.get('src')
        if tag in ('img', 'image') and link and link.startswith('/img/'):
            self.screenshots.add(link)
            if not attrs.get('alt' if tag == 'img' else 'aria-label'):
                errors.add(f'Missing alt text for {link}')
        if link and attrs.get('rel') != 'alternate':
            self.links.add(link)


pages = {
    '/' + file.relative_to(dist).as_posix().removesuffix('index.html'): Page(file)
    for file in dist.rglob('index.html')
}
for path, page in pages.items():
    if not path.startswith('/ja/') and '/ja' + path in pages:
        expected = set()
        for screenshot in page.screenshots:
            image = Path(screenshot)
            translated = image.with_name('ja-' + image.name).as_posix()
            expected.add(translated if (dist / translated.lstrip('/')).is_file() else screenshot)
        for mismatch in expected ^ pages['/ja' + path].screenshots:
            errors.add(f'Check screenshot translation on {path}: {mismatch}')
    for link in page.links:
        url = urlsplit(urljoin('https://vrcfury.com' + path, link))
        if url.netloc != 'vrcfury.com':
            continue
        target = unquote(url.path)
        if target.rstrip('/') in ('/discord', '/installer'):
            continue  # Redirects managed outside the site.
        if target in pages:
            if url.fragment and unquote(url.fragment) not in pages[target].ids:
                errors.add(f'{path} links to a missing anchor {link}')
            if path.startswith('/ja/') and not target.startswith('/ja/'):
                errors.add(f'{path} links to an English page {link}')
        elif not (dist / target.lstrip('/')).is_file():
            errors.add(f'Broken link on {path}: {link}')


def sources(root):
    return {
        file.relative_to(root).with_suffix('').as_posix(): file
        for file in root.rglob('*.md*')
        if file.suffix in ('.md', '.mdx') and file.relative_to(root).parts[0] != 'ja'
    }


english = sources(docs)
japanese = sources(docs / 'ja')
for slug in english.keys() ^ japanese.keys():
    errors.add(f'Missing translation for {slug}')

# Use names shown by Add Component and Add Action, not internal class names.
package = Path(sys.argv[1])
names = json.loads((package / '.Localization/en.json').read_text(encoding='utf-8-sig'))
registered = {'components': set(), 'actions': set()}
for file in package.rglob('*.cs'):
    if 'Tests' in file.parts:
        continue
    code = file.read_text(encoding='utf-8-sig')
    for key in re.findall(r'EditorMenuHook\.RegisterComponent<\w+>\("([^"]+)"', code):
        registered['components'].add(names[key])
    for title in re.findall(r'AddComponentMenu\("VRCFury/(.+?) \(VRCFury\)"', code):
        registered['components'].add(title)
    if '[FeatureHideInMenu]' not in code:
        section = 'actions' if 'Actions' in file.parts else 'components'
        for key in re.findall(r'\[FeatureTitle\("([^"]+)"', code):
            registered[section].add(names[key].removesuffix(' (Breathing, etc)'))

changed = set()
if len(sys.argv) > 2:
    changed = set(subprocess.check_output(
        ['git', 'diff', '--name-only', sys.argv[2], 'HEAD', '--', 'static/img'],
        text=True,
    ).splitlines())

for section, titles in registered.items():
    if not titles:
        errors.add(f'No registered {section} found in {package}')
    for slug, source in english.items():
        if not slug.startswith(section + '/') or slug == 'components/other':
            continue
        title = re.search(r'^title: (.+)$', source.read_text(encoding='utf8'), re.M)[1]
        titles.discard(title.strip('"'))
        for prefix in ('/', '/ja/'):
            directory = prefix + section + '/'
            urls = {urljoin(directory, href) for href in pages[directory].links}
            if prefix + slug + '/' not in urls:
                errors.add(f'{slug} missing from {directory}')
    for title in titles:
        errors.add(f'Missing {section} page for {title}')

    # The two Inspectors may have different heights because translated labels wrap.
    folder = Path('static/img') / section
    for image in folder.glob('*.png'):
        en = image.with_name(image.name.removeprefix('ja-'))
        ja = image.with_name('ja-' + en.name)
        if not en.exists() or not ja.exists():
            errors.add(f'Missing screenshot translation for {en}')
        elif image == en and (en.as_posix() in changed) != (ja.as_posix() in changed):
            print(f'::warning::Only one capture changed. Check both {en} and {ja}.')
        elif image == en and en.read_bytes()[16:20] != ja.read_bytes()[16:20]:
            print(f'::warning::{en} and {ja} have different widths. Check for a stale capture.')

if errors:
    sys.exit('\n'.join(sorted(errors)))
print(f'Checked {len(pages)} routes and {len(english)} bilingual pages.')
