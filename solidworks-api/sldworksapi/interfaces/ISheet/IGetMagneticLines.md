---
type: method
interface: ISheet
member: IGetMagneticLines
returns: MagneticLine
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [drawings]
---

# ISheet.IGetMagneticLines

Gets the magnetic lines on this drawing sheet.

## Signature

```csharp
MagneticLine IGetMagneticLines(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of magnetic lines returned by this method

## Return Value

- In-process, unmanaged C++: Array of IMagneticLines

VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [ISheet::GetMagneticLinesCount](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISheet~GetMagneticLinesCount.html)

## See Also

- `ISheet.GetMagneticLines`
- `ISheet.InsertMagneticLine`
