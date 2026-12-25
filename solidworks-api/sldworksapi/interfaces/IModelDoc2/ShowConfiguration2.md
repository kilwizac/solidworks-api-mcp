---
type: method
interface: IModelDoc2
member: ShowConfiguration2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.ShowConfiguration2

Shows the named configuration by switching to that configuration and making it the active configuration.

## Signature

```csharp
System.Boolean ShowConfiguration2(System.String ConfigurationName)
```

## Parameters

- `ConfigurationName` (System.String): Name of the configuration to display

## Return Value

True if the configuration is activated successfully, false if not

## Remarks

Configurations allow you to save certain display characteristics with each of the assembly components. This method allows you to retrieve a previously saved configuration.

If you made changes to the model and the configuration to which you are switching needs to be updated to reflect those changes, then you must rebuild the model using IModelDoc2::EditRebuild3. Otherwise, the FeatureManager design tree will show the model as needing to be rebuilt.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Custom Property Values on Cut List Folders (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Property_Values_On_Cut_List_Folders_Example_VB.htm)
- [Iterate Through All Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Iterate_Through_All_Configurations_Example_VB.htm)
- [Rebuild All Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_All_Configurations_Example_VB.htm)
- [Work With Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Work_with_Configurations_Example_VB.htm)
- [Save Configuration Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Configuration_Data_Example_CSharp.htm)
- [Save Configuration Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Configuration_Data_Example_VBNET.htm)
- [Save Configuration Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Configuration_Data_Example_VB.htm)

## See Also

- `IModelDoc2.EditConfiguration3`
- `IModelDoc2.AddConfiguration3`
- `IConfigurationManager.AddConfiguration`
