---
type: method
interface: ISketch
member: IGetSketchRegions
returns: SketchRegion
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [sketches]
---

# ISketch.IGetSketchRegions

Gets the sketch regions in this sketch.

## Signature

```csharp
SketchRegion IGetSketchRegions(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sketch regions

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch regions

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISketch::GetSketchRegionCount to get Count.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISketch.GetSketchRegions`
