---
type: property
interface: ISMGussetFeatureData
member: ReferenceLine
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.ReferenceLine

Gets or sets the orientation reference for this gusset's section plane.

## Signature

```csharp
System.Object ReferenceLine {get; set;}
```

## Return Value

Line (e.g., edge, co-Edge, or sketch segment) that is perpendicular to this gusset's section plane

## Remarks

If you do not set this property, the assumed reference line is the bend line adjacent to the entities in ISMGussetFeatureData::SupportingFaces.

See the ISMGussetFeatureData Remarks.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFeatureManager::InsertSheetMetalGussetFeature3](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFeatureManager~InsertSheetMetalGussetFeature3.html)

## See Also

- `ISMGussetFeatureData.ReferencePoint`
