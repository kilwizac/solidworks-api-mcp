---
type: method
interface: ISelectionMgr
member: SetSelectedObjectMark
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, selections]
---

# ISelectionMgr.SetSelectedObjectMark

Sets the mark value for the specified selection.

## Signature

```csharp
System.Boolean SetSelectedObjectMark(System.Int32 AtIndex, System.Int32 Mark, System.Int32 Action)
```

## Parameters

- `AtIndex` (System.Int32): 1 <= Index position within the current list of selected items <= ISelectionMgr::GetSelectedObjectCount2
- `Mark` (System.Int32): Number to use as a mark for the selected item; this number is used by certain API functions that require ordered entity selection
- `Action` (System.Int32): Action to take as defined in swSelectionMarkAction_e

## Return Value

True if the selection is successfully set, false if not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Thicken Surface and Generate Boss (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Thicken_Surface_and_Generate_Boss_Example_VB.htm)
- [Thicken Surface and Generate Boss (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Thicken_Surface_and_Generate_Boss_Example_VBNET.htm)
- [Thicken Surface and Generate Boss (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Thicken_Surface_and_Generate_Boss_Example_CSharp.htm)

## See Also

- `ISelectionMgr.GetSelectedObjectMark`
- `ISelectionMgr.GetSelectedObject6`
- `ISelectionMgr.GetSelectedObjectCount2`
- `ISelectionMgr.GetSelectedObjectLoop2`
- `ISelectionMgr.GetSelectedObjectsComponent3`
- `ISelectionMgr.GetSelectedObjectsDrawingView2`
- `ISelectionMgr.GetSelectedObjectType3`
- `ISelectionMgr.GetSelectionPoint2`
- `ISelectionMgr.GetSelectionPointInSketchSpace2`
- `ISelectionMgr.IGetSelectedObjectsComponent2`
- `ISelectionMgr.IGetSelectionPointInSketchSpace2`
- `ISelectionMgr.SetSelectionPoint2`
- `ISelectionMgr.DeSelect2`
- `ISelectionMgr.IDeSelect2`
- `ISelectionMgr.GetSelectByIdSpecification`
- `ISelectionMgr.GetSelectionSpecification`
