---
type: property
interface: ILocalSketchPatternFeatureData
member: SelectedPoint
returns: SketchPoint
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, selections, sketches]
readonly: false
---

# ILocalSketchPatternFeatureData.SelectedPoint

Gets or sets the selected point for this sketch-driven component pattern feature.

## Signature

```csharp
SketchPoint SelectedPoint {get; set;}
```

## Return Value

Point

## Remarks

This property is valid only if ILocalSketchPatternFeatureData::ReferencePoint is set to swLocalSketchPatternReferencePoint_e.swLocalSketchPatternSelectedPoint.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ILocalSketchPatternFeatureData.GetReferencePointType`
