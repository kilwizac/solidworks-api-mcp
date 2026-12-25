---
type: property
interface: ITablePatternFeatureData
member: PointArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
readonly: false
---

# ITablePatternFeatureData.PointArray

Gets or sets the array of points that describe the x,y, and z locations of the repeating elements in the table-driven pattern feature.

## Signature

```csharp
System.Object PointArray {get; set;}
```

## Return Value

Array of doubles that describe the x, y, and z locations of the repeating elements in the table-driven pattern

## Remarks

The points returned are based on the table-driven pattern's coordinate system.

The array of doubles describe the x, y, and z locations of the repeating elements in the table-driven pattern. The size of the array is the number of repeating elements * 3:

[ point1x, point1y, point1z, point2x, point2y, point2z,... ]

Use ITablePatternFeatureData:: GetPointCount to get the number of points in the array.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001 SP0 and later

## Examples

- [ITablePatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ITablePatternFeatureData.html)
- [Get Points of Repeating Elements in Table-driven Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_CSharp.htm)
- [Get Points of Repeating Elements in Table-driven Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_VBNET.htm)
- [Get Points of Repeating Elements in Table-driven Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_VB.htm)

## See Also

- `ITablePatternFeatureData.IGetPointArray`
- `ITablePatternFeatureData.ISetPointArray`
