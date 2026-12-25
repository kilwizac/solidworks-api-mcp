---
type: method
interface: ISelectionMgr
member: GetSelectByIdSpecification
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents, selections]
---

# ISelectionMgr.GetSelectByIdSpecification

Gets the selection specification for the specified object.

## Signature

```csharp
System.Boolean GetSelectByIdSpecification(System.Object Object, out System.String SelectByString, out System.String ObjectType, out System.Int32 Type)
```

## Parameters

- `Object` (System.Object): Object for which to get the selection specification
- `SelectByString` (System.String): Feature name of Object; "" if Object is not a feature
- `ObjectType` (System.String): Type of Object
- `Type` (System.Int32): Type of Object as defined in swSelectType_e

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Selection Specification (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selection_Specification_Example_VB.htm)
- [Get Selection Specification (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selection_Specification_Example_VBNET.htm)
- [Get Selection Specification (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selection_Specification_Example_CSharp.htm)

## See Also

- `ISelectionMgr.GetSelectionSpecification`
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
- `ISelectionMgr.DeSelect2`
- `ISelectionMgr.SetSelectionPoint2`
