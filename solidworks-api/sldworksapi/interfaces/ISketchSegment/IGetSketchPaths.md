---
type: method
interface: ISketchSegment
member: IGetSketchPaths
returns: SketchPath
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchSegment.IGetSketchPaths

Gets the sketch paths in this sketch segment.

## Signature

```csharp
SketchPath IGetSketchPaths(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sketch paths

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch paths

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISketchSegment::GetSketchPathCount to get the value of Count.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISketchSegment.GetSketchPaths`
