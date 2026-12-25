---
type: method
interface: IWeldSymbol
member: SetProcess
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IWeldSymbol.SetProcess

Sets the values related to the indication of welding process for this weld symbol.

## Signature

```csharp
System.Boolean SetProcess(System.Boolean Process, System.String Text, System.Boolean Reference)
```

## Parameters

- `Process` (System.Boolean): True to set the indication of welding process flag, false to not
- `Text` (System.String): Text related to the indication of welding process
- `Reference` (System.Boolean): True to place a reference box around the process text, false to not

## Return Value

True if the indication of welding process is set, false if not

## Remarks

Get:
- Flag that indicates whether the indication of welding process flag is set on this weld symbol using IWeldSymbol::GetProcess.

- Text related to the indication of welding process using IWeldSymbol::GetText.
- Flag that indicates whether a reference box exists around this text using IWeldSymbol::GetProcessReference.

The text and reference box are visible if Process is true.

## Examples

- [IWeldSymbol](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldSymbol.html)

## See Also

- `IWeldSymbol.SetText`
