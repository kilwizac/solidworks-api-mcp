---
type: method
interface: ILibraryFeatureData
member: GetAllConfigurationNames
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# ILibraryFeatureData.GetAllConfigurationNames

Gets the names of the library feature configurations.

## Signature

```csharp
System.Object GetAllConfigurationNames()
```

## Return Value

Names of the library feature configurations

## Remarks

If the library feature part document is not open or the library feature is not linked to the library feature part, then only the name of the active library feature configuration is returned.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Library Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VB.htm)
- [Get Library Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VBNET.htm)
- [Get Library Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_CSharp.htm)

## See Also

- `ILibraryFeatureData.IGetAllConfigurationNames`
- `ILibraryFeatureData.GetConfigurationCount`
- `ILibraryFeatureData.ConfigurationName`
