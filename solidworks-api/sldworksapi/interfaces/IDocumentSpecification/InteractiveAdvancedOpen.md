---
type: property
interface: IDocumentSpecification
member: InteractiveAdvancedOpen
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [documents, file-io]
readonly: false
---

# IDocumentSpecification.InteractiveAdvancedOpen

Gets whether to display an intermediate dialog, which allows the interactive user to set options before opening a document.

## Signature

```csharp
System.Boolean InteractiveAdvancedOpen {get; set;}
```

## Return Value

True to display an intermediate dialog to the interactive user, false to not (default)

## Remarks

This property is not valid for opening 3DEXPERIENCE files using SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Open Advanced Dialog On Document Open (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Advanced_Dialog_On_Open_Example_VB.htm)
- [Open Advanced Dialog On Document Open (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Advanced_Dialog_On_Open_Example_VBNET.htm)
- [Open Advanced Dialog On Document Open (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Advanced_Dialog_On_Open_Example_CSharp.htm)
