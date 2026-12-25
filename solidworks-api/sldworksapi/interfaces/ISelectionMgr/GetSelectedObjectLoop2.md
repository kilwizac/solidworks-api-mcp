---
type: method
interface: ISelectionMgr
member: GetSelectedObjectLoop2
returns: Loop2
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents, selections]
---

# ISelectionMgr.GetSelectedObjectLoop2

Gets the loop, if selected, for the selected edge.

## Signature

```csharp
Loop2 GetSelectedObjectLoop2(System.Int32 Index, System.Int32 Mark)
```

## Parameters

- `Index` (System.Int32): Index position within the current list of selected items, where AtIndex ranges from 1 to ISelectionMgr::GetSelectedObjectCount2 (see Remarks)
- `Mark` (System.Int32):

  - -1 = All selections regardless of marks

  - 0 = only the selections without marks
  - Any other value = Value that was used to mark and select an object

## Return Value

Loop

## Remarks

The index starts at 1, even when using C++. However, if you specify -1 for the Index argument, then the Mark argument is ignored and the dynamically highlighted loop is selected if dynamic highlighting is turned on. See also IAssemblyDoc event DynamicHighlightNotify, IDrawingDoc event DynamicHighlightNotify, and IPartDoc event DynamicHighlightNotify.

If a loop is not associated with an edge, then this method returns NULL.

NOTE: Use this method to find out if the selected edge has an associated loop. IModelDoc2::SelectLoop does not add an item to the ISelectionMgr.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ISelectionMgr.DeSelect2`
- `ISelectionMgr.GetSelectedObject6`
- `ISelectionMgr.GetSelectedObjectsComponent3`
- `ISelectionMgr.GetSelectedObjectsDrawingView2`
- `ISelectionMgr.GetSelectedObjectType3`
- `ISelectionMgr.GetSelectionPoint2`
- `ISelectionMgr.GetSelectionPointInSketchSpace2`
- `ISelectionMgr.IDeSelect2`
- `ISelectionMgr.IGetSelectionPointInSketchSpace2`
- `ISelectionMgr.IGetSelectionPoint2`
- `ISelectionMgr.GetSelectByIdSpecification`
- `ISelectionMgr.GetSelectionSpecification`
