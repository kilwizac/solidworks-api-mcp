---
type: method
interface: IExtrudeFeatureData2
member: GetDraftOutward
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IExtrudeFeatureData2.GetDraftOutward

Gets whether the extrusion feature is drafted outward in the forward or reverse direction.

## Signature

```csharp
System.Boolean GetDraftOutward(System.Boolean Forward)
```

## Parameters

- `Forward` (System.Boolean): True for forward direction, false for reverse

## Return Value

True if feature is drafted outward, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IExtrudeFeatureData2.GetDraftAngle`
- `IExtrudeFeatureData2.GetDraftWhileExtruding`
- `IExtrudeFeatureData2.SetDraftAngle`
- `IExtrudeFeatureData2.SetDraftOutward`
- `IExtrudeFeatureData2.SetDraftWhileExtruding`
