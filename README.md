What I Implemented
- Automated API tests in TypeScript using Jest + Supertest
- Created test cases for:
  • POST /journeys → create journey
  • PATCH /journeys → update journey
  • GET /journeys/:id → fetch journey
  • Negative cases: invalid ID, missing fields, etc.

What Else Should Be Tested
- Authentication & authorization flows
- Edge cases: invalid coordinates, past dates, large payloads
- Performance/load testing
- Error handling consistency

Ensuring Testing Quality
- Integrate tests into CI/CD pipeline
- Add code coverage reporting

Challenges / Blockers
- API response mismatch (_id vs journey_id)
- Some negative test cases returned 200 instead of 404
Hour Spent : 2 days, i have no prior knowledge to supertest but i taken the time to learn a simple course to help me with this task

