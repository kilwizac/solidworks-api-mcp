---
type: method
interface: ISelectionMgr
member: GetSelectedObjectMark
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, selections]
---

# ISelectionMgr.GetSelectedObjectMark

Gets the value of the mark for the specified selection.

## Signature

```csharp
System.Int32 GetSelectedObjectMark(System.Int32 AtIndex)
```

## Parameters

- `AtIndex` (System.Int32): Index position within the current list of selected items where AtIndex ranges from 1 to ISelectionMgr::GetSelectedObjectCount2

## Return Value

Number used as a mark for the selected item; this number is used by certain API functions that require ordered entity selection

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ISelectionMgr.DeSelect2`
- `ISelectionMgr.GetSelectedObject6`
- `ISelectionMgr.GetSelectedObjectLoop2`
- `ISelectionMgr.GetSelectedObjectsComponent3`
- `ISelectionMgr.GetSelectedObjectsDrawingView2`
- `ISelectionMgr.GetSelectedObjectType3`
- `ISelectionMgr.GetSelectionPoint2`
- `ISelectionMgr.GetSelectionPointInSketchSpace2`
- `ISelectionMgr.IDeSelect2`
- `ISelectionMgr.IGetSelectionPointInSketchSpace2`
- `IModelDocExtension.SelectByID2`
- `ISelectData.Mark`
- `ISelectionMgr.IGetSelectionPoint2`
- `ISelectionMgr.SetSelectedObjectMark`
- `ISelectionMgr.GetSelectByIdSpecification`
- `ISelectionMgr.GetSelectionSpecification`
