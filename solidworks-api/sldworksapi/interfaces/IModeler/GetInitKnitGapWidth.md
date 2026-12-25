---
type: method
interface: IModeler
member: GetInitKnitGapWidth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IModeler.GetInitKnitGapWidth

Gets the initial gap bound width for knitting a body.

## Signature

```csharp
System.Double GetInitKnitGapWidth()
```

## Return Value

Initial knitting gap width used for body sewing

## Remarks

This value is 0 until a call to knit a body is made.

## See Also

- `IModeler.SetInitKnitGapWidth`
