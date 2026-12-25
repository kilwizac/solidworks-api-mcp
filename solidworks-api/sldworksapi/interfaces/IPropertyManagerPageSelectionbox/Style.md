---
type: property
interface: IPropertyManagerPageSelectionbox
member: Style
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [selections, ui]
readonly: false
---

# IPropertyManagerPageSelectionbox.Style

Gets or sets style of this selection box.

## Signature

```csharp
System.Int32 Style {get; set;}
```

## Return Value

Style as defined in swPropMgrPageSelectionboxStyle_e

## Remarks

You must set this property before the PropertyManager page is displayed.

For a selection list to automatically have a horizontal scroll bar if the text is wider than the selection box, set this property's style to swPropMgrPageSelectionBoxStyle_HScroll.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
