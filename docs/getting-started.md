# Getting Started

JsonLinq queries JSON with a fluent, LINQ-like API built on `System.Text.Json.Nodes`.

## Install

```bash
dotnet add package JsonLinq
```

Supported target frameworks: `net8.0`, `net9.0`, `net10.0`, and `net11.0`.

## Your first query

```csharp
using JsonLinq;

const string json = """
{
  "employees": [
    { "name": "Alice", "department": "Engineering", "salary": 90000 },
    { "name": "Bob",   "department": "Engineering", "salary": 78000 },
    { "name": "Carol", "department": "Sales",       "salary": 72000 }
  ]
}
""";

decimal total = JsonQuery.Parse(json)
    .From("employees")
    .Where(e => e.Value<string>("department") == "Engineering")
    .Sum("salary");

Console.WriteLine(total); // 168000
```

## Load JSON

```csharp
var fromText = JsonQuery.Parse(json);
var fromFile = JsonQuery.ParseFile("data.json");
var fromFileAsync = await JsonQuery.ParseFileAsync("data.json");
```

## Select a collection

`From` takes a dot-separated path. Array indexes are numeric segments.

```csharp
var employees = JsonQuery.Parse(json).From("employees");
var firstName = JsonQuery.Parse(json).Find("employees.0.name");
```

Queries are immutable, so you can store `employees` and branch from it as often as you like.

## Read values inside predicates

Use `Value<T>(key)` for a direct property and `ValueAt<T>(path)` for a nested one.

```csharp
var wellPaid = employees.Where(e => e.Value<int>("salary") > 75000).ToList();
var oaklanders = employees.Where(e => e.ValueAt<string>("address.city") == "Oakland").ToList();
```

## Usage guidelines

- **`From` always starts at the document root.** It does not navigate from the current results.
- **Check paths you do not control.** A path that does not exist gives a query with one `null` item, so `Exists()` returns `true` and `Count()` returns `1`.
- **There is no conversion between JSON kinds.** Reading the string `"5"` as `int` returns `0`, and reading the number `5` as `string` returns `null`.
- **Use nullable types to detect missing values.** `Value<int?>("age")` returns `null` where `Value<int>("age")` returns `0`.
- **Keep sort fields consistent.** Sorting a field that mixes integers, fractions, or strings throws `InvalidOperationException`.
- **Check for empty results before aggregating.** `Average`, `Min`, and `Max` return `0` when there are no values.
- **Clone before mutating.** Returned nodes can be references into the parsed document. Call `DeepClone()` on a node before changing it.

## Handle errors

```csharp
using JsonLinq.Exceptions;

try
{
    var names = JsonQuery.ParseFile("data.json").From("employees").ToList();
}
catch (FileNotFoundException ex)
{
    Console.Error.WriteLine(ex.Message);
}
catch (JsonQueryException ex) // also catches InvalidPathException
{
    Console.Error.WriteLine(ex.Message);
}
```

See the [examples](examples.md) for more queries and the [API reference](api-reference.md) for every method.
