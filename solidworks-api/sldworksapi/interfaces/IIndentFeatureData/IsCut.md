---
type: property
interface: IIndentFeatureData
member: IsCut
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IIndentFeatureData.IsCut

Gets or sets whether to remove the intersection area of the target body.

## Signature

```csharp
System.Boolean IsCut {get; set;}
```

## Return Value

True to remove the intersection area of the target body, false to not

## Remarks

If this property is set to true, then there is no thickness, but clearance is applied.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0
