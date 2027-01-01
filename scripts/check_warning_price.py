"""Test every nonempty four-symbol menu through length two and every anchor."""

from itertools import product


def audit(n):
    words = list(product(range(4), repeat=n))
    scores = [[sum(u == v for u, v in zip(x, y, strict=True)) for y in words] for x in words]
    # An outage can be any word. Keep the minimum score against the
    # current subset for each possible outage, adding one plan at a time.
    minima = [[n] * len(words)]
    anchors = tight = 0
    for mask in range(1, 1 << len(words)):
        bit = mask & -mask
        prior = minima[mask ^ bit]
        row = scores[bit.bit_length() - 1]
        worst = [min(x, y) for x, y in zip(prior, row, strict=True)]
        minima.append(worst)
        cost = max(worst)
        for i, m in enumerate(worst):
            if not mask & (1 << i):
                continue
            ticks = n + 3 * m
            error = abs(ticks - 4 * cost)
            if not (m <= cost and 2 * cost <= n + m and error <= n - m):
                raise AssertionError((n, mask, i, m, cost, ticks))
            anchors += 1
            tight += error == n
    return len(minima) - 1, anchors, tight


if __name__ == "__main__":
    results = [audit(n) for n in range(3)]
    menus, anchors, tight = (sum(col) for col in zip(*results, strict=True))
    if menus != 65551 or anchors != 524321 or tight <= 1:
        raise AssertionError(results)
    print(f"{menus} menus, {anchors} anchors, {tight} exact quarter errors including length zero.")
