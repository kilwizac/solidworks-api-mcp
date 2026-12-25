---
type: method
interface: IView
member: GetDatumTargetSyms
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetDatumTargetSyms

Gets all of the datum target symbols on this drawing view.

## Signature

```csharp
System.Object GetDatumTargetSyms()
```

## Return Value

Array of datum target symbols

## Remarks

Use this method to obtain the array of datum target symbols all at once instead of calling IView::GetFirstDatumTargetSym and then repeatedly calling IDatumTargetSym::GetNext to obtain the remaining datum target symbols on this drawing view.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## Examples

- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)
- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)

## See Also

- `IView.GetDatumTargetSymCount`
- `IView.IGetDatumTargetSyms`
