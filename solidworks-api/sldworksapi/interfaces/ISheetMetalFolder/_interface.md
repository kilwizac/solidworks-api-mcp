---
type: interface
interface: ISheetMetalFolder
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# ISheetMetalFolder

Allows access to a sheet metal folder feature in the FeatureManager design tree.

## Remarks

The FeatureManager design tree of a multi-body sheet metal part created in SOLIDWORKS 2013 and later contains a sheet metal folder with multiple sheet metal features. This interface allows access to the sheet metal folder.

## Availability

Listed as new in SOLIDWORKS 2014 SP0 by the release notes.

## Examples

- [Get Sheet Metal Folder Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sheet_Metal_Folder_Feature_Example_VB.htm)
- [Get Sheet Metal Folder Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sheet_Metal_Folder_Feature_Example_VBNET.htm)
- [Get Sheet Metal Folder Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sheet_Metal_Folder_Feature_Example_CSharp.htm)

## Accessors

- `IFeature.GetSpecificFeature2`
- `IFeatureManager.GetSheetMetalFolder`
