# Changelog

## 1.1.0

### Highlights

- Added `net11.0` target framework; `net8.0`, `net9.0`, and `net10.0` remain supported.
- No public API changes.

### Tooling and CI

- CI installs .NET 8, 9, 10, and 11 SDKs and runs tests/coverage for `net11.0`.
- Benchmarks multi-target `net10.0` and `net11.0` and compare both runtimes side by side (.NET 10 baseline).
- BenchmarkDotNet updated to `0.16.0-preview.2` for .NET 11 runtime support (benchmarks only; not a package dependency).

## 1.0.0

### Highlights

- Stable fluent API over `System.Text.Json.Nodes` with immutable query chaining.
- Multi-target support for `net8.0`, `net9.0`, and `net10.0`.
- Public API naming aligned with C# LINQ conventions (`Average`, `FirstOrDefault`, `LastOrDefault`, `SingleOrDefault`, `OrderBy`).
- Package provenance improvements with SourceLink and repository metadata.

### API Notes

- Filtering is predicate-based: `Where(Func<JsonNode?, bool>)`.
- There is no `OrWhere`; combine predicates with `||` or merge result sets manually.
- Preferred value access inside predicates uses extension helpers:
  - `Value<T>(key)`
  - `ValueAt<T>(path)`

### Tooling and CI

- CI validates test/coverage runs per target framework.
- Publish workflow packs and publishes all configured target assets from a single package.

### Package Links

- Repository: https://github.com/hard-rox/json-linq
- NuGet: https://www.nuget.org/packages/JsonLinq
