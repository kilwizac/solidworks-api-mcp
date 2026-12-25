---
type: method
interface: ILocalSketchPatternFeatureData
member: GetReferencePointType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, sketches]
---

# ILocalSketchPatternFeatureData.GetReferencePointType

Gets the type of reference point of this sketch-driven component pattern feature.

## Signature

```csharp
System.Int32 GetReferencePointType()
```

## Return Value

Type of reference point as defined in swLocalSketchPatternReferencePoint_e; -1 for default, orgin, or none

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Create Local Sketch-driven Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Sketch-driven_Pattern_Example_CSharp.htm)
- [Create Local Sketch-driven Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Sketch-driven_Pattern_Example_VBNET.htm)
- [Create Local Sketch-driven Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Sketch-driven_Pattern_Example_VB.htm)

## See Also

- `ILocalSketchPatternFeatureData.ReferencePoint`
- `ILocalSketchPatternFeatureData.SelectedPoint`
