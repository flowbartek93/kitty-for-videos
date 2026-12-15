import nx from '@nx/eslint-plugin';

export default [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  {
    ignores: ['**/dist', '**/api-client/src/lib/generated/**', '**/vite.config.*.timestamp*', '**/vitest.config.*.timestamp*'],
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: ['^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$'],
          depConstraints: [
            // 1. Shared nie zależy od niczego domenowego
            {
              sourceTag: 'scope:shared',
              onlyDependOnLibsWithTags: ['scope:shared'],
            },
            // 2. Domenowe rzeczy (campaigns) mogą zależeć od siebie i od Shared
            {
              sourceTag: 'scope:campaigns',
              onlyDependOnLibsWithTags: ['scope:campaigns', 'scope:shared', 'scope:auth', 'type:data-access'],
            },
            {
              sourceTag: 'scope:auth',
              onlyDependOnLibsWithTags: ['scope:auth', 'scope:shared'],
            },
            // 3. Data-access może zależeć od shared (modele + util) i od innego data-access
            {
              sourceTag: 'type:data-access',
              onlyDependOnLibsWithTags: ['scope:shared', 'type:data-access', 'scope:auth'],
            },
            {
              sourceTag: 'scope:user',
              onlyDependOnLibsWithTags: ['scope:user', 'scope:shared', 'type:data-access', 'scope:auth'],
            },
            {
              sourceTag: 'scope:app',
              onlyDependOnLibsWithTags: [
                'type:data-access',
                'type:ui',
                'scope:auth',
                'scope:campaigns',
                'scope:shared',
              ],
            },
            // 4. Backend (aplikacje i liby) może zależeć od innego backendu i od shared
            {
              sourceTag: 'scope:backend',
              onlyDependOnLibsWithTags: ['scope:backend', 'scope:shared', 'type:data-access'],
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.cts', '**/*.mts', '**/*.js', '**/*.jsx', '**/*.cjs', '**/*.mjs'],
    // Override or add rules here
    rules: {},
  },
];
