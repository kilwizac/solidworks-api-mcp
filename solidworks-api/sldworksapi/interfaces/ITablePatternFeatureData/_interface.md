---
type: interface
interface: ITablePatternFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# ITablePatternFeatureData

Allows access to a table-driven pattern feature.

## Remarks

Read Pattern Features and their Feature Data Objects.

Before calling IFeatureManager::CreateDefinition, you must pre-select the entities needed to create the table-driven pattern feature.

| To select... | Use mark... |
|---|---|
| Seed feature | 4 |
| Coordinate system | 16 |
| Reference point | 32 |
| Seed face | 128 |
| Seed body | 256 |

You must call IFeatureManager::CreateFeature after initializing this feature data object in order to successfully create the table-driven pattern.

See the Table Driven Patterns topic in the SOLIDWORKS Design user-interface help for more information about table-driven patterns.

## Examples

- [Get Points of Repeating Elements in Table-driven Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_CSharp.htm)
- [Get Points of Repeating Elements in Table-driven Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_VBNET.htm)
- [Get Points of Repeating Elements in Table-driven Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_VB.htm)
- [Create Table Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Table_Pattern_Example_CSharp.htm)
- [Example on the help page of ITablePatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ITablePatternFeatureData.html)

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
