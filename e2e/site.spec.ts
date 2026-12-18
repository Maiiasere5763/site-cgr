import { expect, test } from "@playwright/test";

test.describe("CGR Construtora — E2E, Mobile & SEO", () => {
  test("renders hero video, WhatsApp icon button, and zero horizontal overflow", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Mais do que construir imóveis/i,
      }),
    ).toBeVisible();

    await expect(page.locator("#sobre")).toBeAttached();
    await expect(page.locator("#solucoes")).toBeAttached();
    await expect(page.locator("#metodo-cgr")).toBeAttached();
    await expect(page.locator("#lead-viabilizacao")).toBeAttached();

    // Botão da barra superior deve exibir o ícone do WhatsApp sem o número de telefone
    const waBtn = page.getByTestId("navbar-whatsapp-btn");
    await expect(waBtn).toBeVisible();
    await expect(waBtn.locator("svg")).toBeVisible();
    await expect(waBtn).not.toContainText("2221-0109");

    await expect(page.locator("video")).toBeVisible();
    await expect(page.getByTestId("scroll-progress-bar")).toBeAttached();

    // Garante ausência de rolagem horizontal acidental (essencial no celular)
    const hasOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
    );
    expect(hasOverflow).toBe(false);

    const bodyText = (await page.locator("body").textContent()) ?? "";
    expect(bodyText.toLowerCase()).not.toContain("promais");

    await page.locator("#obras").scrollIntoViewIfNeeded();
    const tabFachadas = page.getByRole("tab", { name: "Fachadas" });
    await tabFachadas.click();
    await expect(tabFachadas).toHaveAttribute("aria-selected", "true");
  });

  test("serves sitemap.xml, robots.txt, llms.txt and SEO meta tags", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    const metaDesc = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    expect(metaDesc).toContain("CGR Construtora");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    expect(await sitemapRes.text()).toContain("construtoracgr.com.br");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain("Sitemap:");

    const llmsRes = await request.get("/llms.txt");
    expect(llmsRes.status()).toBe(200);
    expect(await llmsRes.text()).toContain("# CGR Construtora");
  });

  test("matches system light and dark color schemes with pure white in light mode", async ({
    browser,
  }) => {
    const lightCtx = await browser.newContext({ colorScheme: "light" });
    const lightPage = await lightCtx.newPage();
    await lightPage.goto("/");
    await expect(lightPage.locator("html")).not.toHaveClass(/dark/);
    const lightBg = await lightPage
      .locator("body")
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(lightBg).toBe("rgb(255, 255, 255)");
    await lightCtx.close();

    const darkCtx = await browser.newContext({ colorScheme: "dark" });
    const darkPage = await darkCtx.newPage();
    await darkPage.goto("/");
    await expect(darkPage.locator("html")).toHaveClass(/dark/);
    await darkCtx.close();
  });
});
