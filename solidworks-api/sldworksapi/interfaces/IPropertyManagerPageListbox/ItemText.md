---
type: property
interface: IPropertyManagerPageListbox
member: ItemText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [ui]
readonly: true
---

# IPropertyManagerPageListbox.ItemText

Gets the text for the specified item in this list box.

## Signature

```csharp
System.String ItemText(System.Int16 Item) {get;}
```

## Parameters

- `Item` (System.Int16): Position of the item where to get the text in the 0-based list or -1 to get the text of the currently selected item

## Return Value

Text for the specified item

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
