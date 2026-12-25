---
type: property
interface: IPropertyManagerPageLabel
member: SizeRatio
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IPropertyManagerPageLabel.SizeRatio

Gets or sets the size of the specified characters in this PropertyManager label.

## Signature

```csharp
System.Double SizeRatio(System.Int16 StartChar, System.Int16 EndChar) {get; set;}
```

## Parameters

- `StartChar` (System.Int16): 0-based index value of start character
- `EndChar` (System.Int16): 0-based index value of end character

## Return Value

Ratio for the height of the characters relative to their expected heights; >0 increases their heights and <0 decreases their height

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
