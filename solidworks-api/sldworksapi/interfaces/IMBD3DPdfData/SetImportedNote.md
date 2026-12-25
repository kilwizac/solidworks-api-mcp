---
type: method
interface: IMBD3DPdfData
member: SetImportedNote
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [file-io, ui]
---

# IMBD3DPdfData.SetImportedNote

Sets the specified imported note.

## Signature

```csharp
System.Boolean SetImportedNote(System.String Name, System.Object Note)
```

## Parameters

- `Name` (System.String): Name of the imported note to set (see Remarks)
- `Note` (System.Object): INote

## Return Value

True if note set successfully, false if not

## Remarks

Use IMBD3DPdfData::GetImportedNotes to get the names of available imported note names you can use to set notes in this PDF.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Example on the help page of IMBD3DPdfData.SetImportedNote](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMBD3DPdfData~SetImportedNote.html)
