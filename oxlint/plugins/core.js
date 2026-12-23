/* eslint-disable rulesdir/prefer-underscore-method -- Node-only tooling, so native array methods are fine */
/**
 * ESLint core rules that oxlint cannot run in its default config (it has no version, only a nursery or typed one, or a replacement
 * that reports more than ESLint), run from ESLint's own code under `core/`. generated/rules.json lists them.
 */
import {builtinRules} from 'eslint/use-at-your-own-risk';

import {coreRuleNames} from '../generated-rules.js';
import {definePlugin} from '../hosting.js';

const rules = Object.fromEntries(coreRuleNames.map(name => [name, builtinRules.get(name)]));

const plugin = definePlugin('core', rules);

export default plugin;
