---
type: method
interface: ISelectionMgr
member: DeSelect2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents, selections]
---

# ISelectionMgr.DeSelect2

Deselects the specified entity.

## Signature

```csharp
System.Int32 DeSelect2(System.Object AtIndex, System.Int32 Mark)
```

## Parameters

- `AtIndex` (System.Object): Index position within the current list of selected items where index ranges from 1 to ISelectionMgr::GetSelectedObjectCount2 (see Remarks)
- `Mark` (System.Int32):

  - -1 = All selections regardless of marks

  - 0 = only the selections without marks
  - Any other value = Value that was used to mark and select an object

## Return Value

1 if the specified entity is deselected, 0 if not

## Remarks

If running SOLIDWORKS x64, then you must declare AtIndex as a Long in VBA.

AtIndex should be either an array of 32-bit integers or a single 32-bit integer. See Long vs. Integer for details about data types.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Deselect Marked Entity (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Deselect_Marked_Entity_Example_CSharp.htm)
- [Deselect Marked Entity (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Deselect_Marked_Entity_Example_VBNET.htm)
- [Deselect Marked Entity (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Deselect_Marked_Entity_Example_VB.htm)

## See Also

- `ISelectionMgr.GetSelectedObject6`
- `ISelectionMgr.GetSelectedObjectCount2`
- `ISelectionMgr.GetSelectedObjectLoop2`
- `ISelectionMgr.GetSelectedObjectMark`
- `ISelectionMgr.GetSelectedObjectsComponent3`
- `ISelectionMgr.GetSelectedObjectsDrawingView2`
- `ISelectionMgr.GetSelectionPoint2`
- `ISelectionMgr.GetSelectionPointInSketchSpace2`
- `ISelectionMgr.IDeSelect2`
- `ISelectionMgr.IGetSelectionPointInSketchSpace2`
- `ISelectionMgr.IGetSelectionPoint2`
- `ISelectionMgr.GetSelectByIdSpecification`
- `ISelectionMgr.GetSelectionSpecification`
