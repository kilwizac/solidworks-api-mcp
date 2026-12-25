---
type: method
interface: ISheet
member: GetMagneticLines
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [drawings]
---

# ISheet.GetMagneticLines

Gets the magnetic lines on this drawing sheet.

## Signature

```csharp
System.Object GetMagneticLines()
```

## Return Value

Array of IMagneticLines

## Remarks

Call ISheet::GetMagneticLinesCount to get the number of magnetic lines returned by this method.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `ISheet.IGetMagneticLines`
- `ISheet.InsertMagneticLine`
