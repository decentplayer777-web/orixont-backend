module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'build',
        'chore',
        'ci',
        'docs',
        'feat',
        'fix',
        'perf',
        'refactor',
        'revert',
        'style',
        'test',
        'architecture', // Added for architecture changes
        'api', // Added for API changes
        'ui' // Added for UI changes
      ]
    ],
    'header-max-length': [2, 'always', 72],
    'scope-enum': [
      2,
      'always',
      [
        'auth',
        'user',
        'api',
        'ui',
        'core',
        'utils',
        'constants',
        'routes',
        'controllers',
        'services',
        'models',
        'repositories'
      ]
    ]
  }
};