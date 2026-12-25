---
type: method
interface: ILibraryFeatureData
member: GetDimensionsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions, features]
---

# ILibraryFeatureData.GetDimensionsCount

Gets the number of dimensions of the specified type for this library feature.

## Signature

```csharp
System.Int32 GetDimensionsCount(System.Int32 Type)
```

## Parameters

- `Type` (System.Int32): Type of dimension as defined in swLibraryFeatDimensionType_e

## Return Value

Number of dimensions

## Remarks

Call this method before calling ILibraryFeatureData::IGetDimensions to determine the size of the size of the array.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Library Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VB.htm)
- [Get Library Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VBNET.htm)
- [Get Library Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_CSharp.htm)

## See Also

- `ILibraryFeatureData.GetDimensions`
- `ILibraryFeatureData.OverrideDimension`
