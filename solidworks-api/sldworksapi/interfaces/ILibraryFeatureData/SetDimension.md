---
type: method
interface: ILibraryFeatureData
member: SetDimension
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions, features]
---

# ILibraryFeatureData.SetDimension

Sets a dimension's type, name, and value for the library feature.

## Signature

```csharp
System.Boolean SetDimension(System.Int32 Type, System.String DimName, System.Double DimVal)
```

## Parameters

- `Type` (System.Int32): Type of dimension as defined in swLibFeatDimensionType_e
- `DimName` (System.String): Name of dimension
- `DimVal` (System.Double): Name of dimension

## Return Value

True is the dimension is set, false if not

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ILibraryFeatureData.GetDimensions`
- `ILibraryFeatureData.GetDimensionsCount`
- `ILibraryFeatureData.IGetDimensions`
