# Mautic Legacy MCP Tasks

## Overall Status

- [x] Prepare the base project structure
- [x] Implement Basic Auth
- [x] Implement OAuth2
- [x] Implement version detection
- [x] Implement capability detection
- [x] Implement response normalization
- [x] Implement error normalization
- [ ] Deliver an MVP compatible with Mautic 3.x and 4.x
- [x] Produce readable progress and compatibility reports

## Phase 1 - Foundation

- [x] Define the folder structure
- [x] Define environment variables
- [x] Create configuration validation
- [x] Create the `AuthStrategy` interface
- [x] Create `BasicAuthStrategy`
- [x] Create `OAuth2Strategy`
- [x] Create the base HTTP client
- [x] Define shared types

## Phase 2 - Compatibility

- [x] Implement the initial version probe
- [x] Read and cache the detected version
- [x] Define capability flags
- [x] Create the `lead -> contact` translator
- [x] Add compatibility for legacy wrappers (`list/lists`, `hook/hooks`)
- [x] Design dynamic tool registration

## Phase 3 - Core Tools

- [x] Implement contact tools
- [x] Implement segment tools
- [x] Implement campaign tools
- [ ] Validate basic CRUD and relationships
- [x] Document compatibility for each core tool

## Phase 4 - Expansion

- [x] Implement email tools
- [x] Implement form tools
- [x] Implement company tools
- [x] Implement asset tools
- [x] Implement stage tools
- [x] Implement contact field tools
- [x] Implement hook/webhook tools

## Phase 5 - Robustness

- [x] Unify list output format
- [x] Unify error output format
- [x] Add compatibility warnings
- [x] Hide unsupported tools based on capabilities
- [x] Improve auth failure messages
- [x] Review pagination and filter edge cases

## Phase 6 - Validation

- [x] Prepare Mautic 3.x response fixtures
- [x] Prepare Mautic 4.x response fixtures
- [ ] Test Basic Auth
- [ ] Test OAuth2
- [ ] Validate contacts in 3.x and 4.x
- [ ] Validate segments in 3.x and 4.x
- [ ] Validate campaigns in 3.x and 4.x
- [ ] Validate secondary resources
- [x] Generate the final compatibility matrix

## Reporting

- [x] Create the initial architecture report
- [x] Create a report for each completed phase
- [x] Create a blockers and decisions report
- [x] Create a compatibility matrix per tool
- [x] Create the final MVP validation report

## Suggested Weekly Report

- [x] Current status
- [x] Completed tasks
- [x] Tasks in progress
- [x] Detected risks
- [x] Decisions made
- [x] Next work block
