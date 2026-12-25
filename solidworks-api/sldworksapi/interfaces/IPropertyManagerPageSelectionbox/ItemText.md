---
type: property
interface: IPropertyManagerPageSelectionbox
member: ItemText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [selections, ui]
readonly: true
---

# IPropertyManagerPageSelectionbox.ItemText

Gets the specified item in this selection box.

## Signature

```csharp
System.String ItemText(System.Int16 Item) {get;}
```

## Parameters

- `Item` (System.Int16): Position of the item in the 0-based list; -1 to get the currently selected item

## Return Value

Text of the specified item

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
