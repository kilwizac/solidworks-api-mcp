---
type: interface
interface: IConfiguration
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IConfiguration

Allows you to manage different part or assembly states.

## Remarks

You can hide or suppress features on a part and save that state as a configuration. In an assembly, you can hide or suppress assembly-level features or assembly components and save each state as a configuration.

## Examples

- [Add Derived Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Derived_Configurations_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VBNET.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_CSharp.htm)

## Accessors

- `IAssemblyDoc.AddComponentConfiguration`
- `IConfiguration.GetChildren`
- `IConfiguration.IGetChildren`
- `IConfiguration.GetParent`
- `IConfigurationManager.ActiveConfiguration`
- `IConfigurationManager.AddCADFamilyConfiguration`
- `IConfigurationManager.AddConfiguration`
- `IModelDoc2.AddConfiguration3`
- `IModelDoc2.IAddConfiguration3`
- `IModelDoc2.GetConfigurationByName`
- `IModelDoc2.IGetConfigurationByName`
