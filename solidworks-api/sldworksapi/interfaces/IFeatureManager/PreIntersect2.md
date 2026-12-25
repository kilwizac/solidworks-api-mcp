---
type: method
interface: IFeatureManager
member: PreIntersect2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
---

# IFeatureManager.PreIntersect2

Prepares an intersect feature.

## Signature

```csharp
System.Object PreIntersect2(System.Boolean CapPlanar, System.Int32 RegionType)
```

## Parameters

- `CapPlanar` (System.Boolean): True to cap the flat openings of surfaces to define closed volumes, false to not
- `RegionType` (System.Int32):

  Type of regions to create:
  - 0 = Intersecting regions
  - 1 = Internal regions
  - 2 = Intersecting and internal regions

## Return Value

Array of intersecting bodies

## Remarks

Before calling this method, you must select the intersecting surfaces, solids, or planes that make up the intersect feature.

After calling this method, call IFeatureManager::PostIntersect to create the intersect feature.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Create Intersect Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Intersect_Feature_Example_CSharp.htm)
- [Create Intersect Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Intersect_Feature_Example_VBNET.htm)
- [Create Intersect Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Intersect_Feature_Example_VB.htm)

## See Also

- `IIntersectFeatureData`
