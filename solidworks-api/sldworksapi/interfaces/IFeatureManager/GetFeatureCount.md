---
type: method
interface: IFeatureManager
member: GetFeatureCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IFeatureManager.GetFeatureCount

Gets the number of features in this document.

## Signature

```csharp
System.Int32 GetFeatureCount(System.Boolean ToplevelOnly)
```

## Parameters

- `ToplevelOnly` (System.Boolean): True to get only the number of features at the top level of the FeatureManager design tree, false to get the number of top-level features and all child features in the FeatureManager design tree

## Return Value

Number of features

## Remarks

Call this method before calling IFeatureManager::IGetFeatures to determine the size of the array to pass into that method.

If TopLevelOnly is false, then this method counts all of the feature and child features in this document. It does not count features in components.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Create Loft Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Loft_Body_Example_VBNET.htm)
- [Create Loft Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Loft_Body_Example_VB.htm)
- [Create Loft Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Loft_Body_Example_CSharp.htm)

## See Also

- `IFeatureManager.GetFeatures`
- `IFeature.GetChildren`
- `IFeature.GetFirstSubFeature`
- `IFeature.GetNextFeature`
- `IFeature.GetNextSubFeature`
- `IFeature.GetOwnerFeature`
- `IFeature.GetParents`
- `IFeature.IGetChildCount`
- `IFeature.IGetChildren`
- `IFeature.IGetFirstSubFeature`
- `IFeature.IGetNextFeature`
- `IFeature.IGetNextSubFeature`
- `IFeature.IGetParentCount`
- `IFeature.IGetParents`
- `IModelDoc2.FirstFeature`
- `IModelDoc2.GetFeatureCount`
- `IPartDoc.FirstFeature`
- `IComponent2.FirstFeature`
- `IModelDoc2.IFirstFeature`
- `IPartDoc.IFirstFeature`
