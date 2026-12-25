---
type: method
interface: IExtrudeFeatureData2
member: GetDraftAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IExtrudeFeatureData2.GetDraftAngle

Gets the draft angle of the extrusion in the forward or reverse direction.

## Signature

```csharp
System.Double GetDraftAngle(System.Boolean Forward)
```

## Parameters

- `Forward` (System.Boolean): True for forward direction, false for reverse

## Return Value

Draft angle of the extrusion in radians

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IExtrudeFeatureData2.GetDraftOutward`
- `IExtrudeFeatureData2.GetDraftWhileExtruding`
- `IExtrudeFeatureData2.SetDraftAngle`
- `IExtrudeFeatureData2.SetDraftOutward`
- `IExtrudeFeatureData2.SetDraftWhileExtruding`
