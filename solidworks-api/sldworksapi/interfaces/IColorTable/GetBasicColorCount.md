---
type: method
interface: IColorTable
member: GetBasicColorCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IColorTable.GetBasicColorCount

Gets the number of basic colors defined in the color table.

## Signature

```csharp
System.Int32 GetBasicColorCount()
```

## Return Value

Number of basic colors

## Remarks

Call this method before calling IColorTable::IGetBasicColors to determine the size of the array for that method.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IColorTable.IGetBasicColors`
- `IColorTable.GetBasicColors`
- `IColorTable.GetCount`
- `IColorTable.GetCustomColorCount`
- `IColorTable.GetStandardCount`
