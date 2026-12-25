---
type: method
interface: IView
member: GetFirstWeldBead
returns: WeldBead
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [drawings, ui]
---

# IView.GetFirstWeldBead

Gets the first weld bead annotation in this view.

## Signature

```csharp
WeldBead GetFirstWeldBead()
```

## Return Value

First weld bead

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get Weld Bead Symbol Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Weld_Bead_End_Treatment_Symbol_Data_Example_VB.htm)
- [Get Weld Bead Symbol Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Weld_Bead_End_Treatment_Symbol_Data_Example_VBNET.htm)
- [Get Weld Bead Symbol Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Weld_Bead_End_Treatment_Symbol_Data_Example_CSharp.htm)

## See Also

- `IWeldBead.GetNext`
- `IView.IGetWeldBeads`
- `IView.GetWeldBeads`
