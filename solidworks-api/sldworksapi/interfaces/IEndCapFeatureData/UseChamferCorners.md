---
type: property
interface: IEndCapFeatureData
member: UseChamferCorners
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IEndCapFeatureData.UseChamferCorners

Gets or sets whether to chamfer the corners of this end-cap feature.

## Signature

```csharp
System.Boolean UseChamferCorners {get; set;}
```

## Return Value

True to chamfer corners, false to fillet corners

## Remarks

This property is valid only if IEndCapFeatureData::UseCornerTreatment is true.

Call IEndCapFeatureData::ChamferDistance to set the chamfer distance or fillet radius of the end cap corner.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

See the IEndCapFeatureData examples.
