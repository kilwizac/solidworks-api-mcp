---
type: property
interface: ISelectionMgr
member: SelectionColor
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [documents, selections]
readonly: false
---

# ISelectionMgr.SelectionColor

Gets or sets the selection color.

## Signature

```csharp
System.Int32 SelectionColor(System.Int32 Mark) {get; set;}
```

## Parameters

- `Mark` (System.Int32): Mark value (see Remarks)

## Return Value

Value indicating the color to use for a selection as defined by swSystemColors; these values are from swUserPreferenceIntegerValue_e (see Remarks)

## Remarks

You should have a set of marks that you want to apply to selected objects. These marks are application specific and should be designed to present to the user a visual collection of like objects.

The values that SOLIDWORKS internal dialogs typically use for selection colors are:
- swSystemColorsSelectedItem1
- swSystemColorsSelectedItem2
- swSystemColorsSelectedItem3

You can also specify any of the following values:
- swSystemColorsViewportBackground
- swSystemColorsTopGradientColor
- swSystemColorsBottomGradientColor
- swSystemColorsDynamicHighlight
- swSystemColorsHighlight
- swSystemColorsSelectedFaceShaded
- swSystemColorsDrawingsVisibleModelEdge
- swSystemColorsDrawingsHiddenModelEdge

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISelectionMgr.ClearSelectionColors`
