---
type: property
interface: ILocalSketchPatternFeatureData
member: ReferencePoint
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, sketches]
readonly: false
---

# ILocalSketchPatternFeatureData.ReferencePoint

Gets or sets the type of reference point for this sketch-driven component pattern feature.

## Signature

```csharp
System.Int32 ReferencePoint {get; set;}
```

## Return Value

Type of reference point as defined in swLocalSketchPatternReferencePoint_e

## Remarks

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Create Local Sketch-driven Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Sketch-driven_Pattern_Example_CSharp.htm)
- [Create Local Sketch-driven Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Sketch-driven_Pattern_Example_VBNET.htm)
- [Create Local Sketch-driven Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Local_Sketch-driven_Pattern_Example_VB.htm)

## See Also

- `ILocalSketchPatternFeatureData.GetReferencePointType`
- `ILocalSketchPatternFeatureData.SelectedPoint`
