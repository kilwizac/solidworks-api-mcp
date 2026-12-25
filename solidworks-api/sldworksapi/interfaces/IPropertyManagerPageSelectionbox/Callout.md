---
type: property
interface: IPropertyManagerPageSelectionbox
member: Callout
returns: Callout
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [selections, ui]
readonly: false
---

# IPropertyManagerPageSelectionbox.Callout

Gets or sets a multi-row, editable callout for this selection box.

## Signature

```csharp
Callout Callout {get; set;}
```

## Return Value

Callout for this selection box

## Remarks

This property returns NULL if callouts are not enabled for this selection box. Use IPropertyManagerPageSelectionbox::SetCalloutLabel to enable the default callouts.

To create callouts for selection boxes:
1. Use ISelectionManager::CreateCallout2 to create the basic callout information.
2. Use the ICallout interface to modify the look and of the callout.
3. Use ISelectionBox::Callout to set the callout information for the selection box.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
