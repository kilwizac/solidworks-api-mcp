---
type: method
interface: IView
member: GetSFSymbols
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetSFSymbols

Gets all of the surface finish symbols in this drawing view.

## Signature

```csharp
System.Object GetSFSymbols()
```

## Return Value

Array of surface finish symbols

## Remarks

Use this method to obtain the array of surface finish symbols all at once instead of calling IView::GetFirstSFSymbol and then repeatedly calling ISFSymbol::GetNext to obtain the remaining surface finish symbols in the drawing view.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## Examples

- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)
- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)

## See Also

- `IView.GetSFSymbolCount`
- `IView.IGetSFSymbols`
