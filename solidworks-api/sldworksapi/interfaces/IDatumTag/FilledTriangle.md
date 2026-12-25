---
type: property
interface: IDatumTag
member: FilledTriangle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [dimensions]
readonly: false
---

# IDatumTag.FilledTriangle

Gets or sets whether a filled triangle or empty triangle attaches to the model on the leader for this datum feature symbol.

## Signature

```csharp
System.Boolean FilledTriangle {get; set;}
```

## Return Value

True if this datum tag has a filled triangle, false if an empty triangle

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDatumTag.GetTriangleAtIndex`
- `IDatumTag.GetTriangleCount`
- `IDatumTag.IGetTriangleAtIndex`
