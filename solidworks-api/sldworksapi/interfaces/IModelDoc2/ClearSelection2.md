---
type: method
interface: IModelDoc2
member: ClearSelection2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, selections, ui]
---

# IModelDoc2.ClearSelection2

Clears the selection list.

## Signature

```csharp
void ClearSelection2(System.Boolean All)
```

## Parameters

- `All` (System.Boolean): True clears the entire existing selection list, false clears only the items in the active selection list (see Remarks)

## Remarks

False only works if the current PropertyManager page contains a selection list; otherwise, this method clears all selections.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Add Component and Mate (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_CPlusPlus_COM.htm)
- [Get Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bodies_Example_CPlusPlus_COM.htm)
- [Traverse Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Bodies_Example_CPlusPlusCLI.htm)
- [Add Distance Mates (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Distance_Mates_Example_VB.htm)
- [Create Plane Thru 3 Points In-context (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Plane_Thru_3_Points_In-context_Example_VB.htm)
- [Get Names of Bodies in Multibody Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Bodies_in_MultiBody_Part_Example_VB.htm)
- [Insert a Note (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_a_Note_Example_VB.htm)
- [Create Equation-driven Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_CSharp.htm)
- [Create Equation-driven Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_VBNET.htm)
- [Create Equation-driven Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_VB.htm)

## See Also

- `ISelectionMgr.SuspendSelectionList`
