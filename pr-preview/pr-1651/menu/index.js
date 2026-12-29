import { AuroMenu } from '../src/auro-menu.js';
import { AuroMenuOption } from '../src/auro-menuoption.js';

import { initExamples } from './examples.js';

AuroMenu.register();
AuroMenuOption.register();
AuroMenu.register('custom-menu');
AuroMenuOption.register('custom-menuoption');

initExamples();
