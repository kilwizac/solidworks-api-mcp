---
type: property
interface: ILibraryFeatureData
member: ConfigurationName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# ILibraryFeatureData.ConfigurationName

Gets or sets the name of the active library feature configuration.

## Signature

```csharp
System.String ConfigurationName {get; set;}
```

## Return Value

Name of active library feature configuration

## Remarks

If the size dimensions are overridden, then the get version of this property returns an empty string.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Library Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VB.htm)
- [Get Library Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VBNET.htm)
- [Get Library Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_CSharp.htm)

## See Also

- `ILibraryFeatureData.GetAllConfigurationNames`
- `ILibraryFeatureData.GetConfigurationCount`
- `ILibraryFeatureData.IGetAllConfigurationNames`
- `ILibraryFeatureData.OverrideDimension`
- `ILibraryFeatureData.GetDimensions`
- `ILibraryFeatureData.GetDimensionsCount`
- `ILibraryFeatureData.IGetDimensions`
- `ILibraryFeatureData.SetDimension`
