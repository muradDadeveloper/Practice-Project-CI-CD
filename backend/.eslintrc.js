// CI/CD Role: Validates backend code formatting and rules during the static code analysis stage of the CI pipeline.
module.exports = {
  env: {
    node: true,
    commonjs: true,
    es2021: true,
    jest: true,
  },
  extends: 'eslint:recommended',
  parserOptions: {
    ecmaVersion: 'latest',
  },
  rules: {
    // Custom overrides if necessary
  },
};
