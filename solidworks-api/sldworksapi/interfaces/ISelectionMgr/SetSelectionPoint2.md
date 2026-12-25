---
type: method
interface: ISelectionMgr
member: SetSelectionPoint2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents, selections]
---

# ISelectionMgr.SetSelectionPoint2

Sets the selection point in model space.

## Signature

```csharp
System.Boolean SetSelectionPoint2(System.Int32 Index, System.Int32 Mark, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `Index` (System.Int32): Index position with in the current list of selected items, where AtIndex ranges from 1 to ISelectionMgr::GetSelectedObjectCount2 (see Remarks)
- `Mark` (System.Int32):

  - -1 = All selections regardless of marks

  - 0 = only the selections without marks
  - Any other value = Value that was used to mark and select an object
- `X` (System.Double): x coordinate of the selection point
- `Y` (System.Double): y coordinate of the selection point
- `Z` (System.Double): z coordinate of the selection point

## Return Value

True if the position of the selection point is set, false if not

## Remarks

This method allows an application to provide an XYZ position to a selected object at the given index in the ISelectionMgr object. This XYZ position represents a world-coordinate location in the context of that ISelectionMgr object.

The index starts at 1, even when using C++. However, if you specify -1 for the Index argument, then the Mark argument is ignored and the dynamically highlighted view is selected if dynamic highlighting is turned on. See also IAssemblyDoc event DynamicHighlightNotify, IDrawingDoc event DynamicHighlightNotify, and IPartDoc event DynamicHighlightNotify.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ISelectionMgr.GetSelectionPoint2`
- `ISelectionMgr.GetSelectionPointInSketchSpace2`
- `ISelectionMgr.IGetSelectionPoint2`
- `ISelectionMgr.IGetSelectionPointInSketchSpace2`
- `ISelectionMgr.GetSelectByIdSpecification`
- `ISelectionMgr.GetSelectionSpecification`
