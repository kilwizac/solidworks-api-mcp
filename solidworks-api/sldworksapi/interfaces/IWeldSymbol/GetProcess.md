---
type: method
interface: IWeldSymbol
member: GetProcess
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IWeldSymbol.GetProcess

Gets whether the indication of welding process flag is set on this weld symbol.

## Signature

```csharp
System.Boolean GetProcess()
```

## Return Value

True if the indication of welding process flag is set, false if not

## Remarks

Get:
- Text related to the indication of welding process using IWeldSymbol::GetText.
- Flag that indicates whether a reference box exists around this text using IWeldSymbol::GetProcessReference.

Set all of the indication of welding process values (flag, text, and reference) using IWeldSymbol::SetProcess.

## Availability

SOLIDWORKS 1999 and later

## Examples

- [IWeldSymbol](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldSymbol.html)

## See Also

- `IWeldSymbol.SetText`
