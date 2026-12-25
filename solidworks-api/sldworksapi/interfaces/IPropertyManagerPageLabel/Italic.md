---
type: property
interface: IPropertyManagerPageLabel
member: Italic
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IPropertyManagerPageLabel.Italic

Gets or sets whether to italicize the specified range of characters in this PropertyManager label.

## Signature

```csharp
System.Boolean Italic(System.Int16 StartChar, System.Int16 EndChar) {get; set;}
```

## Parameters

- `StartChar` (System.Int16): 0-based index value of start character
- `EndChar` (System.Int16): 0-based index value of end character

## Return Value

True to italicize the specified range of characters, false to not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
