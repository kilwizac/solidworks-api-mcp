---
type: method
interface: ISelectionMgr
member: GetSelectedObjectCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents, selections]
---

# ISelectionMgr.GetSelectedObjectCount2

Gets the number of selected objects.

## Signature

```csharp
System.Int32 GetSelectedObjectCount2(System.Int32 Mark)
```

## Parameters

- `Mark` (System.Int32):

  - -1 = All selections regardless of marks

  - 0 = only the selections without marks
  - Any other value = Value that was used to mark and select an object

## Return Value

Number of selected objects

## Remarks

This method can be used to determine if a valid selection was made.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Create Multi-row Callouts (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multi-row_Callouts_Example_VB.htm)
- [Selection Lists (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Selection_Lists_VB.htm)
- [Create Library Feature With References (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Library_Feature_With_References_Example_CSharp.htm)
- [Create Library Feature With References (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Library_Feature_With_References_Example_VBNET.htm)
- [Create Library Feature With References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Library_Feature_With_References_Example_VB.htm)

## See Also

- `ISelectionMgr.GetSelectedObject6`
- `ISelectionMgr.GetSelectedObjectLoop2`
- `ISelectionMgr.GetSelectedObjectMark`
- `ISelectionMgr.GetSelectedObjectsComponent3`
- `ISelectionMgr.GetSelectedObjectsDrawingView2`
- `ISelectionMgr.GetSelectedObjectType3`
- `ISelectionMgr.GetSelectionPoint2`
- `ISelectionMgr.GetSelectionPointInSketchSpace2`
- `ISelectionMgr.IGetSelectionPointInSketchSpace2`
- `ISelectionMgr.DeSelect2`
- `ISelectionMgr.IDeSelect2`
- `ISelectionMgr.IGetSelectionPoint2`
