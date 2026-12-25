---
type: method
interface: IColorTable
member: GetCustomColorCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IColorTable.GetCustomColorCount

Gets the number of custom colors in the color table.

## Signature

```csharp
System.Int32 GetCustomColorCount()
```

## Return Value

Number of custom colors

## Remarks

Call this method before calling IColorTable::IGetCustomColors to determine the size of the array for that method.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IColorTable.GetBasicColorCount`
- `IColorTable.GetCount`
- `IColorTable.GetCustomColors`
- `IColorTable.GetStandardCount`
