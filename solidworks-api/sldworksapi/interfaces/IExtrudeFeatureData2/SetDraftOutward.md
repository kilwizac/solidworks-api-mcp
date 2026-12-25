---
type: method
interface: IExtrudeFeatureData2
member: SetDraftOutward
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IExtrudeFeatureData2.SetDraftOutward

Sets whether the extrusion feature should draft outward in the forward or reverse direction.

## Signature

```csharp
void SetDraftOutward(System.Boolean Forward, System.Boolean DraftOutward)
```

## Parameters

- `Forward` (System.Boolean): True for forward direction, false for reverse
- `DraftOutward` (System.Boolean): True if feature is drafted outward, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IExtrudeFeatureData2.SetDraftAngle`
- `IExtrudeFeatureData2.SetDraftWhileExtruding`
- `IExtrudeFeatureData2.GetDraftAngle`
- `IExtrudeFeatureData2.GetDraftOutward`
- `IExtrudeFeatureData2.GetDraftWhileExtruding`
