---
type: property
interface: IEndCapFeatureData
member: ChamferDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IEndCapFeatureData.ChamferDistance

Gets or sets the chamfer distance or fillet radius of the corner of this end-cap feature.

## Signature

```csharp
System.Double ChamferDistance {get; set;}
```

## Return Value

Chamfer distance if IEndCapFeatureData::UseChamferCorners is true; fillet radius if IEndCapFeatureData::UseChamferCorners is false

## Remarks

This property is valid only if IEndCapFeatureData::UseCornerTreatment is true.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

See the IEndCapFeatureData examples.
