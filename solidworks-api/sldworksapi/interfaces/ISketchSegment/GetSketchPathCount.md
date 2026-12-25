---
type: method
interface: ISketchSegment
member: GetSketchPathCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchSegment.GetSketchPathCount

Gets the number of sketch paths for this sketch segment

## Signature

```csharp
System.Int32 GetSketchPathCount()
```

## Return Value

Number of sketch paths

## Remarks

Call this method before calling ISketchSegment::IGetSketchPaths to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISketchSegment.GetSketchPaths`
