---
type: method
interface: IView
member: GetDowelSymbols
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetDowelSymbols

Gets all of the dowel symbols on this drawing view.

## Signature

```csharp
System.Object GetDowelSymbols()
```

## Return Value

Array of dowel symbols

## Remarks

Use this method to obtain the array of dowel symbols all at once instead of calling IView::GetFirstDowelSymbol and then repeatedly calling IDowelSymbol::GetNext to obtain the remaining dowel symbols on this drawing view.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## Examples

- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)
- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)

## See Also

- `IView.GetDowelSymbolCount`
- `IView.IGetDowelSymbols`
