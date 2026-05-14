// CI/CD Role: Configures test execution environment and coverage thresholds for the test-backend GitHub Actions job.
module.exports = {
  testEnvironment: 'node',
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/server.js' // exclude server listener file from coverage to avoid listening port collisions during testing
  ],
};
