---
type: method
interface: IMacroFeatureData
member: SetSelections2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, selections]
---

# IMacroFeatureData.SetSelections2

Sets the selected objects for the macro feature.

## Signature

```csharp
void SetSelections2(System.Object Objects, System.Object SelMarks, System.Object DrViews)
```

## Parameters

- `Objects` (System.Object): Array of objects as defined in swSelectType_e to select (see Remarks)
- `SelMarks` (System.Object): Array of selection marks (integers or longs) for the objects (see Remarks)
- `DrViews` (System.Object): Array of drawing views (see Remarks)

## Remarks

Early bind the Objects, SelMarks, and DrViews arrays when declaring them to avoid possible problems when using other IMacroFeatureData methods.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Cut Body in Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)

## See Also

- `IMacroFeatureData.GetSelectionCount`
- `IMacroFeatureData.GetSelections3`
- `IMacroFeatureData.IGetSelections3`
- `IMacroFeatureData.ISetSelections2`
