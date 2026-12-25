---
type: property
interface: IPropertyManagerPageListbox
member: CurrentSelection
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [selections, ui]
readonly: false
---

# IPropertyManagerPageListbox.CurrentSelection

Gets and sets the item that is currently selected in this list box.

## Signature

```csharp
System.Int16 CurrentSelection {get; set;}
```

## Return Value

Index number of the item in the 0-based list

## Remarks

If you use this property with a list box enabled for multiple selections, then this method returns -1 and does not affect the list box.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0
