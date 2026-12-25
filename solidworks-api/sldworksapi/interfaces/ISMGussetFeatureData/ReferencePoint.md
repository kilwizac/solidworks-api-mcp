---
type: property
interface: ISMGussetFeatureData
member: ReferencePoint
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.ReferencePoint

Gets or sets a position reference for this gusset.

## Signature

```csharp
System.Object ReferencePoint {get; set;}
```

## Return Value

Point (e.g., vertex, sketch point, or reference point) where to position this gusset

## Remarks

If you do not set this property, you must set ISMGussetFeatureData::UseOffset and ISMGussetFeatureData::OffsetDistance to offset the gusset from an assumed reference point. For insertion of the first gusset, the assumed reference point is on the end of the sheet metal bend. For second and subsequent gusset insertions, the assumed reference point is on the edge of the gusset last inserted.

See the ISMGussetFeatureData Remarks.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFeatureManager::InsertSheetMetalGussetFeature3](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFeatureManager~InsertSheetMetalGussetFeature3.html)

## See Also

- `ISMGussetFeatureData.ReferenceLine`
- `ISMGussetFeatureData.SupportingFaces`
