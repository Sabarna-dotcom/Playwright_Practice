
import type { IConfiguration } from '@cucumber/cucumber';

const config = {
    requireModule: ['tsx/cjs'],

    require: [
        'features/support/**/*.ts',
        'features/step-definitions/**/*.ts'
    ],

    format: ['progress']

} satisfies Partial<IConfiguration>;

export default config;
