---
type: method
interface: IModelDoc2
member: SetSaveFlag
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# IModelDoc2.SetSaveFlag

Flags the document as dirty.

## Signature

```csharp
void SetSaveFlag()
```

## Remarks

If the user tries to close the part, the Do you wish to save changes? dialog is displayed.

If SOLIDWORKS data has changed, this method marks the SOLIDWORKS document as dirty so that the end-user is prompted when attempting to close the document. You might want to use this method with applications that use IModelDoc2::IGet3rdPartyStorage to save stream data in SOLIDWORKS files.

If you have programmatically changed the SOLIDWORKS model, using this method is not necessary because the SOLIDWORKS document is flagged as dirty automatically.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Remove Textures from Assembly Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Remove_Textures_from_Assembly_Components_Example_VB.htm)

## See Also

- `IModelDoc2.GetSaveFlag`
