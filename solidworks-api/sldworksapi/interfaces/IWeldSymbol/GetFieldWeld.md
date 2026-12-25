---
type: method
interface: IWeldSymbol
member: GetFieldWeld
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IWeldSymbol.GetFieldWeld

Gets the field or site weld property of this weld symbol.

## Signature

```csharp
System.Int32 GetFieldWeld()
```

## Return Value

Value indicating whether this is a field or site weld, and, if so, whether the flag points up or down as defined in swWeldSymbolField_e

## Remarks

To set the field or site weld property of a weld symbol, use IWeldSymbol::SetFieldWeld.

## Availability

SOLIDWORKS 1999 and later

## Examples

- [IWeldSymbol](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldSymbol.html)
