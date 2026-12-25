---
type: method
interface: IMacroFeatureData
member: IGetSelections3
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, selections]
---

# IMacroFeatureData.IGetSelections3

Gets the selected objects for the macro feature.

## Signature

```csharp
void IGetSelections3(System.Int32 SelCount, out System.Object Objects, out System.Int32 ObjectTypes, out System.Int32 SelMarks, out View DrViews, out MathTransform ComponentXForms)
```

## Parameters

- `SelCount` (System.Int32): Number of selected objects
- `Objects` (System.Object): Array of selected objects of size SelCount
- `ObjectTypes` (System.Int32): Array of the selected object types as defined in swSelectType_e of size SelCount
- `SelMarks` (System.Int32): Array of marks associated with the selected objects of size SelCount
- `DrViews` (View): Array of drawing views of size SelCount
- `ComponentXForms` (MathTransform):

  - in-process, unmanaged C++: Pointer to an array of transforms for the selections' components

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IMacroFeatureData::GetSelectionCount to determine the size of the arrays.

When a macro feature is inserted in-context and an entity on a different component is selected, you may need to know that component's transform.

If the assembly is the active document, then you can use IEntity::IGetComponent2 or IComponent2::Transform2 to get the component's transform.

However, if the part for the component is open for editing and a macro feature is being edited, then you must use IMacroFeatureData::GetSelections3 to get the component's transform. This method returns the transform and the selection. If the selection belongs to the same part as the macro feature, then NULL is returned. See also Macro Features and Component Transforms.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IMacroFeatureData.GetSelections3`
- `IMacroFeatureData.ISetSelections2`
- `IMacroFeatureData.SetSelections2`
