---
type: method
interface: IExtrudeFeatureData2
member: SetDraftAngle
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IExtrudeFeatureData2.SetDraftAngle

Sets the draft angle of the extrusion in the forward or reverse direction.

## Signature

```csharp
void SetDraftAngle(System.Boolean Forward, System.Double DraftAngle)
```

## Parameters

- `Forward` (System.Boolean): True for forward direction, false for reverse
- `DraftAngle` (System.Double): Draft angle of the extrusion in radians

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IExtrudeFeatureData2.GetDraftAngle`
- `IExtrudeFeatureData2.GetDraftOutward`
- `IExtrudeFeatureData2.GetDraftWhileExtruding`
- `IExtrudeFeatureData2.SetDraftOutward`
- `IExtrudeFeatureData2.SetDraftWhileExtruding`
