import test from "node:test";
import assert from "node:assert/strict";
import { translations } from "../src/i18n/translations.js";
import { projects, categories } from "../src/data/projects.js";
import { profile, skillGroups } from "../src/data/profile.js";

function keys(value, prefix = "") {
  return Object.entries(value)
    .flatMap(([key, item]) =>
      typeof item === "object"
        ? keys(item, `${prefix}${key}.`)
        : [`${prefix}${key}`],
    )
    .sort();
}

test("RU and EN have the same complete translation keys", () => {
  assert.deepEqual(keys(translations.ru), keys(translations.en));
  for (const locale of ["ru", "en"]) {
    const visit = (value) =>
      Object.values(value).forEach((item) =>
        typeof item === "object"
          ? visit(item)
          : assert.ok(typeof item === "string" && item.trim().length > 0),
      );
    visit(translations[locale]);
  }
});

test("gallery assets and filters", async () => {
  const { default: sharp } = await import("sharp");
  assert.equal(new Set(projects.map((p) => p.id)).size, projects.length);
  for (const p of projects) {
    for (const lang of ["ru", "en"])
      assert.ok(p[lang].length === 2 && p[lang].every(Boolean));
    for (const key of p.groups) assert.ok(categories[key]);
    for (const img of p.images)
      for (const suffix of ["", "-sm"]) {
        const { width, height, format } = await sharp(
          "public/work/" + img + suffix + ".webp",
        ).metadata();
        assert.equal(format, "webp");
        if (suffix) assert.equal(width * 9, height * 16);
      }
  }
});

test("contact and backend proficiency stay aligned with supplied information", () => {
  assert.equal(profile.email, "bainur05ab@gmail.com");
  assert.equal(profile.github, "https://github.com/bainur-5");
  assert.ok(profile.learningSince < profile.workingSince);
  assert.deepEqual(skillGroups.find((g) => g.key === "backend").items, [
    "Node.js",
    "Express",
    "PostgreSQL",
    "Java",
    "Spring Boot",
  ]);
});

test("Russian content preserves Cyrillic without encoding replacement", () => {
  assert.equal(translations.ru.name, "Байнур Абсаматов");
  assert.match(translations.ru.hero.intro, /[А-Яа-яЁё]/);
  for (const value of [translations, projects])
    assert.doesNotMatch(JSON.stringify(value), /[?]{2,}|\uFFFD/);
});
