---
type: method
interface: IModelDoc2
member: GetSaveFlag
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# IModelDoc2.GetSaveFlag

Gets whether the document is currently dirty and needs to be saved.

## Signature

```csharp
System.Boolean GetSaveFlag()
```

## Return Value

True if this document needs to be saved, false if not

## Remarks

This flag:
- determines if the Do you wish to save changes? dialog is displayed when the user tries to close the document. Many operations cause this flag to be set, and you can use IModelDoc2::SetSaveFlag to set this flag.
- is set to true if the document was created in an older version of SOLIDWORKS.
- is set to true for assemblies only when a subassembly has been saved. If this flag is set to true for a subassembly, then the assembly is not marked as dirty until the subassembly is saved.
- is reset to false after an end-user has saved the file.

NOTE: This method returns true if the model is opened read-only, the system option Don't prompt to save read-only referenced documents is not selected, and the model is dirty and visible.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Determine If Document Is Dirty (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Determine_if_Document_is_Dirty_Example_VB.htm)

## See Also

- `IModelDoc2.SetSaveFlag`
- `IConfiguration.IsDirty`
