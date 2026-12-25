---
type: interface
interface: IFlatPatternFolder
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# IFlatPatternFolder

Allows access to the flat-pattern folder in the FeatureManager design tree.

## Remarks

The FeatureManager design tree of a multi-body sheet metal part created in SOLIDWORKS 2013 and later contains a flat-pattern folder with multiple flat-pattern features. This interface allows access to the flat-pattern folder.

## Availability

Listed as new in SOLIDWORKS 2014 SP0 by the release notes.

## Examples

- [Get Flat-Pattern Folder Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Flat_Pattern_Folder_Feature_Example_VB.htm)
- [Get Flat-Pattern Folder Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Flat_Pattern_Folder_Feature_Example_VBNET.htm)
- [Get Flat-Pattern Folder Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Flat_Pattern_Folder_Feature_Example_CSharp.htm)

## Accessors

- `IFeature.GetSpecificFeature2`
- `IFeatureManager.GetFlatPatternFolder`
