---
type: method
interface: IColorTable
member: SetCustomColor
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IColorTable.SetCustomColor

Sets a custom color.

## Signature

```csharp
System.Boolean SetCustomColor(System.Int32 Index, System.Int32 ColorRef)
```

## Parameters

- `Index` (System.Int32): Index of the custom color to set
- `ColorRef` (System.Int32): COLORREF value

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IColorTable.GetCustomColors`
- `IColorTable.IGetCustomColors`
- `IColorTable.GetCustomColorCount`
