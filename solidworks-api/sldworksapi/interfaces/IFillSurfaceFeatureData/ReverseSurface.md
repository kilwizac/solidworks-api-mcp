---
type: property
interface: IFillSurfaceFeatureData
member: ReverseSurface
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IFillSurfaceFeatureData.ReverseSurface

Gets or sets direction of the surface patch.

## Signature

```csharp
System.Boolean ReverseSurface {get; set;}
```

## Return Value

True reverses the direction of the surface patch, false does not

## Remarks

This property is dynamic and is only available when:
- All boundary curves are coplanar
- No constraint points exist
- No interior constraints
- Fill surface is nonplanar

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
