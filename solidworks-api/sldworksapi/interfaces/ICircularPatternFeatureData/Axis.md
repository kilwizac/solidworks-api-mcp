---
type: property
interface: ICircularPatternFeatureData
member: Axis
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
readonly: false
---

# ICircularPatternFeatureData.Axis

Gets or sets the entity used to determine the direction of this circular pattern feature.

## Signature

```csharp
System.Object Axis {get; set;}
```

## Return Value

Direction entity (see Remarks)

## Remarks

This property returns Nothing or null if you do not call ICircularPatternFeatureData::AccessSelections before using this property.

If ICircularPatternFeatureData::GetAxisType returns reference axis, use IFeature::GetSpecificFeature2 to get IRefAxis.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ICircularPatternFeatureData.VarySketch`
