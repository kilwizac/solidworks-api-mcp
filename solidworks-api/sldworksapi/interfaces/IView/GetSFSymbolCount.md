---
type: method
interface: IView
member: GetSFSymbolCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetSFSymbolCount

Gets the number of surface finish symbols on this drawing view.

## Signature

```csharp
System.Int32 GetSFSymbolCount()
```

## Return Value

Total number of surface finish symbols on this drawing view

## Remarks

Call this method before calling IView::IGetSFSymbols to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## Examples

- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)
- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)

## See Also

- `IView.GetSFSymbols`
