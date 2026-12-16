import type { Config } from 'jest';
import { pathsToModuleNameMapper } from 'ts-jest';
import ts from 'typescript';

// Same path aliases as the unit tests, read from tsconfig.json at the repo root
// (the pnpm scripts run from there).
const { config: tsconfig } = ts.readConfigFile(
  './tsconfig.json',
  ts.sys.readFile,
);
const paths = tsconfig?.compilerOptions?.paths ?? {};

const config: Config = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: '.',
  testEnvironment: 'node',
  testRegex: '.e2e-spec.ts$',
  transform: {
    '^.+\\.(t|j)s$': 'ts-jest',
  },
  // Aliases are relative to the repo root, one level above this folder.
  moduleNameMapper: pathsToModuleNameMapper(paths, { prefix: '<rootDir>/../' }),
};

export default config;
