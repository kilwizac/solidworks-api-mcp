---
type: property
interface: ISimpleHoleFeatureData2
member: TranslateSurface
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features]
readonly: false
---

# ISimpleHoleFeatureData2.TranslateSurface

Gets or sets whether to translate the surface of this simple hole.

## Signature

```csharp
System.Boolean TranslateSurface {get; set;}
```

## Return Value

True to translate the surface of this simple hole, false to not

## Remarks

To use a true offset, this property should be false.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISimpleHoleFeatureData2.SurfaceOffset`
- `ISimpleHoleFeatureData2.ReverseOffset`
