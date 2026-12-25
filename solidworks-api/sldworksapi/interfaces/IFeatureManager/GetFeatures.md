---
type: method
interface: IFeatureManager
member: GetFeatures
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IFeatureManager.GetFeatures

Gets the features in this document.

## Signature

```csharp
System.Object GetFeatures(System.Boolean ToplevelOnly)
```

## Parameters

- `ToplevelOnly` (System.Boolean): True to get only the features at the top level of the FeatureManager design tree, false to get the top-level features and all child features in the FeatureManager design tree

## Return Value

Array of all of the features

## Remarks

If TopLevelOnly is false, then this method gets all of the feature and child features in this document. It does not get features in components.

The features that are returned by this method can be in any order. You should not rely on the order to indicate anything about children or parents. If hierarchy and order information is needed, then use IPartDoc::FirstFeature or IPartDoc::IFirstFeature or IModelDoc2::FirstFeature or IModelDoc2::FirstFeature, IFeature::GetNextFeature or IFeatureIGetNextFeature, IFeature::GetFirstSubFeature or IFeature::IGetFirstSubFeature, and IFeature::GetNextSubFeature or IFeature::IGetNextSubFeature to retrieve your information.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Create Loft Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Loft_Body_Example_VBNET.htm)
- [Create Loft Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Loft_Body_Example_VB.htm)
- [Create Loft Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Loft_Body_Example_CSharp.htm)

## See Also

- `IFeatureManager.IGetFeatures`
- `IFeatureManager.GetFeatureCount`
- `IFeature.GetChildren`
- `IFeature.GetOwnerFeature`
- `IFeature.GetParents`
- `IFeature.IGetChildCount`
- `IFeature.IGetChildren`
- `IFeature.IGetParentCount`
- `IFeature.IGetParents`
- `IComponent2.FirstFeature`
