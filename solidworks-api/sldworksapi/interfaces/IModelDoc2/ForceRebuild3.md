---
type: method
interface: IModelDoc2
member: ForceRebuild3
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.ForceRebuild3

Forces a rebuild of all features in the active configuration in the model.

## Signature

```csharp
System.Boolean ForceRebuild3(System.Boolean TopOnly)
```

## Parameters

- `TopOnly` (System.Boolean): True rebuilds the top-level assembly only; false rebuilds the top-level assembly and all subassemblies

## Return Value

True if all features in the active configuration at the specified assembly level in the model are rebuilt, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Force Rebuild (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Force_Rebuild_Example_VB.htm)
- [Iterate Through All Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Iterate_Through_All_Configurations_Example_VB.htm)
- [Rebuild All Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_All_Configurations_Example_VB.htm)
- [Rebuild Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_Example_VB.htm)
- [Set Dimensions to Mid-Tolerance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Dimensions_to_Mid-Tolerance_Example_VB.htm)
- [Use Safe Entity (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_Safe_Entity_Example_VB.htm)
- [Get and Set Sensor (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_CSharp.htm)
- [Get and Set Sensor (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_VBNET.htm)
- [Get and Set Sensor (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_VB.htm)

## See Also

- `IModelDoc2.EditRebuild3`
- `IModelDocExtension.NeedsRebuild2`
- `IModelDoc2.Rebuild`
- `IModelDoc2.ShowFeatureErrorDialog`
- `IConfiguration.AddRebuildSaveMark`
- `IConfiguration.NeedsRebuild`
- `IModelDocExtension.EditRebuildAll`
- `IModelDocExtension.ForceRebuildAll`
