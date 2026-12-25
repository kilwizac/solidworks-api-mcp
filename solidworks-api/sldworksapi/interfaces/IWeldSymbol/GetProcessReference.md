---
type: method
interface: IWeldSymbol
member: GetProcessReference
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IWeldSymbol.GetProcessReference

Gets whether there is a reference box around the indication of welding process text.

## Signature

```csharp
System.Boolean GetProcessReference()
```

## Return Value

True if there is a reference box around the process text, false if not

## Remarks

Get:
- Flag that tells whether or not the indication of welding process flag is set on this weld symbol using IWeldSymbol::GetProcess.
- Text related to the indication of welding process using IWeldSymbol::GetText.

Set all of the indication of welding process values (flag, text, and reference) using IWeldSymbol::SetProcess.

## Availability

SOLIDWORKS 1999 and later

## Examples

- [IWeldSymbol](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldSymbol.html)

## See Also

- `IWeldSymbol.SetText`
