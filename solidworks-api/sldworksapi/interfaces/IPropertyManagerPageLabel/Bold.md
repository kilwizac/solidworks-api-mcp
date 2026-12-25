---
type: property
interface: IPropertyManagerPageLabel
member: Bold
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IPropertyManagerPageLabel.Bold

Gets or sets whether the range of specified characters are bolded in this ProperytManager label.

## Signature

```csharp
System.Boolean Bold(System.Int16 StartChar, System.Int16 EndChar) {get; set;}
```

## Parameters

- `StartChar` (System.Int16): 0-based index value of start character
- `EndChar` (System.Int16): 0-based index value of end character

## Return Value

TRUE to bold the specified range of characters, FALSE to not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
