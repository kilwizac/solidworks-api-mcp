---
type: method
interface: IExtrudeFeatureData2
member: SetDraftWhileExtruding
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IExtrudeFeatureData2.SetDraftWhileExtruding

Sets whether the feature is drafted while extruding in the forward or reverse direction.

## Signature

```csharp
void SetDraftWhileExtruding(System.Boolean Forward, System.Boolean DraftWhileExtrude)
```

## Parameters

- `Forward` (System.Boolean): True for forward direction, false for reverse
- `DraftWhileExtrude` (System.Boolean): True if the feature is drafted while extruding, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IExtrudeFeatureData2.GetDraftWhileExtruding`
- `IExtrudeFeatureData2.GetDraftAngle`
- `IExtrudeFeatureData2.GetDraftOutward`
- `IExtrudeFeatureData2.SetDraftAngle`
- `IExtrudeFeatureData2.SetDraftOutward`
