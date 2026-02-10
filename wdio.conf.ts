import type { Options } from '@wdio/types'

export const config: Options.Testrunner = {
    runner: 'local',

    automationProtocol: 'webdriver',

    specs: [
        // './test/specs/**/*.ts' general 
        './test/specs/advanced-elements-interactions.spec.ts' // to specific scenario
    ],

    maxInstances: 1,

    capabilities: [
        {
            browserName: 'chrome',
            acceptInsecureCerts: true,
            'goog:chromeOptions': {
                args: ['--start-maximized']
            }
        }
    ],

    logLevel: 'info',

    bail: 0,

    baseUrl: 'https://www.webdriveruniversity.com',

    waitforTimeout: 10000,

    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    framework: 'mocha',

    reporters: ['spec'],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    before: async () => {
        const expect = (await import('expect-webdriverio')).default
        expect.setOptions({ wait: 10000, interval: 500 })
    }
}
