---
type: method
interface: IFeatureManager
member: InsertMirrorFeature2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
---

# IFeatureManager.InsertMirrorFeature2

Mirrors selected features, faces, bodies, and structure systems about a selected plane or planar face.

## Signature

```csharp
Feature InsertMirrorFeature2(System.Boolean BMirrorBody, System.Boolean BGeometryPattern, System.Boolean BMerge, System.Boolean BKnit, System.Int32 ScopeOptions)
```

## Parameters

- `BMirrorBody` (System.Boolean): True to mirror solid bodies; false to mirror a feature or face
- `BGeometryPattern` (System.Boolean): True to mirror only the feature geometry, false to solve the entire feature; applies to mirroring features only
- `BMerge` (System.Boolean): True to merge any mirrored solid bodies, false to not; applies to mirroring solid bodies only
- `BKnit` (System.Boolean): True to knit surfaces, false to not; applies to mirroring surfaces only
- `ScopeOptions` (System.Int32): Feature scope as defined by swFeatureScope_e

## Return Value

Feature

## Remarks

This method attempts to create the mirror feature without displaying a dialog box to get information from the user. It relies on preselected and marked entities and arguments.

Structure systems 134217728

| Any of these entities to be mirrored... | Must be preselected and marked with a value of... |
|---|---|
| Features | 1 |
| Faces | 128 |
| Bodies | 256 |
| Structure systems | 134217728 |
| Planes or planar faces | 2 |

For information on selecting and marking entities, see IModelDocExtension::SelectByID2.

## Availability

SOLIDWORKS 2008 SP0 and later

## Examples

- [IMirrorSolidFeatureData::StructureSystemToPatternArray](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorSolidFeatureData~StructureSystemToPatternArray.html)
- [Get Mirror Pattern Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Pattern_Feature_Data_Example_CSharp.htm)
- [Get Mirror Pattern Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Pattern_Feature_Data_Example_VBNET.htm)
- [Get Mirror Pattern Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Feature_Data_Example_VB.htm)

## See Also

- `IMirrorPatternFeatureData`
