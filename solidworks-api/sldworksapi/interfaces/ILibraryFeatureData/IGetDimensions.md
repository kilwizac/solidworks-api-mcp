---
type: method
interface: ILibraryFeatureData
member: IGetDimensions
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions, features]
---

# ILibraryFeatureData.IGetDimensions

Gets the names and values of the specified type of dimension for this library feature.

## Signature

```csharp
System.Double IGetDimensions(System.Int32 Type, System.Int32 Count, out System.String DimName)
```

## Parameters

- `Type` (System.Int32): Type of dimension as defined in swLibraryFeatDimensionType_e
- `Count` (System.Int32): Number of dimensions
- `DimName` (System.String):

  - in-process, unmanaged C++: Pointer to an array of dimension names

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

- in-process, unmanaged C++: Pointer to an array of dimension values

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ILibraryFeatureData::GetDimensionsCount to determine the size of the array.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ILibraryFeatureData.GetDimensions`
- `ILibraryFeatureData.OverrideDimension`
