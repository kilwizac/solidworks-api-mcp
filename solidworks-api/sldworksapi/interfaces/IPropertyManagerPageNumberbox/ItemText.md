---
type: property
interface: IPropertyManagerPageNumberbox
member: ItemText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
readonly: true
---

# IPropertyManagerPageNumberbox.ItemText

Gets the text for an item in the attached drop-down list for this number box.

## Signature

```csharp
System.String ItemText(System.Int16 Item) {get;}
```

## Parameters

- `Item` (System.Int16): Position of the item where to get the text in the 0-based list or -1 to get the text of the currently selected item

## Return Value

Text for this item

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
