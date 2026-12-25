---
type: method
interface: ISelectionMgr
member: GetSelectionSpecification
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents, selections]
---

# ISelectionMgr.GetSelectionSpecification

Gets the selection specification at the specified index of the current selection list.

## Signature

```csharp
System.Boolean GetSelectionSpecification(System.Int32 Index, out System.String SelectByString, out System.String ObjectType, out System.Int32 Type, out System.Double X, out System.Double Y, out System.Double Z)
```

## Parameters

- `Index` (System.Int32): 1 <= Index in the current list of selected items <= ISelectionMgr::GetSelectedObjectCount2
- `SelectByString` (System.String): Feature name of object at Index; "" if object is not a feature
- `ObjectType` (System.String): Type of object at Index
- `Type` (System.Int32): Type of object at Index as defined in swSelectType_e
- `X` (System.Double): X coordinate of object at Index; 0 if SelectByString is not ""
- `Y` (System.Double): Y coordinate of object at Index; 0 if SelectByString is not ""
- `Z` (System.Double): Z coordinate of object at Index; 0 if SelectByString is not ""

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Selection Specification (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selection_Specification_Example_VB.htm)
- [Get Selection Specification (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selection_Specification_Example_VBNET.htm)
- [Get Selection Specification (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selection_Specification_Example_CSharp.htm)

## See Also

- `ISelectionMgr.GetSelectByIdSpecification`
- `ISelectionMgr.GetSelectedObject6`
- `IModelDocExtension.SelectByID2`
- `IFeature.GetNameForSelection`
- `ISelectionMgr.GetSelectedObjectLoop2`
- `ISelectionMgr.GetSelectedObjectMark`
- `ISelectionMgr.GetSelectedObjectsComponent4`
- `ISelectionMgr.GetSelectedObjectsDrawingView2`
- `ISelectionMgr.GetSelectedObjectType3`
- `ISelectionMgr.GetSelectionPoint2`
- `ISelectionMgr.GetSelectionPointInSketchSpace2`
- `ISelectionMgr.SetSelectedObjectMark`
- `ISelectionMgr.SetSelectionPoint2`
