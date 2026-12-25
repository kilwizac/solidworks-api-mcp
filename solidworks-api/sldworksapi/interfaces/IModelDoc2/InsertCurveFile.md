---
type: method
interface: IModelDoc2
member: InsertCurveFile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# IModelDoc2.InsertCurveFile

Creates a curve.

## Signature

```csharp
System.Boolean InsertCurveFile(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path and file name containing the point data

## Return Value

True if the curve is created successfully, false if not

## Remarks

The curve goes through the points in the specified file.The points in the specified input file can have the X, Y, Z values separated by commas, spaces, or tabs. There should be one point per line.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.InsertCurveFileBegin`
- `IModelDoc2.InsertCurveFileEnd`
- `IModelDoc2.InsertCurveFilePoint`
