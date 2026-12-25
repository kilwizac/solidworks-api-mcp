---
type: property
interface: IPropertyManagerPageLabel
member: CharacterColor
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IPropertyManagerPageLabel.CharacterColor

Gets or sets the color of the specified characters in this PropertyManager label.

## Signature

```csharp
System.Int32 CharacterColor(System.Int16 StartChar, System.Int16 EndChar) {get; set;}
```

## Parameters

- `StartChar` (System.Int16): 0-based index value of start character
- `EndChar` (System.Int16): 0-based index value of end character

## Return Value

RGB value for the text color for the specified characters; if not specified, then the system default setting for text color is used

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
