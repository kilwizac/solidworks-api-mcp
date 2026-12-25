---
type: property
interface: IRenamedDocumentReferences
member: CompletionAction
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IRenamedDocumentReferences.CompletionAction

Gets or sets whether to update references to the renamed file in unopened documents.

## Signature

```csharp
System.Int32 CompletionAction {get; set;}
```

## Return Value

Update references to the renamed file in unopened documents as defined in swRenamedDocumentFinalAction_e

## Remarks

This property is only available if IRenamedDocumentReferences::UpdateWhereUsedReferences is true.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Rename Component and Update References (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_CSharp.htm)
- [Rename Component and Update References (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_VBNET.htm)
- [Rename Component and Update References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_VB.htm)
