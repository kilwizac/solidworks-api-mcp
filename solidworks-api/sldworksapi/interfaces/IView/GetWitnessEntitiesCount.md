---
type: method
interface: IView
member: GetWitnessEntitiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [drawings, ui]
---

# IView.GetWitnessEntitiesCount

Gets the number of virtual sharp witness lines in this drawing view.

## Signature

```csharp
System.Int32 GetWitnessEntitiesCount(out System.Int32 Size)
```

## Parameters

- `Size` (System.Int32): Size of the virtual sharp witness line data array (see Remarks)

## Return Value

Number of virtual sharp witness lines in this drawing view

## Remarks

Call this method to get the sizes of the arrays returned by IView::GetWitnessGeomInfo and IView::IGetWitnessGeomInfo.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Virtual Sharp Witness Line Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Virtual_Sharp_Witness_Line_Data_Example_VB.htm)
- [Get Virtual Sharp Witness Line Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Virtual_Sharp_Witness_Line_Data_Example_VBNET.htm)
- [Get Virtual Sharp Witness Line Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Virtual_Sharp_Witness_Line_Data_Example_CSharp.htm)
