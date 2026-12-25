---
type: property
interface: ICallout
member: TextBox
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [ui]
readonly: false
---

# ICallout.TextBox

Gets or sets whether the callout text is enclosed within a box.

## Signature

```csharp
System.Boolean TextBox {get; set;}
```

## Return Value

True encloses the callout text in a box, false does not

## Remarks

You can only set this property before the callout is shown or while the callout is hidden.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Create a Callout Independent of a Selection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_CSharp.htm)
- [Create a Callout Independent of a Selection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VBNET.htm)
- [Create a Callout Independent of a Selection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VB.htm)
