---
type: method
interface: IRenamedDocumentReferences
member: ReferencesArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
---

# IRenamedDocumentReferences.ReferencesArray

Gets the pathnames of the documents with references to this renamed document.

## Signature

```csharp
System.Object ReferencesArray()
```

## Return Value

Array of strings of the pathnames of the documents with references to this renamed document

## Remarks

This method is only available if IRenamedDocumentReferences::UpdateWhereUsedReferences is true.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Rename Component and Update References (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_CSharp.htm)
- [Rename Component and Update References (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_VBNET.htm)
- [Rename Component and Update References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_VB.htm)

## See Also

- `IRenamedDocumentReferences.RemoveReference`
