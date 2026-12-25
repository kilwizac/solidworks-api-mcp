---
type: method
interface: IView
member: GetWeldBeads
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetWeldBeads

Gets all of the weld beads on this drawing view.

## Signature

```csharp
System.Object GetWeldBeads()
```

## Return Value

Array of weld beads

## Remarks

Use this method to obtain the array of weld beads all at once instead of calling IView::GetFirstWeldBead and then repeatedly calling IWeldBead::GetNext to obtain the weld beads.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## Examples

- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)
- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)

## See Also

- `IView.GetWeldBeadCount`
- `IView.IGetWeldBeads`
- `IView.GetFirstWeldBead`
- `IWeldBead.GetNext`
