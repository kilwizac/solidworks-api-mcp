---
type: method
interface: IView
member: GetMultiJogLeaders
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetMultiJogLeaders

Gets all of the multi-jog leaders in this drawing view.

## Signature

```csharp
System.Object GetMultiJogLeaders()
```

## Return Value

Array of multi-jog leaders

## Remarks

Use this method to obtain the array of multi-jog leaders all at once instead of calling IView::GetFirstMultiJogLeader and then repeatedly calling IMultiJogLeader::GetNext to obtain the remaining multi-jog leaders in the drawing view.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## Examples

- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)
- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)

## See Also

- `IView.GetMultiJogLeaderCount`
- `IView.IGetMultiJogLeaders`
