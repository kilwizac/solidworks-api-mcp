---
type: method
interface: ISketch
member: GetSketchContours
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [sketches]
---

# ISketch.GetSketchContours

Gets the sketch contours in this sketch.

## Signature

```csharp
System.Object GetSketchContours()
```

## Return Value

Array of sketch contours

## Remarks

This method works even if the sketch is suppressed.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Sketch Contours (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Contours_Example_VB.htm)
- [Get Corresponding Objects in Assembly Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Objects_in_Assembly_Component_Example_CSharp.htm)
- [Get Corresponding Objects in Assembly Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Objects_in_Assembly_Component_Example_VBNET.htm)
- [Get Corresponding Objects in Assembly Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Objects_in_Assembly_Component_Example_VB.htm)

## See Also

- `ISketch.GetSketchContourCount`
- `ISketch.IGetSketchContours`
