---
type: method
interface: IView
member: GetWeldSymbols
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetWeldSymbols

Gets all of the weld symbols on this drawing view.

## Signature

```csharp
System.Object GetWeldSymbols()
```

## Return Value

Array of weld symbols

## Remarks

This method can be used to obtain the array of annotations all at once instead of calling IView::GetFirstWeldSymbol and then repeatedly calling IWeldSymbol::GetNext to obtain the annotations.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## Examples

- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)
- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)

## See Also

- `IView.GetWeldSymbolCount`
- `IView.IGetWeldSymbols`
