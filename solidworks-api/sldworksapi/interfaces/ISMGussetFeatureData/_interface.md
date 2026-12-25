---
type: interface
interface: ISMGussetFeatureData
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# ISMGussetFeatureData

Allows access to a sheet metal gusset feature.

## Remarks

To create a sheet metal gusset feature:
1. Call IFeatureManager::CreateDefinition to instantiate this feature data object.
2. Pre-select faces, lines, edges, vertices, or points as follows:
   | To... | Call IModelDocExtension::SelectByID2 to select... |
   |---|---|
   | Specify the legs of the gusset feature | Two flat faces of a bend. or -; Two flat faces adjacent to a cylindrical bend face. or -; One cylindrical bend face. or -; One flat face and one non-planar face adjacent to a toroidal bend. or -; One toroidal bend face. |
   | Optionally orient the gusset section plane | One linear edge or sketch segment that is perpendicular to the gusset section plane. If you do not pre-select either entity, then the bend line adjacent to the gusset legs is used as the reference. |
   | Optionally position the gusset section plane | One vertex, sketch point, or reference point. If you do not pre-select any of these entities, then you must set ISMGussetFeatureData::UseOffset to true and specify ISMGussetFeatureData::OffsetDistance to define the reference point. For insertion of the first gusset, the assumed reference point is on the end of the sheet metal bend. For second and subsequent gusset insertions, the assumed reference point is on the edge of the gusset last inserted. |
3. Specify ISMGussetFeatureData::ProfileDimensionScheme and modify other properties on this feature data object as follows:
   | If ISMGussetFeatureData::ProfileDimensionScheme=; swSheetMetalGussetProfileDimType_e. swSheetMetalGussetProfileDimType_ProfileDimensions, to dimension the gusset profile using... | Specify ISMGussetFeatureData::... |
   |---|---|
   | Both legs of the gusset | ProfileLengthDim for d1 leg; ProfileHeightDim for d2 leg; UseAngleDimForProfile = false; FlipDimSides = true to swap d1 and d2 legs during dimensioning |
   | d1 leg and the angle it forms with the gusset | ProfileLengthDim for d1 leg; ProfileAngleDim of angle formed by gusset intersecting d1 leg; UseAngleDimForProfile = true; FlipDimSides = true to swap d1 and d2 legs during dimensioning |
   | d2 leg and the angle it forms with the gusset | ProfileHeightDim for d2 leg; ProfileAngleDim of angle formed by gusset intersecting d2 leg; UseAngleDimForProfile = true; FlipDimSides = true to swap d1 and d2 legs during dimensioning |
4. Call IFeatureManager::CreateFeature.

For more information, see the SOLIDWORKS Design user-interface help > Sheet Metal > Using Sheet Metal Tools > Adding Sheet Metal Gussets > Sheet Metal Gusset PropertyManager topic.

## Availability

Listed as new in SOLIDWORKS 2014 SP0 by the release notes.

## Examples

- [Create Sheet Metal Gusset (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Sheet_Metal_Gusset_Example_VBNET.htm)
- [Create Sheet Metal Gusset (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Sheet_Metal_Gusset_Example_CSharp.htm)
- [Example on the help page of ISMGussetFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISMGussetFeatureData.html)

## See Also

- `IFeatureManager.InsertSheetMetalGussetFeature`
- `IFeatureManager.InsertSheetMetalGussetFeature2`

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
