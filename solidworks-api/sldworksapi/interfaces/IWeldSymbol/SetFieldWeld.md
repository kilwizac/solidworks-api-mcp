---
type: method
interface: IWeldSymbol
member: SetFieldWeld
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IWeldSymbol.SetFieldWeld

Sets the field or site weld property of this weld symbol.

## Signature

```csharp
System.Boolean SetFieldWeld(System.Int32 FieldWeld)
```

## Parameters

- `FieldWeld` (System.Int32): Value indicating whether this is to be a field or site weld, and, if so, whether the flag points up or down as defined in swWeldSymbolField_e

## Return Value

True if the field or site weld setting is set successfully, false if not

## Remarks

To retrieve the field or site weld property of a weld symbol, use IWeldSymbol::GetFieldWeld.

## Availability

SOLIDWORKS 1999 and later

## Examples

- [IWeldSymbol](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldSymbol.html)
