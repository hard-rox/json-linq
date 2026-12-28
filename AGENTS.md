# Agent Instructions

## Project Knowledge

For architecture, build commands, implementation patterns, and test conventions, load the [json-linq skill](.agents/skills/json-linq/SKILL.md) before starting any implementation work.

## C# Guidelines

- Preserve the fluent LINQ-like API and query immutability.
- Keep public APIs XML documented.
- Test with xunit and NSubstitute. Do not introduce FluentAssertions.
- Follow [docs/architecture.md](docs/architecture.md) and [docs/contributing.md](docs/contributing.md).
- Update [docs/](docs) when public behavior changes; it is also the source of the [website](website).

## Naming Conventions

All public method names in `JsonLinq` must follow **C# LINQ naming exactly**.

Use the canonical LINQ names:

| Correct | Incorrect |
|---------|-----------|
| `FirstOrDefault` | `First` |
| `LastOrDefault` | `Last` |
| `SingleOrDefault` | `Single` |
| `Average` | `Avg` |
| `OrderBy` | `SortBy` |
| `OrderByDescending` | `SortByDesc` |
| `ThenBy` | — |
| `ThenByDescending` | — |
| `SelectMany` | — |
| `OfType` | — |
| `Reverse` | — |

When adding new query methods, check the [LINQ documentation](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/concepts/linq/) and match the method name and semantics as closely as the JSON domain allows.
