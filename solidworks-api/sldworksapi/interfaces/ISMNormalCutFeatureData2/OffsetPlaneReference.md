---
type: property
interface: ISMNormalCutFeatureData2
member: OffsetPlaneReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ISMNormalCutFeatureData2.OffsetPlaneReference

Gets or sets the offset plane reference for the Normal Cut.

## Signature

```csharp
System.Object OffsetPlaneReference {get; set;}
```

## Return Value

Reference plane or top or bottom face of the sheet metal body

## Remarks

This property is valid only if ISMNormalCutFeatureData2::NormalCutParameters is set to swNormalCutParameters_e.swNormalCutOffsetPlane.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
