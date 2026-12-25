---
type: method
interface: ISelectionMgr
member: GetSelectedObjectsDrawingView2
returns: View
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents, drawings, selections, ui]
---

# ISelectionMgr.GetSelectedObjectsDrawingView2

Gets the drawing view for the selected object.

## Signature

```csharp
View GetSelectedObjectsDrawingView2(System.Int32 Index, System.Int32 Mark)
```

## Parameters

- `Index` (System.Int32): Index position with in the current list of selected items, where AtIndex ranges from 1 to ISelectionMgr::GetSelectedObjectCount2 (see Remarks)
- `Mark` (System.Int32):

  - -1 = All selections regardless of marks

  - 0 = only the selections without marks
  - Any other value = Value that was used to mark and select an object

## Return Value

Drawing view

## Remarks

The index starts at 1, even when using C++. However, if you specify -1 for the Index argument, then the Mark argument is ignored and the dynamically highlighted view is selected if dynamic highlighting is turned on. See also IDrawingDoc event DynamicHighlightNotify.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Labels of Datum Origin (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Labels_of_Datum_Origin_Example_CSharp.htm)
- [Get Labels of Datum Origin (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Labels_of_Datum_Origin_Example_VBNET.htm)
- [Get Labels of Datum Origin (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Labels_of_Datum_Origin_Example_VB.htm)

## See Also

- `ISelectionMgr.DeSelect2`
- `ISelectionMgr.GetSelectedObject6`
- `ISelectionMgr.GetSelectedObjectLoop2`
- `ISelectionMgr.GetSelectedObjectMark`
- `ISelectionMgr.GetSelectedObjectType3`
- `ISelectionMgr.GetSelectionPoint2`
- `ISelectionMgr.GetSelectionPointInSketchSpace2`
- `ISelectionMgr.IDeSelect2`
- `ISelectionMgr.IGetSelectionPoint2`
- `ISelectionMgr.IGetSelectionPointInSketchSpace2`
- `ISelectionMgr.GetSelectByIdSpecification`
- `ISelectionMgr.GetSelectionSpecification`
