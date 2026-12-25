---
type: method
interface: IColorTable
member: IGetBasicColors
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IColorTable.IGetBasicColors

Gets the basic colors in the color table.

## Signature

```csharp
System.Int32 IGetBasicColors(System.Int32 ColorCount)
```

## Parameters

- `ColorCount` (System.Int32): Number of basic colors

## Return Value

- in-process, unmanaged C++: Pointer to an array of basic colors of size ColorCount

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IColorTable::GetBasicColorCount to determine the size of the array.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IColorTable.GetBasicColors`
- `IColorTable.IGetCustomColors`
