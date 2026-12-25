---
type: property
interface: ISurfExtrudeFeatureData
member: D1DraftAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
readonly: false
---

# ISurfExtrudeFeatureData.D1DraftAngle

Gets or sets the angle of the draft of this extruded surface in Direction 1.

## Signature

```csharp
System.Double D1DraftAngle {get; set;}
```

## Return Value

Draft angle in Direction 1 (see Remarks)

## Remarks

This property is only available if ISurfExtrudeFeatureData::D1DraftOn = true.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

See the ISurfExtrudeFeatureData examples.

## See Also

- `ISurfExtrudeFeatureData.D1DraftOutward`
- `ISurfExtrudeFeatureData.BothDirections`
- `ISurfExtrudeFeatureData.D1CapEnd`
- `ISurfExtrudeFeatureData.D2DraftAngle`
