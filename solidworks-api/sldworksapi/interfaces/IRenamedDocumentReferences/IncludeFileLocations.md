---
type: property
interface: IRenamedDocumentReferences
member: IncludeFileLocations
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [file-io, ui]
readonly: false
---

# IRenamedDocumentReferences.IncludeFileLocations

Gets or sets whether to search the folders listed under Referenced Documents in Tools > Options > System Options > File Locations.

## Signature

```csharp
System.Boolean IncludeFileLocations {get; set;}
```

## Return Value

True to search the folders listed under Referenced Documents in Tools > Options > System Options > File Locations, false to not

## Remarks

This property is only available if IRenamedDocumentReferences::UpdateWhereUsedReferences is true.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Rename Component and Update References (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_CSharp.htm)
- [Rename Component and Update References (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_VBNET.htm)
- [Rename Component and Update References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_VB.htm)

## See Also

- `IRenamedDocumentReferences.AddSearchFolder`
- `IRenamedDocumentReferences.RemoveSearchFolder`
- `IRenamedDocumentReferences.GetSearchPath`
