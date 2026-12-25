---
type: method
interface: IView
member: GetFirstMultiJogLeader2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2025 SP1
categories: [drawings, ui]
---

# IView.GetFirstMultiJogLeader2

Gets the first multi-jog leader in the view.

## Signature

```csharp
System.Object GetFirstMultiJogLeader2()
```

## Remarks

This method obsoletes IView::GetFirstMultiJogLeader by supporting inactive sheets.

## Availability

SOLIDWORKS 2025 SP01, Revision Number 33.1

## Examples

- [Get Multi-jog Leader Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Multi-jog_Leader_Data_Example_VB.htm)
- [Get Multi-jog Leader Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Multi-jog_Leader_Data_Example_VBNET.htm)
- [Get Multi-jog Leader Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Multi-jog_Leader_Data_Example_CSharp.htm)

## See Also

- `IMultiJogLeader.GetNext`
- `IView.GetMultiJogLeaders`
