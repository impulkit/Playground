#!/usr/bin/env python3
"""Give every rounded corner in a stylesheet a G2 (curvature-continuous) shape.

CSS `border-radius` draws circular arcs, which are only G1 where they meet the
straight edges. For each rule that sets a radius, this adds a companion right
after it:

    @supports (corner-shape: squircle) { <selector> { corner-shape: squircle; border-radius: <2x> } }

`squircle` (superellipse, exponent 4) meets the edge with zero curvature, so the
join is G2. At twice the radius it reads the same size as the old circle (it is
squarer per pixel of radius). Pills (>= 99px), circles (%) and tiny corners
(< 8px) get `corner-shape: round` so their look does not change.

Browsers without corner-shape (Safari, Firefox) ignore the companions; there,
app/squircle.js clips the same shape. Keep the two rules in step:
qualifies = some corner between MIN_PX and MAX_PX (or a var()/calc()).

Idempotent: run `python3 tools/g2_corners.py app/style.css` after editing radii.
"""
import re
import sys

MIN_PX, MAX_PX = 8, 60
TAG, END = '/*g2*/', '/*/g2*/'
LONG = re.compile(r'border-(top|bottom)-(left|right)-radius')


def double(value):
    out = []
    for part in value.split():
        m = re.fullmatch(r'(\d*\.?\d+)px', part)
        if m:
            out.append(f'{float(m.group(1)) * 2:g}px')
        elif part in ('0', '/'):
            out.append(part)
        else:
            out.append(f'calc(2 * {part})')
    return ' '.join(out)


def split_top(value):
    """Split a value on spaces that are not inside parentheses."""
    parts, depth, cur = [], 0, ''
    for ch in value:
        depth += ch == '('
        depth -= ch == ')'
        if ch == ' ' and depth == 0:
            if cur:
                parts.append(cur)
            cur = ''
        else:
            cur += ch
    if cur:
        parts.append(cur)
    return parts


def qualifies(value):
    for part in split_top(value):
        if part.startswith(('var(', 'calc(')):
            return True
        m = re.fullmatch(r'(\d*\.?\d+)px', part)
        if m and MIN_PX <= float(m.group(1)) <= MAX_PX:
            return True
    return False


def double_top(value):
    return ' '.join(double(p) if not p.startswith(('var(', 'calc(')) else f'calc(2 * {p})'
                    for p in split_top(value))


def companion(selector, decls):
    shorthand = re.findall(r'(?<![-\w])border-radius\s*:\s*([^;]+?)\s*(?:;|$)', decls)
    longhands = re.findall(r'(border-(?:top|bottom)-(?:left|right)-radius)\s*:\s*([^;]+?)\s*(?:;|$)', decls)
    if not shorthand and not longhands:
        return ''
    body = []
    if shorthand:
        v = shorthand[-1]
        if v == 'inherit':
            body.append('corner-shape: inherit')
        elif qualifies(v):
            body.append(f'corner-shape: squircle; border-radius: {double_top(v)}')
        else:
            body.append('corner-shape: round')
    for prop, v in longhands:
        if v != '0':
            body.append(f'{prop}: {double_top(v)}')
    if not body:
        return ''
    return f'\n{TAG}@supports (corner-shape: squircle) {{ {selector.strip()} {{ {"; ".join(body)}; }} }}{END}'


def transform(css):
    css = re.sub(r'\n' + re.escape(TAG) + r'.*?' + re.escape(END), '', css)  # drop old companions
    out, i, n = [], 0, len(css)
    stack = []  # at-rule names of open blocks
    start = 0
    while i < n:
        ch = css[i]
        if css.startswith('/*', i):
            j = css.find('*/', i + 2)
            i = n if j < 0 else j + 2
            continue
        if ch == '{':
            head = css[start:i].strip()
            if head.startswith('@'):
                stack.append(head)
                start = i + 1
                i += 1
                continue
            j = css.find('}', i)
            decls = css[i + 1:j]
            in_kf = any(s.startswith(('@keyframes', '@-webkit-keyframes')) for s in stack)
            end = j + 1
            add = '' if in_kf else companion(re.sub(r'/\*.*?\*/', '', head, flags=re.S), decls)
            out.append((i, end, add))
            i = end
            start = end
            continue
        if ch == '}':
            if stack:
                stack.pop()
            start = i + 1
        i += 1
    # rebuild
    res, last = [], 0
    for _, end, add in out:
        res.append(css[last:end] + add)
        last = end
    res.append(css[last:])
    return ''.join(res)


if __name__ == '__main__':
    for path in sys.argv[1:]:
        src = open(path, encoding='utf-8').read()
        new = transform(src)
        open(path, 'w', encoding='utf-8').write(new)
        print(path, new.count(TAG), 'G2 companions')
