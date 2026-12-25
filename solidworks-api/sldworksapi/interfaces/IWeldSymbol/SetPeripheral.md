---
type: method
interface: IWeldSymbol
member: SetPeripheral
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IWeldSymbol.SetPeripheral

Sets the peripheral property of this weld symbol.

## Signature

```csharp
System.Boolean SetPeripheral(System.Boolean Peripheral)
```

## Parameters

- `Peripheral` (System.Boolean): True if a peripheral weld, false if not

## Return Value

True if the peripheral weld setting is set successfully, false if not

## Remarks

To retrieve the peripheral property of a weld symbol, use IWeldSymbol::GetPeripheral.

## Availability

SOLIDWORKS 1999 and later

## Examples

- [IWeldSymbol](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldSymbol.html)
