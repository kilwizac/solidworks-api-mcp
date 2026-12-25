---
type: method
interface: IFeatureManager
member: PreIntersect
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2015 SP0
categories: [features]
---

# IFeatureManager.PreIntersect

Obsolete. Superseded by IFeatureManager::PreIntersect2.

## Signature

```csharp
System.Object PreIntersect(System.Boolean CapPlanar)
```

## Parameters

- `CapPlanar` (System.Boolean): True to cap the flat openings of surfaces to define closed volumes, false to not

## Return Value

Array of intersect bodies

## Remarks

Before calling this method, you must select the intersecting surfaces, solids, or planes that make up the intersect feature.

After calling this method, call IFeatureManager::PostIntersect to create the intersect feature.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Intersect Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Intersect_Feature_Data_Example_VB.htm)
- [Get Intersect Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Intersect_Feature_Data_Example_VBNET.htm)
- [Get Intersect Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Intersect_Feature_Data_Example_CSharp.htm)

## See Also

- `IIntersectFeatureData`
