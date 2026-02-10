// 📘 WebdriverIO QA Review Guide
// --------------------------------------------------
// Este arquivo serve como um guia de estudo e revisão rápida
// com perguntas e respostas organizadas sobre WebdriverIO,
// Page Objects, TypeScript e boas práticas de automação.
// --------------------------------------------------

// 🧠 1. O que é o WebdriverIO?
// É um framework de automação baseado no WebDriver Protocol e DevTools Protocol.
// Permite testar aplicações web e mobile de forma simples e moderna.

const framework = "WebdriverIO";

// ⚙️ 2. O que é o wdio.conf.js?
// É o arquivo de configuração principal do projeto de testes.
// Define paths dos testes, browsers, framework (ex: Mocha), timeouts e hooks.

const wdioConfigExample = {
  specs: ["./test/specs/**/*.ts"],
  maxInstances: 2,
  framework: "mocha",
  reporters: ["spec"],
};

// 🧩 3. O que são Page Objects?
// Padrão de design que representa páginas ou componentes da aplicação.
// Centraliza seletores e métodos, reduzindo repetição de código.

class LoginPage {
  get inputEmail() {
    return $("#email");
  }
  get btnSubmit() {
    return $("#submit");
  }

  async login(email: string) {
    await this.inputEmail.setValue(email);
    await this.btnSubmit.click();
  }
}

// 🧪 8. Por que usar describe e it?
// São funções do Mocha:
// - describe: agrupa casos de teste
// - it: define um caso de teste individual

describe("Página inicial", () => {
  it("deve abrir a página com sucesso", async () => {
    await browser.url("/");
    await expect(browser).toHaveTitle("Home");
  });
});

// 🧱 11. before(), beforeEach(), after(), afterEach()
// Hooks do Mocha usados para preparar ou limpar o ambiente de teste.

before(async () => {
  basePage = new ExtendedPage();
});

beforeEach(async () => {
  await basePage.open("/");
});

// 🧭 12. CSS vs XPath
// - CSS: mais rápido, ideal para seletores simples.
// - XPath: útil para elementos com textos ou estruturas complexas.

const cssSelector = $("div.btn-primary");
const xpathSelector = $("//button[text()='Login']");

// 🧱 13. Por que async/await?
// WebdriverIO é assíncrono. await garante que o comando termine antes do próximo.

await browser.url("/");
await $("#btnLogin").click();


// 🔍 15. Como validar se um elemento está visível?
await expect($("#logo")).toBeDisplayed();

// 🕐 16. Como esperar um elemento aparecer?
await $("#loader").waitForDisplayed({ timeout: 5000 });

// 🔁 17. Como rodar testes em paralelo?
// Configurar maxInstances > 1 no wdio.conf.js
// e rodar com: npx wdio run wdio.conf.js

// 📊 18. Diferença entre E2E e componente
// - E2E: simula o fluxo completo no navegador.
// - Componente: valida apenas uma parte isolada (ex: barra de navegação).

// 🧰 19. O que são hooks no WDIO?
// Funções executadas antes/depois dos testes.
// Exemplos: onPrepare, beforeSession, afterTest.

export const config = {
  beforeTest: function (test) {
    console.log(`Iniciando teste: ${test.title}`);
  },
};

// ⚡ 20. Como rodar apenas um teste?
it.only("executa este teste isolado", async () => {
  await browser.url("/");
});

// 🧭 21. Quais comandos WDIO mais usados?
// - browser.url()
// - browser.getUrl()
// - browser.pause()
// - browser.takeScreenshot()
// - element.click(), element.setValue(), element.getText()

await browser.takeScreenshot();

// 🧩 22. Como capturar erros em tempo de execução?
try {
  await $("#login").click();
} catch (error) {
  console.error("Erro ao clicar:", error);
}

// 🧠 23. Como depurar um teste WDIO?
// Usar o comando `debug()` dentro do teste
// ou rodar WDIO com --inspect para usar breakpoints no VSCode

await browser.debug();

// 📷 24. Como gerar evidências (screenshots)?
// Pode ser feito via hook afterTest no config:
export const configScreenshot = {
  afterTest: async function (test, context, { passed }) {
    if (!passed) {
      await browser.saveScreenshot(`./screenshots/${test.title}.png`);
    }
  },
};
// SELECTORS
//-----------------------------------
import { expect, browser, $ } from '@wdio/globals'
import { buttonValue } from 'webdriverio';

describe.skip('Locator test', () => {
    it('should check some locators', async () => {
        await browser.url(`https://naveenautomationlabs.com/opencart/index.php?route=account/register`)
        await browser.pause(5000);

        // 1. unique locator($)
        //const firstNameLocator = await $("id=input-firstname"); [WDIO is not compatible.]
        const firstNameLocator = await $("//*[@id='input-firstname']");
        const lastNameLocator = await $("//*[@id='input-lastname']");

        await firstNameLocator.setValue("Fabio");
        await lastNameLocator.setValue("Franklin");
        await browser.pause(5000);

        // 2. class name [.class] name or [class=] [WDIO is compatible.]
        const logoLocator = await $('.img-responsive');
        await logoLocator.isExisting();

        // 3. Text Selector: Selects elements that contain specific text - TEXT [WDIO is not compatible.]
        //const headerLocator = await $("text=Register Account"); [WDIO is not compatible.]
        const headerLocator = await $("//h1[text()='Register Account']");
        await headerLocator.waitForDisplayed({ timeout: 5000 })
        await expect(headerLocator).toHaveText('Register Account');

        // Text Selector: Selects elements that contain specific text - BUTTON
        //const continueButtonLocator = await $("text=Continue");[WDIO is not compatible.]
        const continueButtonLocator = await $("//input[@value='Continue']");
        await continueButtonLocator.waitForDisplayed({ timeout: 5000 })

        //Text Selector: Selects elements that contain specific text - LINK
        //const forgotenPasswordLink = await $("text=Forgotten Password");[WDIO is not compatible.]
        const forgotenPasswordLink = await $("//a[@href='https://naveenautomationlabs.com/opencart/index.php?route=account/forgotten']");
        await forgotenPasswordLink.waitForDisplayed({ timeout: 5000 })
        await expect(forgotenPasswordLink).toHaveLink('https://naveenautomationlabs.com/opencart/index.php?route=account/forgotten');
        await expect(forgotenPasswordLink).toHaveText('Forgotten Password');

        //4. CSS Selector: Selects elements based on their CSS properties - [WDIO is compatible.] (ccs= not necessary)
        const emailLocator = await $("#input-email"); //ID
        await emailLocator.isClickable();
        await emailLocator.setValue("test@mail.com");
        const telephoneLocator = await $("#input-telephone"); //NOME
        await telephoneLocator.isClickable;
        await telephoneLocator.setValue("+55 99 99999-9999");
        const privacyCheckBox = await $("input[type='checkbox']"); //TYPE
        await privacyCheckBox.isClickable();
        await privacyCheckBox.click();

        //5. XPath Selector: Selects elements based on the XPath query - [WDIO is compatible.] (xpath= not necessary)
        const passwordLocator = await $("//input[@id='input-password']");
        await passwordLocator.isClickable();
        await passwordLocator.setValue("@qwerqwerqwe");
        const searchLocator = await $("//input[@name='search' and @type='text']");
        await searchLocator.setValue('Macbook Air');
        const searchButtonLocator = await $("//button[@type='button' and @class='btn btn-default btn-lg']");
        await searchButtonLocator.isClickable();
        await searchButtonLocator.click();
        await browser.pause(5000);

    });

})
//-----------------------------------
// ⚙️ 25. Como executar WDIO via terminal?
// Comando padrão:
// npx wdio run ./wdio.conf.js

// 🧩 26. Como integrar com Allure Reports?
// Adicionar o reporter 'allure' no wdio.conf.js
// e gerar o relatório com:
// allure generate allure-results --clean && allure open

// 🧭 27. O que são capabilities?
// São as configurações do browser (nome, versão, plataforma)

const capabilities = {
  browserName: "chrome",
  acceptInsecureCerts: true,
};

// 🧠 28. Diferença entre sync e async mode no WDIO
// - Sync: comandos bloqueantes (antigo modo com fibers).
// - Async: baseado em async/await (modo atual, padrão).

// 🧩 29. O que é o comando browser.$ e browser.$$?
// - $: retorna o primeiro elemento que corresponde ao seletor.
// - $$: retorna todos os elementos correspondentes.

const singleElement = await $("button");
const multipleElements = await $$("button");

// 🧩 30. Como rodar testes em diferentes viewports (responsividade)?
await browser.setWindowSize(375, 812); // iPhone X
await browser.url("/");


// 💡 4. Diferença entre BasePage e uma página específica
// - BasePage: contém métodos genéricos como open(), waitUntilUrlContains(), etc.
// - LoginPage: herda BasePage e implementa métodos e seletores específicos.

class BasePage {
  async open(path: string) {
    await browser.url(path);
  }
}

class HomePage extends BasePage {
  async openHome() {
    await this.open("/");
  }
}

// 🧱 5. O que é o IBasePage?
// É uma interface TypeScript que define o "contrato" das páginas.
// Exemplo: todas devem implementar open(), getTitle(), etc.

interface IBasePage {
  open(path: string): Promise<void>;
  getTitle(): Promise<string>;
}

// 🔗 6. Relação entre BasePage, GlobalNav, IComponent
// BasePage implementa IBasePage
// GlobalNav é um componente reutilizável que implementa IComponent
// BasePage contém GlobalNav → permitindo chamar basePage.globalNav.clickMenu()

interface IComponent {
  isVisible(): Promise<boolean>;
}

class GlobalNav implements IComponent {
  async clickMenu() {
    await $("#menu").click();
  }
  async isVisible() {
    return $("#menu").isDisplayed();
  }
}

class ExtendedPage extends BasePage {
  globalNav = new GlobalNav();
}

// 🧭 7. Por que usar waitUntilUrlContains?
// Para garantir que a página terminou de carregar antes de seguir o teste.
// Evita erros de sincronização (race conditions).

await browser.waitUntil(
  async () => (await browser.getUrl()).includes("/home"),
  { timeout: 5000, timeoutMsg: "URL não contém /home" }
);



// 📄 9. O que é breadcrumbsPathCheck?
// É uma constante que vem de um helper (ex: getUseCases)
// Representa dados parametrizados para testes (data-driven testing)

const breadcrumbsPathCheck = getUseCases("breadcrumbs");

function getUseCases(name: string) {
  return { pages: ["home", "about"], viewports: ["desktop", "mobile"] };
}

// 🧮 10. Por que usar let basePage: IBasePage?
// Para definir a tipagem estática e garantir que o objeto siga o contrato da interface.

let basePage: IBasePage;


// 🧩 14. Por que usar interfaces como IComponent?
// Para padronizar comportamento entre classes e permitir reutilização de componentes.

interface INavbar extends IComponent {
  clickFlyoutLink(): Promise<void>;
}

