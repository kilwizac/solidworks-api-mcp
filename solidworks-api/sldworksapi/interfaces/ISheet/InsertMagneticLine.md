---
type: method
interface: ISheet
member: InsertMagneticLine
returns: MagneticLine
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [drawings]
---

# ISheet.InsertMagneticLine

Inserts a magnetic line at the specified start and end points on this drawing sheet.

## Signature

```csharp
MagneticLine InsertMagneticLine(MathPoint StartPoint, MathPoint EndPoint)
```

## Parameters

- `StartPoint` (MathPoint): IMathPoint
- `EndPoint` (MathPoint): IMathPoint

## Return Value

IMagneticLine

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert Magnetic Line (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Magnetic_Line_Example_CSharp.htm)
- [Insert Magnetic Line (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Magnetic_Line_Example_VBNET.htm)
- [Insert Magnetic Line (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Magnetic_Line_Example_VB.htm)

## See Also

- `ISheet.GetMagneticLines`
- `ISheet.GetMagneticLinesCount`
- `ISheet.IGetMagneticLines`
