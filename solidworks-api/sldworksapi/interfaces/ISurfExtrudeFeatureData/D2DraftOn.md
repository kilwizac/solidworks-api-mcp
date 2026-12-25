---
type: property
interface: ISurfExtrudeFeatureData
member: D2DraftOn
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
readonly: false
---

# ISurfExtrudeFeatureData.D2DraftOn

Gets or sets whether to draft the extruded surface in Direction 2.

## Signature

```csharp
System.Boolean D2DraftOn {get; set;}
```

## Return Value

True to draft the extruded surface in Direction 2, false to not (see Remarks)

## Remarks

This property is only available if ISurfExtrudeFeatureData::BothDirections = true.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2017 SP0 and later

## Examples

- [ISurfExtrudeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISurfExtrudeFeatureData.html)

## See Also

- `ISurfExtrudeFeatureData.D2DraftAngle`
- `ISurfExtrudeFeatureData.D2DraftOutward`
- `ISurfExtrudeFeatureData.D2CapEnd`
- `ISurfExtrudeFeatureData.D1DraftOn`
