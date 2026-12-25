---
type: property
interface: ISurfExtrudeFeatureData
member: D2DraftAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
readonly: false
---

# ISurfExtrudeFeatureData.D2DraftAngle

Gets or sets the angle of the draft of this extruded surface in Direction 2.

## Signature

```csharp
System.Double D2DraftAngle {get; set;}
```

## Return Value

Draft angle in Direction 2 (see Remarks)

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

- `ISurfExtrudeFeatureData.D2DraftOutward`
- `ISurfExtrudeFeatureData.D1DraftAngle`
- `ISurfExtrudeFeatureData.D2CapEnd`
