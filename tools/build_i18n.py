#!/usr/bin/env python3
"""Build static portfolio and project pages in English, Russian and Uzbek."""

import hashlib
import html
import json
import os
import re
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'src'
OUT = ROOT / 'site'
SITE = 'https://elbek-mirzamakhmudov.uz'
LANGS = {'en': '/', 'ru': '/ru/', 'uz': '/uz/'}
NAME = 'Elbek Mirzamakhmudov'
APPLE = 'https://apps.apple.com/us/developer/elbek-mirzamaxmudov/id1861371580'
PERSON = SITE + '/#me'
WEBSITE = SITE + '/#website'
ESC = html.escape


def contact_email():
    email = os.environ.get('PORTFOLIO_EMAIL', '').strip()
    local = SRC / 'contact.local'
    if not email and local.exists():
        email = local.read_text().strip()
    if not re.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+', email):
        raise SystemExit('Missing contact email: set PORTFOLIO_EMAIL or put it in src/contact.local')
    return email


def render(template, values):
    return re.sub(r'\{\{(\w+)\}\}', lambda match: values[match[1]], template)


def page_path(lang, slug=''):
    return LANGS[lang] + (f'work/{slug}/' if slug else '')


def screenshot(slug, screen):
    return f'/assets/screens/{slug}-{screen}.webp'


def graph(lang, slug, projects, strings):
    path = page_path(lang, slug)
    url = SITE + path
    author = {
        '@type': 'Person', '@id': PERSON, 'name': NAME,
        'alternateName': ['Elbek Mirzamaxmudov', 'Эльбек Мирзамахмудов'],
        'url': SITE + '/', 'jobTitle': strings['role'],
        'sameAs': ['https://github.com/elbeekk', 'https://www.linkedin.com/in/elbek-m', APPLE],
    }
    site = {'@type': 'WebSite', '@id': WEBSITE, 'url': SITE + '/', 'name': NAME,
            'inLanguage': list(LANGS), 'author': {'@id': PERSON}}
    page = {'@id': url + '#page', 'url': url, 'inLanguage': lang, 'isPartOf': {'@id': WEBSITE}}
    if not slug:
        author.update({
            'description': strings['profile_intro'],
            'address': {'@type': 'PostalAddress', 'addressLocality': 'Tashkent', 'addressCountry': 'UZ'},
            'knowsLanguage': list(LANGS), 'knowsAbout': ['Flutter', 'Dart', 'Swift', 'SwiftUI', 'iOS development', 'Android development'],
            'award': [strings['ssc_title'], strings['hack_title']],
            'alumniOf': {'@type': 'EducationalOrganization', 'name': 'Apple Developer Academy, Naples'},
            'worksFor': [{'@type': 'Organization', 'name': name} for name in ('Magnit', 'Sawab')],
        })
        page.update({'@type': 'ProfilePage', 'name': strings['meta_title'], 'description': strings['meta_desc'],
                     'mainEntity': {'@id': PERSON},
                     'hasPart': [{'@id': SITE + page_path(lang, key) + '#article'} for key in projects]})
        nodes = [site, author, page]
    else:
        project = projects[slug]
        copy = project[lang]
        app = {'@type': 'Thing', 'name': project['name'], 'sameAs': [project['ios']]}
        if 'android' in project:
            app['sameAs'].append(project['android'])
        article = {
            '@type': 'TechArticle', '@id': url + '#article', 'url': url, 'headline': copy['heading'],
            'description': copy['description'], 'inLanguage': lang, 'author': {'@id': PERSON},
            'mainEntityOfPage': {'@id': page['@id']}, 'about': app,
            'image': [SITE + screenshot(slug, screen) for screen in project['screens']],
        }
        crumbs = {'@type': 'BreadcrumbList', '@id': url + '#breadcrumbs', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': strings['portfolio_label'], 'item': SITE + LANGS[lang]},
            {'@type': 'ListItem', 'position': 2, 'name': project['name'], 'item': url},
        ]}
        page.update({'@type': 'WebPage', 'name': copy['heading'], 'breadcrumb': {'@id': crumbs['@id']},
                     'mainEntity': {'@id': article['@id']}})
        nodes = [site, author, page, article, crumbs]
    return json.dumps({'@context': 'https://schema.org', '@graph': nodes}, ensure_ascii=False).replace('<', r'\u003c')


def write_sitemap(projects):
    sm = 'http://www.sitemaps.org/schemas/sitemap/0.9'
    xhtml = 'http://www.w3.org/1999/xhtml'
    image = 'http://www.google.com/schemas/sitemap-image/1.1'
    for prefix, ns in (('', sm), ('xhtml', xhtml), ('image', image)):
        ET.register_namespace(prefix, ns)
    sitemap = ET.Element(f'{{{sm}}}urlset')
    for slug in ('', *projects):
        for lang in LANGS:
            item = ET.SubElement(sitemap, f'{{{sm}}}url')
            ET.SubElement(item, f'{{{sm}}}loc').text = SITE + page_path(lang, slug)
            for hreflang in (*LANGS, 'x-default'):
                locale = 'en' if hreflang == 'x-default' else hreflang
                ET.SubElement(item, f'{{{xhtml}}}link', rel='alternate', hreflang=hreflang,
                              href=SITE + page_path(locale, slug))
            if slug:
                for screen in projects[slug]['screens']:
                    photo = ET.SubElement(item, f'{{{image}}}image')
                    ET.SubElement(photo, f'{{{image}}}loc').text = SITE + screenshot(slug, screen)
    ET.indent(sitemap)
    ET.ElementTree(sitemap).write(OUT / 'sitemap.xml', encoding='utf-8', xml_declaration=True)


def project_values(slug, projects, lang, strings):
    project = projects[slug]
    copy = project[lang]
    values = {key: ESC(copy[key]) for key in ('heading', 'intro', 'section', 'body', 'flow')}
    figures = []
    for screen, caption in zip(project['screens'], copy['captions'], strict=True):
        src = screenshot(slug, screen)
        if not (OUT / src.lstrip('/')).is_file():
            raise FileNotFoundError(src)
        caption = ESC(caption)
        figures.append(f'<figure><a href="{src}" aria-label="{ESC(strings["open_image"])} · {caption}">'
                       f'<img src="{src}" width="804" height="1748" alt="{caption}" loading="lazy"></a>'
                       f'<figcaption>{caption}</figcaption></figure>')
    stores = (f'<a class="btn btn-solid" href="{ESC(project["ios"])}" rel="noopener">App Store'
              '<span class="btn-arrow" aria-hidden="true">↗</span></a>')
    if 'android' in project:
        stores += f'<a class="text-link" href="{ESC(project["android"])}" rel="noopener">Google Play ↗</a>'
    outcome = {'magnit': ('App Store', strings['magnit_rating']), 'sawab': (strings['fact_release'], copy.get('release', '')),
               'camping': (strings['award'], strings['ssc_rating'])}[slug]
    facts = [(strings['fact_role'], copy['role']), (strings['fact_platforms'], project['platforms']),
             (strings['built_with'], project['stack']), outcome]
    keys = list(projects)
    nxt = keys[(keys.index(slug) + 1) % len(keys)]
    cover = project['screens'][1]
    values.update(
        slug=slug, cover=cover, cover_alt=ESC(copy['captions'][1]), project_name=ESC(project['name']),
        platforms=ESC(project['platforms']), stack=ESC(project['stack']),
        meta_title=ESC(f'{copy["heading"]} | {strings["brand"]}'), meta_desc=ESC(copy['description']),
        og_type='article', og_image=SITE + screenshot(slug, cover), og_image_alt=ESC(copy['captions'][1]),
        og_width='804', og_height='1748', twitter_card='summary', figures='\n'.join(figures), stores=stores,
        related=''.join(f'<a href="{page_path(lang, key)}">{ESC(other[lang]["heading"])}</a>'
                        for key, other in projects.items() if key not in (slug, nxt)),
        kicker=ESC(strings[f'{slug}_kicker']),
        facts=''.join(f'<div><dt>{ESC(dt)}</dt><dd>{ESC(dd)}</dd></div>' for dt, dd in facts),
        next_slug=nxt, next_name=ESC(projects[nxt]['name']), next_purpose=ESC(strings[f'{nxt}_purpose']),
    )
    return values


def main():
    strings = json.loads((SRC / 'i18n.json').read_text())
    projects = json.loads((SRC / 'projects.json').read_text())
    templates = {name: (SRC / f'{name}.html').read_text().strip()
                 for name in ('page', 'project', 'search-head', 'header', 'footer')}
    email = ESC(contact_email())
    assets = ['fonts.css', 'styles.css', 'language.js', 'site.js', 'app.js', 'analytics.js']
    digest = hashlib.sha256((SRC / 'i18n.json').read_bytes())
    for asset in assets:
        digest.update((OUT / asset).read_bytes())
    version = digest.hexdigest()[:12]

    for lang, home in LANGS.items():
        copy = strings[lang]
        if copy.keys() != strings['en'].keys():
            raise ValueError(f'Inconsistent translation keys in {lang}')
        for slug in ('', *projects):
            path = page_path(lang, slug)
            values = {key: ESC(value) for key, value in copy.items()}
            values.update(lang=lang, home=home, url=SITE + path, v=version,
                          email=email, apple_profile=APPLE)
            alternates = {code: page_path(code, slug) for code in LANGS}
            for code, alternate in alternates.items():
                values[f'alt_{code}'] = alternate
                values[f'cur_{code}'] = 'aria-current="page"' if code == lang else ''
            values['alternates'] = '\n  '.join(
                f'<link rel="alternate" hreflang="{code}" href="{SITE}{target}">'
                for code, target in {**alternates, 'x-default': alternates['en']}.items())
            if slug:
                values.update(project_values(slug, projects, lang, copy))
            else:
                values.update(og_type='website', og_image=SITE + '/og.png', og_width='1200',
                              og_height='630', twitter_card='summary_large_image')
            values['structured_data'] = graph(lang, slug, projects, copy)
            for key in ('header', 'footer', 'search-head'):
                values[key.replace('-', '_')] = render(templates[key], values)
            filename = OUT / path.strip('/') / 'index.html'
            filename.parent.mkdir(parents=True, exist_ok=True)
            filename.write_text(render(templates['project' if slug else 'page'], values) + '\n')

    (OUT / 'i18n.js').write_text('/* Generated by tools/build_i18n.py */\nwindow.I18N = '
                                  + json.dumps(strings, ensure_ascii=False, separators=(',', ':')) + ';\n')
    write_sitemap(projects)
    print(f'Built {len(LANGS) * (1 + len(projects))} pages, i18n.js and sitemap.xml (assets {version}).')


if __name__ == '__main__':
    main()
