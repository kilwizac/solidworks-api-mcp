---
type: method
interface: ISketchSegment
member: GetRelationsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [sketches]
---

# ISketchSegment.GetRelationsCount

Gets the number of sketch relations for this sketch segment.

## Signature

```csharp
System.Int32 GetRelationsCount()
```

## Return Value

Number of sketch relations for this sketch segment

## Remarks

Call this method before calling ISketchSegment::IGetRelations to get the size of the array for that method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISketchSegment.GetRelations`
