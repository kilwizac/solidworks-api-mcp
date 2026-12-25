---
type: property
interface: IFreePointCurveFeatureData
member: PointArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IFreePointCurveFeatureData.PointArray

Gets or sets the list of X, Y, Z coordinates for the points for this free-point curve.

## Signature

```csharp
System.Object PointArray {get; set;}
```

## Return Value

Array of doubles containing 3 * points (see Remarks)

## Remarks

The ArrayDataIn argument is an array of doubles containing 3 * points:

[ x1, y1, z1, x2, y2, z2,... ]

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Insert Free Point Curve Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Free_Point_Curve_Feature_Example_CSharp.htm)
- [Insert Free Point Curve Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Free_Point_Curve_Feature_Example_VBNET.htm)
- [Insert Free Point Curve Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Free_Point_Curve_Feature_Example_VB.htm)
