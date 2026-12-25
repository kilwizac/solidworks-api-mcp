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

SOLIDWORKS 2005 SP0 and later

## Examples

- [IEndCapFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IEndCapFeatureData.html)
