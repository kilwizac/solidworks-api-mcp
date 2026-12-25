---
type: method
interface: IFeatureManager
member: CutListFolderLocation
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features]
---

# IFeatureManager.CutListFolderLocation

Gets the parent folder of the specified solid body / cut list item / body folder.

## Signature

```csharp
System.Object CutListFolderLocation(System.Object QueryObj)
```

## Parameters

- `QueryObj` (System.Object): Solid Body / cut list item / body folder / sub-weldment folder feature

## Return Value

Parent folder feature of QueryObj; null if QueryObj is not a Solid Body / cut list / body folder / sub-weldment folder

## Remarks

This method only works for:
- Solid Bodies / cut list items
- Feature / body folders
- Sub-weldment folders

Use IFeatureManager::FeatureFolderLocation to locate other FeatureManager design tree objects.

## Availability

SOLIDWORKS 2025 SP2 and later

## Examples

- [IModelDocExtension::ReorderFeature2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IModelDocExtension~ReorderFeature2.html)

## See Also

- `IModelDocExtension.ReorderFeature2`
