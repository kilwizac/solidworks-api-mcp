---
type: method
interface: ILibraryFeatureData
member: GetDimensions
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions, features]
---

# ILibraryFeatureData.GetDimensions

Gets the names and values of the specified type of dimension for this library feature.

## Signature

```csharp
System.Object GetDimensions(System.Int32 Type, out System.Object DimName)
```

## Parameters

- `Type` (System.Int32): Type of dimension as defined in swLibFeatDimensionType_e
- `DimName` (System.Object): Array of the dimension names

## Return Value

Array of the values of the dimensions

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Library Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VB.htm)
- [Get Library Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VBNET.htm)
- [Get Library Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_CSharp.htm)

## See Also

- `ILibraryFeatureData.IGetDimensions`
- `ILibraryFeatureData.GetDimensionsCount`
- `ILibraryFeatureData.OverrideDimension`
