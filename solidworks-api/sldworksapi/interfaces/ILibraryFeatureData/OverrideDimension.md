---
type: property
interface: ILibraryFeatureData
member: OverrideDimension
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions, features]
readonly: false
---

# ILibraryFeatureData.OverrideDimension

Gets or sets whether to override the existing size dimension values of the library feature.

## Signature

```csharp
System.Boolean OverrideDimension {get; set;}
```

## Return Value

True to override the existing size dimensions values of the library feature, false to not

## Remarks

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Library Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VB.htm)
- [Get Library Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VBNET.htm)
- [Get Library Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_CSharp.htm)

## See Also

- `ILibraryFeatureData.GetDimensions`
- `ILibraryFeatureData.GetDimensionsCount`
- `ILibraryFeatureData.IGetDimensions`
- `ILibraryFeatureData.SetDimension`
- `ILibraryFeatureData.ConfigurationName`
