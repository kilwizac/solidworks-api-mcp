---
type: method
interface: IRenamedDocumentReferences
member: GetSearchPath
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
---

# IRenamedDocumentReferences.GetSearchPath

Gets the folders to search.

## Signature

```csharp
System.Object GetSearchPath()
```

## Return Value

Array of strings of the folders to search

## Remarks

This method is only available if IRenamedDocumentReferences::UpdateWhereUsedReferences is true.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Rename Component and Update References (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_CSharp.htm)
- [Rename Component and Update References (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_VBNET.htm)
- [Rename Component and Update References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_VB.htm)

## See Also

- `IRenamedDocumentReferences.AddSearchFolder`
- `IRenamedDocumentReferences.RemoveSearchFolder`
- `IRenamedDocumentReferences.IncludeFileLocations`
