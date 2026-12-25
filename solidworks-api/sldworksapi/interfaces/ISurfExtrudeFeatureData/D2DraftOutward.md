---
type: property
interface: ISurfExtrudeFeatureData
member: D2DraftOutward
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
readonly: false
---

# ISurfExtrudeFeatureData.D2DraftOutward

Gets or sets whether to draft the extruded surface outward or inward in Direction 2.

## Signature

```csharp
System.Boolean D2DraftOutward {get; set;}
```

## Return Value

True to draft the extruded surface outward in Direction 2, false to draft the extruded surface inward in Direction 2 (see Remarks)

## Remarks

This property is only available if:
- ISurfExtrudeFeatureData::BothDirections = true.
- ISurfExtrudeFeatureData::D2DraftOn = true.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2017 SP0 and later

## Examples

- [ISurfExtrudeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISurfExtrudeFeatureData.html)

## See Also

- `ISurfExtrudeFeatureData.D2DraftAngle`
- `ISurfExtrudeFeatureData.D2CapEnd`
- `ISurfExtrudeFeatureData.D1DraftOutward`
