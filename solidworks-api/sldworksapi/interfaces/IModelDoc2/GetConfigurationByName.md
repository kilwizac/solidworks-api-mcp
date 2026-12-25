---
type: method
interface: IModelDoc2
member: GetConfigurationByName
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetConfigurationByName

Gets the specified configuration.

## Signature

```csharp
System.Object GetConfigurationByName(System.String Name)
```

## Parameters

- `Name` (System.String): Configuration name

## Return Value

Configuration or NULL if the operation fails

## Remarks

If the specified configuration has not been activated, then some data may be unavailable. For example, attempting to traverse assembly components for a configuration that has not been activated results in a NULL root component being returned from IConfiguration::GetRootComponent. However, the IConfiguration object returned is useful for obtaining data that is stored with the IConfiguration object, such as the IConfiguration::AlternateName value. The specified configuration does not have to be activated to obtain this type of stored information.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Add Derived Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Derived_Configurations_Example_VB.htm)
- [Change Configuration Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Configuration_Properties_Example_VB.htm)
- [Get Custom Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_Example_VB.htm)
- [Save Configuration Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Configuration_Data_Example_CSharp.htm)
- [Save Configuration Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Configuration_Data_Example_VBNET.htm)
- [Save Configuration Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Configuration_Data_Example_VB.htm)

## See Also

- `IModelDoc2.AddConfiguration3`
- `IModelDoc2.GetConfigurationCount`
- `IModelDoc2.GetConfigurationNames`
- `IModelDoc2.IGetConfigurationByName`
- `IModelDoc2.IGetConfigurationNames`
- `IModelDoc2.DeleteConfiguration2`
- `IModelDoc2.ShowConfiguration2`
- `IModelDoc2.ConfigurationManager`
- `IConfigurationManager`
- `IConfiguration`
- `IModelDoc2.IAddConfiguration3`
