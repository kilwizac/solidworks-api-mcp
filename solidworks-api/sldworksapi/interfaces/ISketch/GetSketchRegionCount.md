---
type: method
interface: ISketch
member: GetSketchRegionCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [sketches]
---

# ISketch.GetSketchRegionCount

Gets the number of sketch regions in this sketch.

## Signature

```csharp
System.Int32 GetSketchRegionCount()
```

## Return Value

Number of sketch regions

## Remarks

Call this method before calling ISketch::IGetSketchRegions to get the size of the array for that method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Sketch Regions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Regions_Example_VB.htm)
- [Get Sketch Regions (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Regions_Example_VBNET.htm)
- [Get Sketch Regions (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Regions_Example_CSharp.htm)

## See Also

- `ISketch.GetSketchRegions`
