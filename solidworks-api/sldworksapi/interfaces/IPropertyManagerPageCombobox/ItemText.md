---
type: property
interface: IPropertyManagerPageCombobox
member: ItemText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [ui]
readonly: true
---

# IPropertyManagerPageCombobox.ItemText

Gets the text from the attached drop-down list for this combo box.

## Signature

```csharp
System.String ItemText(System.Int16 Item) {get;}
```

## Parameters

- `Item` (System.Int16): Position of the item where to get the text in the 0-based list of items or -1 to get the text of the currently selected item

## Return Value

Text of the specified item

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
