---
type: method
interface: IFeatureManager
member: PostIntersect
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IFeatureManager.PostIntersect

Creates an intersect feature.

## Signature

```csharp
Feature PostIntersect(System.Object IntersectionsToExclude, System.Boolean Merge, System.Boolean Consume)
```

## Parameters

- `IntersectionsToExclude` (System.Object): Array of booleans indicating which bodies returned by IFeatureManager::PreIntersect to exclude from this intersect feature
- `Merge` (System.Boolean): True to merge all intersect regions into one body, false to not
- `Consume` (System.Boolean): True to remove input surfaces from the FeatureManager design tree, false to not

## Return Value

IFeature

## Remarks

Before calling this method, you must call IFeatureManager::PreIntersect to obtain the intersect bodies.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Intersect Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Intersect_Feature_Data_Example_VB.htm)
- [Get Intersect Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Intersect_Feature_Data_Example_VBNET.htm)
- [Get Intersect Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Intersect_Feature_Data_Example_CSharp.htm)

## See Also

- `IIntersectFeatureData`
