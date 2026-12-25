---
type: method
interface: ISketchPath
member: IGetSketchSegments
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [sketches]
---

# ISketchPath.IGetSketchSegments

Gets the sketch segments in this sketch path.

## Signature

```csharp
SketchSegment IGetSketchSegments(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sketch segments

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch segments

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISketchPath::GetSketchSegmentCount to get the value of Count.

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4

## See Also

- `ISketchPath.GetSketchSegments`
