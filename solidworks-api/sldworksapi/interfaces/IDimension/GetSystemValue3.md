---
type: method
interface: IDimension
member: GetSystemValue3
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, documents]
---

# IDimension.GetSystemValue3

Gets the value of the current dimension in system units in the named configuration.

## Signature

```csharp
System.Object GetSystemValue3(System.Int32 WhichConfigurations, System.Object Config_names)
```

## Parameters

- `WhichConfigurations` (System.Int32): Configurations to get this value from as defined by swInConfigurationOpts_e (see Remarks)
- `Config_names` (System.Object): Names of the configurations (see Remarks)

## Return Value

Array of doubles of the dimension values in system units

## Remarks

The Config_names argument is only used if WhichConfigurations is set to swSpecifyConfiguration.

In OLE, Config_names can be either a BSTR array or a single BSTR.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Change Dimensions of Gear Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Dimensions_of_Gear_Mate_Example_VB.htm)
- [Edit Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Example_VB.htm)
- [Get Dimension of Distance Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_of_Distance_Mate_Example_VB.htm)
- [Get Dimension Values in All Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Values_in_All_Configurations_Example_VB.htm)
- [Get Mate Definition (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Definition_Example_VB.htm)
- [Modify Plane By Changing System Value (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Plane_by_Changing_System_Value_Example_VB.htm)
- [Get Depth of Extrusion (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Depth_of_Extrusion_Example_VB.htm)
- [Get Depth of Extrusion (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Depth_of_Extrusion_Example_VBNET.htm)
- [Get Depth of Extrusion (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Depth_of_Extrusion_Example_CSharp.htm)

## See Also

- `IDimension.IGetSystemValue3`
- `IDimension.ISetSystemValue3`
- `IDimension.SetSystemValue3`
- `IDimension.SetUserValueIn2`
- `IDimension.ISetUserValueIn3`
- `IDimension.GetUserValueIn`
- `IDimension.IGetUserValueIn2`
- `IDimension.GetValue3`
- `IDimension.IGetValue3`
- `IDimension.ISetValue3`
- `IDimension.SetValue3`
