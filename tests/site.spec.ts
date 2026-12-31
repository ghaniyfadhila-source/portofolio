import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { achievements } from "../src/data/achievements";
import { certificates } from "../src/data/certificates";
import { projects } from "../src/data/projects";
import { site } from "../src/data/profile";

const canonical = "https://www.ghaniyfadhilaltaf.my.id";
const routes = [
  { path: "/", heading: /Full-Stack/ },
  { path: "/tentang", heading: /Siswa PPLG/ },
  { path: "/proyek", heading: /Proyek/ },
  { path: "/keahlian", heading: /Keahlian/ },
  { path: "/sertifikat", heading: /Bukti tertulis/ },
  { path: "/kontak", heading: /Mari bicara/ },
  ...projects.map((project) => ({ path: `/proyek/${project.slug}`, heading: new RegExp(project.title) })),
];

test.describe("inventaris rute", () => {
  for (const route of routes) {
    test(`${route.path} merespons 200 dengan satu H1`, async ({ page }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);
      const headings = page.locator("h1");
      await expect(headings).toHaveCount(1);
      await expect(headings.first()).toContainText(route.heading);
      await expect(page).toHaveTitle(/Ghaniy Fadhil Altaf|Full-Stack/);
    });
  }

  test("slug tak dikenal mengembalikan 404", async ({ page }) => {
    const response = await page.goto("/proyek/tidak-ada");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText(/tidak ditemukan/i);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });
});

test.describe("integritas konten proyek", () => {
  test("/proyek memuat enam proyek dan menaut ke studi kasus", async ({ page }) => {
    await page.goto("/proyek");
    const cards = page.locator("main article");
    await expect(cards).toHaveCount(projects.length);
    for (const project of projects) {
      await expect(page.locator(`a[href="/proyek/${project.slug}"]`).first()).toBeVisible();
    }
  });

  for (const project of projects) {
    test(`studi kasus ${project.slug} lengkap dan tautan keluar ≤ 2`, async ({ page }) => {
      await page.goto(`/proyek/${project.slug}`);
      const body = page.locator("main");
      await expect(body).toContainText(project.context);
      await expect(body).toContainText(project.role);
      await expect(body).toContainText(project.status);
      for (const tech of project.stack) {
        await expect(body).toContainText(tech);
      }
      const screenshots = body.locator("figure img");
      await expect(screenshots.first()).toBeVisible();
      const alt = await screenshots.first().getAttribute("alt");
      expect((alt ?? "").length).toBeGreaterThan(10);

      const external = body.locator('a[href^="http"]');
      const hrefs = await external.evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href") ?? ""));
      const allowed = new Set(project.links.map((link) => link.href));
      for (const href of hrefs) {
        if (href.startsWith(canonical)) continue;
        expect(allowed.has(href), `tautan tak terdaftar: ${href}`).toBe(true);
      }
      expect(hrefs.filter((href) => !href.startsWith(canonical)).length).toBeLessThanOrEqual(2);
      expect(project.links.length).toBeLessThanOrEqual(2);
      await expect(body.locator("pre, code")).toHaveCount(0);
    });
  }

  test("smart-room tanpa tautan keluar dan tanpa nama tim", async ({ page }) => {
    await page.goto("/proyek/smart-room");
    const hrefs = await page
      .locator('main a[href^="http"]')
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href") ?? ""));
    expect(hrefs.filter((href) => !href.startsWith(canonical))).toEqual([]);
    const body = await page.locator("main").innerText();
    expect(body).toContain("semua peran");
    expect(body).not.toMatch(/ESP32|sensor arus/i);
  });
});

test.describe("kebersihan klaim", () => {
  const forbidden = [/Freelance/i, /Tersedia untuk proyek/i, /usaha tidak akan mengakhianati hasil/i];

  for (const path of ["/", "/tentang", "/kontak"]) {
    test(`${path} bebas klaim terlarang`, async ({ page }) => {
      await page.goto(path);
      const text = await page.locator("body").innerText();
      for (const pattern of forbidden) expect(text).not.toMatch(pattern);
      expect(text).not.toMatch(/unduh cv|download cv/i);
    });
  }

  test("/keahlian hanya memuat teknologi final", async ({ page }) => {
    await page.goto("/keahlian");
    const text = await page.locator("main").innerText();
    for (const banned of [/\bRust\b/, /\bTuya\b/, /\bPython\b/, /\bMongoDB\b/, /\bDocker\b/]) {
      expect(text).not.toMatch(banned);
    }
    for (const allowed of ["React 19", "Next.js", "Laravel 11", "PostgreSQL", "ESP8266"]) {
      expect(text.toLowerCase()).toContain(allowed.toLowerCase());
    }
  });
});

test.describe("kontak dan tautan", () => {
  test("/kontak menampilkan semua kanal", async ({ page }) => {
    await page.goto("/kontak");
    const body = page.locator("main");
    await expect(body).toContainText(site.email);
    await expect(body).toContainText(site.whatsappDisplay);
    for (const social of site.socials) await expect(body).toContainText(social.handle);
    await expect(body.locator('a[href="https://wa.me/6283103552129"]').first()).toBeVisible();
    await expect(body.locator("form")).toHaveCount(0);
  });

  test("semua tautan internal merespons 200", async ({ page, request }) => {
    const seen = new Set<string>();
    for (const route of routes) {
      await page.goto(route.path);
      const hrefs = await page
        .locator('a[href^="/"]')
        .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href") ?? ""));
      for (const href of hrefs) {
        const path = href.split("#")[0];
        if (!path || seen.has(path)) continue;
        seen.add(path);
        const response = await request.get(path);
        expect(response.status(), `${route.path} → ${path}`).toBe(200);
      }
    }
  });
});

test.describe("prestasi dan sertifikat", () => {
  test("/tentang memuat tiga prestasi", async ({ page }) => {
    await page.goto("/tentang");
    const body = page.locator("main");
    for (const item of achievements) {
      await expect(body).toContainText(item.title);
      await expect(body).toContainText(item.result);
    }
  });

  test("/sertifikat memuat dua sertifikat dengan PDF hidup", async ({ page, request }) => {
    await page.goto("/sertifikat");
    const body = page.locator("main");
    for (const certificate of certificates) {
      await expect(body).toContainText(certificate.title);
      const response = await request.get(certificate.pdf);
      expect(response.status(), certificate.pdf).toBe(200);
    }
  });
});

test.describe("SEO", () => {
  for (const route of routes) {
    test(`${route.path} punya metadata dan JSON-LD valid`, async ({ page }) => {
      await page.goto(route.path);
      await expect(page).toHaveTitle(/\S/);
      const description = page.locator('meta[name="description"]');
      await expect(description).toHaveAttribute("content", /.{50,}/);
      const expected = route.path === "/" ? canonical : `${canonical}${route.path}`;
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", expected);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /\S/);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", /\S/);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /^https?:\/\//);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", /summary/);

      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(blocks.length).toBeGreaterThan(0);
      const parsed = blocks.flatMap((block) => {
        const data = JSON.parse(block);
        return Array.isArray(data) ? data : [data];
      });
      const types = parsed.map((item) => item["@type"]);
      expect(types).toContain("Person");
      if (route.path.startsWith("/proyek/")) {
        expect(types).toContain("SoftwareSourceCode");
        expect(types).toContain("BreadcrumbList");
      }
      if (route.path === "/" || route.path === "/tentang" || route.path === "/proyek") {
        expect(types).toContain("WebSite");
      }
    });
  }

  test("sitemap, robots, dan llms.txt benar", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const route of routes) {
      expect(sitemap).toContain(`${canonical}${route.path === "/" ? "/" : route.path}`);
    }
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toMatch(/User-Agent: \*/i);
    expect(robots).toContain(`${canonical}/sitemap.xml`);
    const llms = await (await request.get("/llms.txt")).text();
    for (const project of projects) expect(llms).toContain(`/proyek/${project.slug}`);
    for (const achievement of achievements) expect(llms).toContain(achievement.title);
    for (const certificate of certificates) expect(llms).toContain(certificate.title);
    expect(llms).toContain(site.email);
  });
});

test.describe("aksesibilitas", () => {
  for (const path of ["/", "/proyek", "/proyek/skill-manager", "/keahlian"]) {
    test(`${path} lolos axe-core`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      const serious = results.violations.filter((violation) => ["serious", "critical"].includes(violation.impact ?? ""));
      expect(serious.map((violation) => `${violation.id}: ${violation.help}`)).toEqual([]);
    });
  }

  test("semua gambar punya alt dan skip link berfungsi", async ({ page }) => {
    await page.goto("/");
    const images = page.locator("main img");
    const alts = await images.evaluateAll((nodes) => nodes.map((node) => node.getAttribute("alt") ?? ""));
    expect(alts.length).toBeGreaterThan(0);
    for (const alt of alts) expect(alt.trim().length).toBeGreaterThan(0);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: /Lompat ke konten utama/i })).toBeFocused();
    await expect(page.locator("#konten")).toHaveCount(1);
  });
});

test.describe("responsif 375px", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  for (const path of ["/", "/proyek", "/proyek/isyaratkita", "/kontak"]) {
    test(`${path} tanpa overflow horizontal dan navigasi bawah berfungsi`, async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
      const bottomNav = page.getByRole("navigation", { name: "Navigasi utama seluler" });
      await expect(bottomNav).toBeVisible();
      await bottomNav.getByRole("link", { name: "Proyek" }).click();
      await expect(page).toHaveURL(/\/proyek$/);
      await expect(page.locator("h1")).toContainText(/Proyek/);
    });
  }
});
