/** What a plugin file needs from this package. Importing it never loads @oxlint/migrate, and index.js re-exports all of it. */
import {hostRule} from './hosting.js';
import {reactCompilerRuleNames} from './react-compiler-rules.js';
import {toEslintRuleID} from './rule-names.js';

export {
    hostRule,
    reactCompilerRuleNames,
    toEslintRuleID,
};
