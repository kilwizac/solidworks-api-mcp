---
type: method
interface: IModelDoc2
member: InsertCurveFilePoint
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# IModelDoc2.InsertCurveFilePoint

Creates a point for a curve.

## Signature

```csharp
System.Boolean InsertCurveFilePoint(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): X value for the point
- `Y` (System.Double): Y value for the point
- `Z` (System.Double): Z value for the point

## Return Value

True if this call is successful, false if not

## Remarks

This method:
- sets a point for a curve.
- is called multiple times after IModelDoc2::InsertCurveFileBegin and before IModelDoc2::InsertCurveFileEnd.

See the examples.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Insert Free Point Curve Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Free_Point_Curve_Feature_Example_CSharp.htm)
- [Insert Free Point Curve Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Free_Point_Curve_Feature_Example_VBNET.htm)
- [Insert Free Point Curve Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Free_Point_Curve_Feature_Example_VB.htm)

## See Also

- `IModelDoc2.InsertCurveFile`
