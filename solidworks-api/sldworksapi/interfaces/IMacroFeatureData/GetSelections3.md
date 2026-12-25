---
type: method
interface: IMacroFeatureData
member: GetSelections3
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, selections]
---

# IMacroFeatureData.GetSelections3

Gets the selected objects for the macro feature.

## Signature

```csharp
void GetSelections3(out System.Object Objects, out System.Object ObjectTypes, out System.Object SelMarks, out System.Object DrViews, out System.Object ComponentXForms)
```

## Parameters

- `Objects` (System.Object): Array of selected objects
- `ObjectTypes` (System.Object): Array of selected object types as defined in swSelectType_e
- `SelMarks` (System.Object): Array of marks for the selected objects
- `DrViews` (System.Object): Array of drawing views
- `ComponentXForms` (System.Object): Array of transforms for the selections' components

## Remarks

When a macro feature is inserted in-context and an entity on a different component is selected, you may need to know that component's transform.

If the assembly is the active document, then you can use IEntity::GetComponent or IComponent2::Transform2 to get the component's transform.

However, if the part for the component is open for editing and a macro feature is being edited, then you must use IMacroFeatureData::GetSelections3 to get the component's transform. This method returns the transform and the selection. If the selection belongs to the same part as the macro feature, then NULL is returned. See also Macro Features and Component Transforms.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Cut Body in Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)

## See Also

- `IMacroFeatureData.GetSelectionCount`
- `IMacroFeatureData.IGetSelections3`
- `IMacroFeatureData.ISetSelections2`
- `IMacroFeatureData.SetSelections2`
