---
type: method
interface: ITablePatternFeatureData
member: ISetPointArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
---

# ITablePatternFeatureData.ISetPointArray

Sets the points that describe the x, y, and z locations of the repeating elements in the table-driven pattern feature.

## Signature

```csharp
void ISetPointArray(System.Int32 FeatCount, ref System.Double ArrayDataIn)
```

## Parameters

- `FeatCount` (System.Int32): Number of seed features for the table-driven pattern feature
- `ArrayDataIn` (System.Double):

  - in-process, unmanaged C++: Pointer to an array of points that describe the x, y, and z locations of the repeating elements in the table-driven pattern

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

The array of doubles, which describe the x, y, and z locations, is the number of repeating elements * 3:

[ point1x, point1y, point1z, point2x, point2y, point2z,... ]

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ITablePatternFeatureData.IGetPointArray`
- `ITablePatternFeatureData.PointArray`
- `ITablePatternFeatureData.GetPointCount`
