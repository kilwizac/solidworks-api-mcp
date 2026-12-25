---
type: method
interface: IFeatureManager
member: FeatureFolderLocation
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IFeatureManager.FeatureFolderLocation

Gets the folder feature for the specified feature.

## Signature

```csharp
Feature FeatureFolderLocation(Feature Feature)
```

## Parameters

- `Feature` (Feature): IFeature whose folder to get

## Return Value

IFeature folder

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Move Assembly Components to New Folder (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Assembly_Components_to_New_Folder_Example_VB.htm)
- [Move Assembly Components to New Folder (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Assembly_Components_to_New_Folder_Example_VBNET.htm)
- [Move Assembly Components to New Folder (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Assembly_Components_to_New_Folder_Example_CSharp.htm)

## See Also

- `IFeatureManager.CutListFolderLocation`
