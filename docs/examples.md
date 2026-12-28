# Examples

All snippets use this setup.

```csharp
using JsonLinq;

const string json = """
{
  "employees": [
    { "id": 1, "name": "Alice", "age": 32, "department": "Engineering", "salary": 90000, "active": true,  "address": { "city": "San Francisco" } },
    { "id": 2, "name": "Bob",   "age": 27, "department": "Engineering", "salary": 78000, "active": false, "address": { "city": "Oakland" } },
    { "id": 3, "name": "Carol", "age": 30, "department": "Sales",       "salary": 72000, "active": true,  "address": { "city": "Los Angeles" } }
  ]
}
""";

var employees = JsonQuery.Parse(json).From("employees");
```

## Filtering

Chained `Where` calls combine with AND. Use `||` for OR.

```csharp
var seniorEngineers = employees
    .Where(e => e.Value<string>("department") == "Engineering")
    .Where(e => e.Value<int>("age") > 30)
    .ToList(); // Alice

var salesOrInactive = employees
    .Where(e => e.Value<string>("department") == "Sales" || !e.Value<bool>("active"))
    .ToList(); // Bob, Carol
```

## Nested paths

```csharp
var oaklanders = employees
    .Where(e => e.ValueAt<string>("address.city") == "Oakland")
    .ToList(); // Bob
```

## Sorting and paging

```csharp
var secondPage = employees
    .OrderByDescending("salary")
    .Skip(2)
    .Take(2)
    .ToList(); // Carol
```

## Projection

```csharp
var cities = employees.Select("name", "address.city").FirstOrDefault();
// {"name":"Alice","address.city":"San Francisco"}

var departments = employees.Select("department").Distinct().Count(); // 2
```

## Grouping and chunking

```csharp
foreach (var group in employees.GroupBy("department").ToList())
{
    Console.WriteLine($"{group.Value<string>("key")}: {group?["items"]?.AsArray().Count}");
}
// Engineering: 2
// Sales: 1

var pages = employees.Chunk(2).Count(); // 2
```

## Aggregation

```csharp
decimal total = employees.Sum("salary");       // 240000
decimal average = employees.Average("salary"); // 80000
decimal lowest = employees.Min("salary");      // 72000
decimal highest = employees.Max("salary");     // 90000
```

## Finding one item

```csharp
var bob = employees.Where(e => e.Value<int>("id") == 2).SingleOrDefault();
var youngest = employees.OrderBy("age").FirstOrDefault(); // Bob
var missing = employees.Nth(10);                          // null
```

## Error handling

```csharp
using JsonLinq.Exceptions;

try
{
    employees.Sum("name");
}
catch (JsonQueryException ex)
{
    Console.WriteLine(ex.Message); // Value at 'name' is not numeric.
}
```

## Runnable example

The repository includes a [console app](https://github.com/hard-rox/json-linq/tree/main/examples/JsonLinq.Examples) that covers the query API.

```bash
dotnet run --project examples/JsonLinq.Examples
```
