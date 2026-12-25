---
type: property
interface: IPropertyManagerPageLabel
member: Font
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IPropertyManagerPageLabel.Font

Gets or sets the font for the specified characters in this PropertyManager label.

## Signature

```csharp
System.String Font(System.Int16 StartChar, System.Int16 EndChar) {get; set;}
```

## Parameters

- `StartChar` (System.Int16): 0-based index value of start character
- `EndChar` (System.Int16): 0-based index value of end character

## Return Value

Name of the font to use for the specified characters

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
