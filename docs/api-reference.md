# API Reference

The primary public API is `JsonQuery` in the `JsonLinq` namespace. Every query method returns a new `JsonQuery`; the original is unchanged.

Paths are dot-separated, such as `employees.0.address.city`. A missing property or out-of-range index resolves to `null`. A non-numeric segment applied to an array throws `InvalidPathException`.

## Create a query

### Parse

```csharp
static JsonQuery Parse(string json)
```

Throws `JsonQueryException` if the text is invalid JSON or the literal `null`.

### ParseFile

```csharp
static JsonQuery ParseFile(string filePath)
```

Throws `FileNotFoundException` if the file does not exist, and `JsonQueryException` for invalid JSON.

### ParseFileAsync

```csharp
static Task<JsonQuery> ParseFileAsync(string filePath, CancellationToken cancellationToken = default)
```

The asynchronous form of `ParseFile`.

## Navigation

### From

```csharp
JsonQuery From(string path)
```

Resolves `path` from the document root. An array becomes the working set; any other node becomes a single-item set. A missing path gives a set containing one `null`.

### Find and At

```csharp
JsonNode? Find(string path)
JsonNode? At(string path)
```

Returns the node at `path` from the document root, or `null`. `At` is an alias for `Find`.

## Filtering

### Where

```csharp
JsonQuery Where(Func<JsonNode?, bool> predicate)
```

Keeps the items for which `predicate` returns `true`. There is no `OrWhere`; use `||` inside one predicate.

## Ordering

### OrderBy and OrderByDescending

```csharp
JsonQuery OrderBy(string field)
JsonQuery OrderByDescending(string field)
```

Sorts by the value at `field`. Missing values sort first in ascending order and last in descending order. Values of mixed types, including integers mixed with fractions, throw `InvalidOperationException`.

## Grouping and chunking

### GroupBy

```csharp
JsonQuery GroupBy(string field)
```

Returns one object per group with a string `key` and an `items` array of cloned nodes. Items missing `field` are grouped under an empty key.

### Chunk

```csharp
JsonQuery Chunk(int size)
```

Returns arrays of at most `size` cloned items. Throws `ArgumentOutOfRangeException` if `size` is zero or less.

## Projection

### Select

```csharp
JsonQuery Select(params string[] fields)
```

Returns new objects with only the requested fields. A nested path such as `address.city` becomes a property with that exact name. Missing fields are omitted.

### Distinct

```csharp
JsonQuery Distinct()
```

Removes items with identical JSON text, so property order matters.

## Paging

### Take and Skip

```csharp
JsonQuery Take(int count)
JsonQuery Skip(int count)
```

Takes or skips items from the start. A negative `count` throws `ArgumentOutOfRangeException`.

## Aggregation

### Count

```csharp
int Count()
```

Returns the number of items in the working set.

### Sum, Average, Min, and Max

```csharp
decimal Sum(string field)
decimal Average(string field)
decimal Min(string field)
decimal Max(string field)
```

Aggregates the numbers at `field`; pass an empty string to aggregate the items themselves. Missing values, objects, and arrays are skipped. Other non-numeric values throw `JsonQueryException`. Each method returns `0` when there are no numbers.

## Element access

### FirstOrDefault and LastOrDefault

```csharp
JsonNode? FirstOrDefault()
JsonNode? LastOrDefault()
```

Returns the first or last item, or `null` for an empty set.

### SingleOrDefault

```csharp
JsonNode? SingleOrDefault()
```

Returns the only item, or `null` for an empty set. Throws `InvalidOperationException` if there is more than one item.

### Nth

```csharp
JsonNode? Nth(int index)
```

Returns the item at the zero-based `index`, or `null` if out of range.

### Exists

```csharp
bool Exists()
```

Returns `true` if the working set has at least one item, even a `null` one.

## Results and copies

### ToList

```csharp
IReadOnlyList<JsonNode?> ToList()
```

Returns the working set. The list is read-only, but its nodes are mutable.

### Copy

```csharp
JsonQuery Copy()
```

Returns a query over deep clones of the document and working set.

## Value helpers

```csharp
T? Value<T>(this JsonNode? node, string key)
T? ValueAt<T>(this JsonNode? node, string path)
```

Reads a direct property or a nested path as `T`. Returns `default` if the value is missing or cannot be read as `T`; there is no conversion between JSON kinds.

## Exceptions

Both types are in the `JsonLinq.Exceptions` namespace.

- `JsonQueryException`: invalid JSON or a non-numeric aggregate value.
- `InvalidPathException`: derives from `JsonQueryException`; thrown for a non-numeric array segment.

## Utilities

These public types are in the `JsonLinq.Utilities` namespace.

```csharp
static JsonNode? PathResolver.Resolve(JsonNode? root, string path)
static JsonNode JsonParser.Parse(string json)
static JsonNode JsonParser.ParseFile(string path)
static Task<JsonNode> JsonParser.ParseFileAsync(string path, CancellationToken cancellationToken = default)
```
