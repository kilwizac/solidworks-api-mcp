---
type: method
interface: IModelDoc2
member: InsertCurveFileEnd
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# IModelDoc2.InsertCurveFileEnd

Creates a curve.

## Signature

```csharp
System.Boolean InsertCurveFileEnd()
```

## Return Value

True if curve is created successfully, false if not

## Remarks

This method:
- is the last method called to create a curve.
- and IModelDoc2::InsertCurveFileBegin must enclose all of the calls to IModelDoc2::InsertCurveFilePoint.

See the examples.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Insert Free Point Curve Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Free_Point_Curve_Feature_Example_CSharp.htm)
- [Insert Free Point Curve Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Free_Point_Curve_Feature_Example_VBNET.htm)
- [Insert Free Point Curve Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Free_Point_Curve_Feature_Example_VB.htm)

## See Also

- `IModelDoc2.InsertCurveFile`
