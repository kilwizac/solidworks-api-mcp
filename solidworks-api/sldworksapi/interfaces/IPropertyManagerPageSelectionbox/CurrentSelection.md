---
type: property
interface: IPropertyManagerPageSelectionbox
member: CurrentSelection
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [selections, ui]
readonly: false
---

# IPropertyManagerPageSelectionbox.CurrentSelection

Gets or sets the index number of the currently selected item in this selection box.

## Signature

```csharp
System.Int32 CurrentSelection {get; set;}
```

## Return Value

0-based index of the currently selected item in this selection box

## Remarks

The return value Item is the item in the selection box that is selected. Only the active selection box can have a current selection. If you use this property with an inactive selection box, -1 is returned. See IPropertyManagerPageSelectionbox::GetSelectionFocus to determine if a selection box is active or not.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4
