---
type: property
interface: ISurfExtrudeFeatureData
member: D1DraftOutward
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
readonly: false
---

# ISurfExtrudeFeatureData.D1DraftOutward

Gets or sets whether to draft the extruded surface outward or inward in Direction 1.

## Signature

```csharp
System.Boolean D1DraftOutward {get; set;}
```

## Return Value

True to draft the extruded surface outward in Direction 1, false to draft the extruded surface inward in Direction 1 (see Remarks)

## Remarks

This property is only available if ISurfExtrudeFeatureData::D1DraftOn = true.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2017 SP0 and later

## Examples

- [ISurfExtrudeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISurfExtrudeFeatureData.html)

## See Also

- `ISurfExtrudeFeatureData.D1DraftAngle`
- `ISurfExtrudeFeatureData.D1CapEnd`
- `ISurfExtrudeFeatureData.BothDirections`
- `ISurfExtrudeFeatureData.D2DraftOutward`
