---
type: method
interface: IFeatureManager
member: GetCornerManagementFolders
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# IFeatureManager.GetCornerManagementFolders

Gets the structure system corner management folders.

## Signature

```csharp
System.Object GetCornerManagementFolders()
```

## Return Value

Array of IFeatures

## Remarks

The features returned are ICornerManagementFolders. Use IFeature::GetSpecificFeature2 after calling this method to get the ICornerManagementFolders.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
