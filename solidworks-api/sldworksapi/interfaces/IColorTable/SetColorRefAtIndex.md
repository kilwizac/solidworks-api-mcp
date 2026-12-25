---
type: method
interface: IColorTable
member: SetColorRefAtIndex
returns: void
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [documents]
---

# IColorTable.SetColorRefAtIndex

Sets the specified color value within the color table.

## Signature

```csharp
void SetColorRefAtIndex(System.Int32 Index, System.Int32 ColorRef, System.Int32 ApplyTo)
```

## Parameters

- `Index` (System.Int32): Index value within the color table you want to modify
- `ColorRef` (System.Int32): COLORREF value
- `ApplyTo` (System.Int32): Not used; specify 0

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IColorTable.GetColorRefAtIndex`
