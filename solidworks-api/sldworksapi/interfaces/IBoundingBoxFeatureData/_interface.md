---
type: interface
interface: IBoundingBoxFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
---

# IBoundingBoxFeatureData

Allows access to a bounding box feature.

## Remarks

Use IModelDoc2::ClearSelection2 to clear the selection made when the bounding box feature is created.

To display or hide the bounding box sketch, call IModelDoc2::SetUserPreferenceToggle to set swUserPreferenceToggle_e.swViewDispGlobalBBox to true or false, respectively.

For more information about the properties of this feature, see SOLIDWORKS web help > Parts and Features > Reference Geometry > Bounding Boxes > Bounding Box PropertyManager.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create Bounding Box (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bounding_Box_Example_VB.htm)
- [Create Bounding Box (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Bounding_Box_Example_CSharp.htm)

## See Also

- `IModelDocExtension.GetSphericalBoxDiameter`

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
